---
title: A startup stack that runs on 1 GB of RAM (measured)
description: A startup stack for a 1 GB RAM server, measured at about 750 MB idle with docker stats. Kamal, Bun, Hono, SQLite, Better Auth, Litestream, Umami, GlitchTip, Postgres, Netdata and Uptime Kuma.
date: 2026-12-05
author: Raphael Morency
---

# The startup stack that runs on 1 GB of RAM

<p class="post-hook">Deploys, backups, analytics, error tracking and monitoring on one small server.</p>

<div class="post-logos">
<span><img src="/blog/logos/kamal.svg" alt="Kamal"></span>
<span><img src="/blog/logos/bun.svg" alt="Bun"></span>
<span><img src="/blog/logos/hono.svg" alt="Hono"></span>
<span><img src="/blog/logos/sqlite.svg" alt="SQLite"></span>
<span><img class="logo-light" src="/blog/logos/better-auth.svg" alt="Better Auth"><img class="logo-dark" src="/blog/logos/better-auth-dark.svg" alt=""></span>
<span class="fill"><img src="/blog/logos/litestream.png" alt="Litestream"></span>
<span class="fill"><img src="/blog/logos/umami.png" alt="Umami"></span>
<span class="fill"><img src="/blog/logos/glitchtip.png" alt="GlitchTip"></span>
<span><img src="/blog/logos/postgresql.svg" alt="Postgres"></span>
<span class="fill"><img src="/blog/logos/netdata.png" alt="Netdata"></span>
<span><img src="/blog/logos/uptime-kuma.svg" alt="Uptime Kuma"></span>
</div>

A 1 GB RAM server is enough for a startup stack: an app with sign-in, backups, analytics, error tracking and monitoring. Measured with `docker stats` at idle, this stack uses about 750 MB in total. Kamal deploys it, Bun and Hono run the app, and SQLite stores the data.

## How much RAM does each tool use?

I read each tool's memory with `docker stats` while the stack sat idle. The total is about 750 MB, and the tools that run inside your app add nothing of their own.

| Job | Tool | RAM at idle | Instead of |
|---|---|---|---|
| Deploying and HTTPS | [Kamal](https://kamal-deploy.org/) | 8 MB | Coolify |
| Runtime | [Bun](https://bun.com/) | 41 MB | Node.js |
| Backend | [Hono](https://hono.dev/) | In the app | Express |
| Database | [SQLite](https://sqlite.org/) | In the app | Supabase |
| Sign-in | [Better Auth](https://www.better-auth.com/) | In the app | Clerk |
| Backups | [Litestream](https://litestream.io/) | 14 MB | |
| Analytics | [Umami](https://umami.is/) | 140 MB | Google Analytics |
| Error tracking | [GlitchTip](https://glitchtip.com/) | 160 MB | Sentry |
| Shared database | [Postgres](https://www.postgresql.org/) | 51 MB | |
| Server monitoring | [Netdata](https://www.netdata.cloud/) | 160 MB | Datadog |
| Uptime alerts | [Uptime Kuma](https://uptime.kuma.pet/) | 115 MB | UptimeRobot |
| Profit | OpenProfit | 60 MB | A spreadsheet |
| **Total** | | **About 750 MB** | |

## Kamal, instead of Coolify

![Kamal's website](/blog/1gb-ram-startup-stack/kamal.webp)

[Kamal](https://kamal-deploy.org/) deploys from your laptop with one command. Your server only runs a small proxy that handles HTTPS and zero-downtime deploys, and that proxy used 8 MB at idle.

## Bun, instead of Node.js

![Bun's website](/blog/1gb-ram-startup-stack/bun.webp)

[Bun](https://bun.com/) is the JavaScript runtime fast enough that Anthropic bought it. It runs TypeScript as is and has SQLite built in, so your app needs fewer packages. It used 41 MB at idle.

## Hono, instead of Express

![Hono's website](/blog/1gb-ram-startup-stack/hono.webp)

[Hono](https://hono.dev/) gives you a backend in a few lines of TypeScript. The tiny preset is under 14 kB, and the same code runs on Node or Cloudflare if you move later. It runs inside the Bun process, so it has no memory line of its own.

## SQLite, instead of Supabase

![SQLite's website](/blog/1gb-ram-startup-stack/sqlite.webp)

[SQLite](https://sqlite.org/) is the most used database in the world, and it's just a file next to your app. You run no database server, so it costs you no extra memory.

## Better Auth, instead of Clerk

![Better Auth's website](/blog/1gb-ram-startup-stack/better-auth.webp)

[Better Auth](https://www.better-auth.com/) is free, open-source auth that keeps your users in your own database, so you never pay per user. Passkeys, magic links and Google sign-in are built in, and it runs inside your app.

## Litestream for backups

![Litestream's website](/blog/1gb-ram-startup-stack/litestream.webp)

[Litestream](https://litestream.io/) streams every change in your SQLite database to cheap S3 storage. If your server dies, you restore to the last transaction instead of last night's copy. It used 14 MB at idle.

## Umami, instead of Google Analytics

![Umami's website](/blog/1gb-ram-startup-stack/umami.webp)

[Umami](https://umami.is/) shows where your visitors come from and which pages turn them into customers. It sets no cookies and collects no personal data. At 140 MB, it is one of the larger tools in the stack.

## GlitchTip, instead of Sentry

![GlitchTip's website](/blog/1gb-ram-startup-stack/glitchtip.webp)

[GlitchTip](https://glitchtip.com/) gives you the stack trace the moment your app crashes. It works with Sentry's SDKs, so you keep your code and drop the bill. It used 160 MB at idle.

## Postgres, a shared database

![The PostgreSQL website](/blog/1gb-ram-startup-stack/postgresql.webp)

One [Postgres](https://www.postgresql.org/) holds the data for Umami, GlitchTip and OpenProfit. Running one copy instead of one per tool cuts the database memory by more than half. The shared copy used 51 MB at idle.

## Netdata, instead of Datadog

![Netdata's website](/blog/1gb-ram-startup-stack/netdata.webp)

[Netdata](https://www.netdata.cloud/) shows live CPU, memory and disk for your server and each container, updated every second. It needs no setup and warns you before your disk fills up. It used 160 MB at idle.

## Uptime Kuma, instead of UptimeRobot

![Uptime Kuma's website](/blog/1gb-ram-startup-stack/uptime-kuma.webp)

[Uptime Kuma](https://uptime.kuma.pet/) checks your site as often as every 20 seconds and pings you on Slack, Discord or email when it goes down. A public status page comes with it. It used 115 MB at idle.

## Common questions

**Can you run a startup on a 1 GB RAM server?** Yes. This stack measured about 750 MB at idle with `docker stats`, including deploys, backups, analytics, error tracking and monitoring, so it fits on a 1 GB server with room to spare.

**How much RAM does Umami use?** 140 MB at idle in this stack, measured with `docker stats`. GlitchTip used 160 MB and Netdata 160 MB, so those three are the heaviest tools here.

**How much memory does Postgres need for a small startup?** One shared Postgres used 51 MB at idle in this stack, serving Umami, GlitchTip and OpenProfit. Sharing one copy cuts the database memory by more than half.

**What is the lightest way to deploy an app?** Kamal. It deploys from your laptop with one command, and the server only runs a small proxy that used 8 MB at idle.

**What should I upgrade to when 1 GB isn't enough?** Move to a 2 GB server and add the heavier tools. The [2 GB stack](/blog/2gb-ram-startup-stack) adds search, newsletters and automations, and measured about 1.6 GB under load.

## See every cost in one place

Connect your stack to OpenProfit and every bill lands in one place, next to the revenue Stripe brings in. You see what each product earns after its costs, every month. If one of your tools isn't on the [integrations list](/integrations) yet, [request it on GitHub](https://github.com/lobbystack/openprofit/issues/new?template=connector.yml) and we'll add it.
