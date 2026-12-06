import { notFound } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { appPage } from "#/lib/app-pages";
import { POSTS } from "#/lib/content";

// The page at /apps/<slug>. Built on the server so the catalog and the post
// list stay out of the route config in the main bundle; apps without a page
// are a 404.
export const getAppPage = createServerFn({ method: "GET" })
	.validator(z.string().max(100))
	.handler(({ data }) => {
		const page = appPage(data, (s) => POSTS.find((p) => p.slug === s)?.title);
		if (!page) throw notFound();
		return page;
	});
