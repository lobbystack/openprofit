import { APP_BY_SLUG, hasPage } from "#/lib/apps";
// The /alternatives pages: one page per tool that at least three catalog apps
// replace (`replaces` in src/lib/apps.ts), with facts from the blog posts
// only. Tools with fewer than three are thin and get no page.
//
// Names that count as one tool (`aliases`): a tool's paid plans and parts,
// such as "Vercel Pro" for Vercel, "Supabase functions" for Supabase, and
// Word, Excel, PowerPoint and Publisher for Microsoft Office. Craft Apps is
// left off the Office page: it bundles WordCraft, GridCraft and DeckCraft,
// which the page lists one by one.
//
// When a post changes an app that replaces one of these tools, update the
// entry here too. Alternatives run most-covered first.

export type Alternative = {
	// Catalog slug.
	app: string;
	// The blog post that covers it as a replacement for this tool.
	post: string;
	// 2 to 3 sentences from that post.
	why: string;
};

export type ReplacedTool = {
	slug: string;
	name: string;
	// `replaces` entries in the catalog that mean this tool.
	aliases: string[];
	// The search phrase the page targets, from keyword research (Dec 2026).
	keyword: string;
	// Under 60 characters, search phrase first.
	title: string;
	// 150 to 160 characters.
	description: string;
	h1: string;
	// 40 to 60 words: which alternatives exist and what they cost.
	intro: string;
	// What the tool costs, only when a post states it.
	cost?: string;
	alternatives: Alternative[];
	faq: { q: string; a: string }[];
};

// Where an alternative's name links. App pages (/apps/<slug>) don't exist on
// this branch yet, so names link to the post that covers the app; point this
// at `/apps/${slug}` once they do.
export function appHref(slug: string, post: string) {
	const app = APP_BY_SLUG.get(slug);
	return app && hasPage(app) ? `/apps/${slug}` : `/blog/${post}`;
}

export const REPLACED_TOOLS: ReplacedTool[] = [
	{
		slug: "supabase",
		name: "Supabase",
		aliases: ["Supabase", "Supabase Pro", "Supabase functions"],
		keyword: "supabase alternatives",
		title: "Supabase alternatives: 7 options, with prices",
		description:
			"Supabase alternatives with prices: Postgres, Railway, Neon, SQLite, Cloudflare D1, SQLx and TanStack Start, compared with Supabase Pro at $25 a month.",
		h1: "7 Supabase alternatives, with prices",
		intro:
			"The Supabase alternatives below are Postgres, Railway, Neon, SQLite, TanStack Start, Cloudflare D1 and SQLx. Postgres, SQLite, SQLx and TanStack Start are free and open source. Railway's Hobby plan starts at $5 a month, Neon's Launch plan runs about $20, and D1 is free for 5 million rows read a day. Supabase Pro starts at $25 a month.",
		cost: "Supabase Pro starts at $25 a month and includes 8 GB of disk, 250 GB of egress and 100,000 monthly active users. The free plan caps the database at 500 MB and pauses a project after a week without activity.",
		alternatives: [
			{
				app: "postgres",
				post: "5-dollar-startup-stack",
				why: "Postgres is the open-source database OpenAI scaled to 800 million ChatGPT users. Run it on your own server next to your app and you skip the database bill. Dokploy creates it in a few clicks and backs it up on a schedule.",
			},
			{
				app: "railway",
				post: "saas-running-costs",
				why: "Railway deploys your app on every push to GitHub and runs Postgres in the same project, on the same bill. The Hobby plan starts at $5 a month. For a small app and its database, the post estimates $12 to $15 a month in usage.",
			},
			{
				app: "neon",
				post: "saas-running-costs",
				why: "Neon is hosted Postgres with scale to zero, so it takes over Supabase's database. The Launch plan costs about $20 a month with compute always on, and less when it scales to zero. Clerk can cover sign-in, free up to 50,000 monthly retained users.",
			},
			{
				app: "sqlite",
				post: "1gb-ram-startup-stack",
				why: "SQLite is the most used database in the world, and it's a file next to your app. You run no database server, so it adds no memory of its own. In the 1 GB stack, Litestream streams each change to S3 storage for backups.",
			},
			{
				app: "tanstack-start",
				post: "5-dollar-startup-stack",
				why: "TanStack Start replaces Supabase's functions. Its server functions run on your own server next to your pages, so you skip a separate backend and its bill. OpenProfit runs on it.",
			},
			{
				app: "cloudflare-d1",
				post: "cloudflare-free-tier-stack",
				why: "D1 is a SQL database built into Cloudflare Workers, next to your code, and you can restore it to any minute of the last 30 days. The free plan covers 5 million rows read a day and 500 MB per database. It has no sign-in, so pair it with Better Auth.",
			},
			{
				app: "sqlx",
				post: "rust-stack-657-mb-ram",
				why: "SQLx checks your SQL when you compile your Rust app, so a typo in a query never reaches production. In the 657 MB Rust stack it talks to SQLite, a single file next to your app.",
			},
		],
		faq: [
			{
				q: "What is the best free Supabase alternative?",
				a: "Postgres on your own server. It's free and open source, and with Better Auth for sign-in it covers the database and sign-in that most apps use Supabase for.",
			},
			{
				q: "Do you need Supabase if you self-host Postgres?",
				a: "You need Supabase only for its extras, like its dashboard and realtime features. Postgres on your server plus Better Auth covers the database and sign-in for free.",
			},
			{
				q: "How much does Supabase cost?",
				a: "The free plan caps the database at 500 MB and egress at 5 GB, and pauses a project after a week without activity. Pro starts at $25 a month with 8 GB of disk, 250 GB of egress and 100,000 monthly active users.",
			},
			{
				q: "Is Cloudflare D1 a good Supabase alternative?",
				a: "D1 is a SQL database built into Workers, with restores to any minute of the last 30 days. It doesn't bundle sign-in, so pair it with Better Auth.",
			},
		],
	},
	{
		slug: "vercel",
		name: "Vercel",
		aliases: ["Vercel", "Vercel Pro"],
		keyword: "vercel alternatives",
		title: "Vercel alternatives: 4 hosts, with prices",
		description:
			"Vercel alternatives with prices: Dokploy and Coolify on your own server, Railway from $5 a month and Cloudflare Workers, against Vercel Pro at $20 a month.",
		h1: "4 Vercel alternatives, with prices",
		intro:
			"The Vercel alternatives below are Railway, Dokploy, Cloudflare Workers and Coolify. Dokploy and Coolify are open source and free to self-host, so you pay only for the server. Railway's Hobby plan starts at $5 a month, and Workers are free for 100,000 requests a day. Vercel Pro starts at $20 a month before usage.",
		cost: 'Vercel Pro starts at $20 a month before usage. The Hobby plan is for "non-commercial, personal use only".',
		alternatives: [
			{
				app: "railway",
				post: "modern-web-app-stack",
				why: "Railway is hosting as easy as Vercel, and much cheaper once your project grows to thousands of users. It deploys from GitHub on every push, and your Postgres runs next to your app on the same bill. The Hobby plan starts at $5 a month.",
			},
			{
				app: "dokploy",
				post: "5-dollar-startup-stack",
				why: "Dokploy turns a server you rent into your own Vercel. It deploys each push from GitHub, sets up SSL, backs up your database and rolls back to an earlier release. It's free to self-host, and the post runs it on a $4.54-a-month OVH VPS.",
			},
			{
				app: "cloudflare-workers",
				post: "cloudflare-free-tier-stack",
				why: "Workers run your whole backend on Cloudflare's network, with no server to manage or patch. You deploy your full-stack app once and it runs worldwide. The free plan covers 100,000 requests a day, and paid plans start at $5 a month.",
			},
			{
				app: "coolify",
				post: "self-hosted-alternatives-to-paid-tools",
				why: "Coolify deploys apps, databases and 360+ one-click services to your own server on every git push, with SSL set up. It's free to self-host, so you pay for the server and Vercel drops off your bill.",
			},
		],
		faq: [
			{
				q: "What is a free alternative to Vercel?",
				a: "Coolify or Dokploy. Both are free to self-host, and both deploy each git push to your own server with SSL.",
			},
			{
				q: "Is Dokploy a good Vercel alternative?",
				a: "Dokploy gives you Vercel's main workflow on your own server: deploys on every GitHub push, preview deployments, SSL and rollbacks. You pay for the server and nothing per seat.",
			},
			{
				q: "Can you use Vercel's free plan for a paid app?",
				a: 'No. Vercel Hobby is for "non-commercial, personal use only". Once you charge for the app, you need Pro at $20 a month, or a host such as Railway, whose Hobby plan starts at $5.',
			},
			{
				q: "How much does a server for Dokploy cost?",
				a: "The OVH VPS-1 costs $4.54 a month and has 2 vCores, 4 GB of RAM and 40 GB of NVMe storage. It runs Dokploy, your app and Postgres on one machine.",
			},
		],
	},
	{
		slug: "clerk",
		name: "Clerk",
		aliases: ["Clerk", "Clerk Pro"],
		keyword: "clerk alternatives",
		title: "Clerk alternatives: 4 free, open-source auth libraries",
		description:
			"Clerk alternatives that keep users in your own database: Better Auth, axum_session_auth, axum-login and Goth. All four are free. Clerk Pro costs $25 a month.",
		h1: "4 free Clerk alternatives",
		intro:
			"The Clerk alternatives below are Better Auth for TypeScript, axum_session_auth and axum-login for Rust, and Goth for Go. All four are open source, and each keeps your users in your own database, so you never pay per user. Clerk is free up to 50,000 monthly retained users, then Pro costs $25 a month.",
		cost: "Clerk is free up to 50,000 monthly retained users. Past that, its Pro plan costs $25 a month, or $20 billed yearly.",
		alternatives: [
			{
				app: "better-auth",
				post: "5-dollar-startup-stack",
				why: "Better Auth is free, open-source auth that keeps your users in your own database, so you never pay per user. Passkeys, magic links and Google sign-in come built in.",
			},
			{
				app: "axum-session-auth",
				post: "rust-vibe-coding-stack",
				why: "axum_session_auth is the sign-in Dioxus's own docs use. It runs inside your Rust app and keeps users and sessions in your database.",
			},
			{
				app: "axum-login",
				post: "rust-stack-657-mb-ram",
				why: "axum-login handles sign-up, log-in and sessions for an Axum app. Your users and their sessions stay in your own SQLite file.",
			},
			{
				app: "goth",
				post: "go-stack-1gb-ram",
				why: "Goth adds sign-in with Google, GitHub, Apple and 60 more providers to your Go app. Your users stay in your own database.",
			},
		],
		faq: [
			{
				q: "What is the best free Clerk alternative?",
				a: "Better Auth, for a TypeScript app. It's free and open source, keeps your users in your own database, and comes with passkeys, magic links and Google sign-in.",
			},
			{
				q: "How much does Clerk cost?",
				a: "Clerk is free up to 50,000 monthly retained users. Past that, Pro costs $25 a month, or $20 billed yearly.",
			},
			{
				q: "Is there a Clerk alternative for Rust or Go?",
				a: "Yes. axum_session_auth and axum-login add sign-in to a Rust app, and Goth adds sign-in with Google, GitHub, Apple and 60 more providers to a Go app.",
			},
			{
				q: "Does Better Auth run on Cloudflare Workers?",
				a: "Yes. Cloudflare has no sign-in for your users, so the Cloudflare stack adds Better Auth, which runs on Workers and keeps users in your D1 database.",
			},
		],
	},
	{
		slug: "microsoft-office",
		name: "Microsoft Office",
		aliases: [
			"Microsoft Office",
			"Microsoft Word",
			"Microsoft Excel",
			"Microsoft PowerPoint",
			"Microsoft Publisher",
		],
		keyword: "microsoft office alternative",
		title: "Free Microsoft Office alternatives: 4 open-source apps",
		description:
			"Free Microsoft Office alternatives: WordCraft for Word, GridCraft for Excel, DeckCraft for PowerPoint and DesignCraft for Publisher. All four are open source.",
		h1: "4 free Microsoft Office alternatives",
		intro:
			"Four free Microsoft Office alternatives replace the apps most people use: WordCraft for Word, GridCraft for Excel, DeckCraft for PowerPoint and DesignCraft for Publisher. All four are open source and built in Rust, and they run on macOS, Windows, Linux and the web. They open your .docx, .xlsx and .pptx files, and they're still in development.",
		alternatives: [
			{
				app: "wordcraft",
				post: "microsoft-office-alternatives",
				why: "WordCraft gives you the ribbon, styles, track changes and citations you know from Word, and it opens and saves .docx. Typing stays instant in a 188-page document, where a re-layout takes about 1.4 milliseconds. It also exports PDF.",
			},
			{
				app: "gridcraft",
				post: "microsoft-office-alternatives",
				why: "GridCraft has over 500 functions, PivotTables and 17 chart types, and your .xlsx files open as they are. Only the cells you change recalculate, so big sheets stay fast. Dynamic arrays, LET and LAMBDA work too.",
			},
			{
				app: "deckcraft",
				post: "microsoft-office-alternatives",
				why: "DeckCraft brings slide masters, Morph transitions and a presenter view with your notes. It opens and saves .pptx, runs offline without a subscription, and exports slides as a PDF.",
			},
			{
				app: "designcraft",
				post: "microsoft-office-alternatives",
				why: "Microsoft retired Publisher in October. DesignCraft lays out flyers, newsletters and magazines, and exports print-ready PDFs with bleed and crop marks.",
			},
		],
		faq: [
			{
				q: "What is the best free alternative to Microsoft Office?",
				a: "ArtCraft's four apps are free and open source, and they cover Word, Excel, PowerPoint and Publisher. They are still in development, so test them on a copy of your files first.",
			},
			{
				q: "Can I open Word, Excel and PowerPoint files in them?",
				a: "Yes. WordCraft opens and saves .docx, GridCraft opens .xlsx files, and DeckCraft opens and saves .pptx.",
			},
			{
				q: "What replaces Microsoft Publisher?",
				a: "DesignCraft. It exports print-ready PDFs with bleed and crop marks.",
			},
		],
	},
	{
		slug: "express",
		name: "Express.js",
		aliases: ["Express"],
		keyword: "express js alternatives",
		title: "Express.js alternatives: Hono, Axum and Elysia",
		description:
			"Express.js alternatives tested on real stacks: Hono runs on Bun, Node or Cloudflare, Elysia served 118,000 requests a second, and Axum ran a backend on 6 MB.",
		h1: "3 Express.js alternatives",
		intro:
			"The Express.js alternatives below are Hono, Axum and Elysia, and all three are free and open source. Hono runs on Bun, Node or Cloudflare, Elysia is built for Bun, and Axum is a Rust framework. In one Bun test, Elysia served about 118,000 requests a second and Hono about 107,000.",
		alternatives: [
			{
				app: "hono",
				post: "1gb-ram-startup-stack",
				why: "Hono gives you a backend in a few lines of TypeScript. The tiny preset is under 14 kB, and the same code runs on Node or Cloudflare if you move later.",
			},
			{
				app: "axum",
				post: "rust-stack-657-mb-ram",
				why: "Axum is the Rust web framework from the team behind Tokio. In the 657 MB Rust stack, the whole backend, sign-in included, ran on 6 MB of memory.",
			},
			{
				app: "elysia",
				post: "hono-vs-elysia",
				why: "Elysia is built for Bun. It served about 118,000 requests a second in a side-by-side test, about 10% more than Hono, and used 40 MB of memory at idle.",
			},
		],
		faq: [
			{
				q: "Is Elysia faster than Hono?",
				a: "In the post's test, yes. Elysia served about 118,000 requests a second against Hono's 107,000, about 10% more. Both ran the same Bun app with Better Auth and SQLite, averaged over 3 runs.",
			},
			{
				q: "Which uses less memory, Hono or Elysia?",
				a: "Hono. It used 34 MB at idle and 40 MB at its peak under load, against 40 MB and 47 MB for Elysia.",
			},
			{
				q: "Can Hono run on Node?",
				a: "Yes. The same Hono code runs on Bun, Node or Cloudflare, so you can change hosts later without a rewrite.",
			},
		],
	},
	{
		slug: "google-analytics",
		name: "Google Analytics",
		aliases: ["Google Analytics"],
		keyword: "google analytics alternatives",
		title: "Google Analytics alternatives: 3 open-source options",
		description:
			"Google Analytics alternatives you can self-host: Umami sets no cookies, Plausible needs no cookie banner, and PostHog is free up to 1 million events a month.",
		h1: "3 open-source Google Analytics alternatives",
		intro:
			"The Google Analytics alternatives below are Umami, PostHog and Plausible. All three are open source and you can self-host them. Umami sets no cookies, and Plausible works with no cookie banner. PostHog is free up to 1 million events a month, and it adds session replay and error tracking.",
		alternatives: [
			{
				app: "umami",
				post: "1gb-ram-startup-stack",
				why: "Umami shows where your visitors come from and which pages turn them into customers. It sets no cookies and collects no personal data. Self-hosted, it used 140 MB of memory at idle.",
			},
			{
				app: "posthog",
				post: "5-dollar-startup-stack",
				why: "PostHog gives you web analytics, product analytics, error tracking and session replay in one tool. It's free for 1 million events and 100,000 exceptions a month.",
			},
			{
				app: "plausible",
				post: "startup-stack-4gb-ram",
				why: "Plausible shows where your visitors come from, ChatGPT and Claude included, with no cookie banner. You can run it yourself, but its ClickHouse database takes 1.3 GB of memory.",
			},
		],
		faq: [
			{
				q: "Which Google Analytics alternative uses the least memory?",
				a: "Umami. It used 140 MB at idle in the 1 GB stack, while Plausible's ClickHouse database takes 1.3 GB.",
			},
			{
				q: "Is PostHog free?",
				a: "97% of PostHog's users pay $0. It's free for 1 million events and 100,000 exceptions a month.",
			},
			{
				q: "Do these alternatives need a cookie banner?",
				a: "Umami sets no cookies and collects no personal data, and Plausible runs with no cookie banner.",
			},
		],
	},
	{
		slug: "zapier",
		name: "Zapier",
		aliases: ["Zapier"],
		keyword: "zapier alternatives",
		title: "Zapier alternatives: 3 options, with prices",
		description:
			"Zapier alternatives with prices: n8n and Activepieces are free to self-host, and Gumloop builds AI agents from plain words for $37 a month after a free trial.",
		h1: "3 Zapier alternatives, with prices",
		intro:
			"The Zapier alternatives below are n8n, Activepieces and Gumloop. n8n and Activepieces are free to self-host. Gumloop builds an AI agent from a chore you describe in plain words, and Pro costs $37 a month after a 14-day free trial. Zapier's paid plans start at $19.99 a month for 750 tasks.",
		cost: "Zapier's free plan covers 100 tasks a month, and its paid plans start at $19.99 a month for 750 tasks.",
		alternatives: [
			{
				app: "gumloop",
				post: "best-ai-tools-small-business-autopilot",
				why: "Gumloop builds the AI agent for a chore when you describe the chore in plain words. The agent runs inside the apps you already use. Pro costs $37 a month after a 14-day free trial.",
			},
			{
				app: "n8n",
				post: "self-hosted-alternatives-to-paid-tools",
				why: "n8n builds automations and AI agents on a visual canvas, connected to Stripe, Slack and 1,500 more services. The community edition is free to self-host, so you never pay per task. Plan on about 420 MB of RAM for it.",
			},
			{
				app: "activepieces",
				post: "agency-software-open-source",
				why: "Activepieces automates client busywork, from new lead alerts to follow-up emails, across more than 770 apps. Every piece is MIT-licensed, and you can host it yourself for free.",
			},
		],
		faq: [
			{
				q: "What is a free alternative to Zapier?",
				a: "n8n or Activepieces. Both are free to self-host, so you never pay per task.",
			},
			{
				q: "Can I build automations without wiring steps together?",
				a: "Gumloop builds the AI agent when you describe the chore in plain words. Pro costs $37 a month after a 14-day free trial.",
			},
			{
				q: "How much does Zapier cost?",
				a: "Zapier's free plan covers 100 tasks a month. Paid plans start at $19.99 a month for 750 tasks.",
			},
		],
	},
	{
		slug: "quickbooks",
		name: "QuickBooks",
		aliases: ["QuickBooks"],
		keyword: "quickbooks alternatives",
		title: "QuickBooks alternatives: 3 options, with prices",
		description:
			"QuickBooks alternatives with prices: Wave is free, Bigcapital is free when you host it yourself, and Digits is accounting built on AI with a 30-day free trial.",
		h1: "3 QuickBooks alternatives, with prices",
		intro:
			"The QuickBooks alternatives below are Wave, Bigcapital and Digits. Wave has a free plan with unlimited invoices and estimates, and Bigcapital is free when you host it yourself. Digits is accounting built on AI, with a 30-day free trial. QuickBooks' Simple Start plan costs $38 a month.",
		cost: "QuickBooks' Simple Start plan costs $38 a month.",
		alternatives: [
			{
				app: "digits",
				post: "best-ai-tools-small-business-autopilot",
				why: "Digits is accounting built on AI from day one. One customer on its site says bookkeeping that took four hours a day now takes 15 to 20 minutes. You can try it free for 30 days.",
			},
			{
				app: "wave",
				post: "business-stack-clickup-wave-rippling",
				why: "Wave is accounting like QuickBooks on a free plan. You send unlimited invoices and estimates and track income and expenses, so you're ready at tax time.",
			},
			{
				app: "bigcapital",
				post: "free-microsoft-office-quickbooks-wordpress-alternatives",
				why: "Bigcapital handles your bookkeeping and reports, and it's free when you host it yourself.",
			},
		],
		faq: [
			{
				q: "What is a free alternative to QuickBooks?",
				a: "Wave has a free plan with unlimited invoices and estimates. Bigcapital is free when you host it yourself.",
			},
			{
				q: "Is there an AI alternative to QuickBooks?",
				a: "Digits is accounting built on AI from day one, with a 30-day free trial.",
			},
			{
				q: "How much does QuickBooks cost?",
				a: "QuickBooks' Simple Start plan costs $38 a month.",
			},
		],
	},
	{
		slug: "1password",
		name: "1Password",
		aliases: ["1Password"],
		keyword: "1password alternatives",
		title: "1Password alternatives: 3 free options",
		description:
			"1Password alternatives with prices: Bitwarden is free for unlimited devices, Vaultwarden is free on your own server, and KeePassXC keeps your passwords in one file you own.",
		h1: "3 free 1Password alternatives",
		intro:
			"The 1Password alternatives below are Bitwarden, Vaultwarden and KeePassXC. Bitwarden stores unlimited passwords on unlimited devices for free. Vaultwarden is a free Bitwarden-compatible server you host yourself. KeePassXC keeps your passwords in one encrypted file with no cloud. 1Password's Individual plan lists at $3.99 a month, or $2.99 billed yearly.",
		cost: "1Password's Individual plan lists at $3.99 a month, or $2.99 a month billed yearly.",
		alternatives: [
			{
				app: "bitwarden",
				post: "free-calendly-docusign-typeform-alternatives",
				why: "Bitwarden stores unlimited passwords on unlimited devices for free, with a web vault, browser extension, desktop app and CLI. Premium adds a built-in authenticator for $1.65 a month.",
			},
			{
				app: "vaultwarden",
				post: "replace-6-subscriptions-self-hosted-apps",
				why: "Vaultwarden keeps every password for you and your family in one vault, with shared folders, on a server you own. The official Bitwarden apps and browser extensions work with it, and it's free.",
			},
			{
				app: "keepassxc",
				post: "free-offline-apps-keep-data-on-your-computer",
				why: "KeePassXC keeps your passwords in one encrypted file that you own, with no cloud, no ads and no subscription. France's national cybersecurity agency, ANSSI, gave it a security visa.",
			},
		],
		faq: [
			{
				q: "What is a free alternative to 1Password?",
				a: "Bitwarden stores unlimited passwords on unlimited devices for free. KeePassXC is free too and keeps your passwords in one encrypted file on your computer.",
			},
			{
				q: "Can I host my own password manager?",
				a: "Yes. Vaultwarden is a free Bitwarden-compatible server you run on your own machine.",
			},
			{
				q: "How much does 1Password cost?",
				a: "1Password's Individual plan lists at $3.99 a month, or $2.99 a month billed yearly.",
			},
		],
	},
	{
		slug: "notion",
		name: "Notion",
		aliases: ["Notion"],
		keyword: "notion alternative",
		title: "Notion alternative: 3 free and open-source picks",
		description:
			"A free Notion alternative for your notes and docs: noura.app, AFFiNE and Docmost, all open source, compared with Notion's Plus plan at $10 a seat a month.",
		h1: "3 free Notion alternatives",
		intro:
			"The Notion alternatives below are noura.app, AFFiNE and Docmost, and all three are open source. noura.app keeps notes, tasks and a calendar as plain files on your computer, AFFiNE adds whiteboards with a free plan for up to 3 members, and Docmost is a team wiki you host yourself. Notion's Plus plan costs $10 a seat a month.",
		cost: "Notion's Plus plan costs $10 a seat a month, billed yearly, and Business costs $20 a seat, which full Notion AI and AI meeting notes need.",
		alternatives: [
			{
				app: "noura",
				post: "free-notion-and-obsidian-alternative",
				why: "noura.app starts from a folder instead of nested pages, and every note, task and project is a plain file, so there is nothing to export. Tasks, projects, a calendar and meeting transcription are built in, and the app is free and MIT open source.",
			},
			{
				app: "affine",
				post: "free-photoshop-premiere-notion-alternatives",
				why: "AFFiNE puts docs, whiteboards and databases in one open-source workspace, and your notes stay on your device. The free plan syncs 10 GB to the cloud for up to 3 members.",
			},
			{
				app: "docmost",
				post: "replace-6-subscriptions-self-hosted-apps",
				why: "Docmost is a shared wiki your team edits together in real time, with Excalidraw and Draw.io built in. It imports your pages from Notion, and it's free when you host it yourself.",
			},
		],
		faq: [
			{
				q: "What is the best free Notion alternative?",
				a: "noura.app, AFFiNE and Docmost are all free and open source. noura.app suits notes, tasks and a calendar in plain files on your computer, AFFiNE suits docs with whiteboards, and Docmost suits a team wiki you host.",
			},
			{
				q: "Is there an open-source Notion alternative?",
				a: "Yes. noura.app is MIT licensed, AFFiNE's editor is open source, and Docmost is open source and self-hosted.",
			},
			{
				q: "How much does Notion cost?",
				a: "Notion is free for personal use. Plus costs $10 a seat a month and Business $20 a seat, billed yearly.",
			},
		],
	},
];

export const REPLACED_TOOL_BY_SLUG = new Map(
	REPLACED_TOOLS.map((t) => [t.slug, t]),
);
