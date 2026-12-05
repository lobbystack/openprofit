---
title: The tech stack behind an open-source AI receptionist
description: The 10-tool stack behind LobbyStack, an open-source AI receptionist: Next.js, Postgres, Redis, Drizzle, Better Auth, AI SDK, GPT-Live, Twilio and Dokploy on one 8 GB server.
date: 2026-12-05
author: Raphael Morency
---

# The 10-tool stack behind an open-source AI receptionist

<p class="post-hook">It answers real business calls 24/7 from one server.</p>

<div class="post-logos">
<span><img src="/blog/logos/nextjs.svg" alt="Next.js"></span>
<span><img src="/blog/logos/postgresql.svg" alt="Postgres"></span>
<span><img src="/blog/logos/redis.svg" alt="Redis"></span>
<span><img class="logo-light" src="/blog/logos/drizzle.svg" alt="Drizzle"><img class="logo-dark" src="/blog/logos/drizzle-dark.svg" alt=""></span>
<span><img class="logo-light" src="/blog/logos/better-auth.svg" alt="Better Auth"><img class="logo-dark" src="/blog/logos/better-auth-dark.svg" alt=""></span>
<span><img class="logo-light" src="/blog/logos/vercel.svg" alt="AI SDK"><img class="logo-dark" src="/blog/logos/vercel-dark.svg" alt=""></span>
<span><img class="logo-light" src="/blog/logos/openai.svg" alt="GPT-Live"><img class="logo-dark" src="/blog/logos/openai-dark.svg" alt=""></span>
<span><img src="/blog/logos/twilio.svg" alt="Twilio"></span>
<span class="fill"><img src="/blog/logos/dokploy.png" alt="Dokploy"></span>
<span class="fill"><img src="/blog/logos/lobbystack.svg" alt="LobbyStack"></span>
</div>

LobbyStack, an open-source AI receptionist, runs on 10 pieces. Next.js serves the app and the API, Postgres holds the data and Redis runs the jobs after each call. OpenAI's GPT-Live does the voice for 5¢ a minute, an AI SDK agent handles bookings and Twilio brings the calls in. Dokploy deploys it all to one 8 GB server.

## What is in the stack of an open-source AI receptionist?

| Job | Tool | Cost | What it does |
|---|---|---|---|
| App and API | [Next.js](https://nextjs.org/) | Free | Dashboard, website chat widget and API in one app |
| Database | [Postgres](https://www.postgresql.org/) | Free | Calls, bookings and contacts, with row-level security |
| Queues | [Redis](https://redis.io/) | Free | Jobs that run after a call |
| Database code | [Drizzle](https://orm.drizzle.team/) | Free | Typed queries |
| Sign-in | [Better Auth](https://www.better-auth.com/) | Free | Email codes, Google and passkeys |
| Agent | [AI SDK](https://ai-sdk.dev/) | Free | Books, cancels and transfers |
| Voice | [GPT-Live](https://developers.openai.com/api/docs/models/gpt-live-1.1) | 5¢ a minute | Talks with the caller |
| Phone lines | [Twilio](https://www.twilio.com/) | Pay per minute | Brings calls in over SIP |
| Hosting | [Dokploy](https://dokploy.com/) | Free | Deploys to one 8 GB server |
| Product | [LobbyStack](https://lobbystack.com/) | Free to self-host | The receptionist itself |

Everything except the voice and the phone line is open-source software you run yourself. Costs for those two are in [this breakdown of what an AI receptionist costs per minute](/blog/ai-receptionist-cost-per-minute), and the memory use is in the [720 MB RAM measurement](/blog/ai-receptionist-720mb-ram). This list was read from the repository on December 5, 2026.

## Next.js for the app and the API

![Next.js's website](/blog/ai-receptionist-tech-stack/nextjs.webp)

One [Next.js](https://nextjs.org/) app serves the owner's dashboard, the website chat widget and the whole API, so there's one thing to deploy. LobbyStack runs on Next.js 16.4.

## Postgres for the database

![The PostgreSQL website](/blog/ai-receptionist-tech-stack/postgresql.webp)

Every call, booking and contact lives in [Postgres](https://www.postgresql.org/), and row-level security keeps each business's data apart. The pgvector extension searches a business's knowledge in the same database, so there's no separate vector store to run.

## Redis for the queues

![The Redis website](/blog/ai-receptionist-tech-stack/redis.webp)

[Redis](https://redis.io/) and [BullMQ](https://bullmq.io/) run the work that happens after a call, like texting confirmations and saving the call recording. The caller never waits on it.

## Drizzle for database code

![Drizzle's website](/blog/ai-receptionist-tech-stack/drizzle.webp)

[Drizzle](https://orm.drizzle.team/) writes the Postgres queries in TypeScript. A renamed column breaks the build before it can break a live call.

## Better Auth for sign-in

![Better Auth's website](/blog/ai-receptionist-tech-stack/better-auth.webp)

[Better Auth](https://www.better-auth.com/) handles email codes, Google sign-in and passkeys, stored in the app's own database. That replaces a paid auth service, and nothing is charged per user.

## AI SDK for the agent

![AI SDK's website](/blog/ai-receptionist-tech-stack/ai-sdk.webp)

The receptionist's brain is an agent built with the [AI SDK](https://ai-sdk.dev/). It has tools to book, cancel and transfer. Website chat and phone calls share the same agent, so a booking works the same way on both.

## GPT-Live for the voice

![OpenAI's GPT-Live model page](/blog/ai-receptionist-tech-stack/gpt-live.webp)

[GPT-Live](https://developers.openai.com/api/docs/models/gpt-live-1.1) is OpenAI's voice model. It talks with the caller and hands bookings to the agent while it keeps the conversation going. It costs 5¢ a minute, as listed on OpenAI's model page.

## Twilio for phone lines

![Twilio's SIP trunking page](/blog/ai-receptionist-tech-stack/twilio.webp)

Calls come in on [Twilio](https://www.twilio.com/) numbers and go straight to OpenAI over a SIP trunk. Telnyx works too, if you'd rather use it. See Twilio's [SIP trunking pricing](https://www.twilio.com/en-us/sip-trunking/pricing/us).

## Dokploy for hosting

![Dokploy's website](/blog/ai-receptionist-tech-stack/dokploy.webp)

Production runs on one 8 GB server with [Dokploy](https://dokploy.com/). A new release starts before the old one stops, and the old worker gets 31 minutes to wait for live calls to end. A matching [OVH VPS-2](https://us.ovhcloud.com/vps/) has 8 GB of RAM.

## LobbyStack, the stack put together

![LobbyStack's GitHub repository](/blog/ai-receptionist-tech-stack/lobbystack.webp)

Put together, these pieces are [LobbyStack](https://lobbystack.com/), an open-source AI receptionist. It answers calls, books appointments and texts confirmations. You can host it yourself for free under the MIT license, and the code is on [GitHub](https://github.com/lobbystack/lobbystack). The [hosted plans](https://lobbystack.com/pricing) start free with 30 voice minutes.

## Common questions

**What tech stack does an AI receptionist need?** A web app, a database, a job queue, a voice model, a phone line and a place to host it. LobbyStack uses Next.js, Postgres, Redis, GPT-Live, Twilio and Dokploy, with the AI SDK for the agent.

**Can you build an AI receptionist with Next.js and Postgres?** Yes. LobbyStack's app, API and dashboard are one Next.js app, and Postgres stores everything, including the knowledge search through pgvector.

**How does an AI receptionist answer phone calls?** The call comes in on a Twilio number and goes over a SIP trunk to OpenAI's GPT-Live, which talks to the caller. A worker attaches to the call and answers the voice model's requests, like booking an appointment.

**What does GPT-Live cost?** 5¢ a minute of active conversation, according to OpenAI's model page.

**Can you self-host an open-source AI receptionist?** Yes. LobbyStack is MIT-licensed. You pay for your server, Twilio and OpenAI.

## See every cost in one place

Connect your stack to OpenProfit and every bill lands in one place, next to the revenue Stripe brings in. You see what each product earns after its costs, every month, from the server to the OpenAI usage behind it. If one of your tools isn't on the [integrations list](/integrations) yet, [request it on GitHub](https://github.com/lobbystack/openprofit/issues/new?template=connector.yml) and we'll add it.
