// npm run merge:batch -- 03
// Moves a validated batch into the main catalogue: perfume files into catalogue/perfumes, new notes
// and houses into notes.yaml and houses.yaml. Refuses if the batch doesn't validate or a file exists.
import { copyFileSync, existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { parse } from "yaml";
import { readCatalogue } from "../src/catalogue/read.js";
import { validate } from "../src/catalogue/validate.js";

const n = (process.argv[2] ?? "").padStart(2, "0");
const dir = join("catalogue-batches", `batch-${n}`);
const { catalogue, errors: readErrors } = readCatalogue("catalogue", [dir]);
const { errors } = validate(catalogue);
if (readErrors.length || errors.length) {
  console.error(`batch-${n} does not validate (${readErrors.length + errors.length} errors). Run npm run validate:batch -- ${n}`);
  process.exit(1);
}

const files = existsSync(join(dir, "perfumes")) ? readdirSync(join(dir, "perfumes")).filter((f) => f.endsWith(".yaml")) : [];
for (const f of files) {
  if (existsSync(join("catalogue", "perfumes", f))) {
    console.error(`catalogue/perfumes/${f} already exists; resolve by hand.`);
    process.exit(1);
  }
}

/** Appends new `key: {inline map}` lines to a YAML map file, keeping its comments, then sorts the entries. */
function mergeFlowMap(mainPath: string, batchPath: string, keyWidth: number) {
  if (!existsSync(batchPath)) return 0;
  const batch = (parse(readFileSync(batchPath, "utf8")) ?? {}) as Record<string, Record<string, unknown>>;
  const main = (parse(readFileSync(mainPath, "utf8")) ?? {}) as Record<string, unknown>;
  const text = readFileSync(mainPath, "utf8").trimEnd().split("\n");
  const firstEntry = text.findIndex((l) => !l.startsWith("#") && l.trim() !== "");
  const header = firstEntry === -1 ? text : text.slice(0, firstEntry);
  const entries = (firstEntry === -1 ? [] : text.slice(firstEntry)).filter((l) => !l.startsWith("#") && l.trim() !== "");
  let added = 0;
  for (const [key, v] of Object.entries(batch)) {
    if (main[key] !== undefined) continue;
    const body = Object.entries(v)
      .map(([k, val]) => `${k}: ${Array.isArray(val) ? `[${val.map((x) => JSON.stringify(x)).join(", ")}]` : (/[:#,\[\]{}&*!|>'"%@`]/.test(String(val)) || /^\d+$/.test(String(val))) ? JSON.stringify(String(val)) : val}`)
      .join(", ");
    const k = /[:#,\[\]{}&*!|>'"%@`]/.test(key) || /^\d+$/.test(key) ? JSON.stringify(key) : key;
    entries.push(`${`${k}:`.padEnd(keyWidth)} {${body}}`);
    added++;
  }
  entries.sort((a, b) => a.replace(/^"/, "").localeCompare(b.replace(/^"/, "")));
  writeFileSync(mainPath, [...header, ...entries].join("\n") + "\n");
  return added;
}

const notesAdded = mergeFlowMap("catalogue/notes.yaml", join(dir, "notes.yaml"), 20);
const housesAdded = mergeFlowMap("catalogue/houses.yaml", join(dir, "houses.yaml"), 26);
for (const f of files) copyFileSync(join(dir, "perfumes", f), join("catalogue", "perfumes", f));

const after = readCatalogue("catalogue");
const check = validate(after.catalogue);
const problems = [...after.errors, ...check.errors];
console.log(`batch-${n}: merged ${files.length} perfumes, ${notesAdded} notes, ${housesAdded} houses. Main catalogue: ${problems.length} errors.`);
for (const e of problems) console.log(`ERROR ${e}`);
process.exit(problems.length ? 1 : 0);
