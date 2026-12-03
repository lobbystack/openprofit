import {
	and,
	desc,
	eq,
	gte,
	inArray,
	isNotNull,
	like,
	lt,
	lte,
	ne,
	or,
	sql,
} from "drizzle-orm";
import { connector, connectors } from "#/connectors";
import {
	ConnectorError,
	type Credentials,
	type RevenueLine,
	type Snapshot,
	type SyncRange,
} from "#/connectors/types";
import { db, schema } from "#/db";
import { decrypt } from "#/lib/crypto";
import { evaluateAlerts } from "./alerts.server";
import { captureForWorkspace } from "./analytics.server";
import { isCloud } from "./billing.server";
import { convert, rateFor } from "./fx.server";
import { traced } from "./observability.server";

type Connection = typeof schema.connections.$inferSelect;
type Workspace = typeof schema.workspaces.$inferSelect;

// Days a full sync reads: two years, one on the free hosted plan.
const historyDays = (ws: Workspace) =>
	isCloud && ws.plan === "free" ? 365 : 730;

const DAY = 86_400_000;
const isoDay = (ms: number) => new Date(ms).toISOString().slice(0, 10);

// The range a sync reads. A first or full sync reads the plan's history. A
// regular sync rereads 3 days before the last successful one, so an outage
// is covered once the provider is back; never more than the plan's history.
export function syncRange(
	lastSyncedAt: number | null,
	days: number,
	full = false,
	now = Date.now(),
) {
	const oldest = now - days * DAY;
	const from =
		full || !lastSyncedAt
			? oldest
			: Math.max(Math.min(now, lastSyncedAt) - 3 * DAY, oldest);
	return { from: isoDay(from), to: isoDay(now) };
}

// A revenue line's base-cents columns, at one rate for its day. The sync
// and a base currency change both write them through here.
export async function revenueBase(
	l: Pick<
		RevenueLine,
		| "currency"
		| "date"
		| "grossCents"
		| "feesCents"
		| "refundsCents"
		| "netCents"
		| "taxCents"
	>,
	to: string,
) {
	const rate = l.currency === to ? 1 : await rateFor(l.date, l.currency, to);
	const base = (cents = 0) => Math.round(cents * rate);
	return {
		netBaseCents: base(l.netCents),
		grossBaseCents: base(l.grossCents),
		feesBaseCents: base(l.feesCents),
		refundsBaseCents: base(l.refundsCents),
		taxBaseCents: base(l.taxCents),
	};
}

// Pull one connection. Lines are upserted by external id, so re-running a
// range is safe. `full` rereads the plan's whole history.
export async function syncConnection(
	conn: Connection,
	opts: { full?: boolean } = {},
) {
	const ws = await db.query.workspaces.findFirst({
		where: eq(schema.workspaces.id, conn.workspaceId),
	});
	if (!ws) throw new Error("workspace missing");
	const [run] = await db
		.insert(schema.syncRuns)
		.values({ connectionId: conn.id, startedAt: Date.now(), status: "running" })
		.returning();

	// A paused connection stays paused; Sync now still runs it.
	const paused = conn.status === "paused";
	let written = 0;

	try {
		const c = connector(conn.provider);
		const creds = await decrypt<Credentials>(conn.credentials);
		// Lines under the connector's legacy ids, inside the history a full
		// sync reads, make this sync a full one, which deletes them. Older
		// ones stay: nothing replaces them.
		const legacy =
			c.legacyIds !== undefined &&
			!!(await db.query.revenueLines.findFirst({
				columns: { id: true },
				where: and(
					eq(schema.revenueLines.connectionId, conn.id),
					like(schema.revenueLines.externalId, `${c.legacyIds}%`),
					gte(schema.revenueLines.date, syncRange(null, historyDays(ws)).from),
				),
			}));
		const range = syncRange(
			conn.lastSyncedAt,
			historyDays(ws),
			opts.full || legacy,
		);
		const window = deletionWindow(range, c.historyDays);
		const mappings = await db.query.productMappings.findMany({
			where: eq(schema.productMappings.connectionId, conn.id),
		});
		const mapped = new Map(mappings.map((m) => [m.subUnitId, m.productId]));
		// A sub-unit belongs to the product it's mapped to, or to none. The
		// connection's product covers lines without a sub-unit. On the first
		// sync of a connection added for a product, every sub-unit it reports
		// is mapped to that product, so it shows as assigned on its page.
		const adopt = !conn.lastSyncedAt && conn.productId;
		const adopted = new Map<string, string | null>();
		const productFor = (subUnitId?: string, label?: string) => {
			if (!subUnitId) return conn.productId;
			const known = mapped.get(subUnitId);
			if (known || !adopt) return known ?? null;
			if (!adopted.has(subUnitId)) adopted.set(subUnitId, label ?? null);
			return conn.productId;
		};

		if (c.fetchRevenue) {
			const lines = await c.fetchRevenue(creds, range);
			for (const l of lines) {
				const line = {
					productId: productFor(l.subUnitId, l.subUnitLabel),
					date: l.date,
					currency: l.currency,
					grossCents: l.grossCents,
					feesCents: l.feesCents,
					refundsCents: l.refundsCents,
					netCents: l.netCents,
					...(await revenueBase(l, ws.baseCurrency)),
					taxCents: l.taxCents ?? 0,
					serviceStart: l.serviceStart ?? null,
					serviceEnd: l.serviceEnd ?? null,
					kind: l.kind,
					subUnitId: l.subUnitId ?? null,
					subUnitLabel: l.subUnitLabel ?? null,
				};
				await db
					.insert(schema.revenueLines)
					.values({
						...line,
						workspaceId: ws.id,
						connectionId: conn.id,
						externalId: l.externalId,
					})
					.onConflictDoUpdate({
						target: [
							schema.revenueLines.connectionId,
							schema.revenueLines.externalId,
						],
						set: line,
					});
				written++;
			}
			await deleteMissing(
				schema.revenueLines,
				conn.id,
				window,
				new Set(lines.map((l) => l.externalId)),
			);
			// Lines under the current ids replace legacy ones as far back as the
			// fetch read, which can start before the range (Polar rereads 21
			// days of orders).
			const prefix = c.legacyIds;
			const oldest = lines.reduce(
				(a, l) => (l.date < a ? l.date : a),
				range.from,
			);
			if (
				legacy &&
				prefix !== undefined &&
				oldest < range.from &&
				!lines.some((l) => l.externalId.startsWith(prefix))
			)
				await db
					.delete(schema.revenueLines)
					.where(
						and(
							eq(schema.revenueLines.connectionId, conn.id),
							like(schema.revenueLines.externalId, `${prefix}%`),
							gte(schema.revenueLines.date, oldest),
							lt(schema.revenueLines.date, range.from),
						),
					);
		}

		if (c.fetchPayouts) {
			const payouts = await c.fetchPayouts(creds, range);
			for (const p of payouts) {
				const row = {
					date: p.date,
					currency: p.currency,
					amountCents: p.amountCents,
					// A payout still on its way is dated when it should arrive;
					// it converts at today's rate until then.
					amountBaseCents: await convert(
						p.amountCents,
						p.currency,
						ws.baseCurrency,
						p.date < range.to ? p.date : range.to,
					),
				};
				await db
					.insert(schema.payouts)
					.values({
						...row,
						workspaceId: ws.id,
						connectionId: conn.id,
						externalId: p.externalId,
					})
					.onConflictDoUpdate({
						target: [schema.payouts.connectionId, schema.payouts.externalId],
						set: row,
					});
				written++;
			}
			await deleteMissing(
				schema.payouts,
				conn.id,
				window,
				new Set(payouts.map((p) => p.externalId)),
			);
		}

		if (c.fetchCosts) {
			const lines = await c.fetchCosts(creds, range);
			for (const l of lines) {
				const line = {
					productId: productFor(l.subUnitId, l.subUnitLabel),
					date: l.date,
					currency: l.currency,
					amountCents: l.amountCents,
					amountBaseCents: await convert(
						l.amountCents,
						l.currency,
						ws.baseCurrency,
						l.date,
					),
					service: l.service ?? null,
					subUnitId: l.subUnitId ?? null,
					subUnitLabel: l.subUnitLabel ?? null,
				};
				await db
					.insert(schema.costLines)
					.values({
						...line,
						workspaceId: ws.id,
						connectionId: conn.id,
						provider: conn.provider,
						source: "sync",
						externalId: `${conn.id}:${l.externalId}`,
					})
					.onConflictDoUpdate({
						target: [schema.costLines.workspaceId, schema.costLines.externalId],
						set: line,
					});
				written++;
			}
			await deleteMissing(
				schema.costLines,
				conn.id,
				window,
				new Set(lines.map((l) => `${conn.id}:${l.externalId}`)),
			);
		}

		if (c.fetchSnapshots) {
			// Snapshots of one metric and day add up; `mrr_base_cents` arrives
			// per currency and is converted to base before summing.
			const sums = new Map<string, Snapshot>();
			for (const s of await c.fetchSnapshots(creds, range.to)) {
				const value =
					s.metric === "mrr_base_cents"
						? await convert(
								s.value,
								s.currency ?? ws.baseCurrency,
								ws.baseCurrency,
								s.date,
							)
						: s.value;
				const key = `${s.date}:${s.metric}`;
				const sum = sums.get(key);
				if (sum) sum.value += value;
				else sums.set(key, { date: s.date, metric: s.metric, value });
			}
			for (const { date, metric, value } of sums.values()) {
				await db
					.insert(schema.metricSnapshots)
					.values({
						workspaceId: ws.id,
						connectionId: conn.id,
						date,
						metric,
						value,
					})
					.onConflictDoUpdate({
						target: [
							schema.metricSnapshots.connectionId,
							schema.metricSnapshots.date,
							schema.metricSnapshots.metric,
						],
						set: { value },
					});
				written++;
			}
		}

		if (adopt && adopted.size)
			await db
				.insert(schema.productMappings)
				.values(
					[...adopted].map(([subUnitId, subUnitLabel]) => ({
						workspaceId: ws.id,
						connectionId: conn.id,
						subUnitId,
						subUnitLabel,
						productId: adopt,
					})),
				)
				.onConflictDoNothing();

		await db
			.update(schema.connections)
			.set({
				status: paused ? "paused" : "active",
				lastSyncedAt: Date.now(),
				lastError: null,
			})
			.where(eq(schema.connections.id, conn.id));
		await db
			.update(schema.syncRuns)
			.set({ finishedAt: Date.now(), status: "ok", linesWritten: written })
			.where(eq(schema.syncRuns.id, run.id));
		// Analytics must not turn a finished sync into a failed one.
		if (!conn.lastSyncedAt)
			await recordFirstSync(conn, written).catch((err) =>
				console.error("[analytics]", err),
			);
		return { written };
	} catch (err) {
		const message = err instanceof Error ? err.message : String(err);
		await db
			.update(schema.connections)
			.set({ status: paused ? "paused" : "error", lastError: message })
			.where(eq(schema.connections.id, conn.id));
		await db
			.update(schema.syncRuns)
			.set({
				finishedAt: Date.now(),
				status:
					err instanceof ConnectorError && err.auth ? "auth_error" : "error",
				error: message,
				linesWritten: written,
			})
			.where(eq(schema.syncRuns.id, run.id));
		captureForWorkspace(ws.id, "connection_sync_failed", {
			provider: conn.provider,
			kind: conn.kind,
			trigger: !conn.lastSyncedAt
				? "first"
				: opts.full
					? "manual"
					: "scheduled",
			status: err instanceof ConnectorError ? err.status : undefined,
			auth_error: err instanceof ConnectorError && err.auth,
			reason: failureReason(err),
			// False on backoff retries of a connection already failing.
			first_failure: conn.status !== "error",
		});
		throw err;
	}
}

// Why a sync failed, as a fixed code that is safe to send to analytics.
// Provider messages can hold account or team names, so they never go out;
// a provider's own snake_case error code (Vercel's `invalid_date_range`)
// does.
export function failureReason(err: unknown) {
	const message = err instanceof Error ? err.message : String(err);
	if (err instanceof ConnectorError) {
		if (err.auth) return "auth";
		if (err.status === 429) return "rate_limited";
		if (err.status && err.status >= 500) return "provider_down";
		const code = message.match(/"code"\s*:\s*"([a-z][a-z0-9_]{2,40})"/)?.[1];
		if (code) return code;
		return err.status ? `http_${err.status}` : "provider_error";
	}
	if (message.startsWith("FX ")) return "fx_rate";
	if (/ciphertext|SECRET_KEY|decrypt|operation-specific reason/i.test(message))
		return "credentials_unreadable";
	if (
		/fetch failed|ECONN|ETIMEDOUT|connection was closed|timed out/i.test(
			message,
		)
	)
		return "network";
	if (err instanceof SyntaxError) return "bad_response";
	return "other";
}

// A connection's first successful sync, and the workspace's activation: the
// first time it has a revenue connection and a cost connection that have both
// synced, which is when the overview first shows a profit.
async function recordFirstSync(conn: Connection, written: number) {
	captureForWorkspace(conn.workspaceId, "connection_synced", {
		provider: conn.provider,
		kind: conn.kind,
		lines: written,
	});
	const others = await db
		.select({ kind: schema.connections.kind })
		.from(schema.connections)
		.where(
			and(
				eq(schema.connections.workspaceId, conn.workspaceId),
				ne(schema.connections.id, conn.id),
				isNotNull(schema.connections.lastSyncedAt),
			),
		);
	const kinds = new Set(others.map((o) => o.kind));
	if (
		!kinds.has(conn.kind) &&
		kinds.has(conn.kind === "cost" ? "revenue" : "cost")
	)
		captureForWorkspace(conn.workspaceId, "workspace_activated", {
			provider: conn.provider,
			kind: conn.kind,
		});
}

// The days whose stored lines a fetch can delete: the sync range, cut to the
// connector's complete history. Null when the connector never deletes.
function deletionWindow(range: SyncRange, days?: number) {
	if (days === 0) return null;
	if (days === undefined) return range;
	const from = isoDay(Date.now() - days * DAY);
	return { from: from > range.from ? from : range.from, to: range.to };
}

// Deletes the connection's synced lines (or payouts) that the provider no
// longer returns, dated inside the window. A monthly line is dated the 1st,
// so a window that starts mid-month never deletes it. Runs only after the
// whole range was fetched without error. A fetch that returned nothing
// deletes nothing: an empty answer is more often a provider hiccup than
// every line going away, and the next fetch with lines cleans up.
async function deleteMissing(
	table:
		| typeof schema.revenueLines
		| typeof schema.costLines
		| typeof schema.payouts,
	connectionId: string,
	window: SyncRange | null,
	keep: Set<string>,
) {
	if (!window || !keep.size || window.from > window.to) return;
	const rows = await db
		.select({ id: table.id, externalId: table.externalId })
		.from(table)
		.where(
			and(
				eq(table.connectionId, connectionId),
				gte(table.date, window.from),
				lte(table.date, window.to),
			),
		);
	const gone = rows.filter((r) => !keep.has(r.externalId)).map((r) => r.id);
	for (let i = 0; i < gone.length; i += 1000)
		await db.delete(table).where(inArray(table.id, gone.slice(i, i + 1000)));
}

// When an errored connection may retry, from its latest runs (newest first):
// 1h after the last attempt, doubling with each consecutive failure, capped
// at 24h. Never, when the provider rejected the key: the user fixes it and
// clicks Sync now.
export function retryAt(runs: { status: string; at: number }[]) {
	if (runs[0]?.status === "auth_error") return Number.POSITIVE_INFINITY;
	const ok = runs.findIndex((r) => r.status === "ok");
	const failures = ok === -1 ? runs.length : ok;
	const hours = Math.min(2 ** Math.max(failures - 1, 0), 24);
	return (runs[0]?.at ?? 0) + hours * 3_600_000;
}

// The latest 6 runs of each connection, newest first, in one query.
export async function latestRuns(ids: string[]) {
	const byConn = new Map<string, { status: string; at: number }[]>();
	if (!ids.length) return byConn;
	const ranked = db
		.select({
			connectionId: schema.syncRuns.connectionId,
			status: schema.syncRuns.status,
			at: schema.syncRuns.startedAt,
			n: sql<number>`row_number() over (partition by ${schema.syncRuns.connectionId} order by ${schema.syncRuns.startedAt} desc)`.as(
				"n",
			),
		})
		.from(schema.syncRuns)
		.where(inArray(schema.syncRuns.connectionId, ids))
		.as("ranked");
	const rows = await db
		.select()
		.from(ranked)
		.where(lte(ranked.n, 6))
		.orderBy(ranked.connectionId, desc(ranked.at));
	for (const r of rows) {
		const list = byConn.get(r.connectionId) ?? [];
		list.push({ status: r.status, at: Number(r.at) });
		byConn.set(r.connectionId, list);
	}
	return byConn;
}

// Active connections whose cadence has elapsed, and errored ones whose
// backoff has. Providers without a registered connector are skipped.
export async function dueConnections() {
	const now = Date.now();
	const conns = await db.query.connections.findMany({
		where: and(
			inArray(
				schema.connections.provider,
				connectors().map((c) => c.id),
			),
			or(
				eq(schema.connections.status, "error"),
				and(
					eq(schema.connections.status, "active"),
					or(
						sql`${schema.connections.lastSyncedAt} is null`,
						lte(
							sql`${schema.connections.lastSyncedAt} + ${schema.connections.cadenceMinutes} * 60000`,
							now,
						),
					),
				),
			),
		),
	});
	const runs = await latestRuns(
		conns.filter((c) => c.status === "error").map((c) => c.id),
	);
	return conns.filter(
		(c) => c.status !== "error" || retryAt(runs.get(c.id) ?? []) <= now,
	);
}

export async function syncDue() {
	const due = await dueConnections();
	const touched = new Set<string>();
	for (const conn of due) {
		touched.add(conn.workspaceId);
		try {
			await traced(`sync ${conn.provider}`, { "connection.id": conn.id }, () =>
				syncConnection(conn),
			);
		} catch (err) {
			console.error(`[sync] ${conn.provider} ${conn.id}:`, err);
		}
	}
	for (const workspaceId of touched) await evaluateAlerts(workspaceId);
	return due.length;
}
