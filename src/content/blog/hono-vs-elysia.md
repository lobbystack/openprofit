---
title: Hono vs Elysia on Bun: 3 tests, measured
description: Hono vs Elysia on Bun, measured. The same Better Auth and SQLite app in Docker: idle memory, peak memory under load and requests per second, averaged over 3 runs with docker stats and oha.
date: 2026-12-05
author: Raphael Morency
---

# Hono vs Elysia in 3 tests

<p class="post-hook">I built the same Bun app with both and measured them.</p>

<div class="post-logos">
<span><img src="/blog/logos/docker.svg" alt="Docker"></span>
<span><img src="/blog/logos/hono.svg" alt="Hono"></span>
<span><img src="/blog/logos/elysia.svg" alt="Elysia"></span>
<span><img src="/blog/logos/bun.svg" alt="Bun"></span>
</div>

Hono used less memory than Elysia, and Elysia served more requests per second. Hono used 34 MB at idle and 40 MB at its peak under load, serving about 107,000 requests a second. Elysia used 40 MB and 47 MB, serving about 118,000. Both fit on the smallest server you can rent.

## What did the Hono vs Elysia tests measure?

I built one small Bun backend twice, once with each framework, and changed nothing else. Each number is the average of 3 runs.

| Test | Hono | Elysia |
|---|---|---|
| Idle memory (`docker stats`) | **34 MB** | 40 MB |
| Peak memory under load | **40 MB** | 47 MB |
| Requests per second (`oha`) | 107k | **118k** |

## The test: the same Bun app, twice

![The Docker Compose file and the commands behind the test](/blog/hono-vs-elysia/test-setup.webp)

The app is a small Bun backend where users sign up and log in with [Better Auth](https://www.better-auth.com/), saved to SQLite. Both versions run in Docker from the `oven/bun:1-alpine` image with `bun run index.ts`. The versions were Bun 1.4.4, Hono 4.13.16, Elysia 1.4.30 and Better Auth 1.7.15, run in Docker on an M-series Mac.

The tests ran in this order:

1. Sign up 3 users on each app, then read idle memory with `docker stats --no-stream`.
2. Send 50 connections for 15 seconds with `oha`, 3 runs each, and record peak memory under load.
3. Record requests per second from the same runs.

## Hono, the lightest

![Hono's index.ts in the test](/blog/hono-vs-elysia/hono.webp)

[Hono](https://hono.dev/) used the lowest memory in both tests: 34 MB at idle and 40 MB at its peak under load. It still served about 107,000 requests a second. The code mounts Better Auth on `/api/auth/*` and returns "ok" on `/`. Hono's code also runs on Node or Cloudflare, which keeps a later move open.

## Elysia, the fastest

![Elysia's index.ts in the test](/blog/hono-vs-elysia/elysia.webp)

[Elysia](https://elysiajs.com/) was about 10% faster, at 118,000 requests a second. It is built for Bun, and it used a few MB more memory in both tests: 40 MB at idle and 47 MB at its peak under load. The code mounts the Better Auth handler and returns "ok" on `/`.

## The verdict

![The results of the Hono vs Elysia tests](/blog/hono-vs-elysia/results.webp)

Both fit on the smallest server you can rent. Pick Hono if you might move to Node or Cloudflare later, and Elysia if you're staying on Bun. The gap in each test is small: 6 to 7 MB of memory and about 11,000 requests a second.

## Common questions

**Is Elysia faster than Hono?** In this test, yes. Elysia served about 118,000 requests a second against Hono's 107,000, about 10% more. Both ran the same Bun app with Better Auth and SQLite, averaged over 3 runs.

**Which uses less memory, Hono or Elysia?** Hono. It used 34 MB at idle and 40 MB at its peak under load, against 40 MB and 47 MB for Elysia. Idle memory was read with `docker stats`.

**How was the benchmark run?** Both apps ran in Docker on an M-series Mac. I signed up 3 users on each, read idle memory with `docker stats --no-stream`, then ran `oha` with 50 connections for 15 seconds, 3 runs each.

**Should I use Hono or Elysia?** Use Hono if you might move to Node or Cloudflare later, because its code runs on both. Use Elysia if you're staying on Bun and want the extra speed.

**Does the framework change my server cost?** Both fit on the smallest server you can rent, so at this size the choice won't change your server bill.

## See every cost in one place

Connect your stack to OpenProfit and every bill lands in one place, next to the revenue Stripe brings in. A lean backend means a cheaper server, and you see what each product earns after that bill, every month. If one of your tools isn't on the [integrations list](/integrations) yet, [request it on GitHub](https://github.com/lobbystack/openprofit/issues/new?template=connector.yml) and we'll add it.
