// Reads the catalogue folder into typed objects. Shape errors are collected, not thrown,
// so the validator can report every problem in one run.
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { basename, join } from "node:path";
import { parse } from "yaml";
import {
  HouseSchema, ListsSchema, NoteVocabEntry, PerfumeSchema,
  type House, type Lists, type NoteVocab, type Perfume,
} from "./schema.js";
import type { NoteAccord, PlacedNote } from "../rules/types.js";

export interface Catalogue {
  lists: Lists;
  notes: Record<string, NoteVocab>;
  houses: Record<string, House>;
  perfumes: Perfume[];
  /** file name (without .yaml) per perfume id, to check they match */
  fileOf: Record<string, string>;
}

export interface ReadResult {
  catalogue: Catalogue;
  errors: string[];
}

function yamlFile(path: string): unknown {
  return parse(readFileSync(path, "utf8"));
}

export function readCatalogue(dir: string, overlays: string[] = []): ReadResult {
  const errors: string[] = [];
  const lists = ListsSchema.parse(yamlFile(join(dir, "lists.yaml")));
  const notes: Record<string, NoteVocab> = {};
  const houses: Record<string, House> = {};
  const perfumes: Perfume[] = [];
  const fileOf: Record<string, string> = {};

  // The main catalogue first, then any batch folders laid over it (curation in progress).
  for (const [i, d] of [dir, ...overlays].entries()) {
    const label = i === 0 ? "" : `${basename(d)}/`;
    const notesPath = join(d, "notes.yaml");
    if (existsSync(notesPath)) {
      for (const [name, raw] of Object.entries((yamlFile(notesPath) ?? {}) as Record<string, unknown>)) {
        const r = NoteVocabEntry.safeParse(raw);
        if (!r.success) {
          errors.push(`${label}notes.yaml: "${name}": ${r.error.issues.map((x) => x.message).join("; ")}`);
          continue;
        }
        const prev = notes[name];
        if (prev && JSON.stringify(prev) !== JSON.stringify(r.data)) {
          errors.push(`${label}notes.yaml: "${name}" is already in the vocabulary with a different mapping`);
          continue;
        }
        notes[name] = r.data;
      }
    }
    const housesPath = join(d, "houses.yaml");
    if (existsSync(housesPath)) {
      for (const [key, raw] of Object.entries((yamlFile(housesPath) ?? {}) as Record<string, unknown>)) {
        const r = HouseSchema.safeParse(raw);
        if (!r.success) {
          errors.push(`${label}houses.yaml: "${key}": ${r.error.issues.map((x) => x.message).join("; ")}`);
          continue;
        }
        const prev = houses[key];
        if (prev && prev.name !== r.data.name) {
          errors.push(`${label}houses.yaml: "${key}" already exists as "${prev.name}"`);
          continue;
        }
        houses[key] = r.data;
      }
    }
    const pdir = join(d, "perfumes");
    if (!existsSync(pdir)) continue;
    for (const f of readdirSync(pdir).filter((f) => f.endsWith(".yaml")).sort()) {
      const r = PerfumeSchema.safeParse(yamlFile(join(pdir, f)));
      if (!r.success) {
        for (const x of r.error.issues) errors.push(`${label}perfumes/${f}: ${x.path.join(".") || "(root)"}: ${x.message}`);
        continue;
      }
      perfumes.push(r.data);
      fileOf[r.data.id] = basename(f, ".yaml");
    }
  }
  return { catalogue: { lists, notes, houses, perfumes, fileOf }, errors };
}

/** The mapping table in the shape the accord rule takes. */
export function mappingRows(notes: Record<string, NoteVocab>): NoteAccord[] {
  return Object.entries(notes).flatMap(([note, v]) => [
    { note, accord: v.primary, weight: 1 as const },
    ...(v.secondary ? [{ note, accord: v.secondary, weight: 0.5 as const }] : []),
  ]);
}

/** A perfume's notes as the accord rule sees them. Only verified or disputed notes count. */
export function placedNotes(p: Perfume): PlacedNote[] {
  const out: PlacedNote[] = [];
  for (const layer of ["top", "heart", "base", "unlayered"] as const) {
    for (const n of p.notes[layer] ?? []) {
      if (n.status === "verified" || n.status === "disputed") out.push({ note: n.note, layer });
    }
  }
  return out;
}
