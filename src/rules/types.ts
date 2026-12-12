// Shared types for the public rules in spec Sections 3.4 and 4.1.

export type Layer = "top" | "heart" | "base" | "unlayered";

/** One note on a passport, in the layer the house placed it. */
export interface PlacedNote {
  note: string; // vocabulary name, e.g. "bergamot"
  layer: Layer;
}

/** One row of the curated mapping table: note -> accord with weight 1 (primary) or 0.5 (secondary). */
export interface NoteAccord {
  note: string;
  accord: string;
  weight: 1 | 0.5;
}

export interface AccordScore {
  accord: string;
  score: number;
  /** 0 = top, 1 = heart, 2 = base. An unlayered list counts as one level (0). */
  highestLayer: number;
  /** Deepest layer of any contributing note; ties go to the deeper accord (D-008). */
  lowestLayer: number;
  contributingNotes: number;
}

export interface MainAccord extends AccordScore {
  /** score / top accord's score, 0..1 */
  bar: number;
}
