---
title: Self-hosted AI receptionist on 720 MB of RAM (measured)
description: How much RAM does a self-hosted AI receptionist need? LobbyStack uses about 720 MB in production, measured with docker stats: Next.js, Postgres, a Node.js worker and Redis.
date: 2026-12-05
author: Raphael Morency
---

# Run your own AI receptionist on 720 MB of RAM

<p class="post-hook">Measured in production, between calls.</p>

<div class="post-logos">
<span><img src="/blog/logos/nextjs.svg" alt="Next.js"></span>
<span><img src="/blog/logos/postgresql.svg" alt="Postgres"></span>
<span><img src="/blog/logos/nodejs.svg" alt="Node.js"></span>
<span><img src="/blog/logos/redis.svg" alt="Redis"></span>
<span class="fill"><img src="/blog/logos/lobbystack.svg" alt="LobbyStack"></span>
</div>

You can run a self-hosted AI receptionist on about 720 MB of RAM. LobbyStack, an open-source AI receptionist, uses that much in production: the Next.js app 300 MB, Postgres 211 MB, the Node.js worker that runs calls 168 MB and Redis 43 MB. These numbers come from a quiet moment between calls, not from a busy hour.

## How much RAM does a self-hosted AI receptionist use?

| Part | Tool | RAM | What it does |
|---|---|---|---|
| App and API | [Next.js](https://nextjs.org/) | 300 MB | Serves the dashboard, the website chat widget and the API |
| Database | [Postgres](https://www.postgresql.org/) | 211 MB | Stores calls, bookings and contacts |
| Calls and jobs | [Node.js](https://nodejs.org/) worker | 168 MB | Runs the calls and the jobs after them |
| Queues | [Redis](https://redis.io/) | 43 MB | Holds the job queues |
| Total | | About 720 MB | Four containers |

The numbers come from `docker stats` on LobbyStack's production server, which runs on Dokploy. Six samples over 10 seconds, taken on December 5, 2026 at 16:49 UTC, between calls. One call had started and ended in the 15 minutes before. Postgres moved between 200 and 212 MB across the samples and the worker between 166 and 168 MB. `docker stats` reports MiB, and the figures here are rounded to MB.

These are idle numbers. Nobody measured them under load, so a busy hour will use more.

## Next.js, for the app and the API

![Next.js's website](/blog/ai-receptionist-720mb-ram/nextjs.webp)

[Next.js](https://nextjs.org/) is the biggest piece at 300 MB. One app serves the owner's dashboard, the website chat widget and the whole API, so a self-hosted install has one web container to run. Twilio sends the call audio straight to OpenAI, so the app never has to relay it.

## Postgres, for the database

![The PostgreSQL website](/blog/ai-receptionist-720mb-ram/postgresql.webp)

[Postgres](https://www.postgresql.org/) holds every call, booking and contact. It sat at about 211 MB in the samples. Row-level security keeps each business's data apart, and the same database runs the search over a business's knowledge.

## The Node.js worker, for calls and jobs

![The Node.js website](/blog/ai-receptionist-720mb-ram/nodejs.webp)

A [Node.js](https://nodejs.org/) worker runs the calls and the jobs behind them, at about 168 MB. It attaches to each call, answers the requests the voice model delegates and saves the transcript when the call ends.

## Redis, for the queues

![The Redis website](/blog/ai-receptionist-720mb-ram/redis.webp)

[Redis](https://redis.io/) holds the job queues for the work that happens after a call, like texting confirmations and saving the recording. It uses 43 MB, the smallest of the four.

## LobbyStack, the receptionist these numbers come from

![LobbyStack's GitHub repository](/blog/ai-receptionist-720mb-ram/lobbystack.webp)

[LobbyStack](https://lobbystack.com/) is an open-source AI receptionist. It answers calls, books appointments and texts confirmations. You can host it yourself for free under the MIT license and pay only for your server, Twilio and OpenAI. The code is on [GitHub](https://github.com/lobbystack/lobbystack).

## Common questions

**How much RAM does a self-hosted AI receptionist need?** LobbyStack used about 720 MB in production at a quiet moment between calls. That covers the web app, Postgres, the worker and Redis. Plan for more headroom than that, because the figure wasn't measured under load.

**Can you run an AI receptionist on a small VPS?** The four containers fit in under 1 GB of RAM when idle. A server with 2 GB or more leaves room for the operating system, Docker and busier hours.

**Why is the Node.js worker separate from the web app?** The worker runs the calls and the jobs after them, so a slow job never holds up the dashboard. It's a second container of about 168 MB.

**Does the server relay the call audio?** No. Twilio sends the call audio straight to OpenAI over a SIP trunk, so the server never carries it.

**What else does a self-hosted AI receptionist cost?** The server, a Twilio phone line and OpenAI's voice model. LobbyStack's own software is free under the MIT license.

## See every cost in one place

Connect your stack to OpenProfit and every bill lands in one place, next to the revenue Stripe brings in. You see what each product earns after its costs, every month, servers and AI usage included. If one of your tools isn't on the [integrations list](/integrations) yet, [request it on GitHub](https://github.com/lobbystack/openprofit/issues/new?template=connector.yml) and we'll add it.
