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

export const BOTTLE_BODIES = ["rectangle", "tall", "square", "cylinder", "round", "oval", "flask", "faceted", "pyramid", "sculpted"] as const;
export const BOTTLE_CAPS = ["block", "flared", "cylinder", "tall-cylinder", "dome", "sphere", "faceted", "flat", "sculpted"] as const;
const Hex = z.string().regex(/^#[0-9a-fA-F]{6}$/, "colour must be #rrggbb");
export const BottleSchema = z.strictObject({
  body: z.enum(BOTTLE_BODIES),
  shoulders: z.enum(["square", "chamfered", "rounded"]).default("square"),
  glass: Hex,                         // the glass as it looks; for clear glass use a pale tint
  opaque: z.boolean().default(false), // true when the juice can't be seen (lacquered or solid glass)
  juice: Hex.optional(),              // colour of the liquid, when visible
  cap: z.enum(BOTTLE_CAPS),
  cap_colour: Hex,
  accent: Hex.optional(),             // collar, ring or trim colour
  label: z.enum(["none", "plate", "band", "printed"]),
  label_size: z.enum(["small", "large"]).default("small"),
  label_colour: Hex.optional(),
  // Finer detail, all optional (spec 3.7: what the real bottle looks like, so people can tell bottles apart)
  juice_bottom: Hex.optional(),       // colour of the liquid at the base when it fades (ombre)
  glass_bottom: Hex.optional(),       // colour of the glass at the base when it fades or is tinted at the foot
  cap_finish: z.enum(["matte", "gloss", "metal", "wood", "glass", "stone"]).optional(),
  collar: z.enum(["none", "ring", "wide"]).optional(), // trim between neck and body
  label_shape: z.enum(["rect", "round", "oval", "arch"]).optional(),
  texture: z.enum(["smooth", "fluted", "ribbed", "dotted", "striped", "crackle"]).optional(),
  source: z.string(),                 // key in sources: the official page the bottle was observed on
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
  // What the real bottle looks like, as observed on the house's own product page (spec 3.7).
  // Shape and colour are facts about the object; the site draws it in its own style, no brand artwork.
  bottle: BottleSchema.optional(),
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
