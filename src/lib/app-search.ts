import MiniSearch, { type SearchResult } from "minisearch";
import {
	APP_BY_SLUG,
	APPS,
	type App,
	type AppList,
	CATEGORIES,
	type CategoryId,
	GROUPS,
	LISTS,
} from "./apps";

// Instant search over the app directory, the same in the browser and on the
// server. Every keystroke runs here; the Decisions re-rank
// (src/server/apps.server.ts) only refines it.

import { MAX_QUERY } from "./app-categories";

export { MAX_QUERY };

// Words that say what kind of answer someone wants but match nothing useful.
const STOP = new Set(
	"a an and are best by for free from good i in is it me my of on or the to top what which with app apps tool tools software alternative alternatives instead replace replacement replacements vs".split(
		" ",
	),
);
// Asking for a swap: rank what an app replaces above its name.
const SWAP = /\b(alternatives?|instead|replace(ment)?s?|vs|swap)\b/i;

const SYNONYMS: Record<string, string> = {
	postgresql: "postgres",
	pg: "postgres",
	selfhosted: "self",
	selfhost: "self",
	js: "javascript",
	ts: "typescript",
	golang: "go",
};

// Dots stay inside a word so "next.js" and "cal.com" become one term.
const tokenize = (text: string) => text.split(/[\s,;:!?()[\]{}"'/|+&_\-–]+/);
const term = (t: string) => {
	const w = t.toLowerCase().replace(/[^a-z0-9]/g, "");
	if (!w) return null;
	const v = SYNONYMS[w] ?? w;
	// Plurals match singulars: "passwords" and "password" are one term.
	return v.length > 4 && v.endsWith("s") && !v.endsWith("ss")
		? v.slice(0, -1)
		: v;
};
const queryTerm = (t: string) => {
	const w = term(t);
	return w && !STOP.has(w) ? w : null;
};

type Doc = { id: string; [field: string]: string };

const appDoc = (a: App): Doc => ({
	id: a.slug,
	name: `${a.name} ${a.slug}`,
	category: CATEGORIES[a.category],
	tags: [
		...a.tags,
		a.openSource ? "open-source" : "",
		a.selfHostable ? "self-hosted self-hostable" : "",
	].join(" "),
	replaces: a.replaces.join(" "),
	summary: a.summary,
	works: a.worksWith.map((s) => APP_BY_SLUG.get(s)?.name ?? s).join(" "),
});

const OPTIONS = {
	tokenize,
	processTerm: term,
	searchOptions: {
		tokenize,
		processTerm: queryTerm,
		prefix: (t: string) => t.length > 1,
		fuzzy: (t: string) => (t.length > 4 ? 0.2 : false),
	},
};

let apps: MiniSearch<Doc> | null = null;
let groups: MiniSearch<Doc> | null = null;
function indexes() {
	if (!apps || !groups) {
		apps = new MiniSearch<Doc>({
			...OPTIONS,
			fields: ["name", "category", "tags", "replaces", "summary", "works"],
		});
		apps.addAll(APPS.map(appDoc));
		groups = new MiniSearch<Doc>({
			...OPTIONS,
			fields: ["label", "more"],
			storeFields: ["kind", "label"],
		});
		groups.addAll([
			...(Object.keys(CATEGORIES) as CategoryId[]).map((id) => ({
				id: `c:${id}`,
				kind: "category",
				label: CATEGORIES[id],
				more: `${id} ${GROUPS.find((g) => g.categories.includes(id))?.label ?? ""}`,
			})),
			...LISTS.map((l) => ({
				id: `l:${l.slug}`,
				kind: "list",
				label: l.label,
				more: l.title,
			})),
		]);
	}
	return { apps, groups };
}

export type AppMatches = {
	apps: App[];
	categories: CategoryId[];
	lists: AppList[];
};

export const normalizeQuery = (q: string) =>
	q.trim().replace(/\s+/g, " ").slice(0, MAX_QUERY).toLowerCase();

// Words left once the filler is gone: what decides whether the server re-rank
// is worth asking for.
export const queryWords = (q: string) =>
	tokenize(q).filter((t) => queryTerm(t) !== null).length;

export function searchApps(query: string, limit = 60): AppMatches {
	const q = normalizeQuery(query);
	if (!q) return { apps: [], categories: [], lists: [] };
	const idx = indexes();
	// A query of filler words alone ("free tools") searches for them as is.
	const processTerm = queryWords(q) ? queryTerm : term;
	const swap = SWAP.test(q);
	const found: SearchResult[] = idx.apps.search(q, {
		processTerm,
		boost: {
			name: swap ? 2 : 10,
			category: 3,
			tags: 2,
			replaces: swap ? 12 : 3,
			summary: 1,
			works: 1.5,
		},
	});
	// A category or list shows as a shortcut when every word of the search
	// matches it ("homelab"), or when the search names it in a longer
	// sentence ("tech stack for an ai receptionist").
	const words = tokenize(q)
		.map((t) => queryTerm(t))
		.filter((t): t is string => !!t);
	const named = (label: string) => {
		const terms = tokenize(label)
			.map((t) => queryTerm(t))
			.filter((t): t is string => !!t);
		return (
			terms.length > 0 &&
			terms.every((t) => words.some((w) => t.startsWith(w) || w.startsWith(t)))
		);
	};
	const shortcuts = [
		...idx.groups.search(q, {
			processTerm,
			combineWith: "AND",
			boost: { label: 3 },
		}),
		...idx.groups.search(q, { processTerm }).filter((r) => named(r.label)),
	].filter((r, i, all) => all.findIndex((x) => x.id === r.id) === i);
	return {
		apps: found
			.slice(0, limit)
			.map((r) => APP_BY_SLUG.get(r.id))
			.filter((a): a is App => !!a),
		categories: shortcuts
			.filter((r) => r.kind === "category")
			.slice(0, 3)
			.map((r) => r.id.slice(2) as CategoryId),
		lists: shortcuts
			.filter((r) => r.kind === "list")
			.slice(0, 3)
			.map((r) => LISTS.find((l) => l.slug === r.id.slice(2)))
			.filter((l): l is AppList => !!l),
	};
}
