// Which categories get a fixed page at /apps/category/<id>: those with
// MIN_APPS apps or more. Smaller ones stay `?category=` filters on /apps.
// Their copy lives in app-category-copy.ts, which only the pages load.

import { APPS, CATEGORIES, type CategoryId } from "./apps";

export const MIN_APPS = 4;

export const CATEGORY_PAGE_IDS = new Set(
	(Object.keys(CATEGORIES) as CategoryId[]).filter(
		(c) => APPS.filter((a) => a.category === c).length >= MIN_APPS,
	),
);

export const categoryPath = (id: CategoryId) => `/apps/category/${id}`;
