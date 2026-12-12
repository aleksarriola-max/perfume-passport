// Runs the public rules over the whole catalogue: main accords (3.4) for every perfume and
// similar perfumes (4.1) among live perfumes. Nobody types these in (spec 4.1).
import { mainAccords } from "../rules/accords.js";
import type { MainAccord } from "../rules/types.js";
import { similarPerfumes, type Match, type SimilarityInput } from "../rules/similarity.js";
import { mappingRows, placedNotes, type Catalogue } from "./read.js";
import { dedupeNotes } from "../rules/accords.js";

export interface Computed {
  accords: Map<string, MainAccord[]>;
  similar: Map<string, Match[]>;
}

export function computeAll(c: Catalogue): Computed {
  const mapping = mappingRows(c.notes);
  const accords = new Map<string, MainAccord[]>();
  for (const p of c.perfumes) accords.set(p.id, mainAccords(placedNotes(p), mapping));

  const live = c.perfumes.filter((p) => p.live);
  const inputs: SimilarityInput[] = live.map((p) => ({
    id: p.id,
    house: c.houses[p.house]?.name ?? p.house,
    name: p.name,
    accords: accords.get(p.id)!.map((a) => a.accord),
    notes: dedupeNotes(placedNotes(p)).map((n) => n.note),
  }));
  const similar = new Map<string, Match[]>();
  for (const self of inputs) similar.set(self.id, similarPerfumes(self, inputs));
  return { accords, similar };
}
