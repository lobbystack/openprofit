import { REPLACED_TOOLS } from "./alternatives";
import { SITE_URL } from "./app";
import {
	APP_BY_SLUG,
	APPS,
	APPS_WITH_PAGE,
	type App,
	CATEGORIES,
	hasPage,
} from "./apps";

// The page at /apps/<slug>: everything it shows, built from the catalog.
// The server function and the markdown version both read it, so the HTML
// and the markdown say the same thing.

export const appPath = (slug: string) => `/apps/${slug}`;

// The page for an app, else its own site.
export const appHref = (a: App) => (hasPage(a) ? appPath(a.slug) : a.url);

const list = (xs: string[]) =>
	xs.length < 2
		? (xs[0] ?? "")
		: `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`;

const MAX_TITLE = 60;

// Search term first, under 60 characters, worded differently from app to
// app so the pages don't share one title pattern.
function titleFor(a: App, i: number) {
	const r = a.replaces.find(isProduct);
	const options = r
		? [
				`${a.name} pricing, alternatives and what it replaces`,
				`${a.name} vs ${r}: pricing and alternatives`,
				a.openSource
					? `${a.name}: open-source ${r} alternative and pricing`
					: `${a.name}: ${r} alternative, pricing and features`,
				`${a.name} price, alternatives and what it replaces`,
			]
		: [
				`${a.name} pricing, features and alternatives`,
				`${a.name} price and alternatives`,
				`${a.name}: pricing and alternatives`,
			];
	const rotated = [
		...options.slice(i % options.length),
		...options.slice(0, i % options.length),
	];
	return (
		rotated.find((t) => t.length <= MAX_TITLE) ??
		`${a.name} pricing and alternatives`
	);
}

// Summaries that open with a plural noun rather than a verb.
const PLURALS = new Set([
	"Docs",
	"Funnels",
	"Spreadsheets",
	"Presentations",
	"Notes",
	"Surveys",
	"Heatmaps",
]);

const sentences = (s: string) => s.split(/(?<=[.!?])\s+(?=[A-Z0-9])/);

// Hand-written where the about's sentences don't add up to 150 to 160
// characters.
const DESCRIPTIONS: Record<string, string> = {
	cap: "Cap records your screen, lets you edit the recording in Studio Mode and gives you a share link. It's free for personal use with 4K export and imports from Loom.",
	bruno:
		"Bruno keeps your API requests as plain files in your repo, so they go through git and code review with your code. It's a free, open-source swap for Postman.",
	"github-desktop":
		"GitHub Desktop is GitHub's own app for commits, branches and pull requests without the command line. It's free and open source, built with TypeScript and React.",
	gusto:
		"Gusto runs payroll in five minutes, files the payroll taxes and handles new-hire paperwork. It costs $49 a month plus $6 a person on the payroll each month.",
	homebase:
		"Homebase posts your team's schedule and tracks clock-ins in one app, so you stop texting shifts. It's free for up to 10 employees working at one location.",
	joplin:
		"Joplin keeps your notes and to-dos on every device, synced with end-to-end encryption. It's free, open source and imports your notes from Evernote in one go.",
	lobehub:
		"LobeHub chats with OpenAI, Claude, Gemini and local Ollama models in one app, and adds AI agents to your team chats. It's open source and written in TypeScript.",
	notesnook:
		"Notesnook encrypts every note on your device before it syncs, so only you can read them. The free plan gives you unlimited notes on every platform you use.",
	opencut:
		"OpenCut edits your videos for free in your browser, with an editor built to keep your footage private. It's open source and works on any platform you use.",
	otterai:
		"Otter.ai joins your Zoom, Teams or Google Meet calls, takes notes while you talk and writes a summary with action items. The free plan has 300 minutes a month.",
	pingora:
		"Pingora is the Rust proxy Cloudflare built to replace Nginx, and it now handles over 40 million requests a second. You can build your own proxy on top of it.",
	seerr:
		"Seerr lets friends and family request movies and shows for your Plex or Jellyfin server. It checks what you have and sends each request to Sonarr or Radarr.",
	rustdesk:
		"RustDesk controls any computer remotely for free, like TeamViewer or AnyDesk. Run it on your own server and your screen never passes through anyone else's.",
	bluesky:
		"Bluesky is a social app with millions of users and an alternative to X. One MIT-licensed TypeScript codebase ships its website and its iPhone and Android apps.",
	"google-workspace":
		"Google Workspace gives you business email at your own domain, a shared calendar, Drive and Meet. Starter includes 30 GB a person, with a 14-day free trial.",
	signal:
		"Signal is the private messenger run by a nonprofit that can never be sold. Its encryption means even Signal can't read your messages, and it's free to everyone.",
	canva:
		"Canva makes flyers, van lettering and social posts from templates that already look professional. The free plan has 1.6 million templates to start from.",
	claude:
		"Claude is an AI assistant that turns your notes into quotes, job posts and replies to bad reviews. It's free on web and phone, and Pro costs $20 a month.",
	clickup:
		"ClickUp puts every task and doc in one place, so projects leave text threads and sticky notes. The free plan has unlimited members. Compare it with Plane.",
	"cloudflare-r2":
		"Cloudflare R2 stores uploads, images and backups with zero egress fees, so a popular file never turns into a surprise bill. The first 10 GB a month are free.",
	emdash:
		"EmDash is Cloudflare's free, open-source successor to WordPress. Your AI agent can update your website for you, and you pay only for the hosting it runs on.",
	excalidraw:
		"Excalidraw is the hand-drawn whiteboard developers use for diagrams, with end-to-end encrypted drawing together. It's a free, open-source Miro alternative.",
	mailchimp:
		"Mailchimp emails past customers automatically based on what they do, so they come back without you chasing them. Try it free for 14 days, or use Listmonk.",
	medusa:
		"Medusa is an open-source commerce platform for selling online without giving up a cut of every sale, as on Shopify. Heineken and Mitsubishi Motors use it.",
	"pi-hole":
		"Pi-hole blocks ads on every device on your Wi-Fi, including the smart TV and phone apps a browser extension can't reach. It's free and runs on a Raspberry Pi.",
	square:
		"Square takes a card at the job or sends an invoice, and the money lands in your account the next business day. The app is free, with no monthly fee or contract.",
	uv: "uv installs Python packages 10 to 100 times faster than pip, and one tool replaces pip, poetry, pyenv and virtualenv. It installs Python itself for you, too.",
	wallos:
		"Wallos shows every subscription you pay for and what it costs each month. It reminds you before each payment, so you cancel a free trial before it bills.",
};

// 150 to 160 characters: the about's opening (or the summary), then at most
// two facts from different groups that the opening doesn't already state.
function descriptionFor(a: App, alternatives: App[], worksWith: App[]) {
	if (DESCRIPTIONS[a.slug]) return DESCRIPTIONS[a.slug];
	const about = sentences(a.about ?? a.summary);
	// "Builds automations..." reads as "n8n builds automations...", and
	// "Docs, whiteboards..." as "AFFiNE: docs, whiteboards...".
	const first = a.summary.split(" ")[0].replace(/\W+$/, "");
	const lower = /^[A-Z][a-z-]*$/.test(first)
		? a.summary[0].toLowerCase() + a.summary.slice(1)
		: a.summary;
	const verb = /^[A-Z][a-z]+s$/.test(first) && !PLURALS.has(first);
	const heads = [
		...about.map((_, n) => about.slice(0, n + 1).join(" ")),
		verb ? `${a.name} ${lower}` : `${a.name}: ${lower}`,
	];
	const replaces = a.replaces.filter(isProduct);
	// "Free" or "$38" already in the opening.
	const statesPrice = (head: string) =>
		!!a.price &&
		(head.includes(a.price) ||
			(a.price.match(/[$\d][\d.,]*/g) ?? []).some((n) => head.includes(n)) ||
			(/^Free/.test(a.price) && /\bfree\b/i.test(head)));
	const names = closest(a, alternatives).map((x) => x.name);
	const partners = worksWith.filter(
		(x) => !a.replaces.includes(x.name) && !alternatives.includes(x),
	);
	const groups = (head: string) =>
		[
			a.price && !statesPrice(head) ? [`Price: ${a.price}.`] : [],
			replaces.length && !replaces.some((r) => head.includes(r))
				? [`It replaces ${list(replaces)}.`, `Replaces ${list(replaces)}.`]
				: [],
			names.length
				? [
						`Compare it with ${list(names.slice(0, 2))}.`,
						`Compare it with ${list(names.slice(0, 3))}.`,
						`Alternatives include ${list(names.slice(0, 3))}.`,
					]
				: [],
			partners.length
				? [
						`It works with ${list(partners.slice(0, 2).map((x) => x.name))}.`,
						`It works with ${list(partners.slice(0, 3).map((x) => x.name))}.`,
					]
				: [],
			a.openSource && !/open.source/i.test(head)
				? [
						a.selfHostable
							? "It's open source and you can host it yourself."
							: "It's open source.",
					]
				: [],
		].filter((g) => g.length);
	const fits = (s: string) => s.length >= 150 && s.length <= 160;
	const found: string[] = [];
	for (const head of heads) {
		if (head.length > 160) continue;
		found.push(head);
		const gs = groups(head);
		for (const g of gs) for (const x of g) found.push(`${head} ${x}`);
		for (let i = 0; i < gs.length; i++)
			for (let j = i + 1; j < gs.length; j++)
				for (const x of gs[i])
					for (const y of gs[j]) found.push(`${head} ${x} ${y}`);
	}
	// Prefer the version that states the most: price, what it replaces, the
	// about's own sentences, and the least filler.
	const score = (d: string) =>
		(statesPrice(d) ? 4 : 0) +
		(replaces.length && d.includes(replaces[0]) ? 3 : 0) +
		(d.startsWith(about[0]) ? 4 : 0) +
		sentences(d).filter((x) => about.includes(x)).length;
	const best = found
		.filter(fits)
		.sort((x, y) => score(y) - score(x) || x.localeCompare(y))[0];
	if (best) return best;
	return about[0];
}

// Tags that say how an app is built or sold, not what job it does, so two
// apps sharing one aren't alternatives.
const GENERIC_TAGS = new Set([
	"saas",
	"self-hosted",
	"free-plan",
	"low-ram",
	"typescript",
	"javascript",
	"rust",
	"go",
	"small-business",
	"ai-receptionist",
	"vibe-coding",
	"cloudflare",
	"homelab",
	"white-label",
	"craft-apps",
]);
// Categories where every app does the same job.
const ONE_JOB = new Set<App["category"]>([
	"payments",
	"ai-receptionists",
	"voice",
	"auth",
	"coding-agents",
	"frameworks",
]);
const jobs = (a: App) => a.tags.filter((t) => !GENERIC_TAGS.has(t));

// 3: replaces the same tool. 2: one replaces the other. 1: same category
// and the same job. 0: not an alternative.
function closeness(a: App, b: App) {
	const replaces = a.replaces.map((r) => r.toLowerCase());
	const theirs = b.replaces.map((r) => r.toLowerCase());
	if (theirs.some((r) => replaces.includes(r))) return 3;
	if (
		replaces.includes(b.name.toLowerCase()) ||
		theirs.includes(a.name.toLowerCase())
	)
		return 2;
	if (b.category !== a.category) return 0;
	const mine = jobs(a);
	const theirJobs = jobs(b);
	if (theirJobs.some((t) => mine.includes(t))) return 1;
	// Neither says its job, or the category has only one job and one of
	// them doesn't say it.
	if (!mine.length && !theirJobs.length) return 1;
	return ONE_JOB.has(a.category) && (!mine.length || !theirJobs.length) ? 1 : 0;
}

// Apps that replace the same tools, the apps it replaces, and apps in its
// category that do the same job.
export function alternativesTo(a: App, max = 6) {
	return APPS.filter((b) => b.slug !== a.slug)
		.map((b, i) => ({ b, s: closeness(a, b), i }))
		.filter((x) => x.s > 0)
		.sort((x, y) => y.s - x.s || x.i - y.i)
		.slice(0, max)
		.map((x) => x.b);
}

// The ones safe to name in a sentence: a shared tool replaced, or a
// category with one job. Tags alone can pair a staff scheduler with a
// booking page.
const closest = (a: App, alternatives: App[]) =>
	alternatives.filter(
		(b) =>
			!a.replaces.includes(b.name) &&
			(closeness(a, b) >= 2 || ONE_JOB.has(a.category)),
	);

// "A VPN" or "Your default terminal" describe a habit, not a product, so
// titles skip them and sentences lowercase them.
export const isProduct = (r: string) =>
	!/^(A|An|Your|Manual|Separate)\b/.test(r) && !r.includes(" on the ");
const named = (r: string) =>
	isProduct(r) ? r : r[0].toLowerCase() + r.slice(1);

export type Fact = { label: string; value: string };
export type Qa = { q: string; a: string };

const kind = (a: App) => (a.category === "payments" ? "revenue" : "costs");

function faqFor(a: App, alternatives: App[]): Qa[] {
	const faq: Qa[] = [];
	if (a.price)
		faq.push({
			q: `How much does ${a.name} cost?`,
			a: `${a.price}, at December 2026 prices.`,
		});
	if (a.replaces.length)
		faq.push({
			q: `What does ${a.name} replace?`,
			a: `${a.name} replaces ${list(a.replaces.map(named))}.`,
		});
	if (a.openSource)
		faq.push({
			q: `Is ${a.name} open source?`,
			a: a.selfHostable
				? `Yes. ${a.name} is open source, and you can host it on your own server.`
				: `Yes. ${a.name}'s code is open source.`,
		});
	if (a.connects)
		faq.push({
			q: `Does ${a.name} connect to OpenProfit?`,
			a:
				kind(a) === "revenue"
					? `Yes. OpenProfit reads ${a.name} through its API and puts its sales, fees and refunds next to your costs, per product.`
					: `Yes. OpenProfit reads ${a.name}'s bill through its API and puts it next to your revenue, per product.`,
		});
	const near = closest(a, alternatives);
	if (near.length && faq.length < 4)
		faq.push({
			q: `What are the alternatives to ${a.name}?`,
			a: `${list(near.slice(0, 4).map((x) => x.name))} ${near.length > 1 ? "do" : "does"} the same job.`,
		});
	return faq.slice(0, 4);
}

export type AppPage = NonNullable<ReturnType<typeof appPage>>;

// `postTitle` comes from the server's post list, which the client never
// loads.
export function appPage(
	slug: string,
	postTitle: (slug: string) => string | undefined,
) {
	const a = APP_BY_SLUG.get(slug);
	if (!a || !hasPage(a)) return null;
	const i = APPS_WITH_PAGE.indexOf(a);
	const alternatives = alternativesTo(a);
	const worksWith = a.worksWith
		.map((s) => APP_BY_SLUG.get(s))
		.filter((x): x is App => !!x);
	const yes = (b: boolean) => (b ? "Yes" : "No");
	const facts: Fact[] = [
		{ label: "Category", value: CATEGORIES[a.category] },
		...(a.price ? [{ label: "Price", value: a.price }] : []),
		...(a.replaces.length
			? [{ label: "Replaces", value: a.replaces.join(", ") }]
			: []),
		{ label: "Open source", value: yes(a.openSource) },
		{ label: "Self-hostable", value: yes(a.selfHostable) },
		{ label: "Connects to OpenProfit", value: yes(a.connects) },
	];
	return {
		app: a,
		title: titleFor(a, i),
		description: descriptionFor(a, alternatives, worksWith),
		headline: `${a.name}: ${a.tagline}`,
		about: a.about ?? "",
		facts,
		// Each with the page to link to: its own, or its site.
		worksWith: worksWith.map((b) => ({ ...b, href: appHref(b) })),
		alternatives: alternatives.map((b) => ({ ...b, href: appHref(b) })),
		posts: a.posts
			.map((p) => ({ slug: p, title: postTitle(p) }))
			.filter((p): p is { slug: string; title: string } => !!p.title),
		faq: faqFor(a, alternatives),
		// Alternatives pages for this app, or for the tools it replaces.
		compare: REPLACED_TOOLS.filter(
			(t) => t.slug === a.slug || a.replaces.some((r) => t.aliases.includes(r)),
		).map((t) => ({
			href: `/alternatives/${t.slug}`,
			label: `${t.name} alternatives`,
		})),
	};
}

// The closing section of the blog's list posts. Apps without a connector
// end on the line asking for one, with its two links.
export const CLOSING_TITLE = "See every cost in one place";
export const closingText = (a: App) =>
	a.connects
		? `Connect ${a.name} to OpenProfit and its ${kind(a) === "revenue" ? "sales land" : "bill lands"} in one place, next to the rest of your revenue and costs. You see what each product earns after its costs, every month.`
		: "Connect your stack to OpenProfit and every bill lands in one place, next to the revenue Stripe brings in. You see what each product earns after its costs, every month.";

export const CONNECTOR_REQUEST_URL =
	"https://github.com/lobbystack/openprofit/issues/new?template=connector.yml";

// The markdown version, for `Accept: text/markdown`.
export function appPageMarkdown(p: AppPage) {
	const a = p.app;
	const link = (b: App & { href: string }) =>
		`- [${b.name}](${b.href.startsWith("/") ? SITE_URL + b.href : b.href}): ${b.summary}`;
	return [
		`# ${p.headline}`,
		"",
		p.about,
		"",
		"| | |",
		"|---|---|",
		...p.facts.map((f) => `| ${f.label} | ${f.value} |`),
		"",
		`Website: ${a.url}`,
		...(p.compare.length
			? [
					"",
					`Compare: ${p.compare.map((c) => `[${c.label}](${SITE_URL}${c.href})`).join(", ")}`,
				]
			: []),
		...(p.worksWith.length
			? ["", "## Works with", "", ...p.worksWith.map(link)]
			: []),
		...(p.alternatives.length
			? ["", "## Alternatives", "", ...p.alternatives.map(link)]
			: []),
		...(p.posts.length
			? [
					"",
					`## Posts about ${a.name}`,
					"",
					...p.posts.map((x) => `- [${x.title}](${SITE_URL}/blog/${x.slug})`),
				]
			: []),
		"",
		"## Common questions",
		"",
		...p.faq.flatMap((f) => [`**${f.q}** ${f.a}`, ""]),
		`## ${CLOSING_TITLE}`,
		"",
		closingText(a) +
			(a.connects
				? ""
				: ` If one of your tools isn't on the [integrations list](${SITE_URL}/integrations) yet, [request it on GitHub](${CONNECTOR_REQUEST_URL}) and we'll add it.`),
	].join("\n");
}
