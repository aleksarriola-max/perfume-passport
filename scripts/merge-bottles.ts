// Merge bottle descriptions from catalogue-batches/bottles/out-*.yaml into catalogue/perfumes/<id>.yaml.
// Each description is checked against the schema, and its source must be an official source the
// perfume file already defines. Files that already describe a bottle are left alone.
//   npx tsx scripts/merge-bottles.ts [--dry-run]
import { appendFileSync, writeFileSync, existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { parse, stringify } from "yaml";
import { BottleSchema } from "../src/catalogue/schema.js";

const root = join(import.meta.dirname, "..");
const dir = join(root, "catalogue-batches", "bottles");
const dry = process.argv.includes("--dry-run");
const upgrade = process.argv.includes("--upgrade"); // replace existing bottle blocks with the richer description (files up-<N>.yaml)

let merged = 0;
const problems: string[] = [];
for (const f of readdirSync(dir).filter((f) => (upgrade ? /^up-\d+\.yaml$/ : /^out-\d+\.yaml$/).test(f)).sort()) {
  const entries = (parse(readFileSync(join(dir, f), "utf8")) ?? {}) as Record<string, unknown>;
  for (const [id, raw] of Object.entries(entries)) {
    const file = join(root, "catalogue", "perfumes", `${id}.yaml`);
    if (!existsSync(file)) { problems.push(`${f} ${id}: no such perfume`); continue; }
    const perfume = parse(readFileSync(file, "utf8")) as { bottle?: unknown; sources: Record<string, { kind: string }> };
    if (perfume.bottle && !upgrade) continue;
    if (!perfume.bottle && upgrade) { problems.push(`${f} ${id}: no existing bottle to upgrade`); continue; }
    const r = BottleSchema.safeParse(raw);
    if (!r.success) { problems.push(`${f} ${id}: ${r.error.issues.map((i) => `${i.path.join(".")} ${i.message}`).join("; ")}`); continue; }
    const b = r.data;
    if (perfume.sources[b.source]?.kind !== "official") { problems.push(`${f} ${id}: source ${b.source} isn't an official source in the file`); continue; }
    if (!b.opaque && !b.juice) { problems.push(`${f} ${id}: see-through glass needs a juice colour`); continue; }
    // Write only what was given, in a stable order, without filled-in defaults.
    const out: Record<string, unknown> = {};
    for (const k of ["body", "shoulders", "glass", "opaque", "juice", "cap", "cap_colour", "accent", "label", "label_size", "label_colour", "juice_bottom", "glass_bottom", "cap_finish", "collar", "label_shape", "texture", "source"]) {
      const v = (raw as Record<string, unknown>)[k];
      if (v !== undefined && v !== null) out[k] = v;
    }
    if (!dry && upgrade) {
      const text = readFileSync(file, "utf8");
      const block = stringify({ bottle: out }, { defaultStringType: "QUOTE_DOUBLE", defaultKeyType: "PLAIN" }).replace(/^(\s+)"(true|false)"$/gm, "$1$2");
      const next = text.replace(/^bottle:\n(?:[ ]+.*\n)*/m, block);
      writeFileSync(file, next);
    } else if (!dry) appendFileSync(file, stringify({ bottle: out }, { defaultStringType: "QUOTE_DOUBLE", defaultKeyType: "PLAIN" }).replace(/^(\s+)"(true|false)"$/gm, "$1$2"));
    merged++;
  }
}
console.log(`${dry ? "would merge" : "merged"} ${merged} bottles`);
for (const p of problems) console.log("  skipped: " + p);
