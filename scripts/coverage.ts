// npm run coverage — spec 5.2: every family, accord, season and occasion needs at least three live
// perfumes before release. If one doesn't, the seed is wrong; fix the seed, not the filter.
// Also reports the share of live perfumes with longevity/sillage data (spec 3.5's 60% rule).
import { readCatalogue } from "../src/catalogue/read.js";
import { computeAll } from "../src/catalogue/compute.js";

const MIN = 3;
const { catalogue } = readCatalogue(process.argv[2] ?? "catalogue");
const live = catalogue.perfumes.filter((p) => p.live);
const { accords } = computeAll(catalogue);

const count = (values: string[][]) => {
  const m = new Map<string, number>();
  for (const vs of values) for (const v of new Set(vs)) m.set(v, (m.get(v) ?? 0) + 1);
  return m;
};
const groups: [string, string[], Map<string, number>][] = [
  ["family", catalogue.lists.families, count(live.map((p) => (p.family.value ? [p.family.value] : [])))],
  ["accord", catalogue.lists.accords, count(live.map((p) => accords.get(p.id)!.map((a) => a.accord)))],
  ["season", catalogue.lists.seasons, count(live.map((p) => p.seasons.value ?? []))],
  ["occasion", catalogue.lists.occasions, count(live.map((p) => p.occasions.value ?? []))],
];

let short = 0;
for (const [label, list, counts] of groups) {
  const gaps = list.filter((v) => (counts.get(v) ?? 0) < MIN);
  short += gaps.length;
  const summary = list.map((v) => `${v} ${counts.get(v) ?? 0}`).join(", ");
  console.log(`${label.padEnd(9)} ${gaps.length ? `${gaps.length} under ${MIN}` : "ok"}  (${summary})`);
}
for (const f of ["longevity", "sillage"] as const) {
  const withData = live.filter((p) => p[f].value !== undefined).length;
  const pct = live.length ? Math.round((withData / live.length) * 100) : 0;
  console.log(`${f.padEnd(9)} ${pct}% of live perfumes have data: filter ${pct >= 60 ? "shown" : "hidden (needs 60%)"}`);
}
console.log(`\n${live.length} live perfumes. ${short ? `${short} values need more perfumes before release.` : "Coverage check passes."}`);
process.exit(short ? 1 : 0);
