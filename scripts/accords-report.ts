// npm run accords:report — prints every perfume's computed main accords and family for the
// spec 3.4 sanity check, plus its similar perfumes under the 4.1 rule.
import { readCatalogue } from "../src/catalogue/read.js";
import { computeAll } from "../src/catalogue/compute.js";

const { catalogue } = readCatalogue(process.argv[2] ?? "catalogue");
const { accords, similar } = computeAll(catalogue);
for (const p of catalogue.perfumes) {
  const a = accords.get(p.id)!;
  const line = a.map((x) => `${x.accord} ${x.score}`).join(", ");
  console.log(`${p.live ? " " : "D"} ${p.id.padEnd(32)} ${line}`);
  const s = similar.get(p.id) ?? [];
  console.log(`  ${"".padEnd(32)} similar: ${s.length ? s.map((m) => `${m.id} (${m.score})`).join(", ") : "none"}`);
}
