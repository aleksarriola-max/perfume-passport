// npm run validate:batch -- 03
// Validates one curation batch laid over the main catalogue, and checks every assignment is either
// done (a perfume file) or explained (a line in skipped.csv). Exit code 1 on any error.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { readCatalogue } from "../src/catalogue/read.js";
import { validate } from "../src/catalogue/validate.js";
import { computeAll } from "../src/catalogue/compute.js";

const n = (process.argv[2] ?? "").padStart(2, "0");
const dir = join("catalogue-batches", `batch-${n}`);
if (!existsSync(dir)) {
  console.error(`No batch folder ${dir}`);
  process.exit(1);
}

const csv = (path: string) =>
  existsSync(path)
    ? readFileSync(path, "utf8").trim().split("\n").slice(1).filter(Boolean).map((l) => l.split(",")[0]!.trim())
    : [];

const { catalogue, errors: readErrors } = readCatalogue("catalogue", [dir]);
const { errors, warnings } = validate(catalogue);
const assigned = csv(join(dir, "assignments.csv"));
const skipped = new Set(csv(join(dir, "skipped.csv")));
const batchIds = new Set(catalogue.perfumes.map((p) => p.id).filter((id) => assigned.includes(id) || existsSync(join(dir, "perfumes", `${id}.yaml`))));

const problems = [...readErrors, ...errors];
for (const id of assigned) {
  if (!batchIds.has(id) && !skipped.has(id)) problems.push(`assignment "${id}" has no perfume file and no line in skipped.csv`);
}
const mine = (s: string) => [...batchIds].some((id) => s.includes(`/${id}.yaml`)) || s.includes(`batch-${n}/`);

for (const w of warnings.filter(mine)) console.log(`warning  ${w}`);
for (const e of problems) console.log(`ERROR    ${e}`);

if (!problems.length) {
  const { accords } = computeAll(catalogue);
  console.log("\nComputed accords (sanity-check these against how each perfume is described):");
  for (const id of [...batchIds].sort()) {
    const p = catalogue.perfumes.find((x) => x.id === id)!;
    console.log(`${p.live ? " " : "D"} ${id.padEnd(48)} ${accords.get(id)!.map((a) => a.accord).join(", ")}`);
  }
}
const live = catalogue.perfumes.filter((p) => batchIds.has(p.id) && p.live).length;
console.log(`\nbatch-${n}: ${batchIds.size} files (${live} live), ${skipped.size} skipped, ${problems.length} errors`);
process.exit(problems.length ? 1 : 0);
