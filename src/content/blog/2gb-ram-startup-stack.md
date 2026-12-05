---
title: A startup stack that runs on 2 GB of RAM (measured)
description: A startup stack for a 2 GB RAM server, measured at about 1.6 GB under load with docker stats. Kamal, Bun, Hono, Postgres, Valkey, Meilisearch, Listmonk, n8n, Umami, GlitchTip, Netdata and Uptime Kuma.
date: 2026-12-05
author: Raphael Morency
---

# The startup stack that runs on 2 GB of RAM

<p class="post-hook">Deploys, search, newsletters, automations and monitoring on one server.</p>

<div class="post-logos">
<span><img src="/blog/logos/kamal.svg" alt="Kamal"></span>
<span><img src="/blog/logos/bun.svg" alt="Bun"></span>
<span><img src="/blog/logos/hono.svg" alt="Hono"></span>
<span><img class="logo-light" src="/blog/logos/better-auth.svg" alt="Better Auth"><img class="logo-dark" src="/blog/logos/better-auth-dark.svg" alt=""></span>
<span><img src="/blog/logos/postgresql.svg" alt="Postgres"></span>
<span class="fill"><img src="/blog/logos/valkey.png" alt="Valkey"></span>
<span class="fill"><img src="/blog/logos/meilisearch.png" alt="Meilisearch"></span>
<span><img src="/blog/logos/listmonk.svg" alt="Listmonk"></span>
<span><img src="/blog/logos/n8n.svg" alt="n8n"></span>
<span class="fill"><img src="/blog/logos/umami.png" alt="Umami"></span>
<span class="fill"><img src="/blog/logos/glitchtip.png" alt="GlitchTip"></span>
<span class="fill"><img src="/blog/logos/netdata.png" alt="Netdata"></span>
<span><img src="/blog/logos/uptime-kuma.svg" alt="Uptime Kuma"></span>
</div>

When a startup outgrows a 1 GB server, a 2 GB RAM server fits search, newsletters and automations too. Measured with `docker stats` under load, this stack used about 1.6 GB in total. n8n is the heaviest tool at about 420 MB, and it is the reason you need 2 GB.

## How much RAM does each tool use under load?

I read each tool's memory with `docker stats` while the stack ran under load. The total is about 1.6 GB, and Hono and Better Auth run inside the Bun process, so they have no line of their own.

| Job | Tool | RAM under load | Instead of |
|---|---|---|---|
| Deploying and HTTPS | [Kamal](https://kamal-deploy.org/) | 3 MB | Coolify |
| Runtime | [Bun](https://bun.com/) | 180 MB | Node.js |
| Backend | [Hono](https://hono.dev/) | In the app | Express |
| Sign-in | [Better Auth](https://www.better-auth.com/) | In the app | Clerk |
| Shared database | [Postgres](https://www.postgresql.org/) | 266 MB | Supabase |
| Cache and queues | [Valkey](https://valkey.io/) | 14 MB | Redis Cloud |
| Search | [Meilisearch](https://www.meilisearch.com/) | 41 MB | Algolia |
| Newsletters | [Listmonk](https://listmonk.app/) | 27 MB | Mailchimp |
| Automations | [n8n](https://n8n.io/) | 420 MB | Zapier |
| Analytics | [Umami](https://umami.is/) | 164 MB | Google Analytics |
| Error tracking | [GlitchTip](https://glitchtip.com/) | 147 MB | Sentry |
| Server monitoring | [Netdata](https://www.netdata.cloud/) | 164 MB | Datadog |
| Uptime alerts | [Uptime Kuma](https://uptime.kuma.pet/) | 119 MB | UptimeRobot |
| Profit | OpenProfit | 17 MB | A spreadsheet |
| **Total** | | **About 1.6 GB** | |

## Kamal, instead of Coolify

![Kamal's website](/blog/2gb-ram-startup-stack/kamal.webp)

[Kamal](https://kamal-deploy.org/) deploys from your laptop with one command. Your server only runs a small proxy that handles HTTPS and zero-downtime deploys. It used 3 MB under load.

## Bun, instead of Node.js

![Bun's website](/blog/2gb-ram-startup-stack/bun.webp)

[Bun](https://bun.com/) is the JavaScript runtime fast enough that Anthropic bought it. It runs TypeScript as is and has SQLite built in, so your app needs fewer packages. It used 180 MB under load.

## Hono, instead of Express

![Hono's website](/blog/2gb-ram-startup-stack/hono.webp)

[Hono](https://hono.dev/) gives you a backend in a few lines of TypeScript. The tiny preset is under 14 kB, and the same code runs on Node or Cloudflare if you move later.

## Better Auth, instead of Clerk

![Better Auth's website](/blog/2gb-ram-startup-stack/better-auth.webp)

[Better Auth](https://www.better-auth.com/) is free, open-source auth that keeps your users in your own database, so you never pay per user. Passkeys, magic links and Google sign-in are built in.

## Postgres, instead of Supabase

![The PostgreSQL website](/blog/2gb-ram-startup-stack/postgresql.webp)

Your app and five of these tools share one [Postgres](https://www.postgresql.org/). With 20 clients hammering it, it peaked around 270 MB (266 MB in the table), which a 2 GB server handles easily.

## Valkey, instead of Redis Cloud

![Valkey's website](/blog/2gb-ram-startup-stack/valkey.webp)

[Valkey](https://valkey.io/) is the Linux Foundation's open-source Redis. It caches your app's slow queries and runs GlitchTip's job queue in about 14 MB of memory.

## Meilisearch, instead of Algolia

![Meilisearch's website](/blog/2gb-ram-startup-stack/meilisearch.webp)

[Meilisearch](https://www.meilisearch.com/) gives your app search-as-you-type, with results in under 50 milliseconds. You host it yourself, so you never pay per search. It used 41 MB under load.

## Listmonk, instead of Mailchimp

![Listmonk's website](/blog/2gb-ram-startup-stack/listmonk.webp)

[Listmonk](https://listmonk.app/) sends newsletters to millions of subscribers from your own server. You pay your email provider for what you send, never per subscriber. It used 27 MB under load.

## n8n, instead of Zapier

![n8n's website](/blog/2gb-ram-startup-stack/n8n.webp)

[n8n](https://n8n.io/) connects your app to Stripe, Slack and 1,500 more services without paying per task. At about 420 MB it is the heaviest tool here, and the reason you need 2 GB.

## Umami, instead of Google Analytics

![Umami's website](/blog/2gb-ram-startup-stack/umami.webp)

[Umami](https://umami.is/) shows where your visitors come from and which pages turn them into customers. It sets no cookies and collects no personal data. It used 164 MB under load.

## GlitchTip, instead of Sentry

![GlitchTip's website](/blog/2gb-ram-startup-stack/glitchtip.webp)

[GlitchTip](https://glitchtip.com/) gives you the stack trace the moment your app crashes. It works with Sentry's SDKs, so you keep your code and drop the bill. It used 147 MB under load.

## Netdata, instead of Datadog

![Netdata's website](/blog/2gb-ram-startup-stack/netdata.webp)

[Netdata](https://www.netdata.cloud/) shows live CPU, memory and disk for your server and each container, updated every second. It needs no setup and warns you before your disk fills up. It used 164 MB under load.

## Uptime Kuma, instead of UptimeRobot

![Uptime Kuma's website](/blog/2gb-ram-startup-stack/uptime-kuma.webp)

[Uptime Kuma](https://uptime.kuma.pet/) checks your site as often as every 20 seconds and pings you on Slack, Discord or email when it goes down. A public status page comes with it. It used 119 MB under load.

## Common questions

**How much RAM does a startup stack need?** This one measured about 1.6 GB under load with `docker stats`, so a 2 GB server holds it. It covers deploys, search, newsletters, automations, analytics, error tracking and monitoring.

**Why does this stack need 2 GB?** n8n. It used about 420 MB, the most of any tool here. Without it, the [1 GB stack](/blog/1gb-ram-startup-stack) fits a smaller server.

**How much memory does Postgres use under load?** With 20 clients hammering it, one shared Postgres peaked around 270 MB, serving the app and five of these tools.

**What is the open-source alternative to Redis?** Valkey, the Linux Foundation's open-source Redis. It used about 14 MB here, caching slow queries and running GlitchTip's job queue.

**What is a free alternative to Mailchimp?** Listmonk. It sends newsletters to millions of subscribers from your own server, and you pay your email provider for what you send, never per subscriber.

## See every cost in one place

Connect your stack to OpenProfit and every bill lands in one place, next to the revenue Stripe brings in. You see what each product earns after its costs, every month. If one of your tools isn't on the [integrations list](/integrations) yet, [request it on GitHub](https://github.com/lobbystack/openprofit/issues/new?template=connector.yml) and we'll add it.
