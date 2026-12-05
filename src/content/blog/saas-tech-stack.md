---
title: My whole SaaS runs on 6 tools: a SaaS tech stack
description: The SaaS tech stack one founder runs alone. Claude Code writes the code, Railway hosts it, Polar takes payments, Resend sends email, PostHog tracks users and OpenProfit shows the profit.
date: 2026-12-05
author: Raphael Morency
---

# My whole SaaS runs on 6 tools

<p class="post-hook">I run a software company alone. This is the stack, from the first commit to tax time.</p>

<div class="post-logos">
<span><img src="/blog/logos/claude.svg" alt="Claude Code"></span>
<span><img class="logo-light" src="/blog/logos/railway.svg" alt="Railway"><img class="logo-dark" src="/blog/logos/railway-dark.svg" alt=""></span>
<span><img src="/blog/logos/polar.svg" alt="Polar"></span>
<span><img class="logo-light" src="/blog/logos/resend.svg" alt="Resend"><img class="logo-dark" src="/blog/logos/resend-dark.svg" alt=""></span>
<span><img src="/blog/logos/posthog.svg" alt="PostHog"></span>
</div>

A SaaS tech stack for one person needs six jobs covered: code, hosting, payments, email, analytics and profit. I use Claude Code to write the code, Railway to host it, Polar to take payments, Resend for email, PostHog for analytics and OpenProfit to see what each app earns after costs.

## What is in a solo founder's SaaS stack?

| Job | Tool | What it does for me |
|---|---|---|
| Writing code | [Claude Code](https://claude.com/product/claude-code) | Edits the repo and runs the tests from my terminal |
| Hosting | [Railway](https://railway.com/) | Deploys on every push, with Postgres in the same project |
| Payments | [Polar](https://polar.sh/) | Merchant of record that handles sales tax and VAT |
| Email | [Resend](https://resend.com/pricing) | Sign-in links and weekly reports with one API call |
| Analytics | [PostHog](https://posthog.com/pricing) | Funnels and session replays |
| Profit and taxes | OpenProfit | Profit per app and the numbers for my tax return |

## Claude Code for writing the code

![Claude Code's website](/blog/saas-tech-stack/claude-code.webp)

[Claude Code](https://claude.com/product/claude-code) writes the code. I describe a bug or a feature in plain English, and it reads the repo, edits the files and runs the tests from my terminal. That makes it a coding agent for one person doing the work of a team, since I review a change instead of typing every line.

## Railway for hosting

![Railway's website](/blog/saas-tech-stack/railway.webp)

I push to GitHub and [Railway](https://railway.com/) deploys the app. The Postgres database lives in the same project, so the app and its data share one dashboard and one bill. There is no separate database vendor to set up or pay.

## Polar for payments

![Polar's website](/blog/saas-tech-stack/polar.webp)

[Polar](https://polar.sh/) is the merchant of record. It collects sales tax and VAT, and it handles refunds and chargebacks. As a solo founder I don't register for tax in each country myself, and that is paperwork I never touch.

## Resend for email

![Resend's website](/blog/saas-tech-stack/resend.webp)

Sign-in links and weekly reports go out through [Resend](https://resend.com/) with one API call. The [free plan](https://resend.com/pricing) covers 3,000 emails a month, enough for the first customers of a new SaaS.

## PostHog for analytics

![PostHog's website](/blog/saas-tech-stack/posthog.webp)

[PostHog](https://posthog.com/) shows where signups drop off and lets me watch replays of real sessions. PostHog says 97% of its users pay $0, so you can use it from your first visitor without a bill. See its [pricing page](https://posthog.com/pricing) for the free allowance.

## Common questions

**What tech stack should a solo founder use for a SaaS?** Pick one tool per job and keep each simple: a coding agent, a host that deploys from GitHub with a database included, a merchant of record, an email API and an analytics tool. This post lists the six I use.

**What is a merchant of record?** A merchant of record is the company that sells your product to the customer on your behalf. It collects and pays sales tax and VAT, and it handles refunds and chargebacks. Polar does this for you.

**Can you run a SaaS alone?** Yes. A coding agent writes and tests the code, Railway deploys it on every push, and Polar handles tax. The one job left is watching the money, which is what OpenProfit covers.

**What does Resend cost for a new SaaS?** The free plan covers 3,000 emails a month, which is enough for sign-in links and weekly reports while you have your first customers.

**How do you track profit for a small SaaS?** Add up revenue from your payment provider and every bill from hosting, email and AI. OpenProfit does this for you and shows the profit for each app.

## See every cost in one place

Connect your stack to OpenProfit and every bill lands in one place, next to the revenue Polar and Stripe bring in. You see what each product earns after its costs, every month. If one of your tools isn't on the [integrations list](/integrations) yet, [request it on GitHub](https://github.com/lobbystack/openprofit/issues/new?template=connector.yml) and we'll add it.
