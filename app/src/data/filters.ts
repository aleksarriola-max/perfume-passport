// Discover filters (spec 4, 8.1). Several choices within one filter widen (OR); different filters
// narrow (AND). Longevity and sillage appear only when 60% of the catalogue has data (spec 3.5).
import type { Passport } from "./types";
import { ACCORDS, FAMILIES, LONGEVITY, OCCASIONS, SEASONS, SILLAGE } from "./types";

export type FilterKey = "family" | "accord" | "season" | "occasion" | "longevity" | "sillage";
export type Filters = Record<FilterKey, string[]>;

export const EMPTY_FILTERS: Filters = { family: [], accord: [], season: [], occasion: [], longevity: [], sillage: [] };

export const FILTER_LABELS: Record<FilterKey, string> = {
  family: "Family",
  accord: "Accord",
  season: "Season",
  occasion: "Occasion",
  longevity: "Longevity",
  sillage: "Sillage",
};

export const FILTER_OPTIONS: Record<FilterKey, readonly string[]> = {
  family: FAMILIES,
  accord: ACCORDS,
  season: SEASONS,
  occasion: OCCASIONS,
  longevity: LONGEVITY,
  sillage: SILLAGE,
};

export const SHOW_THRESHOLD = 0.6;

function values(p: Passport, key: FilterKey): string[] {
  switch (key) {
    case "family": return p.claims.family.value ? [p.claims.family.value] : [];
    case "accord": return p.accords.map((a) => a.accord);
    case "season": return p.claims.seasons.value ?? [];
    case "occasion": return p.claims.occasions.value ?? [];
    case "longevity": return p.claims.longevity.value ? [p.claims.longevity.value] : [];
    case "sillage": return p.claims.sillage.value ? [p.claims.sillage.value] : [];
  }
}

export function matches(p: Passport, f: Filters): boolean {
  return (Object.keys(f) as FilterKey[]).every((k) => f[k].length === 0 || f[k].some((v) => values(p, k).includes(v)));
}

export function applyFilters(ps: Passport[], f: Filters): Passport[] {
  return ps.filter((p) => matches(p, f));
}

/** Which filters to show: longevity and sillage only past the 60% data rule. */
export function visibleFilters(all: Passport[]): FilterKey[] {
  const share = (k: "longevity" | "sillage") => (all.length ? all.filter((p) => p.claims[k].value).length / all.length : 0);
  const keys: FilterKey[] = ["family", "accord", "season", "occasion"];
  if (share("longevity") >= SHOW_THRESHOLD) keys.push("longevity");
  if (share("sillage") >= SHOW_THRESHOLD) keys.push("sillage");
  return keys;
}

/** How many perfumes each option would show, given the other active filters. */
export function optionCounts(ps: Passport[], f: Filters, key: FilterKey): Map<string, number> {
  const others = { ...f, [key]: [] };
  const pool = applyFilters(ps, others);
  const m = new Map<string, number>();
  for (const p of pool) for (const v of new Set(values(p, key))) m.set(v, (m.get(v) ?? 0) + 1);
  return m;
}

/** For an empty result: the filter whose removal brings back the most perfumes. */
export function filterToLoosen(ps: Passport[], f: Filters): { key: FilterKey; count: number } | null {
  let best: { key: FilterKey; count: number } | null = null;
  for (const k of Object.keys(f) as FilterKey[]) {
    if (!f[k].length) continue;
    const count = applyFilters(ps, { ...f, [k]: [] }).length;
    if (!best || count > best.count) best = { key: k, count };
  }
  return best && best.count > 0 ? best : null;
}
