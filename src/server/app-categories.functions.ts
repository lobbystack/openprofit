import { notFound } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { SITE_URL } from "#/lib/app";
import { CATEGORY_PAGES } from "#/lib/app-category-copy";

// The copy for one /apps/category/<id> page, for its head. The page reads
// the catalog itself; this keeps the copy and the catalog out of the route
// config, which ships in the main bundle.
export const getAppCategoryPage = createServerFn({ method: "GET" })
	.validator(z.string().max(100))
	.handler(({ data }) => {
		const p = CATEGORY_PAGES.find((x) => x.id === data);
		if (!p) throw notFound();
		return {
			id: p.id,
			label: p.label,
			title: p.title,
			description: p.description,
			faq: p.faq,
			items: p.apps.map((a) => ({
				name: a.name,
				url: a.posts[0] ? `${SITE_URL}/blog/${a.posts[0]}` : a.url,
			})),
		};
	});
