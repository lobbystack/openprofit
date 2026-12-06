import { createFileRoute } from "@tanstack/react-router";
import { eq, ne } from "drizzle-orm";
import { REPLACED_TOOLS } from "#/lib/alternatives";
import { SITE_URL } from "#/lib/app";
import { APPS_WITH_PAGE } from "#/lib/apps";
import { CATEGORY_PAGE_IDS, categoryPath } from "#/lib/app-category-pages";
import { COMPARISONS, INTEGRATIONS, POSTS } from "#/lib/content";
import { DOCS } from "#/lib/docs";

const STATIC = [
	"/",
	"/integrations",
	...INTEGRATIONS.map((p) => `/integrations/${p.slug}`),
	...COMPARISONS.map((p) => `/compare/${p.slug}`),
	...DOCS.map((d) => `/docs/${d.slug}`),
	"/blog",
	...POSTS.map((p) => `/blog/${p.slug}`),
	"/apps",
	...APPS_WITH_PAGE.map((a) => `/apps/${a.slug}`),
	...[...CATEGORY_PAGE_IDS].map(categoryPath),
	"/alternatives",
	...REPLACED_TOOLS.map((t) => `/alternatives/${t.slug}`),
	"/changelog",
	"/privacy",
	"/terms",
	"/cookies",
	"/security",
];

// Only pages with a real date get <lastmod>: the posts, and the blog index
// at its newest post.
const LASTMOD = new Map([
	["/blog", POSTS[0]?.meta.date],
	...POSTS.map((p) => [`/blog/${p.slug}`, p.meta.date] as const),
]);

export const Route = createFileRoute("/sitemap.xml")({
	server: {
		handlers: {
			GET: async () => {
				// Imported here so pages that skip the database never open it.
				const { db, schema } = await import("#/db");
				// Product pages their owners made public.
				const pub = await db
					.select({ ws: schema.workspaces.slug, p: schema.products.slug })
					.from(schema.products)
					.innerJoin(
						schema.workspaces,
						eq(schema.workspaces.id, schema.products.workspaceId),
					)
					.where(ne(schema.products.publicPage, "off"));
				const cloud = process.env.APP_MODE === "cloud";
				const paths = [
					...STATIC,
					// The leaderboard and the benchmarks exist on the hosted
					// instance only; the demo there or with DEMO=on.
					...(cloud ? ["/open", "/data"] : []),
					...(cloud || process.env.DEMO === "on" ? ["/demo"] : []),
					...pub.map((r) => `/p/${r.ws}/${r.p}`),
				];
				return new Response(
					`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `  <url><loc>${SITE_URL}${p}</loc>${LASTMOD.get(p) ? `<lastmod>${LASTMOD.get(p)}</lastmod>` : ""}</url>`).join("\n")}\n</urlset>\n`,
					{
						headers: {
							"Content-Type": "application/xml; charset=utf-8",
							// The host caches .xml files; keep its copy to an hour.
							"Cache-Control": "public, max-age=3600",
						},
					},
				);
			},
		},
	},
});
