import home from "#/content/home.md?raw";
import { CATEGORY_PAGE_BY_ID, CATEGORY_PAGES } from "#/lib/app-category-copy";
import { appPage, appPageMarkdown } from "#/lib/app-pages";
import { APP_BY_SLUG, APPS, CATEGORIES, GROUPS, LISTS } from "#/lib/apps";
import {
	CHANGELOG,
	COMPARISONS,
	DATA,
	INTEGRATIONS,
	POSTS,
} from "#/lib/content";
import { DOCS } from "#/lib/docs";
import { LEGAL_MD } from "#/lib/legal";
import { ALTERNATIVES_INDEX, alternativesPage } from "./alternatives.server";

const integrationsIndex = [
	"# Integrations",
	"",
	"Revenue from your payment processor, costs from the services you pay for. Each connection uses an API key with the narrowest access the provider offers, and OpenProfit only reads with it.",
	"",
	...INTEGRATIONS.map(
		(p) =>
			`- [${p.meta.name}](https://openprofit.dev/integrations/${p.slug}) (${p.meta.kind}): ${p.meta.summary}`,
	),
].join("\n");

const blogIndex = [
	"# Blog",
	"",
	...POSTS.map(
		(p) =>
			`- [${p.title}](https://openprofit.dev/blog/${p.slug}) (${p.meta.date}): ${p.description}`,
	),
].join("\n");

const appLine = (slug: string) => {
	const a = APP_BY_SLUG.get(slug);
	if (!a) return "";
	const notes = [
		a.price,
		a.replaces.length ? `replaces ${a.replaces.join(", ")}` : "",
		a.openSource ? "open source" : "",
		a.selfHostable ? "self-hostable" : "",
		a.connects ? "connects to OpenProfit" : "",
	].filter(Boolean);
	return `- [${a.name}](${a.url}): ${a.summary}${notes.length ? ` (${notes.join("; ")})` : ""}`;
};

const appsIndex = [
	"# Apps",
	...GROUPS.flatMap((g) => [
		"",
		`## ${g.label}`,
		...g.categories.flatMap((c) => [
			"",
			`### ${CATEGORIES[c]}`,
			"",
			...APPS.filter((a) => a.category === c).map((a) => appLine(a.slug)),
		]),
	]),
	"",
	"## Lists",
	...LISTS.flatMap((l) => [
		"",
		`### ${l.title}`,
		"",
		`From [the post](https://openprofit.dev/blog/${l.slug}).`,
		"",
		...l.apps.map(appLine),
	]),
].join("\n");

// /apps/category/<id>: the same sections as the page.
const categoryPage = (id: string) => {
	const p = CATEGORY_PAGES.find((x) => x.id === id);
	if (!p) return null;
	const cell = (t: string) => t.replace(/\|/g, "\\|");
	const slugs = new Set(p.apps.map((a) => a.slug));
	const group = GROUPS.find((g) => g.categories.includes(p.id));
	const siblings = (group?.categories ?? []).filter(
		(c) => c !== p.id && CATEGORY_PAGE_BY_ID.has(c),
	);
	return [
		`# ${p.h1}`,
		"",
		p.intro,
		"",
		...(p.pick
			? [`Our recommendation: **${p.pick.app.name}**. ${p.pick.why}`, ""]
			: []),
		"## Compare",
		"",
		"| App | What it does | Price | Open source | Self-hostable |",
		"| --- | --- | --- | --- | --- |",
		...p.apps.map(
			(a) =>
				`| [${a.name}](${a.url}) | ${cell(a.summary)} | ${cell(a.price ?? "Not listed")} | ${a.openSource ? "Yes" : "No"} | ${a.selfHostable ? "Yes" : "No"} |`,
		),
		"",
		"## Apps",
		"",
		...p.apps.map((a) => appLine(a.slug)),
		"",
		"## Guides with these apps",
		"",
		...LISTS.filter((l) => l.apps.some((s) => slugs.has(s))).map(
			(l) => `- [${l.title}](https://openprofit.dev/blog/${l.slug}): ${l.hook}`,
		),
		...(group && siblings.length
			? [
					"",
					`## More in ${group.label.toLowerCase()}`,
					"",
					...siblings.map(
						(c) =>
							`- [${CATEGORIES[c]}](https://openprofit.dev/apps/category/${c})`,
					),
				]
			: []),
		"",
		"## Common questions",
		"",
		...p.faq.flatMap(({ q, a }) => [`**${q}** ${a}`, ""]),
		"## See every cost in one place",
		"",
		"Connect your stack to OpenProfit and every bill lands in one place, next to the revenue Stripe brings in. You see what each product earns after its costs, every month. If one of your tools isn't on the [integrations list](https://openprofit.dev/integrations) yet, [request it on GitHub](https://github.com/lobbystack/openprofit/issues/new?template=connector.yml) and we'll add it.",
	].join("\n");
};

// Markdown version of a public page, or null when the page has none.
// Pages with live data (/open, /p/...) need the database, which this file
// can't import, so their routes answer `Accept: text/markdown` themselves.
export function markdownFor(path: string): string | null {
	const p = path.replace(/\/+$/, "") || "/";
	if (p === "/") return home;
	if (p === "/integrations") return integrationsIndex;
	if (p === "/changelog") return CHANGELOG.body;
	if (p === "/blog") return blogIndex;
	if (p === "/apps") return appsIndex;
	if (p.startsWith("/apps/category/"))
		return categoryPage(p.slice("/apps/category/".length));
	// App pages: /apps/<slug> for the apps that have one.
	if (p.startsWith("/apps/")) {
		const page = appPage(
			p.slice(6),
			(s) => POSTS.find((x) => x.slug === s)?.title,
		);
		if (page) return appPageMarkdown(page);
	}
	if (p === "/alternatives") return ALTERNATIVES_INDEX.md;
	if (p.startsWith("/alternatives/"))
		return alternativesPage(p.slice("/alternatives/".length))?.md ?? null;
	if (p === "/privacy") return LEGAL_MD.privacy;
	if (p === "/terms") return LEGAL_MD.terms;
	if (p === "/cookies") return LEGAL_MD.cookies;
	if (p === "/security") return LEGAL_MD.security;
	// Hosted only, and never prerendered: the page shows live figures, the
	// markdown points to the files.
	if (p === "/data")
		return process.env.APP_MODE === "cloud"
			? `# ${DATA.title}\n\n${DATA.description}\n\n${DATA.body}`
			: null;
	const [, section, slug] = p.split("/");
	const list =
		section === "docs"
			? DOCS
			: section === "integrations"
				? INTEGRATIONS
				: section === "compare"
					? COMPARISONS
					: section === "blog"
						? POSTS
						: null;
	return list?.find((x) => x.slug === slug)?.body ?? null;
}
