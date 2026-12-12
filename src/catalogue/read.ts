// Reads the catalogue folder into typed objects. Shape errors are collected, not thrown,
// so the validator can report every problem in one run.
import { readFileSync, readdirSync } from "node:fs";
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

export function readCatalogue(dir: string): ReadResult {
  const errors: string[] = [];
  const lists = ListsSchema.parse(yamlFile(join(dir, "lists.yaml")));

  const notes: Record<string, NoteVocab> = {};
  for (const [name, raw] of Object.entries(yamlFile(join(dir, "notes.yaml")) as Record<string, unknown>)) {
    const r = NoteVocabEntry.safeParse(raw);
    if (r.success) notes[name] = r.data;
    else errors.push(`notes.yaml: "${name}": ${r.error.issues.map((i) => i.message).join("; ")}`);
  }

  const houses: Record<string, House> = {};
  for (const [key, raw] of Object.entries(yamlFile(join(dir, "houses.yaml")) as Record<string, unknown>)) {
    const r = HouseSchema.safeParse(raw);
    if (r.success) houses[key] = r.data;
    else errors.push(`houses.yaml: "${key}": ${r.error.issues.map((i) => i.message).join("; ")}`);
  }

  const perfumes: Perfume[] = [];
  const fileOf: Record<string, string> = {};
  const pdir = join(dir, "perfumes");
  for (const f of readdirSync(pdir).filter((f) => f.endsWith(".yaml")).sort()) {
    const r = PerfumeSchema.safeParse(yamlFile(join(pdir, f)));
    if (!r.success) {
      for (const i of r.error.issues) errors.push(`perfumes/${f}: ${i.path.join(".") || "(root)"}: ${i.message}`);
      continue;
    }
    perfumes.push(r.data);
    fileOf[r.data.id] = basename(f, ".yaml");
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
