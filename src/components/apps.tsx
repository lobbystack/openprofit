import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "#/components/ui/badge";
import { CATEGORY_PAGE_IDS } from "#/lib/app-category-pages";
import {
	type App,
	CATEGORIES,
	type CategoryId,
	GROUPS,
	type GroupId,
	hasPage,
	LIST_BY_SLUG,
	LISTS,
} from "#/lib/apps";

// Pieces of the /apps directory: the logo tile, the app card and the sidebar.

// The blog's logo-row tile: 40px, hairline border, the logo at 22px or
// covering the tile, with a dark-theme variant when the brand has one.
// `small` is a 28px tile, for a logo inline with a heading.
export function LogoTile({
	logo,
	eager = false,
	small = false,
}: {
	logo: App["logo"];
	eager?: boolean;
	small?: boolean;
}) {
	const tile = small ? 28 : 40;
	const glyph = small ? 16 : 22;
	const img = (src: string, cls: string) => (
		<img
			src={src}
			alt=""
			width={logo.fill ? tile : glyph}
			height={logo.fill ? tile : glyph}
			loading={eager ? "eager" : "lazy"}
			decoding="async"
			className={`${logo.fill ? "size-full object-cover" : small ? "size-4 object-contain" : "size-[22px] object-contain"} ${cls}`}
		/>
	);
	return (
		<span
			className={`grid shrink-0 place-items-center overflow-hidden border border-line bg-surface-1 ${small ? "size-7 rounded-[7px]" : "size-10 rounded-[10px]"}`}
		>
			{logo.dark ? (
				<>
					{img(logo.light, "dark:hidden")}
					{img(logo.dark, "hidden dark:block")}
				</>
			) : (
				img(logo.light, "")
			)}
		</span>
	);
}

// The card links to the app's page, or to its site when it has none; the
// line under it links to the post that covers the app, so the directory
// passes crawlers on to the blog.
export function AppCard({ app, eager }: { app: App; eager?: boolean }) {
	const post = app.posts.map((p) => LIST_BY_SLUG.get(p)).find(Boolean);
	return (
		<div className="relative flex w-full flex-col rounded-xl border border-line bg-card p-4 transition-colors duration-150 hover:border-line-strong">
			<div className="flex items-center gap-3">
				<LogoTile logo={app.logo} eager={eager} />
				<div className="min-w-0">
					<h3 className="truncate text-[15px]">
						{hasPage(app) ? (
							<Link
								to="/apps/$slug"
								params={{ slug: app.slug }}
								className="after:absolute after:inset-0 after:rounded-xl"
							>
								{app.name}
							</Link>
						) : (
							<a
								href={app.url}
								target="_blank"
								rel="noopener"
								className="after:absolute after:inset-0 after:rounded-xl"
							>
								{app.name}
							</a>
						)}
					</h3>
					<p className="truncate text-[12px] text-text-3">
						{CATEGORIES[app.category]}
					</p>
				</div>
			</div>
			<p className="mt-3 text-[13px] text-text-2">{app.summary}</p>
			{app.price && <p className="mt-2 text-[13px]">{app.price}</p>}
			{(app.openSource || app.selfHostable || app.connects) && (
				<div className="mt-auto flex flex-wrap gap-1.5 pt-3">
					{app.openSource && <Badge>Open source</Badge>}
					{app.selfHostable && <Badge>Self-hostable</Badge>}
					{app.connects && (
						<Badge variant="positive">Connects to OpenProfit</Badge>
					)}
				</div>
			)}
			{post && (
				<Link
					to="/blog/$slug"
					params={{ slug: post.slug }}
					className="relative mt-3 truncate text-[12px] text-text-3 underline-offset-4 hover:text-ink hover:underline"
				>
					Featured in {post.label}
				</Link>
			)}
		</div>
	);
}

export type Selection =
	| { kind: "all" }
	| { kind: "category"; id: CategoryId }
	| { kind: "list"; slug: string };

const LIST_GROUPS: Record<GroupId, string> = {
	tech: "Tech stack",
	home: "Self-hosted and home",
	business: "Business",
	receptionists: "AI receptionists",
};

const item =
	"block rounded-md px-2 py-1 text-[13px] text-text-2 transition-colors duration-150 hover:bg-surface-2 hover:text-ink data-[on=true]:bg-surface-2 data-[on=true]:text-ink";

// Categories by group, then the lists. Each link sets the page's search
// params, so a selection can be shared. `onPick` closes the phone sheet.
export function AppsSidebar({
	selection,
	counts,
	onPick,
}: {
	selection: Selection;
	counts: Record<CategoryId, number>;
	onPick?: () => void;
}) {
	return (
		<nav aria-label="Categories and lists" className="flex flex-col gap-5">
			<Link
				to="/apps"
				search={{}}
				className={item}
				data-on={selection.kind === "all"}
				onClick={onPick}
			>
				All apps
			</Link>
			{GROUPS.map((g) => (
				<div key={g.id}>
					<h2 className="px-2 text-[12px] text-text-3">{g.label}</h2>
					<ul className="mt-1">
						{g.categories.map((c) => {
							const props = {
								className: `${item} flex items-center justify-between gap-2`,
								"data-on": selection.kind === "category" && selection.id === c,
								onClick: onPick,
								children: (
									<>
										<span>{CATEGORIES[c]}</span>
										<span className="num text-[12px] text-text-3">
											{counts[c]}
										</span>
									</>
								),
							};
							// Categories with their own page link there; the rest
							// stay filters of /apps.
							return (
								<li key={c}>
									{CATEGORY_PAGE_IDS.has(c) ? (
										<Link
											to="/apps/category/$id"
											params={{ id: c }}
											{...props}
										/>
									) : (
										<Link to="/apps" search={{ category: c }} {...props} />
									)}
								</li>
							);
						})}
					</ul>
				</div>
			))}
			<div>
				<h2 className="px-2 text-[12px] text-text-3">Lists</h2>
				{(Object.keys(LIST_GROUPS) as GroupId[]).map((g) => (
					<ul key={g} className="mt-1 [&+ul]:mt-3">
						<li className="px-2 py-1 text-[12px] text-text-2">
							{LIST_GROUPS[g]}
						</li>
						{LISTS.filter((l) => l.group === g).map((l) => (
							<li key={l.slug} className="flex items-center gap-1">
								<Link
									to="/apps"
									search={{ list: l.slug }}
									className={`${item} min-w-0 flex-1`}
									data-on={
										selection.kind === "list" && selection.slug === l.slug
									}
									onClick={onPick}
								>
									{l.label}
								</Link>
								<Link
									to="/blog/$slug"
									params={{ slug: l.slug }}
									aria-label={`Read ${l.title}`}
									title="Read the post"
									className="shrink-0 rounded-md p-1 text-text-3 transition-colors duration-150 hover:bg-surface-2 hover:text-ink"
								>
									<ArrowUpRight size={13} aria-hidden />
								</Link>
							</li>
						))}
					</ul>
				))}
			</div>
		</nav>
	);
}
