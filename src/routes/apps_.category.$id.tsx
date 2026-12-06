import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { AppCard, AppsSidebar, LogoTile } from "#/components/apps";
import { Footer } from "#/components/landing/footer";
import { Nav } from "#/components/landing/nav";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "#/components/ui/table";
import { REPLACED_TOOLS } from "#/lib/alternatives";
import { breadcrumbs, jsonLd, SITE_URL, seo } from "#/lib/app";
import { CATEGORY_PAGE_BY_ID } from "#/lib/app-category-copy";
import {
	APP_BY_SLUG,
	APPS,
	CATEGORIES,
	type CategoryId,
	GROUPS,
	hasPage,
	LISTS,
} from "#/lib/apps";
import { getAppCategoryPage } from "#/server/app-categories.functions";

// One page per category with enough apps (src/lib/app-category-pages.ts).
// Not nested under /apps: that route renders the whole directory.
export const Route = createFileRoute("/apps_/category/$id")({
	loader: ({ params }) => getAppCategoryPage({ data: params.id }),
	// No loader data on a 404.
	head: ({ loaderData: p }) => {
		if (!p) return {};
		const path = `/apps/category/${p.id}`;
		const full = `${p.title} · OpenProfit`;
		return {
			...seo({
				title: full.length <= 60 ? full : p.title,
				description: p.description,
				path,
			}),
			scripts: [
				jsonLd({
					"@graph": [
						breadcrumbs([
							["Apps", "/apps"],
							[p.label, path],
						]),
						{
							"@type": "ItemList",
							name: p.label,
							url: `${SITE_URL}${path}`,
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
		};
	},
	component: CategoryPage,
});

const COUNTS = Object.fromEntries(
	(Object.keys(CATEGORIES) as CategoryId[]).map((c) => [
		c,
		APPS.filter((a) => a.category === c).length,
	]),
) as Record<CategoryId, number>;

const h2 = "text-[22px] text-ink";

function CategoryPage() {
	const { id } = Route.useLoaderData();
	const page = CATEGORY_PAGE_BY_ID.get(id);
	if (!page) return null;
	const slugs = new Set(page.apps.map((a) => a.slug));
	const lists = LISTS.filter((l) => l.apps.some((s) => slugs.has(s)));
	const group = GROUPS.find((g) => g.categories.includes(id));
	const siblings = (group?.categories ?? []).filter(
		(c) => c !== id && CATEGORY_PAGE_BY_ID.has(c),
	);

	// Alternatives pages whose apps sit in this category.
	const compare = REPLACED_TOOLS.filter((tool) =>
		tool.alternatives.some((x) => APP_BY_SLUG.get(x.app)?.category === id),
	);
	return (
		<>
			<Nav />
			<main className="mx-auto w-full max-w-[1152px] px-4 pt-28 pb-24">
				<div className="md:grid md:grid-cols-[208px_1fr] md:gap-10">
					<aside className="hidden md:block">
						<div className="sticky top-20 max-h-[calc(100dvh-6rem)] overflow-y-auto pr-2 pb-8">
							<AppsSidebar
								selection={{ kind: "category", id }}
								counts={COUNTS}
							/>
						</div>
					</aside>
					<div className="min-w-0">
						<nav aria-label="Breadcrumb">
							<ol className="flex items-center gap-1 text-[13px] text-text-2">
								<li>
									<Link to="/apps" search={{}} className="hover:text-ink">
										Apps
									</Link>
								</li>
								<li aria-hidden>
									<ChevronRight size={13} className="text-text-3" />
								</li>
								<li aria-current="page" className="text-ink">
									{page.label}
								</li>
							</ol>
						</nav>
						<h1 className="display mt-4 text-[36px]">{page.h1}</h1>
						<p className="prose-landing mt-3 max-w-[640px]">{page.intro}</p>
						{compare.length > 0 && (
							<p className="mt-3 text-[14px] text-text-2">
								Compare:{" "}
								{compare.map((tool, i) => (
									<span key={tool.slug}>
										{i > 0 && ", "}
										<Link
											to="/alternatives/$tool"
											params={{ tool: tool.slug }}
											className="text-ink underline underline-offset-4"
										>
											{tool.name} alternatives
										</Link>
									</span>
								))}
							</p>
						)}
						{page.pick && (
							<div className="mt-8 flex max-w-[640px] items-start gap-4 rounded-xl border border-line bg-card p-5">
								<LogoTile logo={page.pick.app.logo} eager />
								<div className="min-w-0">
									<p className="text-[13px] text-text-3">Our recommendation</p>
									<p className="mt-0.5 text-[17px]">
										{hasPage(page.pick.app) ? (
											<Link
												to="/apps/$slug"
												params={{ slug: page.pick.app.slug }}
												className="underline-offset-4 hover:underline"
											>
												{page.pick.app.name}
											</Link>
										) : (
											<a
												href={page.pick.app.url}
												target="_blank"
												rel="noopener"
												className="underline-offset-4 hover:underline"
											>
												{page.pick.app.name}
											</a>
										)}
									</p>
									<p className="mt-1 text-[14px] text-text-2">
										{page.pick.why}
									</p>
								</div>
							</div>
						)}

						<section className="mt-12">
							<h2 className={h2}>Compare</h2>
							<div className="mt-4 rounded-xl border border-line">
								<Table>
									<TableHeader>
										<TableRow>
											<TableHead>App</TableHead>
											<TableHead>What it does</TableHead>
											<TableHead>Price</TableHead>
											<TableHead>Open source</TableHead>
											<TableHead>Self-hostable</TableHead>
										</TableRow>
									</TableHeader>
									<TableBody>
										{page.apps.map((a) => (
											<TableRow key={a.slug}>
												<TableCell className="whitespace-nowrap text-ink">
													<a
														href={a.url}
														target="_blank"
														rel="noopener"
														className="hover:underline hover:underline-offset-4"
													>
														{a.name}
													</a>
												</TableCell>
												<TableCell className="min-w-[260px] py-2.5 whitespace-normal text-text-2">
													{a.summary}
												</TableCell>
												<TableCell className="min-w-[140px] py-2.5 whitespace-normal">
													{a.price ?? (
														<span className="text-text-3">Not listed</span>
													)}
												</TableCell>
												<TableCell>{a.openSource ? "Yes" : "No"}</TableCell>
												<TableCell>{a.selfHostable ? "Yes" : "No"}</TableCell>
											</TableRow>
										))}
									</TableBody>
								</Table>
							</div>
						</section>

						<section className="mt-12">
							<h2 className={h2}>Apps</h2>
							<ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
								{page.apps.map((a, i) => (
									<li key={a.slug} className="flex">
										{/* The first rows show on load, so their logos skip lazy loading. */}
										<AppCard app={a} eager={i < 6} />
									</li>
								))}
							</ul>
						</section>

						{lists.length > 0 && (
							<section className="mt-12">
								<h2 className={h2}>Guides with these apps</h2>
								<ul className="mt-4 flex flex-col gap-3">
									{lists.map((l) => (
										<li key={l.slug}>
											<Link
												to="/blog/$slug"
												params={{ slug: l.slug }}
												className="text-[15px] text-ink underline-offset-4 hover:underline"
											>
												{l.title}
											</Link>
											<p className="text-[13px] text-text-2">{l.hook}</p>
										</li>
									))}
								</ul>
							</section>
						)}

						{group && siblings.length > 0 && (
							<section className="mt-12">
								<h2 className={h2}>More in {group.label.toLowerCase()}</h2>
								<ul className="mt-4 flex flex-wrap gap-2">
									{siblings.map((c) => (
										<li key={c}>
											<Link
												to="/apps/category/$id"
												params={{ id: c }}
												className="block rounded-md border border-line px-3 py-1.5 text-[13px] text-text-2 transition-colors duration-150 hover:border-line-strong hover:text-ink"
											>
												{CATEGORIES[c]}
											</Link>
										</li>
									))}
								</ul>
							</section>
						)}

						<section className="mt-12 max-w-[720px]">
							<h2 className={h2}>Common questions</h2>
							<dl className="mt-4 flex flex-col gap-5">
								{page.faq.map(({ q, a }) => (
									<div key={q}>
										<dt className="text-[15px] text-ink">{q}</dt>
										<dd className="mt-1 text-[15px] leading-relaxed text-text-2">
											{a}
										</dd>
									</div>
								))}
							</dl>
						</section>

						<section className="mt-12 max-w-[720px] rounded-xl border border-line bg-card p-6">
							<h2 className={h2}>See every cost in one place</h2>
							<p className="mt-3 text-[15px] leading-relaxed text-text-2">
								Connect your stack to OpenProfit and every bill lands in one
								place, next to the revenue Stripe brings in. You see what each
								product earns after its costs, every month. If one of your tools
								isn't on the{" "}
								<Link
									to="/integrations"
									className="text-ink underline underline-offset-4"
								>
									integrations list
								</Link>{" "}
								yet,{" "}
								<a
									href="https://github.com/lobbystack/openprofit/issues/new?template=connector.yml"
									className="text-ink underline underline-offset-4"
								>
									request it on GitHub
								</a>{" "}
								and we'll add it.
							</p>
						</section>
					</div>
				</div>
			</main>
			<Footer />
		</>
	);
}
