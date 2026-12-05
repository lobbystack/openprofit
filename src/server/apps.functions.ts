import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { z } from "zod";
import { MAX_QUERY } from "#/lib/app-categories";
import { rerankApps } from "./apps.server";
import { clientIp } from "./ratelimit.server";

// The /apps search's second layer. Returns slugs and category ids only, or
// null when the re-rank is off, limited, slow or failed; the page then keeps
// its instant results.
export const rerankAppSearch = createServerFn({ method: "POST" })
	.validator(z.object({ q: z.string().max(MAX_QUERY * 2) }))
	.handler(({ data }) => rerankApps(data.q, clientIp(getRequest())));
