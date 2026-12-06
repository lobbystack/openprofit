import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ListFilter, Search } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { z } from "zod";
import { AppCard, AppsSidebar, type Selection } from "#/components/apps";
import { Footer } from "#/components/landing/footer";
import { Nav } from "#/components/landing/nav";
import { Button, buttonVariants } from "#/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogTitle,
	DialogTrigger,
} from "#/components/ui/dialog";
import { Input } from "#/components/ui/input";
import { capture } from "#/lib/analytics";
import { SITE_URL, seo } from "#/lib/app";
import { CATEGORIES, type CategoryId, MAX_QUERY } from "#/lib/app-categories";
import { normalizeQuery, queryWords, searchApps } from "#/lib/app-search";
import { APP_BY_SLUG, APPS, type App, hasPage, LIST_BY_SLUG } from "#/lib/apps";
import { rerankAppSearch } from "#/server/apps.functions";

const TITLE = "Self-hosted apps and open-source alternatives · OpenProfit";
const DESCRIPTION =
	"Self-hosted apps and open-source alternatives to paid tools, from frameworks and hosting to AI receptionists, with prices and what each one replaces.";

// The directory as schema.org ItemList, on /apps only.
const ITEM_LIST = JSON.stringify({
	"@context": "https://schema.org",
	"@type": "ItemList",
	name: "Apps",
	url: `${SITE_URL}/apps`,
	numberOfItems: APPS.length,
	itemListElement: APPS.map((a, i) => ({
		"@type": "ListItem",
		position: i + 1,
		name: a.name,
		url: hasPage(a)
			? `${SITE_URL}/apps/${a.slug}`
			: a.posts[0]
				? `${SITE_URL}/blog/${a.posts[0]}`
				: a.url,
	})),
});

export const Route = createFileRoute("/apps")({
	// Route config ships in the main bundle: it reads the small category
	// module, never the catalog.
	validateSearch: z.object({
		q: z.string().max(MAX_QUERY).optional().catch(undefined),
		category: z
			.enum(Object.keys(CATEGORIES) as [CategoryId, ...CategoryId[]])
			.optional()
			.catch(undefined),
		list: z
			.string()
			.regex(/^[a-z0-9-]{1,100}$/)
			.optional()
			.catch(undefined),
	}),
	head: ({ match }) => {
		const { q, category, list } = match.search;
		const base = seo({
			title: TITLE,
			description: DESCRIPTION,
			path: "/apps",
			image: `${SITE_URL}/og-apps.png`,
		});
		if (!q && !category && !list) return base;
		// Searches and filters are views of /apps: crawlers follow their links
		// but index /apps alone.
		const label = category ? CATEGORIES[category] : list ? null : q;
		return {
			...base,
			meta: [
				...base.meta.filter((m) => !("title" in m)),
				{ title: label ? `${label} · Apps · OpenProfit` : "Apps · OpenProfit" },
				{ name: "robots", content: "noindex, follow" },
			],
		};
	},
	component: AppsPage,
});

const COUNTS = Object.fromEntries(
	(Object.keys(CATEGORIES) as CategoryId[]).map((c) => [
		c,
		APPS.filter((a) => a.category === c).length,
	]),
) as Record<CategoryId, number>;

type Rerank = { q: string; apps: string[]; categories: CategoryId[] } | null;

function AppsPage() {
	const search = Route.useSearch();
	const navigate = useNavigate({ from: "/apps" });
	const rerank = useServerFn(rerankAppSearch);
	const [input, setInput] = useState(search.q ?? "");
	const [smart, setSmart] = useState<Rerank>(null);
	// The query whose results are final: instant ones, or re-ranked ones once
	// the server answered.
	const [settled, setSettled] = useState<string | null>(null);
	const [sheet, setSheet] = useState(false);
	const reported = useRef(new Set<string>());
	// The last query sent for re-ranking, so a re-render doesn't send it again.
	const asked = useRef("");

	const selection: Selection =
		search.list && LIST_BY_SLUG.has(search.list)
			? { kind: "list", slug: search.list }
			: search.category
				? { kind: "category", id: search.category }
				: { kind: "all" };

	// Links and back/forward change ?q= without typing: follow them.
	const urlQ = search.q ?? "";
	const lastUrlQ = useRef(urlQ);
	useEffect(() => {
		if (urlQ !== lastUrlQ.current) {
			lastUrlQ.current = urlQ;
			setInput(urlQ);
		}
	}, [urlQ]);

	const q = normalizeQuery(input);
	const instant = useMemo(() => searchApps(q), [q]);

	// After a pause: write ?q= and ask for the re-rank when the instant
	// search may have missed the intent.
	useEffect(() => {
		const t = setTimeout(() => {
			if (q !== normalizeQuery(lastUrlQ.current)) {
				lastUrlQ.current = q;
				void navigate({
					search: (prev) => ({ ...prev, q: q || undefined }),
					replace: true,
				});
			}
			if (!q) return setSettled(null);
			if (smart?.q === q) return setSettled(q);
			if (asked.current === q) return;
			if (queryWords(q) < 3 && instant.apps.length >= 5) return setSettled(q);
			asked.current = q;
			rerank({ data: { q } }).then(
				(r) => {
					if (r) setSmart({ q, ...r });
					setSettled(q);
				},
				() => setSettled(q),
			);
		}, 400);
		return () => clearTimeout(t);
	}, [q, instant.apps.length, navigate, rerank, smart?.q]);

	const results = useMemo(() => {
		let apps: App[];
		if (!q) apps = APPS;
		else if (smart?.q === q) {
			const first = smart.apps
				.map((s) => APP_BY_SLUG.get(s))
				.filter((a): a is App => !!a);
			const seen = new Set(smart.apps);
			apps = [...first, ...instant.apps.filter((a) => !seen.has(a.slug))];
		} else apps = instant.apps;
		if (selection.kind === "category")
			apps = apps.filter((a) => a.category === selection.id);
		if (selection.kind === "list") {
			const list = LIST_BY_SLUG.get(selection.slug);
			const inList = new Set(list?.apps);
			apps = q
				? apps.filter((a) => inList.has(a.slug))
				: (list?.apps ?? [])
						.map((s) => APP_BY_SLUG.get(s))
						.filter((a): a is App => !!a);
		}
		return apps;
	}, [q, smart, instant, selection]);

	const smartCategories = smart?.q === q ? smart.categories : [];
	const categories = [...new Set([...smartCategories, ...instant.categories])];

	useEffect(() => {
		if (
			settled &&
			settled === q &&
			!results.length &&
			!reported.current.has(q)
		) {
			reported.current.add(q);
			capture("apps_search_empty", { query: q });
		}
	}, [settled, q, results.length]);

	const list =
		selection.kind === "list" ? LIST_BY_SLUG.get(selection.slug) : undefined;
	const heading =
		selection.kind === "category"
			? CATEGORIES[selection.id]
			: (list?.title ?? "Self-hosted apps and open-source alternatives");

	return (
		<>
			<Nav />
			<main className="mx-auto w-full max-w-[1152px] px-4 pt-28 pb-24">
				<div className="md:grid md:grid-cols-[208px_1fr] md:gap-10">
					<aside className="hidden md:block">
						<div className="sticky top-20 max-h-[calc(100dvh-6rem)] overflow-y-auto pr-2 pb-8">
							<AppsSidebar selection={selection} counts={COUNTS} />
						</div>
					</aside>
					<div className="min-w-0">
						<h1 className="display text-[36px]">{heading}</h1>
						{list ? (
							<p className="prose-landing mt-3 max-w-[560px]">
								{list.hook}{" "}
								<Link
									to="/blog/$slug"
									params={{ slug: list.slug }}
									className="text-ink underline underline-offset-4"
								>
									Read the post
								</Link>
							</p>
						) : null}

						<div className="mt-8 flex gap-2">
							<div className="relative flex-1">
								<Search
									size={16}
									aria-hidden
									className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-text-3"
								/>
								<Input
									type="search"
									value={input}
									maxLength={MAX_QUERY}
									onChange={(e) => setInput(e.target.value)}
									placeholder="Search apps or describe what you're building"
									aria-label="Search apps"
									className="pl-9"
								/>
							</div>
							<Dialog open={sheet} onOpenChange={setSheet}>
								<DialogTrigger
									render={
										<Button
											variant="outline"
											size="default"
											className="md:hidden"
										>
											<ListFilter size={14} aria-hidden />
											Browse
										</Button>
									}
								/>
								<DialogContent className="max-h-[85dvh] overflow-y-auto">
									<DialogTitle>Browse apps</DialogTitle>
									<AppsSidebar
										selection={selection}
										counts={COUNTS}
										onPick={() => setSheet(false)}
									/>
								</DialogContent>
							</Dialog>
						</div>

						{q && (categories.length > 0 || instant.lists.length > 0) && (
							<div className="mt-4 flex flex-col gap-2">
								{categories.length > 0 && (
									<Shortcuts label="Categories">
										{categories.map((c) => (
											<Link
												key={c}
												to="/apps"
												search={{ category: c }}
												className={buttonVariants({
													variant: smartCategories.includes(c)
														? "default"
														: "outline",
													size: "xs",
												})}
											>
												{CATEGORIES[c]}
											</Link>
										))}
									</Shortcuts>
								)}
								{instant.lists.length > 0 && (
									<Shortcuts label="Lists">
										{instant.lists.map((l) => (
											<Link
												key={l.slug}
												to="/apps"
												search={{ list: l.slug }}
												className={buttonVariants({
													variant: "outline",
													size: "xs",
												})}
											>
												{l.label}
											</Link>
										))}
									</Shortcuts>
								)}
							</div>
						)}

						{selection.kind === "all" && !urlQ && (
							<script
								type="application/ld+json"
								// biome-ignore lint/security/noDangerouslySetInnerHtml: our own JSON
								dangerouslySetInnerHTML={{ __html: ITEM_LIST }}
							/>
						)}
						{results.length ? (
							<ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
								{results.map((a, i) => (
									<li key={a.slug} className="flex">
										{/* The first rows show on load, so their logos skip lazy loading. */}
										<AppCard app={a} eager={i < 12} />
									</li>
								))}
							</ul>
						) : (
							<div className="mt-6 flex flex-col items-start gap-3 rounded-xl border border-line p-6">
								<p className="text-[15px]">
									No apps match {q ? `“${input.trim()}”` : "this filter"}.
								</p>
								<Link
									to="/apps"
									search={{}}
									className={buttonVariants({ variant: "outline", size: "sm" })}
								>
									Show all apps
								</Link>
							</div>
						)}
					</div>
				</div>
			</main>
			<Footer />
		</>
	);
}

function Shortcuts({
	label,
	children,
}: {
	label: string;
	children: React.ReactNode;
}) {
	return (
		<div className="flex items-center gap-2 overflow-x-auto">
			<span className="w-[72px] shrink-0 text-[12px] text-text-3">{label}</span>
			<div className="flex gap-1.5">{children}</div>
		</div>
	);
}
