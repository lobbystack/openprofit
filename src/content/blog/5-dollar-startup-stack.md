---
title: The $5/mo startup tech stack, with December 2026 prices
description: A full startup tech stack for about $5 a month. One $4.54 OVH server runs the app with Dokploy, and OpenCode, TanStack Start, Better Auth, Postgres, Resend, PostHog, GitHub and Cloudflare start free.
date: 2026-12-05
author: Raphael Morency
---

# The $5/mo startup stack

<p class="post-hook">One small server runs your app. The rest starts free.</p>

<div class="post-logos">
<span class="fill"><img src="/blog/logos/dokploy.png" alt="Dokploy"></span>
<span><img class="logo-light" src="/blog/logos/opencode.svg" alt="OpenCode"><img class="logo-dark" src="/blog/logos/opencode-dark.svg" alt=""></span>
<span><img class="logo-light" src="/blog/logos/tanstack.svg" alt="TanStack Start"><img class="logo-dark" src="/blog/logos/tanstack-dark.svg" alt=""></span>
<span><img class="logo-light" src="/blog/logos/better-auth.svg" alt="Better Auth"><img class="logo-dark" src="/blog/logos/better-auth-dark.svg" alt=""></span>
<span><img src="/blog/logos/postgresql.svg" alt="Postgres"></span>
<span><img class="logo-light" src="/blog/logos/resend.svg" alt="Resend"><img class="logo-dark" src="/blog/logos/resend-dark.svg" alt=""></span>
<span><img src="/blog/logos/posthog.svg" alt="PostHog"></span>
<span class="fill"><img src="/blog/logos/stripe.png" alt="Stripe"></span>
<span><img class="logo-light" src="/blog/logos/github.svg" alt="GitHub"><img class="logo-dark" src="/blog/logos/github-dark.svg" alt=""></span>
<span><img src="/blog/logos/cloudflare.svg" alt="Cloudflare"></span>
</div>

You can run a startup on about $5 a month. A $4.54 OVH server runs your app, your Postgres database and your deploys through Dokploy, and a .com adds $0.93 a month. Every other tool in this stack starts on a free plan, and Stripe charges only when you make a sale. Prices below are from each tool's pricing page on December 5, 2026.

## What does this stack cost each month?

| Job | Tool | Cost | Instead of |
|---|---|---|---|
| Server | [OVH VPS-1](https://us.ovhcloud.com/vps/) | $4.54/mo | |
| Deploys | [Dokploy](https://dokploy.com/) | Free | Vercel Pro, $20/mo |
| Coding agent | [OpenCode](https://opencode.ai/) | Free | Claude Pro, $20/mo |
| Frontend and backend | [TanStack Start](https://tanstack.com/start) | Free | Supabase functions |
| Sign-in | [Better Auth](https://www.better-auth.com/) | Free | Clerk Pro, $25/mo past 50,000 users |
| Database | [Postgres](https://www.postgresql.org/) | Free | Supabase Pro, $25/mo |
| Email | [Resend](https://resend.com/pricing) | Free up to 3,000 a month | SendGrid |
| Analytics and errors | [PostHog](https://posthog.com/pricing) | Free up to 1M events a month | Sentry, Mixpanel, Google Analytics |
| Payments | [Stripe](https://stripe.com/us/pricing) | 2.9% + 30¢ a sale | |
| Code and CI | [GitHub](https://github.com/pricing) | Free | CircleCI |
| Domain and DNS | [Cloudflare](https://www.cloudflare.com/plans/) | $11.17/yr | Namecheap, $18.48/yr renewal |

Before your first sale, the stack costs $5.47 a month: $4.54 for the server and $0.93 for the domain. Stripe's fee grows with revenue. At 20 sales of $50, you'd pay Stripe $35 on $1,000.

Three of the paid tools this stack replaces, Vercel Pro, Supabase Pro and Claude Pro, cost $65 a month together before usage charges.

## Dokploy, instead of Vercel

![Dokploy's website](/blog/5-dollar-startup-stack/dokploy.webp)

Rent a $4.54-a-month [OVH VPS](https://us.ovhcloud.com/vps/) and [Dokploy](https://dokploy.com/) turns it into your own Vercel. It's free to self-host. It deploys each push from GitHub, sets up SSL, and backs up your database to S3-compatible storage. You can roll back to an earlier release from its dashboard.

The OVH VPS-1 gives you 2 vCores, 4 GB of RAM and 40 GB of NVMe storage, with a daily backup. Your app, Postgres and Dokploy share that one machine. When you outgrow it, the next size up has 4 vCores and 8 GB for $8.50 a month. [Vercel Pro](https://vercel.com/pricing) starts at $20 a month before usage.

## OpenCode, instead of Claude Code

![OpenCode's website](/blog/5-dollar-startup-stack/opencode.webp)

[OpenCode](https://opencode.ai/) is the open-source coding agent 22 million developers use every month. It comes with free models, so you can start building before you pay for a subscription. When you want a stronger model, you can connect Claude, GPT or Gemini with your own key.

Claude Code needs a [Claude plan](https://claude.com/pricing), and Pro costs $20 a month, or $17 billed yearly.

## TanStack Start, instead of Supabase functions

![TanStack Start's website](/blog/5-dollar-startup-stack/tanstack-start.webp)

[TanStack Start](https://tanstack.com/start) puts your frontend and backend in one full-stack React app. Server functions run on your own server next to the pages, so you skip a separate backend and its bill. You get type-safe routing, server rendering and streaming.

OpenProfit runs on it, from the landing page to the dashboard.

## Better Auth, instead of Clerk

![Better Auth's website](/blog/5-dollar-startup-stack/better-auth.webp)

[Better Auth](https://www.better-auth.com/) is free, open-source auth that keeps your users in your own database, so you never pay per user. Passkeys, magic links and Google sign-in come built in.

[Clerk](https://clerk.com/pricing) is free up to 50,000 monthly retained users, then its Pro plan costs $25 a month, or $20 billed yearly.

## Postgres, instead of Supabase

![The PostgreSQL website](/blog/5-dollar-startup-stack/postgresql.webp)

[Postgres](https://www.postgresql.org/) is the open-source database OpenAI [scaled to 800 million ChatGPT users](https://openai.com/index/scaling-postgresql/). Run it on your server next to your app and you skip the database bill. Dokploy creates the database in a few clicks and backs it up on a schedule.

[Supabase Pro](https://supabase.com/pricing) starts at $25 a month.

## Resend, instead of SendGrid

![Resend's website](/blog/5-dollar-startup-stack/resend.webp)

[Resend](https://resend.com/) sends email from your app with one API call once you connect your domain. The [free plan](https://resend.com/pricing) covers 3,000 emails a month, up to 100 a day. That's enough for sign-in links and receipts in your first months.

## PostHog, instead of Sentry, Mixpanel and Google Analytics

![PostHog's website](/blog/5-dollar-startup-stack/posthog.webp)

[PostHog](https://posthog.com/) gives you error tracking, product analytics, web analytics and session replay in one tool. It's [free](https://posthog.com/pricing) for 1 million events and 100,000 exceptions a month.

## Stripe for payments

![Stripe's website](/blog/5-dollar-startup-stack/stripe.webp)

You can take your first payment with [Stripe](https://stripe.com/) today. It has no setup or monthly fees: you pay [2.9% + 30¢](https://stripe.com/us/pricing) when you make a sale. On a $10 sale that's 59¢, and on a $100 sale it's $3.20.

## GitHub, instead of CircleCI

![GitHub's website](/blog/5-dollar-startup-stack/github.webp)

[GitHub](https://github.com/) holds your code and runs your CI. The [free plan](https://github.com/pricing) gives you unlimited private repos and 2,000 Actions minutes a month. Dokploy deploys each push to your main branch, so your tests and your deploys live in one place.

## Cloudflare, instead of Namecheap

![Cloudflare's website](/blog/5-dollar-startup-stack/cloudflare.webp)

[Cloudflare](https://www.cloudflare.com/) sells your domain at cost: $11.17 a year for a .com. Namecheap renews one at $18.48. The free plan adds DNS, caching, DDoS protection, and Turnstile to keep bots off your signup form.

## Common questions

**What is the cheapest tech stack for a startup?** One small VPS running your app and Postgres with Dokploy, plus free tiers for everything else. With an OVH VPS-1 and a .com from Cloudflare, that comes to $5.47 a month before Stripe's fees.

**Can you run a SaaS on a $5 VPS?** Yes. The $4.54 OVH VPS-1 has 2 vCores and 4 GB of RAM, enough for a web app, its Postgres database and Dokploy while you find your first customers.

**Is Dokploy a good Vercel alternative?** Dokploy gives you Vercel's main workflow on your own server: deploys on every GitHub push, preview deployments, SSL and rollbacks. You pay for the server and nothing per seat.

**Do you need Supabase if you self-host Postgres?** You need Supabase only for its extras, like its dashboard and realtime features. Postgres on your server plus Better Auth covers the database and sign-in for free.

**How much does Stripe cost for a small SaaS?** 2.9% + 30¢ for each card payment in the US, with no monthly fee. A $20 subscription costs you 88¢ a month in fees.

## See every cost in one place

Connect your stack to OpenProfit and every bill lands in one place, next to the revenue Stripe brings in. You see what each product earns after its costs, every month. If one of your tools isn't on the [integrations list](/integrations) yet, [request it on GitHub](https://github.com/lobbystack/openprofit/issues/new?template=connector.yml) and we'll add it.
