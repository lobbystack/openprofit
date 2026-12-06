import { notFound } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { ALTERNATIVES_INDEX, alternativesPage } from "./alternatives.server";

// The /alternatives pages render on the server, so the catalog and the
// markdown parser stay out of the browser bundle.

export const getAlternatives = createServerFn({ method: "GET" }).handler(
	() => ({ html: ALTERNATIVES_INDEX.html, items: ALTERNATIVES_INDEX.items }),
);

export const getAlternative = createServerFn({ method: "GET" })
	.validator(z.string())
	.handler(({ data }) => {
		const p = alternativesPage(data);
		if (!p) throw notFound();
		const { md: _md, ...page } = p;
		return page;
	});
