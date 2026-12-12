// npm run load — validate the catalogue, write it to the database, recompute accords and similarities.
//   DATABASE_URL=postgres://... npm run load
//   npm run load -- --dry-run      (validate and report only)
// DATABASE_URL is Supabase's direct connection string for the database owner. Keep it out of the app:
// it lives in your shell or CI secrets, never in client code or the repo.
import { execSync } from "node:child_process";
import pg from "pg";
import { readCatalogue } from "../src/catalogue/read.js";
import { loadCatalogue } from "../src/catalogue/load.js";
import { validate } from "../src/catalogue/validate.js";

const dryRun = process.argv.includes("--dry-run");
const { catalogue, errors: readErrors } = readCatalogue("catalogue");
const { errors } = validate(catalogue);
if (readErrors.length || errors.length) {
  for (const e of [...readErrors, ...errors]) console.error(`ERROR ${e}`);
  process.exit(1);
}
if (dryRun) {
  console.log(`Dry run: ${catalogue.perfumes.length} perfumes valid, nothing written.`);
  process.exit(0);
}
const url = process.env.DATABASE_URL;
if (!url) {
  console.error("Set DATABASE_URL (the database owner's connection string). Nothing was written.");
  process.exit(1);
}
let gitCommit: string | undefined;
try {
  gitCommit = execSync("git rev-parse --short HEAD", { stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
} catch {
  gitCommit = undefined;
}
const client = new pg.Client({ connectionString: url });
await client.connect();
try {
  const r = await loadCatalogue(client, catalogue, { gitCommit });
  console.log(`Loaded ${r.perfumes} perfumes (${r.live} live), ${r.changes} field changes logged.`);
  if (r.retired.length) console.log(`Retired (file removed): ${r.retired.join(", ")}`);
} finally {
  await client.end();
}
