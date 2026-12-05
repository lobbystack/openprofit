---
title: 7 repos you didn't know were TypeScript, from Signal to n8n
description: Open source TypeScript projects you probably already use: Signal, Bitwarden, n8n, GitHub Desktop, Jitsi Meet, Joplin and Bluesky, with each repo's TypeScript share and the paid app it replaces.
date: 2026-12-05
author: Raphael Morency
---

# 7 repos you didn't know were TypeScript

<p class="post-hook">Apps you've probably used, all written in the language of the web.</p>

<div class="post-logos">
<span class="fill"><img src="/blog/logos/signal.png" alt="Signal"></span>
<span><img src="/blog/logos/bitwarden.svg" alt="Bitwarden"></span>
<span><img src="/blog/logos/n8n.svg" alt="n8n"></span>
<span class="fill"><img src="/blog/logos/github-desktop.png" alt="GitHub Desktop"></span>
<span class="fill"><img src="/blog/logos/jitsi.png" alt="Jitsi Meet"></span>
<span><img src="/blog/logos/joplin.svg" alt="Joplin"></span>
<span><img src="/blog/logos/bluesky.svg" alt="Bluesky"></span>
</div>

Seven apps you may use every week are open source TypeScript projects: Signal, Bitwarden, n8n, GitHub Desktop, Jitsi Meet, Joplin and Bluesky. TypeScript makes up 72% to 96% of the code in each repo, by GitHub's language breakdown on December 5, 2026. Each one also replaces a paid app.

## Which popular apps are written in TypeScript?

| App | Repo | TypeScript share | Instead of |
|---|---|---|---|
| [Signal](https://signal.org/) | [Signal-Desktop](https://github.com/signalapp/Signal-Desktop) | 93% | WhatsApp |
| [Bitwarden](https://bitwarden.com/) | [clients](https://github.com/bitwarden/clients) | 90% | 1Password |
| [n8n](https://n8n.io/) | [n8n](https://github.com/n8n-io/n8n) | 92% | Zapier |
| [GitHub Desktop](https://desktop.github.com/) | [desktop](https://github.com/desktop/desktop) | 96% | Git on the command line |
| [Jitsi Meet](https://jitsi.org/jitsi-meet/) | [jitsi-meet](https://github.com/jitsi/jitsi-meet) | 72% | Zoom |
| [Joplin](https://joplinapp.org/) | [joplin](https://github.com/laurent22/joplin) | 78% | Evernote |
| [Bluesky](https://bsky.app/) | [social-app](https://github.com/bluesky-social/social-app) | 93% | X |

The share is TypeScript's part of each repository's code by size, as GitHub reports it. The rest is mostly JavaScript, styles, Rust or Lua.

## Signal, instead of WhatsApp

![Signal's website](/blog/typescript-repos-you-didnt-know/signal.webp)

[Signal](https://signal.org/) is the private messenger run by a nonprofit that can never be sold. Its desktop app, [Signal-Desktop](https://github.com/signalapp/Signal-Desktop), is 93% TypeScript. The encryption means even Signal can't read your messages, and it's free for everyone.

## Bitwarden, instead of 1Password

![Bitwarden's website](/blog/typescript-repos-you-didnt-know/bitwarden.webp)

[Bitwarden](https://bitwarden.com/) gives you unlimited passwords on unlimited devices for free. Its web vault, browser extension, desktop app and CLI all come from one TypeScript repo, [bitwarden/clients](https://github.com/bitwarden/clients). Premium adds extras like a built-in authenticator for $1.65 a month, and [1Password](https://1password.com/pricing/password-manager)'s Individual plan lists at $3.99 a month.

## n8n, instead of Zapier

![n8n's website](/blog/typescript-repos-you-didnt-know/n8n.webp)

[n8n](https://n8n.io/) builds automations and AI agents on a visual canvas, connected to hundreds of apps. The whole platform behind those workflows is TypeScript, at 92% of the [repo](https://github.com/n8n-io/n8n). [Zapier](https://zapier.com/pricing)'s Professional plan starts from $19.99 a month for 750 tasks.

## GitHub Desktop, for Git without the terminal

![GitHub Desktop's website](/blog/typescript-repos-you-didnt-know/github-desktop.webp)

[GitHub Desktop](https://desktop.github.com/) is GitHub's own app for commits, branches and pull requests, with no command line. It's an Electron app written in TypeScript and React, and 96% of the [repo](https://github.com/desktop/desktop) is TypeScript. It's free.

## Jitsi Meet, instead of Zoom

![Jitsi Meet's website](/blog/typescript-repos-you-didnt-know/jitsi.webp)

[Jitsi Meet](https://jitsi.org/jitsi-meet/) starts a video call in your browser with no account and no download. You can also host it on your own server. The meeting app and its mobile apps are TypeScript, which makes up 72% of the [repo](https://github.com/jitsi/jitsi-meet).

## Joplin, instead of Evernote

![Joplin's website](/blog/typescript-repos-you-didnt-know/joplin.webp)

[Joplin](https://joplinapp.org/) keeps free notes and to-dos on every device, synced with end-to-end encryption. It imports your Evernote notes, and its desktop and phone apps are TypeScript. The [repo](https://github.com/laurent22/joplin) is 78% TypeScript.

## Bluesky, instead of X

![Bluesky's website](/blog/typescript-repos-you-didnt-know/bluesky.webp)

[Bluesky](https://bsky.app/) is a social app with millions of users, built from one TypeScript codebase. The same React Native code ships the website and the iPhone and Android apps. TypeScript is 93% of [social-app](https://github.com/bluesky-social/social-app).

## Common questions

**Which popular apps are written in TypeScript?** Signal Desktop, Bitwarden's clients, n8n, GitHub Desktop, Jitsi Meet, Joplin and Bluesky's app all are, with TypeScript making up between 72% and 96% of their repos by size.

**Is Signal written in TypeScript?** Signal's desktop app is. [Signal-Desktop](https://github.com/signalapp/Signal-Desktop) is 93% TypeScript on GitHub.

**Is n8n open source?** n8n's code is public on GitHub and you can self-host it. Check its license on the repo before you build a product on it, because it isn't a standard open-source license.

**Why do so many desktop apps use TypeScript?** Electron lets teams ship one web codebase as a desktop app, and TypeScript adds types to it. Signal Desktop, GitHub Desktop and Joplin's desktop app all do this.

**How do I see how much of a repo is TypeScript?** Open the repo on GitHub and read the languages bar in the sidebar. It shows each language's share of the code by size.

## See every cost in one place

Connect your stack to OpenProfit and every bill lands in one place, next to the revenue Stripe brings in. You see what each product earns after its costs, every month, including the paid apps you replace with free ones. If one of your tools isn't on the [integrations list](/integrations) yet, [request it on GitHub](https://github.com/lobbystack/openprofit/issues/new?template=connector.yml) and we'll add it.
