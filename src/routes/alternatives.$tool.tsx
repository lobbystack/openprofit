import { createFileRoute, Link } from "@tanstack/react-router";
import { ContentPage } from "#/components/content-page";
import { breadcrumbs, jsonLd, SITE_URL, seo } from "#/lib/app";
import { getAlternative } from "#/server/alternatives.functions";

export const Route = createFileRoute("/alternatives/$tool")({
	loader: ({ params }) => getAlternative({ data: params.tool }),
	// No loader data on a 404.
	head: ({ loaderData: p }) =>
		p
			? {
					...seo({
						title: p.title,
						description: p.description,
						path: `/alternatives/${p.slug}`,
					}),
					scripts: [
						jsonLd({
							"@graph": [
								breadcrumbs([
									["Alternatives", "/alternatives"],
									[`${p.name} alternatives`, `/alternatives/${p.slug}`],
								]),
								{
									"@type": "ItemList",
									name: `${p.name} alternatives`,
									url: `${SITE_URL}/alternatives/${p.slug}`,
									numberOfItems: p.items.length,
									itemListElement: p.items.map((a, i) => ({
										"@type": "ListItem",
										position: i + 1,
										name: a.name,
										url: a.url,
									})),
								},
								// Read by AI answer engines; Google shows FAQ results
								// only for government and health sites.
								{
									"@type": "FAQPage",
									mainEntity: p.faq.map(({ q, a }) => ({
										"@type": "Question",
										name: q,
										acceptedAnswer: { "@type": "Answer", text: a },
									})),
								},
							],
						}),
					],
				}
			: {},
	component: Alternatives,
});

function Alternatives() {
	const p = Route.useLoaderData();
	return (
		<ContentPage html={p.html}>
			<nav aria-label="Breadcrumb" className="mb-4">
				<ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-text-2">
					<li>
						<Link to="/alternatives" className="hover:text-ink">
							Alternatives
						</Link>
					</li>
					<li aria-hidden>/</li>
					<li aria-current="page">{p.name} alternatives</li>
				</ol>
			</nav>
		</ContentPage>
	);
}
