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
export const SIMILARITY = { accordPoints: 2, notePoints: 1, minScore: 6, minSharedAccords: 2, maxMatches: 5 } as const;
