---
title: A Rust stack that runs on 657 MB of RAM, measured
description: A Rust web stack measured at 657 MB of RAM with docker stats. Axum, SQLx, Litestream, axum-login, Meilisearch, Umami, GlitchTip, Postgres, Beszel and Gatus run on one server.
date: 2026-12-05
author: Raphael Morency
---

# The Rust stack that runs on 657 MB of RAM

<p class="post-hook">Your app, search, backups, analytics, error tracking and monitoring on one server.</p>

<div class="post-logos">
<span class="fill"><img src="/blog/logos/axum.png" alt="Axum"></span>
<span class="fill"><img src="/blog/logos/sqlx.png" alt="SQLx"></span>
<span class="fill"><img src="/blog/logos/litestream.png" alt="Litestream"></span>
<span><img class="logo-light" src="/blog/logos/rust.svg" alt="axum-login"><img class="logo-dark" src="/blog/logos/rust-dark.svg" alt=""></span>
<span class="fill"><img src="/blog/logos/meilisearch.png" alt="Meilisearch"></span>
<span class="fill"><img src="/blog/logos/umami.png" alt="Umami"></span>
<span class="fill"><img src="/blog/logos/glitchtip.png" alt="GlitchTip"></span>
<span><img src="/blog/logos/postgresql.svg" alt="Postgres"></span>
<span><img src="/blog/logos/beszel.svg" alt="Beszel"></span>
<span><img src="/blog/logos/gatus.svg" alt="Gatus"></span>
</div>

A Rust web stack can run your app, search, backups, analytics, error tracking and monitoring in 657 MB of RAM. I measured that total with `docker stats`. Axum runs the backend, sign-in included, in 6 MB of memory, and SQLite holds your data.

## What is in a Rust stack that fits in 657 MB?

The whole stack measured 657 MB of RAM in total with `docker stats`. Axum and its sign-in used 6 MB of that, and Beszel used about 56 MB, a third of what Netdata needs.

| Job | Tool | Notes | Instead of |
|---|---|---|---|
| Backend | [Axum](https://github.com/tokio-rs/axum) | 6 MB, sign-in included | Express |
| Database access | [SQLx](https://github.com/launchbadge/sqlx) | Checks SQL at compile time | Supabase |
| Backups | [Litestream](https://litestream.io/) | Streams SQLite changes to S3 | |
| Sign-in | [axum-login](https://github.com/maxcountryman/axum-login) | Users and sessions in your SQLite file | Clerk |
| Search | [Meilisearch](https://www.meilisearch.com/) | Results in under 50 milliseconds | Algolia |
| Analytics | [Umami](https://umami.is/) | No cookies | Google Analytics |
| Error tracking | [GlitchTip](https://glitchtip.com/) | Works with Sentry's SDKs | Sentry |
| Shared database | [Postgres](https://www.postgresql.org/) | Serves Umami, GlitchTip and OpenProfit | |
| Server monitoring | [Beszel](https://beszel.dev/) | About 56 MB | Datadog |
| Uptime checks | [Gatus](https://gatus.io/) | Set up in one YAML file | UptimeRobot |
| Profit | OpenProfit | Self-hosted next to the rest | A spreadsheet |
| **Total** | | **657 MB of RAM, measured with `docker stats`** | |

## Axum, instead of Express

![Axum's website](/blog/rust-stack-657-mb-ram/axum.webp)

[Axum](https://github.com/tokio-rs/axum) is the Rust web framework from the team behind Tokio. Your whole backend, sign-in included, ran on 6 MB of memory in this stack.

## SQLx, instead of Supabase

![SQLx's website](/blog/rust-stack-657-mb-ram/sqlx.webp)

[SQLx](https://github.com/launchbadge/sqlx) checks your SQL when you compile, so a typo in a query never reaches production. Here it talks to SQLite, a single file next to your app.

## Litestream for backups

![Litestream's website](/blog/rust-stack-657-mb-ram/litestream.webp)

[Litestream](https://litestream.io/) streams every change in your SQLite database to cheap S3 storage. If your server dies, you restore to the last transaction instead of last night's copy.

## axum-login, instead of Clerk

![axum-login's website](/blog/rust-stack-657-mb-ram/axum-login.webp)

[axum-login](https://github.com/maxcountryman/axum-login) handles sign-up, log-in and sessions for your Axum app. Your users and their sessions stay in your own SQLite file, so you never pay per user.

## Meilisearch, instead of Algolia

![Meilisearch's website](/blog/rust-stack-657-mb-ram/meilisearch.webp)

[Meilisearch](https://www.meilisearch.com/) gives your app search-as-you-type, with results in under 50 milliseconds. You host it yourself, so you never pay per search.

## Umami, instead of Google Analytics

![Umami's website](/blog/rust-stack-657-mb-ram/umami.webp)

[Umami](https://umami.is/) shows where your visitors come from and which pages turn them into customers. It sets no cookies and collects no personal data.

## GlitchTip, instead of Sentry

![GlitchTip's website](/blog/rust-stack-657-mb-ram/glitchtip.webp)

[GlitchTip](https://glitchtip.com/) gives you the stack trace the moment your app crashes. It works with Sentry's SDKs, Rust included, so you keep your code and drop the bill.

## Postgres, a shared database

![The PostgreSQL website](/blog/rust-stack-657-mb-ram/postgresql.webp)

One [Postgres](https://www.postgresql.org/) holds the data for Umami, GlitchTip and OpenProfit. Running one copy instead of one per tool cuts the database memory by more than half.

## Beszel, instead of Datadog

![Beszel's website](/blog/rust-stack-657-mb-ram/beszel.webp)

[Beszel](https://beszel.dev/) shows CPU, memory and disk for your server and each Docker container, with alerts when something runs hot. It uses about 56 MB, a third of Netdata.

## Gatus, instead of UptimeRobot

![Gatus's website](/blog/rust-stack-657-mb-ram/gatus.webp)

[Gatus](https://gatus.io/) checks your site around the clock and pings you on Slack, Discord or email before your customers notice it's down. You set it up in one YAML file.

## Common questions

**How much RAM does a Rust web stack need?** This one measured 657 MB in total with `docker stats`. It covered the app, search, backups, analytics, error tracking and monitoring on one server.

**How much memory does Axum use?** Your whole backend, sign-in included, ran on 6 MB of memory in this stack.

**Why does a Rust stack still run Postgres?** Your app's data lives in SQLite. Postgres is the shared database for Umami, GlitchTip and OpenProfit, and running one copy instead of one per tool cuts the database memory by more than half.

**What is Litestream?** A tool that streams every change in your SQLite database to cheap S3 storage. If your server dies, you restore to the last transaction instead of last night's copy.

**Is Beszel lighter than Netdata?** Yes. Beszel uses about 56 MB, a third of Netdata's memory.

## See every cost in one place

Connect your stack to OpenProfit and every bill lands in one place, next to the revenue Stripe brings in. You see what each product earns after its costs, every month. If one of your tools isn't on the [integrations list](/integrations) yet, [request it on GitHub](https://github.com/lobbystack/openprofit/issues/new?template=connector.yml) and we'll add it.
