// npm run export:local (in app/) — writes the live passports as JSON for local development.
// Production reads the same records from the `public.passports` view in Supabase.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { readCatalogue } from "../src/catalogue/read.js";
import { passportRecords } from "../src/catalogue/export.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const out = resolve(process.cwd(), process.argv[2] ?? "catalogue.local.json");
const { catalogue, errors } = readCatalogue(resolve(root, "catalogue"));
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
const records = passportRecords(catalogue);
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, JSON.stringify({ exportedAt: new Date().toISOString(), passports: records }));
console.log(`Wrote ${records.length} passports to ${out}`);
