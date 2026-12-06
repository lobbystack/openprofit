import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "#/components/content-page";
import { breadcrumbs, jsonLd, SITE_URL, seo } from "#/lib/app";
import { getAlternatives } from "#/server/alternatives.functions";

export const Route = createFileRoute("/alternatives/")({
	loader: () => getAlternatives(),
	head: ({ loaderData: p }) => ({
		...seo({
			title: "Alternatives to Supabase, Vercel, Clerk and more",
			description:
				"Alternatives to Supabase, Vercel, Clerk, Express, Google Analytics and Microsoft Office, with prices, open-source status and what else each app replaces.",
			path: "/alternatives",
		}),
		scripts: [
			jsonLd({
				"@graph": [
					breadcrumbs([["Alternatives", "/alternatives"]]),
					...(p
						? [
								{
									"@type": "ItemList",
									name: "Alternatives",
									url: `${SITE_URL}/alternatives`,
									numberOfItems: p.items.length,
									itemListElement: p.items.map((t, i) => ({
										"@type": "ListItem",
										position: i + 1,
										name: t.name,
										url: t.url,
									})),
								},
							]
						: []),
				],
			}),
		],
	}),
	component: AlternativesIndex,
});

function AlternativesIndex() {
	const p = Route.useLoaderData();
	return <ContentPage html={p.html} />;
}
