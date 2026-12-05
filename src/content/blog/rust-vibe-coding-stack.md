---
title: Rust vibe coding stack for 2026: Dioxus, Turso, Codex
description: A Rust vibe coding stack for 2026. Dioxus builds web, desktop, mobile and server in one codebase, axum_session_auth handles sign-in, Turso stores data, Bacon checks code and Codex writes it.
date: 2026-12-05
author: Raphael Morency
---

# The Rust vibe coding stack for 2026

<p class="post-hook">One codebase for your web, desktop and mobile apps and your server.</p>

<div class="post-logos">
<span class="fill"><img src="/blog/logos/dioxus.png" alt="Dioxus"></span>
<span class="fill"><img src="/blog/logos/axum-session-auth.png" alt="axum_session_auth"></span>
<span><img class="logo-light" src="/blog/logos/turso.svg" alt="Turso"><img class="logo-dark" src="/blog/logos/turso-dark.svg" alt=""></span>
<span><img src="/blog/logos/bacon.svg" alt="Bacon"></span>
<span><img class="logo-light" src="/blog/logos/codex.svg" alt="Codex"><img class="logo-dark" src="/blog/logos/codex-dark.svg" alt=""></span>
</div>

A Rust vibe coding stack works because the compiler checks what your AI agent writes. Dioxus gives you one codebase for web, desktop, mobile and server. axum_session_auth handles sign-in, Turso stores your data, Bacon rechecks every save and Codex writes the code.

## Which tools make up a Rust vibe coding stack?

| Job | Tool | What it does | Instead of |
|---|---|---|---|
| App framework | [Dioxus](https://dioxuslabs.com/) | One Rust codebase for web, desktop, mobile and server | React Native |
| Sign-in | [axum_session_auth](https://github.com/AscendingCreations/AxumSessionAuth) | Users and sessions in your own database | Clerk |
| Database | [Turso](https://turso.tech/) | SQLite rewritten in Rust | |
| Background checks | [Bacon](https://dystroy.org/bacon/) | Rechecks code on every save | |
| Coding agent | [Codex](https://openai.com/codex/) | OpenAI's agent, written in Rust | |
| AI bills vs revenue | OpenProfit | Your AI costs next to your Stripe revenue | |

## Dioxus, instead of React Native

![Dioxus's website](/blog/rust-vibe-coding-stack/dioxus.webp)

[Dioxus](https://dioxuslabs.com/) gives you one Rust codebase for your web, desktop and mobile apps and your server. Change the UI and you see it in milliseconds, with no rebuild. That quick loop suits vibe coding, where the agent changes the UI many times an hour.

## axum_session_auth, instead of Clerk

![axum_session_auth's website](/blog/rust-vibe-coding-stack/axum-session-auth.webp)

[axum_session_auth](https://github.com/AscendingCreations/AxumSessionAuth) is the sign-in Dioxus's own docs use. It runs inside your app and keeps users and sessions in your database, so you never pay per user.

## Turso for the database

![Turso's website](/blog/rust-vibe-coding-stack/turso.webp)

[Turso](https://turso.tech/) is SQLite rewritten in Rust, and it still reads your SQLite files. The same database runs on your server, your desktop app and in the browser.

## Bacon for background checks

![Bacon's website](/blog/rust-vibe-coding-stack/bacon.webp)

[Bacon](https://dystroy.org/bacon/) rechecks your code every time your agent saves a file, so errors and failing tests show up right away. One key switches it to Clippy's 800 lints.

## Codex for the coding agent

![Codex's website](/blog/rust-vibe-coding-stack/codex.webp)

[Codex](https://openai.com/codex/) is OpenAI's coding agent, and it is written in Rust itself. It comes with your ChatGPT plan, and the compiler tells it exactly what to fix.

## Common questions

**What is the best stack for vibe coding in Rust?** Dioxus for the app, axum_session_auth for sign-in, Turso for the database, Bacon for background checks and Codex as the agent. The compiler catches many mistakes the agent makes before you run anything.

**Can one Rust codebase build web, desktop and mobile apps?** Yes. Dioxus gives you one Rust codebase for web, desktop and mobile apps and the server, and UI changes show up in milliseconds with no rebuild.

**What is Turso?** SQLite rewritten in Rust that still reads your SQLite files. The same database runs on your server, your desktop app and in the browser.

**What does Bacon do?** It rechecks your code every time your agent saves a file, so errors and failing tests show up right away. One key switches it to Clippy's 800 lints.

**Does vibe coding raise your AI bill?** Yes, because agents run many requests. Put your OpenAI and Anthropic costs next to your Stripe revenue to see what each app makes after them.

## See every cost in one place

Connect your AI providers to OpenProfit and every bill lands in one place, next to the revenue Stripe brings in. You see what each product earns after its costs, every month. If one of your tools isn't on the [integrations list](/integrations) yet, [request it on GitHub](https://github.com/lobbystack/openprofit/issues/new?template=connector.yml) and we'll add it.
