import { Link } from "@tanstack/react-router";
import { Badge } from "#/components/ui/badge";
import {
	type App,
	CATEGORIES,
	type CategoryId,
	GROUPS,
	type GroupId,
	LISTS,
} from "#/lib/apps";

// Pieces of the /apps directory: the logo tile, the app card and the sidebar.

// The blog's logo-row tile: 40px, hairline border, the logo at 22px or
// covering the tile, with a dark-theme variant when the brand has one.
export function LogoTile({ logo }: { logo: App["logo"] }) {
	const img = (src: string, cls: string) => (
		<img
			src={src}
			alt=""
			width={logo.fill ? 40 : 22}
			height={logo.fill ? 40 : 22}
			loading="lazy"
			decoding="async"
			className={`${logo.fill ? "size-full object-cover" : "size-[22px] object-contain"} ${cls}`}
		/>
	);
	return (
		<span className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-[10px] border border-line bg-surface-1">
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

export function AppCard({ app }: { app: App }) {
	return (
		<a
			href={app.url}
			target="_blank"
			rel="noopener"
			className="flex w-full flex-col rounded-xl border border-line bg-card p-4 transition-colors duration-150 hover:border-line-strong"
		>
			<div className="flex items-center gap-3">
				<LogoTile logo={app.logo} />
				<div className="min-w-0">
					<h3 className="truncate text-[15px]">{app.name}</h3>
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
		</a>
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
						{g.categories.map((c) => (
							<li key={c}>
								<Link
									to="/apps"
									search={{ category: c }}
									className={`${item} flex items-center justify-between gap-2`}
									data-on={selection.kind === "category" && selection.id === c}
									onClick={onPick}
								>
									<span>{CATEGORIES[c]}</span>
									<span className="num text-[12px] text-text-3">
										{counts[c]}
									</span>
								</Link>
							</li>
						))}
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
							<li key={l.slug}>
								<Link
									to="/apps"
									search={{ list: l.slug }}
									className={item}
									data-on={
										selection.kind === "list" && selection.slug === l.slug
									}
									onClick={onPick}
								>
									{l.label}
								</Link>
							</li>
						))}
					</ul>
				))}
			</div>
		</nav>
	);
}
