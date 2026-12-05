---
title: Cloudflare free tier: run your whole SaaS stack on it
description: What the Cloudflare free tier covers for a SaaS: Workers, D1, Hyperdrive, R2, KV, Queues, Workflows, Durable Objects, Turnstile and Workers AI, plus Better Auth for sign-in.
date: 2026-12-05
author: Raphael Morency
---

# Cloudflare wants to replace your entire tech stack for free

<p class="post-hook">Hosting, database, storage and AI on one free plan. Only sign-in is missing.</p>

<div class="post-logos">
<span><img src="/blog/logos/cloudflare-workers.svg" alt="Workers"></span>
<span><img src="/blog/logos/cloudflare-d1.svg" alt="D1"></span>
<span><img src="/blog/logos/cloudflare-hyperdrive.svg" alt="Hyperdrive"></span>
<span><img src="/blog/logos/cloudflare-r2.svg" alt="R2"></span>
<span><img src="/blog/logos/cloudflare-kv.svg" alt="KV"></span>
<span><img src="/blog/logos/cloudflare-queues.svg" alt="Queues"></span>
<span><img src="/blog/logos/cloudflare-workflows.svg" alt="Workflows"></span>
<span><img src="/blog/logos/cloudflare-durable-objects.svg" alt="Durable Objects"></span>
<span><img src="/blog/logos/cloudflare-turnstile.svg" alt="Turnstile"></span>
<span><img src="/blog/logos/cloudflare-workers-ai.svg" alt="Workers AI"></span>
<span><img class="logo-light" src="/blog/logos/better-auth.svg" alt="Better Auth"><img class="logo-dark" src="/blog/logos/better-auth-dark.svg" alt=""></span>
</div>

The Cloudflare free tier covers most of a SaaS: your backend on Workers, a SQL database on D1, file storage on R2, a cache, queues, long-running jobs, live connections, bot protection and AI. The one gap is sign-in for your users, and Better Auth fills it for free.

## What does the Cloudflare free tier include?

| Job | Cloudflare product | Free allowance | Instead of |
|---|---|---|---|
| Backend and hosting | [Workers](https://developers.cloudflare.com/workers/) | 100,000 requests a day | Vercel |
| Database | [D1](https://developers.cloudflare.com/d1/) | 5 million rows read a day | Supabase |
| Postgres connections | [Hyperdrive](https://developers.cloudflare.com/hyperdrive/) | 100,000 queries a day | PgBouncer |
| File storage | [R2](https://developers.cloudflare.com/r2/) | First 10 GB a month, no egress fees | Amazon S3 |
| Cache | [KV](https://developers.cloudflare.com/kv/) | 100,000 reads a day, 1 GB | Redis |
| Message queue | [Queues](https://developers.cloudflare.com/queues/) | 10,000 operations a day | Amazon SQS |
| Long-running jobs | [Workflows](https://developers.cloudflare.com/workflows/) | Available on the free plan | Inngest |
| Live connections | [Durable Objects](https://developers.cloudflare.com/durable-objects/) | Start free | Pusher |
| Bot protection | [Turnstile](https://developers.cloudflare.com/turnstile/) | Free, unlimited challenges | reCAPTCHA |
| AI models | [Workers AI](https://developers.cloudflare.com/workers-ai/) | Free daily allowance | Replicate |
| Sign-in | [Better Auth](https://www.better-auth.com/) | Free, runs on Workers | Clerk |

Most limits reset daily, so a small app can run on this table for a long time. The Workers paid plan starts at $5 a month when you outgrow it.

## Workers, instead of Vercel

![Cloudflare Workers' website](/blog/cloudflare-free-tier-stack/workers.webp)

Your whole backend runs on [Cloudflare's network](https://developers.cloudflare.com/workers/), with no server to manage or patch. You deploy your full-stack app once and it runs worldwide. Start free with 100,000 requests a day, or pay from $5 a month.

## D1, instead of Supabase

![Cloudflare D1's website](/blog/cloudflare-free-tier-stack/d1.webp)

[D1](https://developers.cloudflare.com/d1/) is a SQL database built into Workers, so it sits right next to your code. You can restore it to any minute of the last 30 days. The free plan covers 5 million rows read a day, and each database can hold 500 MB.

## Hyperdrive, instead of PgBouncer

![Cloudflare Hyperdrive's website](/blog/cloudflare-free-tier-stack/hyperdrive.webp)

Keep your Postgres and make it feel fast everywhere. [Hyperdrive](https://developers.cloudflare.com/hyperdrive/) pools connections and caches queries, and it's free for 100,000 queries a day. Use it when your data already lives in Postgres and you don't want to move it to D1.

## R2, instead of Amazon S3

![Cloudflare R2's website](/blog/cloudflare-free-tier-stack/r2.webp)

[R2](https://developers.cloudflare.com/r2/) stores uploads, images and backups with zero egress fees, so a popular file never turns into a surprise bill. The first 10 GB are free every month.

## KV, instead of Redis

![Cloudflare KV's website](/blog/cloudflare-free-tier-stack/kv.webp)

[KV](https://developers.cloudflare.com/kv/) caches API responses and user settings close to every visitor. The free plan covers 100,000 reads a day and 1 GB of storage.

## Queues, instead of Amazon SQS

![Cloudflare Queues' website](/blog/cloudflare-free-tier-stack/queues.webp)

[Queues](https://developers.cloudflare.com/queues/) moves slow work out of the request so your app stays fast. Guaranteed delivery and retries are built in, with 10,000 free operations a day.

## Workflows, instead of Inngest

![Cloudflare Workflows' website](/blog/cloudflare-free-tier-stack/workflows.webp)

[Workflows](https://developers.cloudflare.com/workflows/) runs jobs that take minutes, hours or days. Failed steps retry on their own, and a job can sleep for a week before the next step.

## Durable Objects, instead of Pusher

![Cloudflare Durable Objects' website](/blog/cloudflare-free-tier-stack/durable-objects.webp)

[Durable Objects](https://developers.cloudflare.com/durable-objects/) add live chat, notifications and multiplayer without a WebSocket server to run. Storage comes built in, and you can start free.

## Turnstile, instead of reCAPTCHA

![Cloudflare Turnstile's website](/blog/cloudflare-free-tier-stack/turnstile.webp)

[Turnstile](https://developers.cloudflare.com/turnstile/) keeps bots off your signup form without making people solve a puzzle. It's free, with unlimited challenges.

## Workers AI, instead of Replicate

![Cloudflare Workers AI's website](/blog/cloudflare-free-tier-stack/workers-ai.webp)

[Workers AI](https://developers.cloudflare.com/workers-ai/) runs open-source models with one API call and no GPUs to manage. Pick from 50+ models, with a free allowance that resets every day.

## Better Auth, instead of Clerk

![Better Auth's website](/blog/cloudflare-free-tier-stack/better-auth.webp)

Cloudflare has no sign-in for your users, so you add [Better Auth](https://www.better-auth.com/). It's free, runs on Workers and keeps your users in your own D1 database, so you never pay per user.

## Common questions

**What does the Cloudflare free tier include?** Workers (100,000 requests a day), D1 (5 million rows read a day), R2 (10 GB a month), KV (100,000 reads a day), Queues (10,000 operations a day), Hyperdrive (100,000 queries a day), Turnstile and a daily Workers AI allowance.

**Can you run a SaaS on Cloudflare for free?** Yes, for a small app. Workers hosts the backend, D1 holds the data, R2 stores files and Workers AI covers AI features. Add Better Auth for sign-in, since Cloudflare doesn't provide it.

**Is D1 a good Supabase alternative?** D1 is a SQL database built into Workers, with restores to any minute of the last 30 days. It doesn't bundle sign-in, so pair it with Better Auth.

**What does Cloudflare R2 cost?** The first 10 GB of storage are free every month, and R2 charges no egress fees, so downloads never add to the bill.

**What does Cloudflare not cover?** Sign-in for your users. Better Auth fills the gap for free and stores your users in D1.

## See every cost in one place

Connect your stack to OpenProfit and every bill lands in one place, next to the revenue Stripe brings in. You see what each product earns after its costs, every month. If one of your tools isn't on the [integrations list](/integrations) yet, [request it on GitHub](https://github.com/lobbystack/openprofit/issues/new?template=connector.yml) and we'll add it.
