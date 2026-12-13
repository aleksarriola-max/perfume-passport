// The house's own product page for a perfume, where the real bottle photo lives.
// Picks an official source the passport already cites, preferring the one behind its notes,
// then its concentration (both are usually the product page itself).
import type { Passport } from "./types";

export function officialPage(p: Passport): { url: string; host: string } | null {
  const order = [...p.notes.flatMap((n) => n.sources), ...p.claims.concentration.sources, ...Object.keys(p.sources)];
  for (const key of order) {
    const s = p.sources[key];
    if (s?.kind === "official" && s.url) {
      try {
        return { url: s.url, host: new URL(s.url).hostname.replace(/^www\./, "") };
      } catch {
        /* malformed URL in a source: try the next one */
      }
    }
  }
  return null;
}
