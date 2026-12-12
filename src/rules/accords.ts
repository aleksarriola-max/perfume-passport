// The accord rule, spec Section 3.4. Public, the same for every perfume.
//
// 1. Mapping: each note maps to one primary accord (weight 1) and at most one secondary (weight 0.5).
// 2. Score:   for each accord, add the weights of the perfume's notes that map to it.
// 3. Rank:    score desc; ties: (1) accord whose lowest-placed note sits lower in the pyramid
//             (base > heart > top, the notes that last; an unlayered list is one level),
//             (2) more contributing notes, (3) alphabetical.   [decision D-008, 2026-12-12]
// 4. Select:  top five; drop any accord scoring below 1 unless that leaves fewer than three,
//             in which case keep the top three regardless.
// 5. Display: bar = score / top accord's score.
//
// A note listed in two layers counts once, at its highest layer (spec 3.3).

import type { AccordScore, Layer, MainAccord, NoteAccord, PlacedNote } from "./types.js";

export const MAX_ACCORDS = 5;
export const MIN_ACCORDS = 3;
export const MIN_SCORE = 1;

const LAYER_RANK: Record<Layer, number> = { top: 0, heart: 1, base: 2, unlayered: 0 };

/** Each note once, at its highest layer. Order of first appearance is kept. */
export function dedupeNotes(notes: PlacedNote[]): PlacedNote[] {
  const best = new Map<string, PlacedNote>();
  for (const n of notes) {
    const seen = best.get(n.note);
    if (!seen || LAYER_RANK[n.layer] < LAYER_RANK[seen.layer]) best.set(n.note, n);
  }
  return [...best.values()];
}

/** Steps 2 and 3: every accord the notes support, ranked. Throws if a note has no mapping. */
export function rankAccords(notes: PlacedNote[], mapping: NoteAccord[]): AccordScore[] {
  const byNote = new Map<string, NoteAccord[]>();
  for (const m of mapping) {
    const list = byNote.get(m.note) ?? [];
    list.push(m);
    byNote.set(m.note, list);
  }

  const scores = new Map<string, AccordScore>();
  for (const n of dedupeNotes(notes)) {
    const rows = byNote.get(n.note);
    if (!rows || rows.length === 0) throw new Error(`No accord mapping for note "${n.note}"`);
    for (const row of rows) {
      const s = scores.get(row.accord) ?? {
        accord: row.accord,
        score: 0,
        highestLayer: Number.POSITIVE_INFINITY,
        lowestLayer: Number.NEGATIVE_INFINITY,
        contributingNotes: 0,
      };
      s.score += row.weight;
      s.highestLayer = Math.min(s.highestLayer, LAYER_RANK[n.layer]);
      s.lowestLayer = Math.max(s.lowestLayer, LAYER_RANK[n.layer]);
      s.contributingNotes += 1;
      scores.set(row.accord, s);
    }
  }

  return [...scores.values()].sort(
    (a, b) =>
      b.score - a.score ||
      b.lowestLayer - a.lowestLayer ||
      b.contributingNotes - a.contributingNotes ||
      a.accord.localeCompare(b.accord),
  );
}

/** Steps 4 and 5: the three to five main accords with their bar lengths. */
export function mainAccords(notes: PlacedNote[], mapping: NoteAccord[]): MainAccord[] {
  const ranked = rankAccords(notes, mapping);
  let chosen = ranked.slice(0, MAX_ACCORDS).filter((a) => a.score >= MIN_SCORE);
  if (chosen.length < MIN_ACCORDS) chosen = ranked.slice(0, MIN_ACCORDS);
  const top = chosen[0]?.score ?? 0;
  return chosen.map((a) => ({ ...a, bar: top > 0 ? a.score / top : 0 }));
}
