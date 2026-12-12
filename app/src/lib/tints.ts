// Accord tints. The page leans toward its two strongest accords; paper stays paper (spec 9).
export const TINTS: Record<string, string> = {
  citrus: "#e9da8c", fresh: "#bfd8c8", green: "#a9c08a", aquatic: "#a9c6d6", aromatic: "#b9b7d3",
  floral: "#e7bfc4", fruity: "#e8b49a", powdery: "#e5d2db", spicy: "#d99a6c", woody: "#b79a78",
  smoky: "#9b948c", leathery: "#8e6b52", amber: "#c98f4a", sweet: "#e6c29a", musky: "#d6cec4",
};

export const tint = (accord: string | undefined) => (accord && TINTS[accord]) || "#d9cdb2";

/** A soft wash of the two strongest accords over paper, for page backgrounds. */
export function pageWash(accords: { accord: string }[], strength = 22): string {
  const a = tint(accords[0]?.accord);
  const b = tint(accords[1]?.accord ?? accords[0]?.accord);
  return `linear-gradient(160deg, color-mix(in oklab, ${a} ${strength}%, transparent) 0%, color-mix(in oklab, ${b} ${Math.round(strength * 0.7)}%, transparent) 70%)`;
}
