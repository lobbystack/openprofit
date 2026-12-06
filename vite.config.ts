import tailwindcss from "@tailwindcss/vite";
import { devtools } from "@tanstack/devtools-vite";

import { tanstackStart } from "@tanstack/react-start/plugin/vite";

import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";

const PRERENDER =
	/^\/(|changelog|privacy|terms|cookies|security|integrations|blog|apps|(docs|integrations|compare|blog)\/[\w-]+|apps\/category\/[\w-]+|apps\/[\w-]+)\/?$/;
// The /alternatives pages, kept apart so the two patterns stay easy to read.
const PRERENDER_ALTERNATIVES = /^\/alternatives(\/[\w-]+)?\/?$/;

const config = defineConfig({
	resolve: { tsconfigPaths: true },
	// The prerender crawls a preview server that Nitro puts on port 3000.
	// Binding it to 127.0.0.1 keeps the crawl off a dev server listening on
	// localhost:3000, whose pages would end up in the build.
	preview: { host: "127.0.0.1" },
	// PGlite docs: keep it out of Vite's dependency pre-bundling.
	optimizeDeps: { exclude: ["@electric-sql/pglite"] },
	// devtools first; tanstackStart before nitro and react.
	plugins: [
		devtools(),
		tailwindcss(),
		tanstackStart({
			// Pages that read no live data are built once to static HTML,
			// starting from the landing page and following its links. Product
			// pages, the sitemap and the app stay server-rendered.
			prerender: {
				enabled: true,
				crawlLinks: true,
				filter: ({ path }) =>
					PRERENDER.test(path) || PRERENDER_ALTERNATIVES.test(path),
			},
		}),
		nitro({
			// TanStack Start hosting guide: the Bun preset serves with Bun.serve.
			preset: "bun",
			// PGlite and resvg (social images) ship wasm next to their JS;
			// bundling drops it.
			rollupConfig: {
				external: [/^@electric-sql\/pglite/, /^@resvg\/resvg-wasm/],
			},
			// Scripts and styles ship as .gz and .br next to the file.
			compressPublicAssets: { gzip: true, brotli: true },
			// www, markdown, Link headers and prerendered pages, ahead of the
			// static files.
			plugins: ["./src/server/edge.server.ts"],
		}),
		viteReact(),
	],
});

export default config;
