import { createHash } from "node:crypto";
import { normalizeQuery, searchApps } from "#/lib/app-search";
import { APPS, CATEGORIES, type CategoryId } from "#/lib/apps";
import { rateLimit } from "./ratelimit.server";

// Smart re-rank for /apps searches with OpenAI's Decisions API: one predicate
// per app ("is this a good result?") and one per category, answered as
// probabilities. https://developers.openai.com/api/docs/guides/decisions
// Off without OPENAI_API_KEY; the page then keeps its instant results.

const MODEL = "gpt-6-luna"; // the only model Decisions supports
const MAX_QUESTIONS = 400;
const TIMEOUT_MS = 3000;
// Starting points, not yet checked against live answers: raise them if
// results pick up apps that only share a word with the search.
const APP_THRESHOLD = 0.5;
const CATEGORY_THRESHOLD = 0.6;

export type Rerank = { apps: string[]; categories: CategoryId[] };

// The catalog the model reads, first in the input so prompt caching reuses
// it across searches.
const catalog = (slugs: Set<string> | null) => ({
	apps: APPS.filter((a) => !slugs || slugs.has(a.slug)).map((a) => ({
		slug: a.slug,
		name: a.name,
		category: CATEGORIES[a.category],
		tags: a.tags,
		summary: a.summary,
		replaces: a.replaces,
	})),
});

// Answers by normalized query, so a repeated search costs nothing.
const cache = new Map<string, Rerank>();
const CACHE_SIZE = 300;
function remember(q: string, r: Rerank) {
	cache.delete(q);
	cache.set(q, r);
	if (cache.size > CACHE_SIZE) cache.delete(cache.keys().next().value ?? "");
}

type Answer =
	| { type: "predicate"; name: string | null; probability: number }
	| { type: "refusal"; name: string | null }
	| { type: string; name: string | null };

export async function rerankApps(
	query: string,
	ip: string,
): Promise<Rerank | null> {
	const key = process.env.OPENAI_API_KEY;
	const q = normalizeQuery(query);
	if (!key || !q) return null;
	const hit = cache.get(q);
	if (hit) {
		remember(q, hit);
		return hit;
	}
	if (
		rateLimit(`apps-search:${ip}`, 20, 60_000, {}) ||
		rateLimit(`apps-search-hour:${ip}`, 200, 60 * 60_000, {})
	)
		return null;

	const categories = Object.keys(CATEGORIES) as CategoryId[];
	// Past 400 questions, ask only about the apps the instant search ranks best.
	const room = MAX_QUESTIONS - categories.length;
	const subset =
		APPS.length > room
			? new Set(
					searchApps(q, room)
						.apps.map((a) => a.slug)
						.concat(APPS.map((a) => a.slug))
						.slice(0, room),
				)
			: null;
	const apps = APPS.filter((a) => !subset || subset.has(a.slug));

	const body = {
		model: MODEL,
		input: [
			{
				role: "user",
				content: [
					{ type: "input_json", data: catalog(subset) },
					{
						type: "input_text",
						text: "The JSON above is a directory of software apps. Someone typed the search below into it.",
						// The catalog and this line stay the same for every search.
						prompt_cache_breakpoint: { mode: "explicit" },
					},
					{ type: "input_text", text: `Search: ${q}` },
				],
			},
		],
		questions: [
			...apps.map((a) => ({
				type: "predicate",
				name: a.slug,
				instructions: `Is ${a.name} a good result for this search? Consider what the person wants to build or replace, and whether this app fits in it.`,
			})),
			...categories.map((c) => ({
				type: "predicate",
				name: `category:${c}`,
				instructions: `Does this search ask about ${CATEGORIES[c].toLowerCase()}?`,
			})),
		],
		prompt_cache_key: "apps-directory",
		// Lets OpenAI tell abusive clients apart without seeing the address.
		safety_identifier: createHash("sha256")
			.update(ip)
			.digest("hex")
			.slice(0, 32),
	};

	let answers: Answer[];
	try {
		const res = await fetch("https://api.openai.com/v1/decisions", {
			method: "POST",
			headers: {
				Authorization: `Bearer ${key}`,
				"Content-Type": "application/json",
			},
			body: JSON.stringify(body),
			signal: AbortSignal.timeout(TIMEOUT_MS),
		});
		if (!res.ok) {
			console.warn(`apps search: Decisions answered ${res.status}`);
			return null;
		}
		answers = ((await res.json()) as { answers?: Answer[] }).answers ?? [];
	} catch (e) {
		console.warn(`apps search: Decisions failed (${(e as Error).name})`);
		return null;
	}

	const p = new Map<string, number>();
	for (const a of answers)
		if (a.type === "predicate" && a.name && "probability" in a)
			p.set(a.name, a.probability);
	const result: Rerank = {
		apps: apps
			.filter((a) => (p.get(a.slug) ?? 0) >= APP_THRESHOLD)
			.sort((x, y) => (p.get(y.slug) ?? 0) - (p.get(x.slug) ?? 0))
			.map((a) => a.slug),
		categories: categories
			.filter((c) => (p.get(`category:${c}`) ?? 0) >= CATEGORY_THRESHOLD)
			.sort(
				(x, y) => (p.get(`category:${y}`) ?? 0) - (p.get(`category:${x}`) ?? 0),
			),
	};
	remember(q, result);
	return result;
}
