// The passport record, as returned by the `public.passports` view (and the local export).

export type Status =
  | "verified" | "disputed" | "editorial" | "derived" | "not_verified" | "not_reported" | "not_credited";

export interface Claim<T = unknown> {
  value: T | null;
  status: Status;
  sources: string[];
  other: { value: unknown; sources: string[] } | null;
}

export type Layer = "top" | "heart" | "base" | "unlayered";

export interface PassportNote {
  note: string;
  display: string | null;
  layer: Layer;
  status: Status;
  sources: string[];
  other: { value: unknown; sources: string[] } | null;
  family: string;
}

export interface Source {
  kind: "official" | "official_qa" | "press" | "reference" | "book" | "retailer" | "editorial";
  title: string;
  url: string | null;
  accessed: string;
}

export interface Passport {
  id: string;
  house: { id: string; name: string };
  name: string;
  concentration: string;
  notesBasis: "published" | "house_prose" | "unlayered";
  formulaNote: string | null;
  otherVersions: string[];
  image: { status: "placeholder" | "licensed"; file: string | null };
  bottle: BottleLook | null;
  claims: {
    concentration: Claim<string>;
    launch_year: Claim<number>;
    perfumer: Claim<string>;
    family: Claim<string>;
    seasons: Claim<string[]>;
    occasions: Claim<string[]>;
    tags: Claim<string[]>;
    longevity: Claim<string>;
    sillage: Claim<string>;
  };
  notes: PassportNote[];
  accords: { accord: string; score: number; bar: number }[];
  similar: { id: string; score: number; sharedAccords: string[]; sharedNotes: string[]; reason: string }[];
  sources: Record<string, Source>;
}

export const SEASONS = ["spring", "summer", "autumn", "winter"] as const;
export const OCCASIONS = ["day", "night", "office", "date", "casual", "formal"] as const;
export const FAMILIES = ["Citrus", "Fresh", "Aromatic", "Floral", "Fruity", "Woody", "Amber", "Gourmand", "Leather", "Chypre"] as const;
export const ACCORDS = [
  "citrus", "fresh", "green", "aquatic", "aromatic", "floral", "fruity", "powdery",
  "spicy", "woody", "smoky", "leathery", "amber", "sweet", "musky",
] as const;
export const LONGEVITY = ["under 2 hours", "2-4 hours", "4-6 hours", "6-8 hours", "8 hours or more"] as const;
export const SILLAGE = ["skin close", "arm's length", "fills a room", "leaves a trail"] as const;

/** Spec 4.1 constants, shown on the "how it works" page. Keep in step with src/rules/similarity.ts. */
export const SIMILARITY = { accordPoints: 2, notePoints: 1, minScore: 8, minSharedAccords: 3, maxMatches: 5 } as const;

// What the real bottle looks like (catalogue `bottle:`), drawn by components/Bottle.tsx.
export interface BottleLook {
  body: "rectangle" | "tall" | "square" | "cylinder" | "round" | "oval" | "flask" | "faceted" | "pyramid" | "sculpted";
  shoulders: "square" | "chamfered" | "rounded";
  glass: string;
  opaque: boolean;
  juice?: string;
  cap: "block" | "flared" | "cylinder" | "tall-cylinder" | "dome" | "sphere" | "faceted" | "flat" | "sculpted";
  cap_colour: string;
  accent?: string;
  label: "none" | "plate" | "band" | "printed";
  label_size: "small" | "large";
  label_colour?: string;
  juice_bottom?: string;
  glass_bottom?: string;
  cap_finish?: "matte" | "gloss" | "metal" | "wood" | "glass" | "stone";
  collar?: "none" | "ring" | "wide";
  label_shape?: "rect" | "round" | "oval" | "arch";
  texture?: "smooth" | "fluted" | "ribbed" | "dotted" | "striped" | "crackle";
  source: string;
}
