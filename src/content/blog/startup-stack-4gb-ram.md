---
title: Startup stack on a 4 GB VPS: 9 tools, December 2026 prices
description: A self-hosted startup stack that runs on 4 GB of RAM: Dokploy, Bun, SvelteKit, Better Auth, Postgres, Valkey, LobbyStack, self-hosted Plausible and GlitchTip, using about 2.9 GB under load.
date: 2026-12-05
author: Raphael Morency
---

# The startup stack that runs on 4 GB of RAM

<p class="post-hook">Deploys, analytics, error tracking and an AI receptionist on one server.</p>

<div class="post-logos">
<span class="fill"><img src="/blog/logos/dokploy.png" alt="Dokploy"></span>
<span><img src="/blog/logos/bun.svg" alt="Bun"></span>
<span><img src="/blog/logos/svelte.svg" alt="SvelteKit"></span>
<span><img class="logo-light" src="/blog/logos/better-auth.svg" alt="Better Auth"><img class="logo-dark" src="/blog/logos/better-auth-dark.svg" alt=""></span>
<span><img src="/blog/logos/postgresql.svg" alt="Postgres"></span>
<span class="fill"><img src="/blog/logos/valkey.png" alt="Valkey"></span>
<span class="fill"><img src="/blog/logos/lobbystack.svg" alt="LobbyStack"></span>
<span><img src="/blog/logos/plausible.svg" alt="Plausible"></span>
<span class="fill"><img src="/blog/logos/glitchtip.png" alt="GlitchTip"></span>
</div>

You can run a startup's deploys, database, analytics, error tracking and an AI receptionist on one server with 4 GB of RAM. Under load, this stack used about 2.9 GB, and self-hosted Plausible took 1.3 GB of it. Prices below are from each tool's pricing page on December 5, 2026, and the RAM figures were measured.

## What does a self-hosted startup stack use in RAM?

| Job | Tool | RAM under load | Instead of |
|---|---|---|---|
| Deploys and HTTPS | [Dokploy](https://dokploy.com/) | 597 MB | Vercel Pro, $20/mo |
| Runtime | [Bun](https://bun.com/) | 98 MB | Node.js |
| Full-stack framework | [SvelteKit](https://svelte.dev/docs/kit) | In the app | Next.js |
| Sign-in | [Better Auth](https://www.better-auth.com/) | In the app | Clerk Pro, $25/mo past 50,000 users |
| Shared database | [Postgres](https://www.postgresql.org/) | 97 MB | Supabase Pro, $25/mo |
| Cache and queues | [Valkey](https://valkey.io/) | 30 MB | Redis Cloud |
| AI receptionist | [LobbyStack](https://lobbystack.com/) | 583 MB | Reception.ai |
| Analytics | [Plausible](https://plausible.io/) | 1.3 GB | Google Analytics |
| Error tracking | [GlitchTip](https://glitchtip.com/) | 184 MB | Sentry |
| Total | | About 2.9 GB | |

The total fits a 4 GB server like the [OVH VPS-1](https://us.ovhcloud.com/vps/), which has 2 vCores, 4 GB of RAM and 40 GB of NVMe storage from $4.54 a month. The RAM figures come from the slideshow's load test. SvelteKit and Better Auth run inside the app, so they have no row of their own. The stack comes after a smaller 2 GB setup, for when you outgrow that server.

## Dokploy, instead of Vercel

![Dokploy's website](/blog/startup-stack-4gb-ram/dokploy.webp)

Push to GitHub and your app goes live on your own server, with HTTPS set up for you. [Dokploy](https://dokploy.com/) also runs your databases and backs them up. It used 597 MB, the second-largest share of the stack. [Vercel Pro](https://vercel.com/pricing) starts at $20 a month before usage.

## Bun, instead of Node.js

![Bun's website](/blog/startup-stack-4gb-ram/bun.webp)

[Bun](https://bun.com/) is the JavaScript runtime fast enough that Anthropic bought it. It runs TypeScript as is and has SQLite built in, so your app needs fewer packages. The runtime used 98 MB.

## SvelteKit, instead of Next.js

![SvelteKit's website](/blog/startup-stack-4gb-ram/sveltekit.webp)

[SvelteKit](https://svelte.dev/docs/kit) is the full-stack framework for people coming from Next.js. Pages, forms and API routes live in one app. This one peaked under 100 MB with sign-in included.

## Better Auth, instead of Clerk

![Better Auth's website](/blog/startup-stack-4gb-ram/better-auth.webp)

[Better Auth](https://www.better-auth.com/) is free, open-source auth that keeps your users in your own database, so you never pay per user. Passkeys, magic links and Google sign-in come built in. [Clerk](https://clerk.com/pricing) is free up to 50,000 monthly retained users, then its Pro plan costs $25 a month.

## Postgres, instead of Supabase

![The PostgreSQL website](/blog/startup-stack-4gb-ram/postgresql.webp)

Your app, Plausible, GlitchTip and LobbyStack share one [Postgres](https://www.postgresql.org/). Under a busy load test it peaked around 100 MB, so one copy is enough. [Supabase Pro](https://supabase.com/pricing) starts at $25 a month.

## Valkey, instead of Redis Cloud

![Valkey's website](/blog/startup-stack-4gb-ram/valkey.webp)

[Valkey](https://valkey.io/) is the Linux Foundation's open-source Redis. It caches your app's slow queries and runs LobbyStack's job queues in about 30 MB of memory.

## LobbyStack, instead of Reception.ai

![LobbyStack's website](/blog/startup-stack-4gb-ram/lobbystack.webp)

[LobbyStack](https://lobbystack.com/) is an open-source AI receptionist that answers a business's calls and books appointments into its calendar. Self-host it for free under the MIT license with your own Twilio and OpenAI accounts, from the [GitHub repo](https://github.com/lobbystack/lobbystack). It used 583 MB. [Reception.ai](https://reception.ai/pricing) charges $29 a month for 75 minutes, then $0.40 a minute.

## Plausible, self-hosted instead of Google Analytics

![Plausible's website](/blog/startup-stack-4gb-ram/plausible.webp)

[Plausible](https://plausible.io/) shows where your visitors come from, ChatGPT and Claude included, with no cookie banner. You can run it yourself. Its ClickHouse database takes 1.3 GB, which is why this stack needs 4 GB.

## GlitchTip, instead of Sentry

![GlitchTip's website](/blog/startup-stack-4gb-ram/glitchtip.webp)

[GlitchTip](https://glitchtip.com/) gives you the stack trace the moment your app crashes. It works with Sentry's SDKs, so you keep your code and drop the bill. It used 184 MB.

## Common questions

**Can you run a startup on a 4 GB server?** Yes. This stack used about 2.9 GB under load with deploys, a database, a cache, analytics, error tracking, an app and an AI receptionist on the same machine.

**How much RAM does self-hosted Plausible need?** 1.3 GB in this stack. Its ClickHouse database is the reason, and it's the largest single item.

**Is GlitchTip a good Sentry alternative?** It accepts events from Sentry's client SDKs, so you can keep your instrumented code and point it at GlitchTip. It used 184 MB here.

**Does Postgres need its own server for this stack?** No. The app, Plausible, GlitchTip and LobbyStack share one Postgres, which peaked around 100 MB in a busy load test.

**What's Valkey?** The Linux Foundation's open-source fork of Redis. It caches slow queries and runs job queues, and it used about 30 MB.

## See every cost in one place

Connect your stack to OpenProfit and every bill lands in one place, next to the revenue Stripe brings in. You see what each product earns after its costs, every month. If one of your tools isn't on the [integrations list](/integrations) yet, [request it on GitHub](https://github.com/lobbystack/openprofit/issues/new?template=connector.yml) and we'll add it.
