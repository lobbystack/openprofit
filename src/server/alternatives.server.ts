import { appHref, REPLACED_TOOLS, type ReplacedTool } from "#/lib/alternatives";
import { SITE_URL } from "#/lib/app";
import { APP_BY_SLUG, type App } from "#/lib/apps";
import { faqOf, POSTS, toHtml } from "#/lib/content";

// The /alternatives pages as markdown: served as is to agents
// (markdown.server.ts) and rendered to HTML for the page.

const appOf = (slug: string) => {
	const a = APP_BY_SLUG.get(slug);
	if (!a) throw new Error(`alternatives: no app "${slug}" in the catalog`);
	return a;
};

// The blog's logo tile, as markdown-safe HTML.
const tile = (a: App) => {
	const { light, dark, fill } = a.logo;
	const imgs = dark
		? `<img class="logo-light" src="${light}" alt="${a.name}"><img class="logo-dark" src="${dark}" alt="">`
		: `<img src="${light}" alt="${a.name}">`;
	return `<div class="post-logos alt-logo"><span${fill ? ' class="fill"' : ""}>${imgs}</span></div>`;
};

const site = (a: App) => {
	const u = new URL(a.url);
	const host = u.hostname.replace(/^www\./, "");
	return host === "github.com" ? `${a.name} on GitHub` : host;
};

const cell = (s: string) => s.replaceAll("|", "\\|");

export const alternativesPath = (t: ReplacedTool) => `/alternatives/${t.slug}`;

function toolMarkdown(t: ReplacedTool) {
	const apps = t.alternatives.map((x) => ({ ...x, a: appOf(x.app) }));
	const postTitle = (slug: string) =>
		POSTS.find((p) => p.slug === slug)?.title ?? slug;
	return [
		`# ${t.h1}`,
		"",
		t.intro,
		"",
		`## How do the ${t.name} alternatives compare?`,
		"",
		"| Alternative | Price | Open source | Self-hostable | Also replaces |",
		"|---|---|---|---|---|",
		...apps.map(
			({ a, post }) =>
				`| [${a.name}](${appHref(a.slug, post)}) | ${cell(a.price ?? "")} | ${a.openSource ? "Yes" : "No"} | ${a.selfHostable ? "Yes" : "No"} | ${cell(a.replaces.filter((r) => !t.aliases.includes(r)).join(", "))} |`,
		),
		...(t.cost ? ["", t.cost] : []),
		...apps.flatMap(({ a, post, why }) => [
			"",
			`## ${a.name}`,
			"",
			tile(a),
			"",
			why,
			"",
			`Covered in [${postTitle(post)}](/blog/${post}). Website: [${site(a)}](${a.url}).`,
		]),
		"",
		"## Common questions",
		"",
		...t.faq.flatMap(({ q, a }) => [`**${q}** ${a}`, ""]),
		"## See every cost in one place",
		"",
		"Connect your stack to OpenProfit and every bill lands in one place, next to the revenue Stripe brings in. You see what each product earns after its costs, every month. If one of your tools isn't on the [integrations list](/integrations) yet, [request it on GitHub](https://github.com/lobbystack/openprofit/issues/new?template=connector.yml) and we'll add it.",
	].join("\n");
}

const INDEX_TITLE = "Tool alternatives, with prices";

// Most alternatives first.
const BY_COUNT = [...REPLACED_TOOLS].sort(
	(a, b) => b.alternatives.length - a.alternatives.length,
);

const indexMarkdown = [
	`# ${INDEX_TITLE}`,
	"",
	"Each page lists the apps the OpenProfit blog uses in place of one tool, with the prices those posts give.",
	"",
	"| Tool | Alternatives | Apps |",
	"|---|---|---|",
	...BY_COUNT.map(
		(t) =>
			`| [${t.name} alternatives](${alternativesPath(t)}) | ${t.alternatives.length} | ${t.alternatives.map((x) => appOf(x.app).name).join(", ")} |`,
	),
].join("\n");

const PAGES = new Map(
	REPLACED_TOOLS.map((t) => {
		const md = toolMarkdown(t);
		return [
			t.slug,
			{
				slug: t.slug,
				name: t.name,
				title: t.title,
				description: t.description,
				md,
				html: toHtml(md),
				faq: faqOf(md),
				items: t.alternatives.map((x) => ({
					name: appOf(x.app).name,
					url: `${SITE_URL}${appHref(x.app, x.post)}`,
				})),
			},
		];
	}),
);

export function alternativesPage(slug: string) {
	return PAGES.get(slug) ?? null;
}

export const ALTERNATIVES_INDEX = {
	md: indexMarkdown,
	html: toHtml(indexMarkdown),
	items: BY_COUNT.map((t) => ({
		name: `${t.name} alternatives`,
		url: `${SITE_URL}${alternativesPath(t)}`,
	})),
};

export const ALTERNATIVES_PATHS = [
	"/alternatives",
	...REPLACED_TOOLS.map(alternativesPath),
];
