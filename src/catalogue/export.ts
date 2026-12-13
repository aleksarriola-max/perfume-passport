// Builds the same passport records the `public.passports` view returns, straight from the catalogue
// files. Used for local development and tests; production reads the view. A test checks both agree.
import { computeAll } from "./compute.js";
import type { Catalogue } from "./read.js";

export interface PassportRecord {
  id: string;
  house: { id: string; name: string };
  name: string;
  concentration: string;
  notesBasis: string;
  formulaNote: string | null;
  otherVersions: string[];
  image: { status: string; file: string | null };
  bottle: Record<string, unknown> | null;
  claims: Record<string, { value: unknown; status: string; sources: string[]; other: unknown }>;
  notes: { note: string; display: string | null; layer: string; status: string; sources: string[]; other: unknown; family: string }[];
  accords: { accord: string; score: number; bar: number }[];
  similar: { id: string; score: number; sharedAccords: string[]; sharedNotes: string[]; reason: string }[];
  sources: Record<string, { kind: string; title: string; url: string | null; accessed: string }>;
}

const CLAIMS = ["concentration", "launch_year", "perfumer", "family", "seasons", "occasions", "tags", "longevity", "sillage"] as const;

export function passportRecords(c: Catalogue): PassportRecord[] {
  const { accords, similar } = computeAll(c);
  return c.perfumes
    .filter((p) => p.live)
    .map((p) => ({
      id: p.id,
      house: { id: p.house, name: c.houses[p.house]?.name ?? p.house },
      name: p.name,
      concentration: p.concentration.value!,
      notesBasis: p.notes.basis,
      formulaNote: p.formula_note?.value ?? null,
      otherVersions: p.other_versions ?? [],
      image: { status: p.image.status, file: p.image.file ?? null },
      bottle: p.bottle ?? null,
      claims: Object.fromEntries(
        CLAIMS.map((f) => [f, { value: p[f].value ?? null, status: p[f].status, sources: p[f].sources ?? [], other: p[f].other ?? null }]),
      ),
      notes: (["top", "heart", "base", "unlayered"] as const).flatMap((layer) =>
        (p.notes[layer] ?? []).map((n) => ({
          note: n.note, display: n.display ?? null, layer, status: n.status, sources: n.sources ?? [],
          other: n.other ?? null, family: c.notes[n.note]?.family ?? "",
        })),
      ),
      accords: accords.get(p.id)!.map((a) => ({ accord: a.accord, score: a.score, bar: Math.round(a.bar * 1000) / 1000 })),
      similar: (similar.get(p.id) ?? []).map((m) => ({
        id: m.id, score: m.score, sharedAccords: m.sharedAccords, sharedNotes: m.sharedNotes, reason: m.reason,
      })),
      sources: Object.fromEntries(
        Object.entries(p.sources).map(([k, s]) => [k, { kind: s.kind, title: s.title, url: s.url ?? null, accessed: s.accessed }]),
      ),
    }));
}
