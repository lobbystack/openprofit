import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { AppCard, LogoTile } from "#/components/apps";
import { Footer } from "#/components/landing/footer";
import { Nav } from "#/components/landing/nav";
import { Href } from "#/components/landing/primitives";
import { buttonVariants } from "#/components/ui/button";
import { Table, TableBody, TableCell, TableRow } from "#/components/ui/table";
import { breadcrumbs, jsonLd, SITE_URL, seo } from "#/lib/app";
import {
	CLOSING_TITLE,
	CONNECTOR_REQUEST_URL,
	closingText,
} from "#/lib/app-pages";
import { getAppPage } from "#/server/app-pages.functions";

const absolute = (href: string) =>
	href.startsWith("/") ? `${SITE_URL}${href}` : href;

// One page per app with enough to say (`hasPage` in src/lib/apps.ts); the
// rest are a 404 and the directory links to their sites instead.
export const Route = createFileRoute("/apps_/$slug")({
	loader: ({ params }) => getAppPage({ data: params.slug }),
	// No loader data on a 404.
	head: ({ loaderData: p }) =>
		p
			? {
					...seo({
						title: p.title,
						description: p.description,
						path: `/apps/${p.app.slug}`,
					}),
					scripts: [
						jsonLd({
							"@graph": [
								breadcrumbs([
									["Apps", "/apps"],
									[p.app.name, `/apps/${p.app.slug}`],
								]),
								{
									"@type": "SoftwareApplication",
									name: p.app.name,
									description: p.about,
									url: p.app.url,
									applicationCategory: p.facts[0]?.value,
								},
								...(p.alternatives.length
									? [
											{
												"@type": "ItemList",
												name: `Alternatives to ${p.app.name}`,
												numberOfItems: p.alternatives.length,
												itemListElement: p.alternatives.map((b, i) => ({
													"@type": "ListItem",
													position: i + 1,
													name: b.name,
													url: absolute(b.href),
												})),
											},
										]
									: []),
								// Read by AI answer engines; Google shows FAQ results
								// only for government and health sites.
								...(p.faq.length
									? [
											{
												"@type": "FAQPage",
												mainEntity: p.faq.map(({ q, a }) => ({
													"@type": "Question",
													name: q,
													acceptedAnswer: { "@type": "Answer", text: a },
												})),
											},
										]
									: []),
							],
						}),
					],
				}
			: {},
	component: AppPage,
});

function AppPage() {
	const p = Route.useLoaderData();
	const a = p.app;
	const host = new URL(a.url).hostname.replace(/^www\./, "");
	return (
		<>
			<Nav />
			<main className="mx-auto w-full max-w-[880px] px-4 pt-28 pb-24">
				<nav aria-label="Breadcrumb" className="text-[13px] text-text-2">
					<Link to="/apps" className="hover:text-ink">
						Apps
					</Link>
					<span aria-hidden className="px-1.5 text-text-3">
						/
					</span>
					<span className="text-ink">{a.name}</span>
				</nav>

				<div className="mt-6 flex items-start gap-4">
					<LogoTile logo={a.logo} eager />
					<h1 className="text-[28px] leading-tight sm:display sm:text-[36px]">
						{p.headline}
					</h1>
				</div>
				<p className="prose-landing mt-5 max-w-[680px]">{p.about}</p>
				<div className="mt-6">
					<a
						href={a.url}
						target="_blank"
						rel="noopener"
						className={buttonVariants({ size: "lg", weight: "medium" })}
					>
						Go to {host}
						<ArrowUpRight size={15} aria-hidden />
					</a>
				</div>

				<Table className="mt-10">
					<TableBody>
						{p.facts.map((f) => (
							<TableRow key={f.label}>
								<TableCell className="w-[200px] text-text-2">
									{f.label}
								</TableCell>
								<TableCell className="whitespace-normal">{f.value}</TableCell>
							</TableRow>
						))}
					</TableBody>
				</Table>

				{p.compare.length > 0 && (
					<p className="mt-4 text-[14px] text-text-2">
						Compare:{" "}
						{p.compare.map((c, i) => (
							<span key={c.href}>
								{i > 0 && ", "}
								<Link
									to="/alternatives/$tool"
									params={{ tool: c.href.slice("/alternatives/".length) }}
									className="text-ink underline underline-offset-4"
								>
									{c.label}
								</Link>
							</span>
						))}
					</p>
				)}

				{a.screenshot && (
					<img
						src={a.screenshot}
						alt={`${a.name}'s website`}
						width={1280}
						height={800}
						decoding="async"
						className="mt-10 h-auto w-full rounded-[10px] border border-line"
					/>
				)}

				{p.worksWith.length > 0 && (
					<Section title="Works with">
						<Cards apps={p.worksWith} />
					</Section>
				)}

				{p.alternatives.length > 0 && (
					<Section title={`Alternatives to ${a.name}`}>
						<Cards apps={p.alternatives} />
					</Section>
				)}

				{p.posts.length > 0 && (
					<Section title={`Guides with ${a.name}`}>
						<ul className="flex flex-col gap-2 text-[15px]">
							{p.posts.map((post) => (
								<li key={post.slug}>
									<Link
										to="/blog/$slug"
										params={{ slug: post.slug }}
										className="underline-offset-4 hover:underline"
									>
										{post.title}
									</Link>
								</li>
							))}
						</ul>
					</Section>
				)}

				{p.faq.length > 0 && (
					<Section title="Common questions">
						<dl className="flex flex-col gap-5 text-[15px]">
							{p.faq.map((f) => (
								<div key={f.q}>
									<dt className="text-ink">{f.q}</dt>
									<dd className="mt-1 text-text-2">{f.a}</dd>
								</div>
							))}
						</dl>
					</Section>
				)}

				<section className="mt-14 flex flex-col items-start gap-4 rounded-xl border border-line bg-card p-6">
					<h2 className="text-[18px]">{CLOSING_TITLE}</h2>
					<p className="text-[15px] text-text-2">
						{closingText(a)}
						{!a.connects && (
							<>
								{" "}
								If one of your tools isn't on the{" "}
								<Link
									to="/integrations"
									className="text-ink underline underline-offset-4"
								>
									integrations list
								</Link>{" "}
								yet,{" "}
								<a
									href={CONNECTOR_REQUEST_URL}
									className="text-ink underline underline-offset-4"
								>
									request it on GitHub
								</a>{" "}
								and we'll add it.
							</>
						)}
					</p>
					<div className="flex gap-3">
						<Href
							href="/login"
							className={buttonVariants({ size: "lg", weight: "medium" })}
						>
							Start for free
						</Href>
						<Href
							href="/docs/self-host"
							className={buttonVariants({
								variant: "outline",
								size: "lg",
								weight: "medium",
							})}
						>
							Self-host
						</Href>
					</div>
				</section>
			</main>
			<Footer />
		</>
	);
}

function Section({
	title,
	children,
}: {
	title: string;
	children: React.ReactNode;
}) {
	return (
		<section className="mt-14">
			<h2 className="mb-4 text-[22px]">{title}</h2>
			{children}
		</section>
	);
}

function Cards({ apps }: { apps: Parameters<typeof AppCard>[0]["app"][] }) {
	return (
		<ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
			{apps.map((b) => (
				<li key={b.slug} className="flex">
					<AppCard app={b} />
				</li>
			))}
		</ul>
	);
}
