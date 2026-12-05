---
title: AI receptionist cost: 6¢ a minute, with December 2026 prices
description: How much does an AI receptionist cost to run? About 6¢ a minute over 30 days of live calls. OpenAI's GPT-Live is 5¢, a Twilio SIP trunk 0.7¢, and a GPT-6 Luna backend under 0.1¢.
date: 2026-12-05
author: Raphael Morency
---

# Make an AI receptionist that costs 6¢ a minute to run

<p class="post-hook">The three pieces and what each costs, from 30 days of live calls.</p>

<div class="post-logos">
<span><img class="logo-light" src="/blog/logos/openai.svg" alt="OpenAI GPT-Live"><img class="logo-dark" src="/blog/logos/openai-dark.svg" alt=""></span>
<span><img src="/blog/logos/twilio.svg" alt="Twilio"></span>
<span><img class="logo-light" src="/blog/logos/openai.svg" alt="OpenAI GPT-6 Luna"><img class="logo-dark" src="/blog/logos/openai-dark.svg" alt=""></span>
<span class="fill"><img src="/blog/logos/lobbystack.svg" alt="LobbyStack"></span>
</div>

How much does an AI receptionist cost? About 5.8¢ a minute to run, before the server. That figure comes from the production calls of LobbyStack, an open-source AI receptionist, over the 30 days to December 5, 2026. OpenAI's GPT-Live voice model is 5¢ of it, Twilio's phone line 0.7¢, and the backend model under 0.1¢.

## How much does an AI receptionist cost per minute?

| Job | Tool | Cost per minute | What it does |
|---|---|---|---|
| Voice | [GPT-Live](https://developers.openai.com/api/docs/models/gpt-live-1.1) | 5¢ | Talks with the caller |
| Phone line | [Twilio SIP trunk](https://www.twilio.com/en-us/sip-trunking/pricing/us) | 0.72¢ | Carries the call to the AI |
| Backend | GPT-6 Luna | 0.06¢ | Checks the calendar and the business's info |
| Total | | About 5.8¢ | Before the server |

The voice is almost the whole bill. Phone line and backend together add about 0.8¢ on top of GPT-Live's 5¢.

These are measured costs, not list prices. They come from the production events of LobbyStack's live calls over the last 30 days. The GPT-Live rate comes from OpenAI's model page.

## GPT-Live for the voice

![OpenAI's GPT-Live model page](/blog/ai-receptionist-cost-per-minute/gpt-live.webp)

[GPT-Live](https://developers.openai.com/api/docs/models/gpt-live-1.1) is OpenAI's voice model, and it listens while it talks. Callers can cut in like they would with a person. It's the biggest cost by far, at a flat 5¢ a minute of active conversation, as listed on [OpenAI's model page](https://developers.openai.com/api/docs/models/gpt-live-1.1).

## Twilio for the phone line

![Twilio's SIP trunking page](/blog/ai-receptionist-cost-per-minute/twilio.webp)

[Twilio](https://www.twilio.com/) carries each call from the caller's phone to the AI over a SIP trunk, and the audio goes straight to OpenAI. Across 100 phone calls, Twilio billed $0.6888 for 95.1 minutes, which is 0.72¢ a minute. See Twilio's [SIP trunking pricing](https://www.twilio.com/en-us/sip-trunking/pricing/us) for rates in your country.

## GPT-6 Luna for the backend

![OpenAI's GPT-6 Luna model](/blog/ai-receptionist-cost-per-minute/gpt-6-luna.webp)

When a caller wants to book or asks something specific, a backend model checks the calendar and the business's info while the voice keeps talking. LobbyStack uses OpenAI's GPT-6 Luna for that. Over 325.6 call minutes, phone and browser calls together, it cost $0.1869, or 0.06¢ a minute. See [OpenAI's pricing page](https://developers.openai.com/api/docs/pricing) for current rates.

## LobbyStack, instead of Reception.ai

![LobbyStack's self-hosting page](/blog/ai-receptionist-cost-per-minute/lobbystack.webp)

[LobbyStack](https://lobbystack.com/) is built on these three pieces: a full AI receptionist with bookings, texts and transfers that you can host yourself instead of building your own. Self-hosting is free under the MIT license, so you pay the 6¢ a minute plus a server. The code is on [GitHub](https://github.com/lobbystack/lobbystack).

If you'd rather not host it, the [hosted plans](https://lobbystack.com/pricing) start free with 30 voice minutes and a number for 14 days. Starter is $30 a month, or $24 billed yearly, with 150 voice minutes and then $0.20 a minute. Pro is $100 a month with 500 minutes and then $0.18.

[Reception.ai](https://reception.ai/pricing) charges $29 a month for its Basic plan, which includes 75 minutes, then $0.40 a minute. That overage rate is about seven times the 5.8¢ it costs to run a minute on this stack.

## Common questions

**How much does an AI receptionist cost per minute?** Running one costs about 5.8¢ a minute before the server, measured over 30 days of live calls to December 5, 2026. GPT-Live is 5¢, the Twilio phone line 0.72¢ and the backend model 0.06¢.

**How much does OpenAI's GPT-Live cost per minute?** 5¢ a minute of active conversation, according to OpenAI's GPT-Live 1.1 model page. It's the largest part of an AI receptionist's cost.

**How much does a Twilio SIP trunk cost per minute?** Over 100 phone calls and 95.1 billed minutes, Twilio charged $0.6888, which is 0.72¢ a minute. Your rate depends on your country and the type of number you use.

**Does the 6¢ include the server?** No. The 5.8¢ covers the voice, the phone line and the backend model. A self-hosted receptionist also needs a server to run on.

**How much do hosted AI receptionists charge per minute?** It varies by plan. Reception.ai's Basic plan is $29 a month with 75 minutes, then $0.40 a minute. LobbyStack's Starter plan is $30 a month with 150 minutes, then $0.20 a minute.

## See every cost in one place

Connect your stack to OpenProfit and every bill lands in one place, next to the revenue Stripe brings in. You see what each product earns after its costs, every month, including the OpenAI and Twilio usage behind a voice product. If one of your tools isn't on the [integrations list](/integrations) yet, [request it on GitHub](https://github.com/lobbystack/openprofit/issues/new?template=connector.yml) and we'll add it.
