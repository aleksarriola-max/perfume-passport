// The validator. It rejects any perfume that breaks a rule in the spec (Section 7.1):
// a note not in the vocabulary, an accord or tag not in its fixed list, a "verified" field without
// a source that meets the bar, or a live passport that fails Section 5.1.
import { dedupeNotes } from "../rules/accords.js";
import { placedNotes, type Catalogue } from "./read.js";
import type { NoteItemT, Perfume, Source } from "./schema.js";

export const MIN_NOTES_TO_SHIP = 4; // spec 5.1 (decision D-002: kept at 4)

export interface Report {
  errors: string[];
  warnings: string[];
}

type Status = Perfume["concentration"]["status"];

const ALLOWED: Record<string, readonly Status[]> = {
  concentration: ["verified"],
  launch_year: ["verified", "disputed", "not_verified"],
  perfumer: ["verified", "disputed", "not_credited", "not_verified"],
  family: ["editorial"],
  seasons: ["editorial"],
  occasions: ["editorial"],
  tags: ["editorial"],
  longevity: ["verified", "editorial", "not_reported"],
  sillage: ["verified", "editorial", "not_reported"],
  note: ["verified", "disputed"],
};
const NO_VALUE: readonly Status[] = ["not_verified", "not_reported", "not_credited"];

function host(s: Source): string {
  if (!s.url) return `title:${s.title}`;
  try {
    return new URL(s.url).hostname.replace(/^www\./, "");
  } catch {
    return `title:${s.title}`;
  }
}

/**
 * The verification bar (spec 6): one official source, or two independent sources.
 * Retailers and editorial never count. "Independent" is checked as far as code can:
 * the two must come from different sites.
 */
export function meetsBar(keys: string[], sources: Record<string, Source>): boolean {
  const found = keys.map((k) => sources[k]).filter((s): s is Source => !!s);
  if (found.some((s) => s.kind === "official" || s.kind === "official_qa")) return true;
  const independent = found.filter((s) => s.kind === "press" || s.kind === "reference" || s.kind === "book");
  return new Set(independent.map(host)).size >= 2;
}

function hasCountingSource(keys: string[], sources: Record<string, Source>): boolean {
  return keys.some((k) => {
    const s = sources[k];
    return !!s && s.kind !== "retailer" && s.kind !== "editorial";
  });
}

interface ClaimLike {
  value?: unknown;
  status: Status;
  sources?: string[];
  other?: { value: unknown; sources: string[] };
}

function checkClaim(where: string, field: string, c: ClaimLike, p: Perfume, errors: string[]) {
  const allowed = ALLOWED[field]!;
  if (!allowed.includes(c.status)) {
    errors.push(`${where}: status "${c.status}" is not allowed (allowed: ${allowed.join(", ")})`);
    return;
  }
  const hasValue = c.value !== undefined && c.value !== null && !(Array.isArray(c.value) && c.value.length === 0);
  if (NO_VALUE.includes(c.status) && hasValue) errors.push(`${where}: "${c.status}" must not carry a value`);
  if (!NO_VALUE.includes(c.status) && !hasValue) errors.push(`${where}: "${c.status}" needs a value`);

  for (const k of [...(c.sources ?? []), ...(c.other?.sources ?? [])]) {
    if (!p.sources[k]) errors.push(`${where}: source "${k}" is not defined in this file's sources`);
  }
  if (c.status === "verified" && !meetsBar(c.sources ?? [], p.sources)) {
    errors.push(`${where}: "verified" needs one official source or two independent sources (retailers never count)`);
  }
  if (c.status === "disputed") {
    if (!c.other) errors.push(`${where}: "disputed" must name the other claim and its source`);
    if (!hasCountingSource(c.sources ?? [], p.sources)) errors.push(`${where}: the shown value of a dispute needs a non-retailer source`);
    if (c.other && !hasCountingSource(c.other.sources, p.sources)) errors.push(`${where}: the other claim needs a non-retailer source`);
  }
  if (c.status !== "disputed" && c.other) errors.push(`${where}: only a "disputed" field may carry an other claim`);
}

function allNoteItems(p: Perfume): NoteItemT[] {
  return [...(p.notes.top ?? []), ...(p.notes.heart ?? []), ...(p.notes.base ?? []), ...(p.notes.unlayered ?? [])];
}

/** Why a perfume can't ship under spec 5.1, or an empty list if it can. */
export function shipBlockers(p: Perfume): string[] {
  const out: string[] = [];
  if (p.concentration.status !== "verified") out.push("concentration is not verified");
  const n = dedupeNotes(placedNotes(p)).length;
  if (n < MIN_NOTES_TO_SHIP) out.push(`only ${n} verified notes (minimum ${MIN_NOTES_TO_SHIP})`);
  for (const f of ["family", "seasons", "occasions", "tags"] as const) {
    const v = p[f].value;
    if (v === undefined || (Array.isArray(v) && v.length === 0)) out.push(`${f} is empty`);
  }
  return out;
}

export function validate(c: Catalogue): Report {
  const errors: string[] = [];
  const warnings: string[] = [];
  const { lists } = c;

  // Vocabulary and mapping
  for (const [name, v] of Object.entries(c.notes)) {
    if (name !== name.toLowerCase().trim()) errors.push(`notes.yaml: "${name}" must be lower case`);
    if (!lists.note_families.includes(v.family)) errors.push(`notes.yaml: "${name}": family "${v.family}" is not in note_families`);
    if (!lists.accords.includes(v.primary)) errors.push(`notes.yaml: "${name}": primary accord "${v.primary}" is not in the accord list`);
    if (v.secondary !== undefined) {
      if (!lists.accords.includes(v.secondary)) errors.push(`notes.yaml: "${name}": secondary accord "${v.secondary}" is not in the accord list`);
      if (v.secondary === v.primary) errors.push(`notes.yaml: "${name}": secondary accord repeats the primary`);
    }
  }

  const ids = new Set<string>();
  const identities = new Set<string>();
  const usedNotes = new Set<string>();

  for (const p of c.perfumes) {
    const at = `perfumes/${c.fileOf[p.id]}.yaml`;
    if (c.fileOf[p.id] !== p.id) errors.push(`${at}: id "${p.id}" must match the file name`);
    if (ids.has(p.id)) errors.push(`${at}: duplicate id "${p.id}"`);
    ids.add(p.id);
    const identity = `${p.house}|${p.name}|${p.concentration.value}`;
    if (identities.has(identity)) errors.push(`${at}: another passport already has this house + name + concentration (spec 3.0)`);
    identities.add(identity);
    if (!c.houses[p.house]) errors.push(`${at}: house "${p.house}" is not in houses.yaml`);

    // Claims
    for (const f of ["concentration", "launch_year", "perfumer", "family", "seasons", "occasions", "tags", "longevity", "sillage"] as const) {
      checkClaim(`${at}: ${f}`, f, p[f] as ClaimLike, p, errors);
    }
    if (p.concentration.value && !lists.concentrations.includes(p.concentration.value)) {
      errors.push(`${at}: concentration "${p.concentration.value}" is not in the concentration list`);
    }

    // Fixed lists
    if (p.family.value && !lists.families.includes(p.family.value)) errors.push(`${at}: family "${p.family.value}" is not in the family list`);
    for (const [f, list] of [["seasons", lists.seasons], ["occasions", lists.occasions], ["tags", lists.tags]] as const) {
      const vals = p[f].value ?? [];
      for (const v of vals) if (!list.includes(v)) errors.push(`${at}: ${f} "${v}" is not in the ${f} list`);
      if (new Set(vals).size !== vals.length) errors.push(`${at}: ${f} has duplicates`);
    }
    const tagCount = p.tags.value?.length ?? 0;
    if (tagCount && (tagCount < 2 || tagCount > 4)) errors.push(`${at}: tags must be two to four (has ${tagCount})`);
    if (p.longevity.value && !lists.longevity.includes(p.longevity.value)) errors.push(`${at}: longevity "${p.longevity.value}" is not a band in the list`);
    if (p.sillage.value && !lists.sillage.includes(p.sillage.value)) errors.push(`${at}: sillage "${p.sillage.value}" is not a band in the list`);

    // Notes
    const layered = ["top", "heart", "base"].some((l) => (p.notes as Record<string, unknown>)[l] !== undefined);
    if (p.notes.basis === "unlayered" && layered) errors.push(`${at}: notes: an unlayered passport must not have top/heart/base`);
    if (p.notes.basis !== "unlayered" && p.notes.unlayered) errors.push(`${at}: notes: a layered passport must not have an unlayered list`);
    if (p.notes.basis !== "unlayered" && !layered) errors.push(`${at}: notes: basis "${p.notes.basis}" needs top, heart or base`);
    for (const n of allNoteItems(p)) {
      usedNotes.add(n.note);
      if (!c.notes[n.note]) errors.push(`${at}: note "${n.note}" is not in the vocabulary (add it to notes.yaml by curation)`);
      checkClaim(`${at}: note "${n.note}"`, "note", { ...n, value: n.note }, p, errors);
    }

    // Other references to sources
    for (const k of p.formula_note?.sources ?? []) if (!p.sources[k]) errors.push(`${at}: formula_note source "${k}" is not defined`);
    if (p.bottle) {
      const b = p.sources[p.bottle.source];
      if (!b) errors.push(`${at}: bottle source "${p.bottle.source}" is not defined`);
      else if (b.kind !== "official") errors.push(`${at}: bottle must be observed on an official source, not ${b.kind}`);
      if (!p.bottle.opaque && !p.bottle.juice) errors.push(`${at}: bottle has see-through glass, so give the juice colour`);
    }
    if (p.image.status === "licensed" && (!p.image.file || !p.image.licence_source)) {
      errors.push(`${at}: a licensed image needs its file and the source of its licence`);
    }

    // Spec 5.1
    const blockers = shipBlockers(p);
    if (blockers.length && p.live) errors.push(`${at}: live, but fails spec 5.1: ${blockers.join("; ")}`);
    if (blockers.length && !p.live) warnings.push(`${at}: draft, not shipped: ${blockers.join("; ")}`);

    // Tidiness
    const referenced = new Set<string>([
      ...[p.concentration, p.launch_year, p.perfumer, p.longevity, p.sillage].flatMap((x) => [...(x.sources ?? []), ...(x.other?.sources ?? [])]),
      ...allNoteItems(p).flatMap((n) => [...(n.sources ?? []), ...(n.other?.sources ?? [])]),
      ...(p.formula_note?.sources ?? []),
    ]);
    for (const k of Object.keys(p.sources)) if (!referenced.has(k)) warnings.push(`${at}: source "${k}" is defined but never used`);
  }

  for (const name of Object.keys(c.notes)) {
    if (!usedNotes.has(name)) warnings.push(`notes.yaml: "${name}" is not used by any perfume (spec 3.3: vocabulary holds used notes only)`);
  }
  return { errors, warnings };
}
