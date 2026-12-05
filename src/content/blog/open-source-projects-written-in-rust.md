---
title: 6 open source projects written in Rust you've likely used
description: Codex, Firecracker, Pingora, Microsoft Edit, Vaultwarden and RustDesk are open source projects written in Rust. You may already use them through ChatGPT, AWS Lambda, Cloudflare or Windows 11.
date: 2026-12-05
author: Raphael Morency
---

# 6 repos written in Rust

<p class="post-hook">You've probably used some of these without knowing it.</p>

<div class="post-logos">
<span><img class="logo-light" src="/blog/logos/codex.svg" alt="Codex"><img class="logo-dark" src="/blog/logos/codex-dark.svg" alt=""></span>
<span class="fill"><img src="/blog/logos/firecracker.png" alt="Firecracker"></span>
<span><img src="/blog/logos/cloudflare.svg" alt="Pingora by Cloudflare"></span>
<span><img src="/blog/logos/ms-edit.svg" alt="Microsoft Edit"></span>
<span><img class="logo-light" src="/blog/logos/vaultwarden.svg" alt="Vaultwarden"><img class="logo-dark" src="/blog/logos/vaultwarden-dark.svg" alt=""></span>
<span class="fill"><img src="/blog/logos/rustdesk.png" alt="RustDesk"></span>
</div>

Six open source projects written in Rust run more of your software than you might expect. Codex is OpenAI's coding agent, Firecracker runs AWS Lambda, Pingora replaced Nginx at Cloudflare, Microsoft Edit ships with Windows 11, and Vaultwarden and RustDesk run on small home servers. Star counts below are from GitHub on December 5, 2026.

## Which open source projects are written in Rust?

| Where you've met it | Project | GitHub stars | What it does |
|---|---|---|---|
| Your terminal | [Codex](https://github.com/openai/codex) | 137,420 | Coding agent |
| AWS Lambda | [Firecracker](https://firecracker-microvm.io/) | 38,364 | Tiny virtual machines |
| Cloudflare | [Pingora](https://github.com/cloudflare/pingora) | 28,324 | Proxy, instead of Nginx |
| Windows 11 | [Microsoft Edit](https://github.com/microsoft/edit) | 14,836 | Command-line text editor |
| Your own server | [Vaultwarden](https://github.com/dani-garcia/vaultwarden) | 72,159 | Self-hosted Bitwarden |
| Your own server | [RustDesk](https://rustdesk.com/) | 133,372 | Instead of TeamViewer |

## Codex, OpenAI's coding agent

![Codex's website](/blog/open-source-projects-written-in-rust/codex.webp)

OpenAI's coding agent is written in Rust, so it starts fast and stays light in your terminal. It comes with your ChatGPT plan and works in VS Code too. The [Codex repo](https://github.com/openai/codex) has 137,420 stars and an Apache-2.0 license.

## Firecracker, the engine behind AWS Lambda

![Firecracker's website](/blog/open-source-projects-written-in-rust/firecracker.webp)

[Firecracker](https://firecracker-microvm.io/) is the tiny virtual machine behind AWS Lambda, running over 15 trillion functions a month. Each one boots in under 125 milliseconds. You use it each time a Lambda function runs. The [GitHub repo](https://github.com/firecracker-microvm/firecracker) has 38,364 stars.

## Pingora, instead of Nginx

![Cloudflare's Pingora announcement](/blog/open-source-projects-written-in-rust/pingora.webp)

Cloudflare replaced Nginx with [Pingora](https://github.com/cloudflare/pingora), and it now handles over 40 million requests a second. You can build your own proxy or load balancer on it. The repo has 28,324 stars.

## Microsoft Edit, which ships with Windows 11

![Microsoft's Edit announcement](/blog/open-source-projects-written-in-rust/microsoft-edit.webp)

[Microsoft Edit](https://github.com/microsoft/edit) is Microsoft's new command-line text editor for Windows, and it's written in Rust. The whole app is under 250 kB, with mouse support and shortcuts like VS Code. It's MIT licensed, and the repo has 14,836 stars.

## Vaultwarden, a self-hosted Bitwarden

![Vaultwarden's website](/blog/open-source-projects-written-in-rust/vaultwarden.webp)

[Vaultwarden](https://github.com/dani-garcia/vaultwarden) runs your own Bitwarden password server on a small box. It works with the official Bitwarden apps and extensions, and it's much lighter than the official server. The repo has 72,159 stars.

## RustDesk, instead of TeamViewer

![RustDesk's website](/blog/open-source-projects-written-in-rust/rustdesk.webp)

[RustDesk](https://github.com/rustdesk/rustdesk) controls any computer remotely for free, like TeamViewer or AnyDesk. Run it on your own server, and your screen and files never pass through anyone else's. With 133,372 stars, it's the most starred project on this list after Codex.

## Common questions

**Is Codex written in Rust?** Yes. OpenAI's coding agent is written in Rust, so it starts fast and stays light in your terminal.

**What does AWS Lambda run on?** Firecracker, a tiny virtual machine written in Rust. It runs over 15 trillion functions a month, and each one boots in under 125 milliseconds.

**What did Cloudflare replace Nginx with?** Pingora, a Rust library for building proxies and load balancers. It handles over 40 million requests a second.

**Does Windows 11 have a Rust text editor?** Yes. Microsoft Edit is a command-line text editor written in Rust. The whole app is under 250 kB.

**Which Bitwarden server runs on a small box?** Vaultwarden. It works with the official Bitwarden apps and extensions, and it's much lighter than the official server.

## See every cost in one place

Free tools still sit next to paid ones in your stack. Connect it to OpenProfit and every bill lands in one place, next to the revenue Stripe brings in. You see what each product earns after its costs, every month. If one of your tools isn't on the [integrations list](/integrations) yet, [request it on GitHub](https://github.com/lobbystack/openprofit/issues/new?template=connector.yml) and we'll add it.
