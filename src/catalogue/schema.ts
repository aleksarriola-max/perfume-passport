// Shape of the catalogue files. Shape only: the spec's rules live in validate.ts.
import { z } from "zod";

export const STATUSES = [
  "verified", "disputed", "editorial", "derived", "not_verified", "not_reported", "not_credited",
] as const;

export const SOURCE_KINDS = [
  "official",     // the house's own site or press release
  "official_qa",  // a staff answer in the Q&A on the house's own product page (decision D-003)
  "press",        // newspapers, magazines, established fragrance blogs
  "reference",    // encyclopaedias, reference books, Wikipedia
  "book",
  "retailer",     // never verifies a field on its own (spec 6)
  "editorial",    // Aleks's own judgement or wear
] as const;

const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "date must be YYYY-MM-DD");

export const SourceSchema = z.strictObject({
  kind: z.enum(SOURCE_KINDS),
  title: z.string().min(1),
  url: z.url().optional(),
  accessed: day,
});

const OtherClaim = z.strictObject({ value: z.unknown(), sources: z.array(z.string()).min(1) });

const claim = <T extends z.ZodTypeAny>(value: T) =>
  z.strictObject({
    value: value.optional(),
    status: z.enum(STATUSES),
    sources: z.array(z.string()).optional(),
    other: OtherClaim.optional(),
  });

export const NoteItem = z.strictObject({
  note: z.string().min(1),
  display: z.string().optional(),
  status: z.enum(STATUSES),
  sources: z.array(z.string()).optional(),
  other: OtherClaim.optional(),
});

export const NotesSchema = z.strictObject({
  /** published = layers the house labels; house_prose = order taken from the house's description,
   *  labelled as such (decision D-001b); unlayered = one list. */
  basis: z.enum(["published", "house_prose", "unlayered"]),
  top: z.array(NoteItem).optional(),
  heart: z.array(NoteItem).optional(),
  base: z.array(NoteItem).optional(),
  unlayered: z.array(NoteItem).optional(),
});

export const PerfumeSchema = z.strictObject({
  id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "id must be kebab-case"),
  house: z.string(),
  name: z.string().min(1),
  live: z.boolean(),
  concentration: claim(z.string()),
  launch_year: claim(z.number().int().min(1700).max(2100)),
  perfumer: claim(z.string()),
  formula_note: z.strictObject({ value: z.string(), sources: z.array(z.string()).min(1) }).optional(),
  other_versions: z.array(z.string()).optional(),
  notes: NotesSchema,
  family: claim(z.string()),
  seasons: claim(z.array(z.string())),
  occasions: claim(z.array(z.string())),
  tags: claim(z.array(z.string())),
  longevity: claim(z.string()),
  sillage: claim(z.string()),
  image: z.strictObject({
    status: z.enum(["placeholder", "licensed"]),
    file: z.string().optional(),
    licence_source: z.string().optional(),
  }),
  sources: z.record(z.string(), SourceSchema),
  review_notes: z.array(z.string()).optional(),
});

export const NoteVocabEntry = z.strictObject({
  family: z.string(),
  layer_habit: z.enum(["top", "heart", "base"]),
  primary: z.string(),
  secondary: z.string().optional(),
  display_variants: z.array(z.string()).optional(),
});

export const ListsSchema = z.strictObject({
  families: z.array(z.string()),
  accords: z.array(z.string()),
  seasons: z.array(z.string()),
  occasions: z.array(z.string()),
  tags: z.array(z.string()),
  note_families: z.array(z.string()),
  longevity: z.array(z.string()),
  sillage: z.array(z.string()),
  concentrations: z.array(z.string()),
});

export const HouseSchema = z.strictObject({ name: z.string(), country: z.string().optional() });

export type Perfume = z.infer<typeof PerfumeSchema>;
export type Source = z.infer<typeof SourceSchema>;
export type NoteVocab = z.infer<typeof NoteVocabEntry>;
export type Lists = z.infer<typeof ListsSchema>;
export type House = z.infer<typeof HouseSchema>;
export type NoteItemT = z.infer<typeof NoteItem>;
