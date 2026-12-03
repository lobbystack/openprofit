import { register } from "./registry";
import {
	ConnectorError,
	type CostLine,
	type Credentials,
	getJson,
	type SyncRange,
	toCents,
} from "./types";

const BASE = "https://api.vercel.com";
const headers = (c: Credentials) => ({ Authorization: `Bearer ${c.token}` });
const DAY = 86_400_000;
// The API wants a range "less than one year": exactly 365 days is refused.
const YEAR = 364 * DAY;

type Charge = {
	BilledCost: number;
	BillingCurrency: string;
	ChargeCategory: string;
	ChargePeriodStart: string;
	ServiceName: string;
	SkuId: string;
	Tags?: Record<string, string>;
};

async function teamId(c: Credentials) {
	if (c.teamId?.trim()) return c.teamId.trim();
	const u = await getJson<{ user: { defaultTeamId: string | null } }>(
		`${BASE}/v2/user`,
		{
			headers: headers(c),
		},
	);
	if (!u.user.defaultTeamId)
		throw new ConnectorError("No team on this token. Set a team id.");
	return u.user.defaultTeamId;
}

// FOCUS charges for [from, to), one JSON object per line. A token without
// billing access to the team gets a 403 here even when /v2/user works.
async function charges(c: Credentials, team: string, from: string, to: string) {
	const res = await fetch(
		`${BASE}/v1/billing/charges?teamId=${team}&from=${from}&to=${to}`,
		{ headers: headers(c) },
	);
	if (!res.ok)
		throw new ConnectorError(
			`${res.status} ${await res.text().catch(() => "")}`.slice(0, 200),
			res.status,
			res.status === 401 || res.status === 403,
		);
	return res.text();
}

export const vercel = register({
	id: "vercel",
	name: "Vercel",
	kind: "cost",
	auth: {
		kind: "key",
		fields: [
			{
				name: "token",
				label: "Access token",
				placeholder: "vcp_…",
				secret: true,
			},
			{
				name: "teamId",
				label: "Team id (optional)",
				placeholder: "team_…",
				optional: true,
			},
		],
		createUrl: "https://vercel.com/account/tokens",
		scopes: ["Scope: the team to read", "Role on the team: Billing or higher"],
	},
	async verify(c) {
		const u = await getJson<{ user: { username: string } }>(`${BASE}/v2/user`, {
			headers: headers(c),
		});
		const team = await teamId(c);
		// Read one day of charges so a token that can't see the team's
		// billing fails here rather than on its first sync.
		const today = Math.floor(Date.now() / DAY) * DAY;
		await charges(
			c,
			team,
			new Date(today - DAY).toISOString(),
			new Date(today).toISOString(),
		);
		return { label: `${u.user.username} · ${team}` };
	},
	// FOCUS charges, one JSON object per line. One request covers at most a
	// year, so a two-year backfill takes several, each [from, to) in UTC.
	// https://vercel.com/docs/rest-api/reference/endpoints/billing/list-focus-billing-charges
	async fetchCosts(c, range: SyncRange) {
		const team = await teamId(c);
		// `to` is exclusive and day-granular. Stop at the start of the current
		// UTC day rather than past it: today's partial day comes with the next
		// sync, which rereads the last 3 days.
		const end = Math.min(
			Date.parse(`${range.to}T00:00:00Z`) + DAY,
			Math.floor(Date.now() / DAY) * DAY,
		);
		let text = "";
		for (
			let start = Date.parse(`${range.from}T00:00:00Z`);
			start < end;
			start += YEAR
		) {
			const from = new Date(start).toISOString();
			const to = new Date(Math.min(start + YEAR, end)).toISOString();
			text += `${await charges(c, team, from, to)}\n`;
		}
		const out: CostLine[] = [];
		for (const line of text.split("\n")) {
			if (!line.trim()) continue;
			const r = JSON.parse(line) as Charge;
			if (!r.BilledCost) continue;
			const project =
				Object.entries(r.Tags ?? {}).find(([k]) =>
					/project.?id/i.test(k),
				)?.[1] ?? undefined;
			const projectName =
				Object.entries(r.Tags ?? {}).find(([k]) =>
					/project.?name/i.test(k),
				)?.[1] ?? undefined;
			out.push({
				externalId: `${r.ChargePeriodStart.slice(0, 10)}:${r.SkuId}:${project ?? ""}:${r.ChargeCategory}`,
				date: r.ChargePeriodStart.slice(0, 10),
				currency: (r.BillingCurrency ?? "USD").toUpperCase(),
				amountCents: toCents(r.BilledCost),
				service: r.ServiceName,
				subUnitId: project,
				subUnitLabel: projectName,
			});
		}
		return out;
	},
});
