// The similarity rule, spec Section 4.1. No hidden weights, no embeddings, no model.
//
// Score:     2 points per shared main accord + 1 point per shared note (each note counted once).
// Threshold: shown only if score >= MIN_SCORE and shared main accords >= MIN_SHARED_ACCORDS.
// Rank:      score desc; ties go to the pair whose rarest shared note appears in the fewest
//            catalogue perfumes; then alphabetical by house, then name.
// Select:    top MAX_MATCHES that pass. Fewer is fine; none -> "Nothing else ... yet."
//
// MIN_SCORE and MIN_SHARED_ACCORDS are changed only by a logged decision (spec 4.1, Phase 5).

export const ACCORD_POINTS = 2;
export const NOTE_POINTS = 1;
export const MIN_SCORE = 8; // D-009, tuned on 95 live passports (was 6)
export const MIN_SHARED_ACCORDS = 3; // D-009 (was 2)
export const MAX_MATCHES = 5;

export const NO_MATCH_TEXT = "Nothing else in the catalogue smells quite like this yet.";

export interface SimilarityInput {
  id: string;
  house: string;
  name: string;
  /** Main accords in rank order (output of mainAccords). */
  accords: string[];
  /** Note vocabulary names in passport order; duplicates are ignored. */
  notes: string[];
}

export interface Match {
  id: string;
  score: number;
  sharedAccords: string[];
  sharedNotes: string[];
  /** Fewest catalogue perfumes containing any one shared note (Infinity if none shared). */
  rarestNoteCount: number;
  reason: string;
}

/** How many perfumes in the catalogue contain each note. */
export function noteCounts(catalogue: SimilarityInput[]): Map<string, number> {
  const counts = new Map<string, number>();
  for (const p of catalogue) for (const n of new Set(p.notes)) counts.set(n, (counts.get(n) ?? 0) + 1);
  return counts;
}

export function reasonText(totalAccords: number, sharedAccords: string[], sharedNotes: string[]): string {
  const a = `${sharedAccords.length} of ${totalAccords} accords (${sharedAccords.join(", ")})`;
  if (sharedNotes.length === 0) return `Shares ${a}.`;
  const n = `${sharedNotes.length} ${sharedNotes.length === 1 ? "note" : "notes"} (${sharedNotes.join(", ")})`;
  return `Shares ${a} and ${n}.`;
}

/** Score one pair; the reason is written from `self`'s point of view, in self's order. */
export function scorePair(
  self: SimilarityInput,
  other: SimilarityInput,
  counts: Map<string, number>,
): Match {
  const otherAccords = new Set(other.accords);
  const otherNotes = new Set(other.notes);
  const sharedAccords = self.accords.filter((a) => otherAccords.has(a));
  const sharedNotes = [...new Set(self.notes)].filter((n) => otherNotes.has(n));
  const score = ACCORD_POINTS * sharedAccords.length + NOTE_POINTS * sharedNotes.length;
  const rarestNoteCount = sharedNotes.length
    ? Math.min(...sharedNotes.map((n) => counts.get(n) ?? 0))
    : Number.POSITIVE_INFINITY;
  return {
    id: other.id,
    score,
    sharedAccords,
    sharedNotes,
    rarestNoteCount,
    reason: reasonText(self.accords.length, sharedAccords, sharedNotes),
  };
}

export function passes(m: Match): boolean {
  return m.score >= MIN_SCORE && m.sharedAccords.length >= MIN_SHARED_ACCORDS;
}

/** The similar perfumes for `self`, best first. An empty array means show NO_MATCH_TEXT. */
export function similarPerfumes(self: SimilarityInput, catalogue: SimilarityInput[]): Match[] {
  const counts = noteCounts(catalogue);
  const byId = new Map(catalogue.map((p) => [p.id, p]));
  return catalogue
    .filter((p) => p.id !== self.id)
    .map((p) => scorePair(self, p, counts))
    .filter(passes)
    .sort((a, b) => {
      const pa = byId.get(a.id)!;
      const pb = byId.get(b.id)!;
      return (
        b.score - a.score ||
        a.rarestNoteCount - b.rarestNoteCount ||
        pa.house.localeCompare(pb.house) ||
        pa.name.localeCompare(pb.name)
      );
    })
    .slice(0, MAX_MATCHES);
}
