// Copy for the fixed category pages at /apps/category/<id>: the search term
// each one targets (picked with keyword volumes, December 2026), its intro
// and its common questions. Facts come from the catalog (src/lib/apps.ts)
// and the blog posts only; the counts in each intro are read from the
// catalog, so they follow it.

import { CATEGORY_PAGE_IDS } from "./app-category-pages";
import {
	APP_BY_SLUG,
	APPS,
	type App,
	CATEGORIES,
	type CategoryId,
	GROUPS,
} from "./apps";

type Stats = { n: number; openSource: number; selfHostable: number };

type Copy = {
	// <title>, search term first, under about 60 characters.
	title: string;
	h1: string;
	// 150 to 160 characters.
	description: string;
	intro: (s: Stats) => string;
	faq: { q: string; a: string }[];
};

// "all 9", "none", "4 of the 9".
const share = (k: number, n: number) =>
	k === n ? `all ${n}` : k === 0 ? "none" : `${k}`;

const COPY: Record<CategoryId, Copy> = {
	frameworks: {
		title: "Next.js alternatives and open-source web frameworks",
		h1: "Next.js alternatives and other web frameworks",
		description:
			"Next.js alternatives and other open-source web frameworks and runtimes: SvelteKit, TanStack Start, Hono, Bun, Go and Axum, with what each one replaces.",
		intro: (s) =>
			`Compare ${s.n} frameworks and runtimes, ${share(s.openSource, s.n)} of them open source. SvelteKit and TanStack Start replace Next.js for full-stack apps. Hono, Elysia and Axum replace Express, and Bun and Go replace Node.js.`,
		faq: [
			{
				q: "What is the best alternative to Next.js?",
				a: "SvelteKit and TanStack Start both replace Next.js. SvelteKit puts pages, forms and API routes in one Svelte app. TanStack Start keeps React and puts server functions next to your pages, with type-safe routing and streaming.",
			},
			{
				q: "Which backend framework uses the least memory?",
				a: "Axum, the Rust framework from the Tokio team, runs a whole backend on 6 MB of memory. Go compiles your backend to one small file that idles at about 14 MB.",
			},
			{
				q: "What can replace Express?",
				a: "Hono runs a TypeScript backend on Bun, Node or Cloudflare. Elysia, a Bun framework, served the most requests per second in a side-by-side test with Hono. In Rust, Axum fills the same role.",
			},
		],
	},
	hosting: {
		title: "Hosting and deploy tools, from Dokploy to Railway",
		h1: "Hosting and deploy tools",
		description:
			"Hosting and deploy tools for your app: Dokploy and Coolify on your own server, Railway from $5 a month, and Cloudflare Workers, free for 100,000 requests a day.",
		intro: (s) =>
			`Compare ${s.n} hosting and deploy tools, ${share(s.openSource, s.n)} of them open source. Dokploy and Coolify turn your own server into a Vercel and cost nothing to self-host. Railway's Hobby plan starts at $5 a month, and Vercel Pro starts at $20.`,
		faq: [
			{
				q: "What is the best self-hosted alternative to Vercel?",
				a: "Dokploy and Coolify both deploy each push from GitHub to your own server, and both are free to self-host. Dokploy sets up SSL and backs up your database. Coolify adds 360+ one-click services.",
			},
			{
				q: "Can I use Vercel's free plan for a business?",
				a: "Vercel's Hobby plan is for non-commercial use only. A commercial app needs Pro, which starts at $20 a month.",
			},
			{
				q: "How much does Cloudflare Workers cost?",
				a: "Workers is free for 100,000 requests a day, then starts at $5 a month. Cloudflare Queues is free for 10,000 operations a day, and Workflows runs on the free plan.",
			},
		],
	},
	databases: {
		title: "Databases and storage: Postgres, SQLite, Neon and D1",
		h1: "Databases and storage",
		description:
			"Databases and storage for your app: Postgres and SQLite on your own server, Neon, Cloudflare D1 and R2, Valkey for caching, and PocketBase as a backend.",
		intro: (s) =>
			`Compare ${s.n} databases and storage tools. ${s.openSource} are open source, and you can run ${s.selfHostable} of them on your own server. Postgres next to your app replaces Supabase for free. Supabase Pro starts at $25 a month, and Neon's Launch plan costs about $20 with compute always on.`,
		faq: [
			{
				q: "What is the best free alternative to Supabase?",
				a: "Postgres on your own server, next to your app, costs nothing beyond the server. Add Better Auth and you have the database and sign-in for free. PocketBase packs a realtime database, sign-in, file storage and an admin panel into one file.",
			},
			{
				q: "Does Supabase's free plan pause projects?",
				a: "Yes. The free plan pauses a project after a week without activity. Pro starts at $25 a month.",
			},
			{
				q: "What can replace Redis?",
				a: "Valkey is the Linux Foundation's open-source Redis. It caches slow queries and runs job queues in about 30 MB. On Cloudflare, Workers KV caches API responses and is free for 100,000 reads a day.",
			},
		],
	},
	auth: {
		title: "Open-source authentication and Clerk alternatives",
		h1: "Open-source authentication and Clerk alternatives",
		description:
			"Open-source authentication that keeps users in your own database: Better Auth for TypeScript, Goth for Go, axum-login for Rust, and Turnstile for bots.",
		intro: (s) =>
			`Compare ${s.n} sign-in and security tools, ${share(s.openSource, s.n)} of them open source. Better Auth, Goth, axum-login and axum_session_auth replace Clerk and keep your users in your own database. Cloudflare Turnstile keeps bots off your signup form for free, with unlimited challenges.`,
		faq: [
			{
				q: "What is the best free alternative to Clerk?",
				a: "In TypeScript, Better Auth is free and open source and keeps users in your own database, with passkeys, magic links and Google sign-in built in. Go apps can use Goth, and Axum apps can use axum-login.",
			},
			{
				q: "How do I add Google and GitHub sign-in to a Go app?",
				a: "Goth adds sign-in with Google, GitHub, Apple and 60 more providers to a Go app, and you keep the users in your own database.",
			},
			{
				q: "How do I keep bots off my signup form?",
				a: "Cloudflare Turnstile blocks bots without making people solve a puzzle. It replaces reCAPTCHA and is free with unlimited challenges.",
			},
		],
	},
	email: {
		title: "Mailchimp and SendGrid alternatives",
		h1: "Mailchimp and SendGrid alternatives",
		description:
			"Mailchimp and SendGrid alternatives: Resend, free for 3,000 emails a month, and Listmonk, an open-source newsletter app where you pay only your email provider.",
		intro: (s) =>
			`Compare ${s.n} email tools. Resend sends email from your app with one API call and is free up to 3,000 emails a month, in place of SendGrid. Listmonk sends your newsletter to any number of subscribers from one small binary, and you pay only your email provider.`,
		faq: [
			{
				q: "What is a free alternative to Mailchimp?",
				a: "Listmonk is open source and runs on your own server. It sends your newsletter to any number of subscribers, and you pay only your email provider.",
			},
			{
				q: "What can replace SendGrid?",
				a: "Resend sends email from your app with one API call once you connect your domain. It's free up to 3,000 emails a month.",
			},
			{
				q: "Is there an open-source alternative to Superhuman?",
				a: "Zero is an open-source email app where you chat with your inbox and AI labels the rest. Its free plan covers one inbox.",
			},
		],
	},
	analytics: {
		title: "Google Analytics alternatives and self-hosted monitoring",
		h1: "Google Analytics alternatives and monitoring tools",
		description:
			"Google Analytics alternatives and self-hosted monitoring: Umami, Plausible and PostHog for analytics, GlitchTip for errors, Uptime Kuma for uptime and Beszel.",
		intro: (s) =>
			`Compare ${s.n} analytics and monitoring tools, and you can run ${s.selfHostable} of them on your own server. Umami and Plausible replace Google Analytics. Umami sets no cookies, and Plausible needs no cookie banner. GlitchTip replaces Sentry, and PostHog is free up to 1 million events a month.`,
		faq: [
			{
				q: "What is the best open-source alternative to Google Analytics?",
				a: "Umami and Plausible both show where your visitors come from and run on your own server. Umami collects no personal data. Plausible counts visitors from ChatGPT and Claude too.",
			},
			{
				q: "What is a free alternative to Sentry?",
				a: "GlitchTip works with Sentry's SDKs, so you keep your code and drop the bill. PostHog also tracks errors, next to funnels and session replays, and is free up to 1 million events a month.",
			},
			{
				q: "What can replace Datadog on a small server?",
				a: "Beszel shows CPU, memory and disk for your server and each Docker container, with alerts, in about 56 MB. Netdata shows the same figures live, updated every second.",
			},
		],
	},
	payments: {
		title: "Stripe alternatives and merchants of record",
		h1: "Stripe alternatives and merchants of record",
		description:
			"Stripe alternatives for selling software: Polar, Paddle and Lemon Squeezy as merchants of record for sales tax and VAT, next to Stripe's 2.9% + 30¢ a sale.",
		intro: (s) =>
			`Compare ${s.n} ways to take payments. Stripe charges 2.9% + 30¢ a sale with no setup or monthly fees. Polar and Paddle act as merchants of record and take care of sales tax and VAT for you, and Paddle charges 5% + 50¢ a sale.`,
		faq: [
			{
				q: "What does a merchant of record do?",
				a: "It sells your product on your behalf and takes on the tax side. Polar collects sales tax and VAT and handles refunds and chargebacks. Paddle files sales tax and VAT in each country.",
			},
			{
				q: "Is Paddle more expensive than Stripe?",
				a: "Paddle charges 5% + 50¢ a sale, with international cards and PayPal included in its fee, and files your sales tax. Stripe charges 2.9% + 30¢. On a $100 sale that's $5.50 with Paddle and $3.20 with Stripe.",
			},
			{
				q: "What is happening to Lemon Squeezy?",
				a: "Stripe bought Lemon Squeezy in 2024 and plans to move it to Stripe Managed Payments.",
			},
		],
	},
	ai: {
		title: "Open-source AI tools, models and APIs",
		h1: "Open-source AI tools, models and APIs",
		description:
			"Open-source AI tools, models and APIs: Ollama for local models, LobeHub for every chat model in one app, the AI SDK for agents, Claude and Workers AI.",
		intro: (s) =>
			`Compare ${s.n} AI models and apps, ${share(s.openSource, s.n)} of them open source. Ollama runs open models like Qwen, Gemma and DeepSeek on your own computer with one command. Claude has a free plan and Pro at $20 a month, and Workers AI runs 50+ open-source models with a free daily allowance.`,
		faq: [
			{
				q: "How do I run AI models on my own computer?",
				a: "Ollama runs open models like Qwen, Gemma and DeepSeek on your own computer with one command. It's open source.",
			},
			{
				q: "Can I use ChatGPT, Claude and Gemini in one app?",
				a: "LobeHub chats with OpenAI, Claude, Gemini and local Ollama models in one open-source app, and adds agents to team chats.",
			},
			{
				q: "How do I build an AI agent in TypeScript?",
				a: "The AI SDK is free and open source. You give an agent tools in TypeScript, like a receptionist that books, cancels and transfers calls.",
			},
		],
	},
	"coding-agents": {
		title: "AI coding agents and the tools around them",
		h1: "AI coding agents and the tools around them",
		description:
			"AI coding agents compared: Claude Code, Codex, OpenCode and Goose, plus CodeRabbit to review their pull requests and Context7 to feed them current docs.",
		intro: (s) =>
			`Compare ${s.n} coding agents and agent tools, ${share(s.openSource, s.n)} of them open source. Claude Code, Codex, OpenCode and Goose read your repo and write the code. CodeRabbit reviews each pull request your agent opens, and Context7 feeds it the current docs for any library.`,
		faq: [
			{
				q: "What is an open-source alternative to Claude Code?",
				a: "OpenCode is an open-source coding agent with free models to start, and you can add your own key for Claude, GPT or Gemini. Goose uses your Claude, ChatGPT or Gemini plan or a local model.",
			},
			{
				q: "Is Codex free?",
				a: "Codex comes with your ChatGPT plan. OpenAI wrote it in Rust and released it as open source, for your terminal and VS Code.",
			},
			{
				q: "How do I stop my coding agent from using old APIs?",
				a: "Context7 feeds your agent the current docs for any library, so it stops writing code for last year's API.",
			},
		],
	},
	"dev-tools": {
		title: "Open-source developer tools and editors",
		h1: "Open-source developer tools",
		description:
			"Open-source developer tools: Bruno in place of Postman, Zed in place of VS Code, uv in place of pip and Polars in place of pandas, plus GitHub's free plan.",
		intro: (s) =>
			`Compare ${s.n} developer tools, ${share(s.openSource, s.n)} of them open source. Bruno replaces Postman and keeps your requests as plain files in your repo. Zed replaces VS Code, and uv installs Python packages 10 to 100 times faster than pip.`,
		faq: [
			{
				q: "What is a good alternative to Postman?",
				a: "Bruno is an open-source API client that keeps your requests as plain files in your repo, so they live in git next to your code.",
			},
			{
				q: "What is a fast alternative to VS Code?",
				a: "Zed is an open-source code editor from the makers of Atom. It has AI agents you can turn off.",
			},
			{
				q: "What does GitHub's free plan include?",
				a: "Unlimited private repos and 2,000 GitHub Actions minutes a month, enough to hold your code and run your CI.",
			},
		],
	},
	voice: {
		title: "AI voice agent platforms and phone carriers",
		h1: "AI voice agent platforms and phone carriers",
		description:
			"AI voice agent platforms by price per minute: Vapi, Retell, open-source Dograh and LiveKit, OpenAI's GPT-Live at 5¢ a minute, and Twilio for the phone line.",
		intro: (s) =>
			`Compare ${s.n} voice and phone tools. Vapi costs about 8 to 13¢ a minute with AI models included, and Retell costs 7 to 31¢ a minute. Dograh and LiveKit are open source, and with Dograh you pay only for the phone line and the AI models.`,
		faq: [
			{
				q: "What is an open-source alternative to Vapi?",
				a: "Dograh replaces Vapi and Retell with a visual call-flow builder on your own server. LiveKit's open-source Agents framework lets you write a voice agent in Python or Node.js and take calls over SIP.",
			},
			{
				q: "How much does an AI voice agent cost per minute?",
				a: "If you build your own, about 6¢ a minute: 5¢ for OpenAI's GPT-Live, 0.72¢ for a Twilio SIP trunk and 0.06¢ for a GPT-6 Luna backend. Vapi costs about 8 to 13¢ a minute with models included, and Retell 7 to 31¢.",
			},
			{
				q: "How do phone calls reach an AI voice model?",
				a: "A carrier like Twilio gives you the phone number and a SIP trunk that carries each call straight to the voice model, at 0.72¢ a minute on the trunk.",
			},
		],
	},
	home: {
		title: "Homelab apps: self-hosted apps for your home",
		h1: "Homelab apps for your home server",
		description:
			"Homelab apps for your home server: Immich in place of Google Photos, Jellyfin in place of Plex, Home Assistant, Pi-hole and Actual Budget, all open source.",
		intro: (s) =>
			`Compare ${s.n} apps for your home server, ${share(s.openSource, s.n)} of them open source and ${share(s.selfHostable, s.n)} self-hostable. Immich backs up your phone's photos in place of Google Photos, and Jellyfin streams the movies you own in place of Plex. Home Assistant runs your lights, locks and cameras from over 1,000 brands.`,
		faq: [
			{
				q: "What is a self-hosted alternative to Google Photos?",
				a: "Immich backs up your phone's photos to your own server and finds them by face or by what's in them. It's free and open source.",
			},
			{
				q: "Can I replace Plex and Spotify with my own server?",
				a: "Jellyfin streams the movies and shows you own to your TV, Roku, Fire TV or phone. Navidrome streams the music you own and runs on a Raspberry Pi. Seerr lets friends and family request what to add.",
			},
			{
				q: "How do I block ads on every device at home?",
				a: "Pi-hole blocks ads for every device on your Wi-Fi, smart TV and phone apps included. It's free.",
			},
		],
	},
	privacy: {
		title: "Privacy apps and 1Password alternatives",
		h1: "Privacy apps and 1Password alternatives",
		description:
			"Open-source privacy apps: Bitwarden and Vaultwarden in place of 1Password, RustDesk in place of TeamViewer, Signal for chat, Jitsi Meet and Tailscale.",
		intro: (s) =>
			`Compare ${s.n} privacy, messaging and remote-access apps, ${share(s.openSource, s.n)} of them open source. Bitwarden stores unlimited passwords on unlimited devices for free, and Vaultwarden runs a Bitwarden-compatible server on your own machine. RustDesk replaces TeamViewer and AnyDesk for free.`,
		faq: [
			{
				q: "What is the best free alternative to 1Password?",
				a: "Bitwarden gives you unlimited passwords on unlimited devices for free, and Premium costs $1.65 a month. Vaultwarden is a Bitwarden-compatible server you host yourself, and it works with the official Bitwarden apps.",
			},
			{
				q: "Is there a free alternative to TeamViewer?",
				a: "RustDesk controls any computer remotely for free, through your own server if you run one. It replaces TeamViewer and AnyDesk.",
			},
			{
				q: "How can I start a video call without an account?",
				a: "Jitsi Meet starts a video call in your browser with no account and no download, and you can run it on your own server.",
			},
		],
	},
	office: {
		title: "Notion alternatives and free office apps",
		h1: "Notion alternatives and free office apps",
		description:
			"Notion alternatives and free office apps: AFFiNE and Docmost in place of Notion, WordCraft, GridCraft and DeckCraft for Office files, and Stirling PDF.",
		intro: (s) =>
			`Compare ${s.n} apps for docs, notes and office work, ${share(s.openSource, s.n)} of them open source. WordCraft, GridCraft and DeckCraft open your Word, Excel and PowerPoint files for free. AFFiNE and Docmost replace Notion, and Stirling PDF gives you 60+ PDF tools in place of Adobe Acrobat.`,
		faq: [
			{
				q: "What is a free alternative to Microsoft Office?",
				a: "The Craft apps are free and open source: WordCraft opens and saves .docx, GridCraft opens .xlsx with 500+ functions and PivotTables, and DeckCraft opens and saves .pptx. DesignCraft replaces Publisher.",
			},
			{
				q: "What is an open-source alternative to Notion?",
				a: "AFFiNE puts docs, whiteboards and databases in one workspace, free for up to 3 members. Docmost is a team wiki you host yourself, with live editing and Excalidraw and Draw.io built in.",
			},
			{
				q: "What can replace Evernote?",
				a: "Joplin syncs free notes and to-dos on every device with end-to-end encryption. Notesnook encrypts notes on your device before they sync, unlimited on the free plan.",
			},
		],
	},
	design: {
		title: "Free video editors and Photoshop alternatives",
		h1: "Free video editors and Photoshop alternatives",
		description:
			"Free video editors and Photoshop alternatives: FilmCraft in place of Premiere Pro, OpenCut in your browser, PhotoCraft for PSD files and Cap for Loom.",
		intro: (s) =>
			`Compare ${s.n} design and video apps, ${share(s.openSource, s.n)} of them open source. FilmCraft cuts and color-grades video in place of Premiere Pro, and OpenCut edits video in your browser in place of CapCut. PhotoCraft opens and saves layered PSD files, and Cap replaces Loom for free.`,
		faq: [
			{
				q: "What is a free alternative to Photoshop?",
				a: "PhotoCraft edits photos with layers, masks and familiar shortcuts, and opens and saves layered PSD files. It's open source.",
			},
			{
				q: "Is there a free alternative to Premiere Pro?",
				a: "FilmCraft cuts, color-grades and mixes video on a pro timeline, with about 55 effects and 30 transitions. OpenCut is a free editor that runs in your browser and keeps your footage private.",
			},
			{
				q: "What can replace Loom?",
				a: "Cap records your screen, edits the recording and gives you a link to share. It's free and open source, and you can host it yourself.",
			},
		],
	},
	"small-business": {
		title: "Small business software and QuickBooks alternatives",
		h1: "Small business software",
		description:
			"Small business software with prices: Wave and Bigcapital in place of QuickBooks, Square and Mercury at $0 a month, Cal.com for bookings and Gusto for payroll.",
		intro: (s) =>
			`Compare ${s.n} tools for running a small business, ${share(s.openSource, s.n)} of them open source. QuickBooks Simple Start costs $38 a month. Wave has a free plan, and Bigcapital is free when you host it yourself. Square and Mercury cost $0 a month.`,
		faq: [
			{
				q: "What is a free alternative to QuickBooks?",
				a: "Wave gives you accounting with unlimited invoices and estimates on a free plan. Bigcapital does bookkeeping and reports and is free when you host it yourself.",
			},
			{
				q: "How much does payroll software cost?",
				a: "Gusto costs $49 a month plus $6 a person and files the payroll taxes and new-hire paperwork. For schedules and clock-ins alone, Homebase is free for up to 10 employees.",
			},
			{
				q: "What is a free alternative to Calendly?",
				a: "Cal.com lets clients book you without the back-and-forth, and takes Stripe or PayPal payments on the free plan. It's open source and you can host it yourself.",
			},
		],
	},
	agencies: {
		title: "Agency tools: Zapier, DocuSign and HubSpot alternatives",
		h1: "Open-source tools for agencies",
		description:
			"Open-source agency tools: n8n and Activepieces in place of Zapier, Twenty in place of HubSpot, Documenso in place of DocuSign, and Postiz for social posts.",
		intro: (s) =>
			`Compare ${s.n} tools for running an agency, ${share(s.openSource, s.n)} of them open source, and you can host ${s.selfHostable} yourself. n8n and Activepieces replace Zapier, Twenty replaces HubSpot and Salesforce, and Documenso replaces DocuSign. Twenty costs $9 a user a month on its cloud.`,
		faq: [
			{
				q: "What is a free alternative to Zapier?",
				a: "n8n builds automations and AI agents on a visual canvas, connected to hundreds of apps, and is free to self-host. Activepieces connects 770+ apps, with every piece under the MIT license.",
			},
			{
				q: "Is there a free alternative to DocuSign?",
				a: "Documenso gets contracts signed with no limit when you host it yourself. On its cloud, 5 documents a month are free.",
			},
			{
				q: "What is an open-source alternative to HubSpot?",
				a: "Twenty is a CRM for leads and deals. It's free when you host it yourself and costs $9 a user a month on its cloud.",
			},
		],
	},
	contractors: {
		title: "Apps for contractors: photos, estimates and hours",
		h1: "Apps for contractors",
		description:
			"Apps for contractors: CompanyCam for job photos, Hover to measure a house from a phone scan, JobTread for estimates, and Workyard for GPS time tracking.",
		intro: (s) =>
			`Compare ${s.n} apps for contractors. CompanyCam files every job photo in its project, and Hover turns a phone scan of a house into a 3D model you can measure. JobTread keeps a job's estimates, contracts and invoices in one app, and Workyard tracks your crew's hours by GPS.`,
		faq: [
			{
				q: "How do contractors keep track of job photos?",
				a: "CompanyCam files every job photo in its project and sends customers a timeline or an AI-written report.",
			},
			{
				q: "Can I measure a house from my phone?",
				a: "Hover turns a phone scan of a house into a 3D model you can measure and estimate from.",
			},
			{
				q: "How do I track crew hours across job sites?",
				a: "Workyard tracks time by GPS, shows who is on which job, and sends the hours to payroll.",
			},
		],
	},
	"ai-receptionists": {
		title: "AI receptionists for small business: prices compared",
		h1: "AI receptionists for small business",
		description:
			"AI receptionists for small business compared by price: Reception.ai from $29 a month, Rosie, Smith.ai, Goodcall, white-label options and open-source LobbyStack.",
		intro: (s) =>
			`Compare ${s.n} AI receptionists. Reception.ai starts at $29 a month for 75 minutes, Rosie at $49 for 250 minutes, and Goodcall at $79 for 100 customers. LobbyStack is open source, with a free plan, paid plans from $30 a month, and free self-hosting.`,
		faq: [
			{
				q: "How much does an AI receptionist cost?",
				a: "Reception.ai costs $29 a month for 75 minutes, Rosie $49 for 250 minutes, Smith.ai $50 for 25 calls, and Goodcall $79 for 100 customers. LobbyStack has a free plan and paid plans from $30 a month.",
			},
			{
				q: "Is there an open-source AI receptionist?",
				a: "LobbyStack is open source. It answers calls and website chats, books appointments and texts confirmations, and you can host it yourself for free.",
			},
			{
				q: "Can I sell an AI receptionist under my own brand?",
				a: "Yes, with a white-label plan. Stammer.ai costs $99 a month, Trillet $299 and Autocalls $419. Synthflow offers white label inside an annual enterprise agreement.",
			},
		],
	},
};

// "Our recommendation" on each category page: the most user-friendly,
// affordable and community-loved app in the category, with why, from the
// catalog's facts.
const PICKS: Record<CategoryId, { app: string; why: string }> = {
	frameworks: {
		app: "sveltekit",
		why: "The full-stack Svelte framework, with pages, forms and API routes in one app. Free, open source and lighter than Next.js: one app with sign-in peaked under 100 MB of RAM.",
	},
	hosting: {
		app: "dokploy",
		why: "Turns a $4.54-a-month VPS into your own Vercel, with deploys on every push, SSL and database backups. Free to self-host.",
	},
	databases: {
		app: "postgres",
		why: "Free, runs on your server next to your app, and OpenAI scaled it to 800 million ChatGPT users.",
	},
	auth: {
		app: "better-auth",
		why: "Free and open source, with passkeys, magic links and Google sign-in. Your users stay in your own database, so you never pay per user.",
	},
	email: {
		app: "resend",
		why: "One API call sends an email once you connect your domain, and the free plan covers 3,000 emails a month.",
	},
	analytics: {
		app: "posthog",
		why: "Product analytics, web analytics, session replay and error tracking in one tool, free for 1 million events a month.",
	},
	payments: {
		app: "stripe",
		why: "No setup or monthly fees. You pay 2.9% + 30¢ when you make a sale.",
	},
	ai: {
		app: "claude",
		why: "An AI assistant that's free on the web and on your phone. Pro costs $20 a month, or $17 billed yearly.",
	},
	"coding-agents": {
		app: "opencode",
		why: "Open source, with free models to start and your own key for Claude, GPT or Gemini when you want more.",
	},
	"dev-tools": {
		app: "zed",
		why: "A fast, free, open-source code editor from the people who made Atom, with AI agents you can turn off.",
	},
	voice: {
		app: "gpt-live",
		why: "Listens while it talks, so callers can cut in like they would with a person, for a flat 5¢ a minute.",
	},
	home: {
		app: "home-assistant",
		why: "One free app for lights, locks, thermostats and cameras from over 1,000 brands, with your data kept at home.",
	},
	privacy: {
		app: "bitwarden",
		why: "Unlimited passwords on unlimited devices for free, with apps for web, desktop and your browser. Premium costs $1.65 a month.",
	},
	office: {
		app: "noura",
		why: "Notes, tasks, your calendar, dictation, meeting notes and AI in one folder on your computer. Free and open source, and your files stay plain notes you can open anywhere.",
	},
	design: {
		app: "canva",
		why: "Flyers and social posts from 1.6 million templates on the free plan, no design skills needed.",
	},
	"small-business": {
		app: "wave",
		why: "Accounting on a free plan, with unlimited invoices and estimates. QuickBooks Simple Start costs $38 a month.",
	},
	agencies: {
		app: "n8n",
		why: "Builds automations and AI agents on a visual canvas, connected to 1,500 services. Free to self-host, so you never pay per task.",
	},
	contractors: {
		app: "companycam",
		why: "Files every job photo in its project and sends customers a timeline or an AI-written report.",
	},
	"ai-receptionists": {
		app: "lobbystack",
		why: "Answers calls and website chats 24/7 and books appointments into your calendar. Open source, free to self-host, or $30 a month hosted.",
	},
};

export type CategoryPage = {
	id: CategoryId;
	label: string;
	title: string;
	h1: string;
	description: string;
	intro: string;
	faq: { q: string; a: string }[];
	apps: App[];
	pick?: { app: App; why: string };
};

const pickFor = (id: CategoryId) => {
	const p = PICKS[id];
	const app = APP_BY_SLUG.get(p.app);
	return app ? { app, why: p.why } : undefined;
};

export const CATEGORY_PAGES: CategoryPage[] = GROUPS.flatMap((g) =>
	g.categories.flatMap((id) => {
		if (!CATEGORY_PAGE_IDS.has(id)) return [];
		const apps = APPS.filter((a) => a.category === id);
		const c = COPY[id];
		return [
			{
				id,
				label: CATEGORIES[id],
				title: c.title,
				h1: c.h1,
				description: c.description,
				intro: c.intro({
					n: apps.length,
					openSource: apps.filter((a) => a.openSource).length,
					selfHostable: apps.filter((a) => a.selfHostable).length,
				}),
				faq: c.faq,
				apps,
				pick: pickFor(id),
			},
		];
	}),
);

export const CATEGORY_PAGE_BY_ID = new Map(
	CATEGORY_PAGES.map((p) => [p.id, p]),
);
