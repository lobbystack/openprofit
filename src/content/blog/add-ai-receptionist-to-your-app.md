---
title: Add an AI receptionist to your app in 9 steps
description: How to add an AI receptionist to your app with LobbyStack's partner API: create an account, make an API key, copy the prompt into Claude Code, and each customer gets their own receptionist.
date: 2026-12-05
author: Raphael Morency
---

# The easiest way to add an AI receptionist to your app

<p class="post-hook">On LobbyStack's cloud or your own server, with Claude Code writing the code.</p>

<div class="post-logos">
<span class="fill"><img src="/blog/logos/lobbystack.svg" alt="LobbyStack"></span>
<span><img src="/blog/logos/claude.svg" alt="Claude Code"></span>
</div>

You can add an AI receptionist to your app in nine steps. Create a LobbyStack partner account, make an API key, copy a ready-made prompt into Claude Code and let it build the settings page, call history and webhooks. Each of your customers then gets their own receptionist, and you bill them yourself at your own price.

## How do you add an AI receptionist to your app?

| Step | What you do | Where |
|---|---|---|
| 1 | Pick the cloud or self-hosting | [LobbyStack](https://lobbystack.com/white-label) |
| 2 | Create your account | Partner sign-up page |
| 3 | Name your agency | Partner console |
| 4 | Open API keys | Partner console |
| 5 | Pick the key's access | Partner console |
| 6 | Copy the key | Partner console |
| 7 | Copy the prompt | LobbyStack's MCP page |
| 8 | Give it to Claude Code | Your app's project |
| 9 | Watch your customers show up | Partner console |

[LobbyStack](https://lobbystack.com/) is an open-source AI receptionist, and its partner program lets you put receptionists inside your own product. The code is on [GitHub](https://github.com/lobbystack/lobbystack).

## Step 1: Choose the cloud or your own server

![LobbyStack's partner tiers](/blog/add-ai-receptionist-to-your-app/partner-tiers.webp)

Use LobbyStack's cloud, which is free to start with no card, and move to a paid tier as you grow. Or run it on your own server for free, since it's open source under the MIT license. The [partner tiers](https://lobbystack.com/white-label) list what each includes, and every partner feature also works when you self-host.

## Step 2: Create your account

![The partner sign-up page](/blog/add-ai-receptionist-to-your-app/create-account.webp)

Go to [app.lobbystack.com/partner/signup](https://app.lobbystack.com/partner/signup) and create your account with your email or Google. If you self-host, it's the same page on your own domain.

## Step 3: Name your agency

![The company name form](/blog/add-ai-receptionist-to-your-app/name-agency.webp)

Enter your company name and pick your dashboard address. That's where your clients sign in, under your brand.

## Step 4: Open API keys

![The API keys page in the partner console](/blog/add-ai-receptionist-to-your-app/api-keys.webp)

The partner console opens. Click API keys in the sidebar, then Create API key.

## Step 5: Pick the key's access

![The access options for a new key](/blog/add-ai-receptionist-to-your-app/key-access.webp)

Name the key after your app and tick `businesses:create`, so your app can add a receptionist for each customer.

## Step 6: Copy the key

![The new key, shown once](/blog/add-ai-receptionist-to-your-app/copy-key.webp)

Copy the key and save it in your app's environment variables. The console shows it once, so don't lose it. If you do, create a new one.

## Step 7: Copy the prompt

![LobbyStack's prompts for coding agents](/blog/add-ai-receptionist-to-your-app/prompt.webp)

On LobbyStack's MCP page, copy the prompt called Add it to your product. It tells your coding agent which docs to read and what to build.

## Step 8: Give it to Claude Code

![Claude Code](/blog/add-ai-receptionist-to-your-app/claude-code.webp)

Paste the prompt into [Claude Code](https://claude.com/product/claude-code) in your app's project. It shows you a plan, then builds the settings page, call history and webhooks.

## Step 9: Your customers show up

![The businesses list in the partner console](/blog/add-ai-receptionist-to-your-app/businesses.webp)

Each customer gets their own receptionist, and you see them all in the console with their minutes and chats. You bill them yourself, at your price, on your own Stripe account.

## Common questions

**How do you add an AI receptionist to your app?** Create a LobbyStack partner account, make an API key that can create businesses, and have a coding agent build the integration from LobbyStack's prompt. Your app then creates a receptionist for each customer through the API.

**Can you use LobbyStack's API without hosting anything?** Yes. The cloud version is free to start with no card. You can also run the whole partner program on your own server for free.

**Which API key access does your app need?** `businesses:create`, so your app can add a receptionist for each customer. Name the key after your app so you can find it later.

**Who bills the customers?** You do. You set the prices and bill on your own Stripe account.

**Do you need Claude Code?** The steps use Claude Code, and the prompt tells a coding agent which LobbyStack docs to read and what to build.

## See every cost in one place

Connect your stack to OpenProfit and every bill lands in one place, next to the revenue Stripe brings in. You see what each product earns after its costs, every month, including the voice and AI usage behind each receptionist. If one of your tools isn't on the [integrations list](/integrations) yet, [request it on GitHub](https://github.com/lobbystack/openprofit/issues/new?template=connector.yml) and we'll add it.
