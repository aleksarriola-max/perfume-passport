// npm run validate — checks every catalogue file against the spec's rules. Exit code 1 on any error.
import { readCatalogue } from "../src/catalogue/read.js";
import { validate } from "../src/catalogue/validate.js";

const dir = process.argv[2] ?? "catalogue";
const { catalogue, errors: readErrors } = readCatalogue(dir);
const { errors, warnings } = validate(catalogue);
const all = [...readErrors, ...errors];

for (const w of warnings) console.log(`warning  ${w}`);
for (const e of all) console.log(`ERROR    ${e}`);
const live = catalogue.perfumes.filter((p) => p.live).length;
console.log(
  `\n${catalogue.perfumes.length} perfumes (${live} live, ${catalogue.perfumes.length - live} draft), ` +
    `${Object.keys(catalogue.notes).length} notes, ${all.length} errors, ${warnings.length} warnings`,
);
process.exit(all.length ? 1 : 0);
