// Search across names, houses and notes. Ignores case and accents ("hermes" finds Hermès) and
// tolerates small typos (spec 4).
import type { Passport } from "./types";

export function normalize(s: string): string {
  return s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

/** Damerau-Levenshtein distance, stopping early once it exceeds `max`. */
export function editDistance(a: string, b: string, max: number): number {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  const d: number[][] = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0]![j] = j;
  for (let i = 1; i <= a.length; i++) {
    let rowMin = Infinity;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let v = Math.min(d[i - 1]![j]! + 1, d[i]![j - 1]! + 1, d[i - 1]![j - 1]! + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, d[i - 2]![j - 2]! + 1);
      d[i]![j] = v;
      rowMin = Math.min(rowMin, v);
    }
    if (rowMin > max) return max + 1;
  }
  return d[a.length]![b.length]!;
}

const allowance = (len: number) => (len >= 8 ? 2 : len >= 4 ? 1 : 0);

/** How well one query word matches one candidate word: 3 exact, 2 prefix, 1 close typo, 0 none. */
function wordScore(q: string, w: string): number {
  if (w === q) return 3;
  if (w.startsWith(q)) return 2;
  const max = allowance(q.length);
  if (max && editDistance(q, w.slice(0, Math.max(q.length, Math.min(w.length, q.length + max))), max) <= max) return 1;
  if (max && editDistance(q, w, max) <= max) return 1;
  return 0;
}

interface Indexed {
  passport: Passport;
  name: string[];
  house: string[];
  notes: string[];
}

export function buildIndex(passports: Passport[]): Indexed[] {
  return passports.map((p) => ({
    passport: p,
    name: normalize(p.name).split(" "),
    house: normalize(p.house.name).split(" "),
    notes: [...new Set(p.notes.flatMap((n) => [n.note, n.display ?? ""]).flatMap((s) => normalize(s).split(" ")).filter(Boolean))],
  }));
}

export interface Hit {
  passport: Passport;
  score: number;
  /** Notes that matched, to show why a perfume came up. */
  matchedNotes: string[];
}

export function search(index: Indexed[], query: string): Hit[] {
  const words = normalize(query).split(" ").filter(Boolean);
  if (!words.length) return index.map((i) => ({ passport: i.passport, score: 0, matchedNotes: [] }));
  const hits: Hit[] = [];
  for (const item of index) {
    let total = 0;
    let ok = true;
    const matchedNotes = new Set<string>();
    for (const q of words) {
      const best = (ws: string[], weight: number) => Math.max(0, ...ws.map((w) => wordScore(q, w))) * weight;
      const nameS = best(item.name, 3);
      const houseS = best(item.house, 2);
      const noteS = best(item.notes, 1);
      const s = Math.max(nameS, houseS, noteS);
      if (s === 0) {
        ok = false;
        break;
      }
      if (noteS === s) {
        for (const n of item.passport.notes) {
          const nn = normalize(n.display ?? n.note).split(" ").concat(normalize(n.note).split(" "));
          if (nn.some((w) => wordScore(q, w) > 0)) matchedNotes.add(n.note);
        }
      }
      total += s;
    }
    // A query that is the whole name ("sauvage") ranks above names that merely contain it ("Eau Sauvage").
    if (ok && item.name.join(" ") === words.join(" ")) total += 5;
    if (ok) hits.push({ passport: item.passport, score: total, matchedNotes: [...matchedNotes] });
  }
  return hits.sort((a, b) => b.score - a.score || a.passport.name.localeCompare(b.passport.name));
}

/** For empty results: the closest note or house name to what was typed. */
export function closestTerm(index: Indexed[], query: string): string | null {
  const q = normalize(query);
  if (q.length < 3) return null;
  const terms = new Set<string>();
  for (const i of index) {
    terms.add(i.passport.house.name);
    for (const n of i.passport.notes) terms.add(n.note);
  }
  let best: { t: string; d: number } | null = null;
  for (const t of terms) {
    const d = editDistance(q, normalize(t), 4);
    if (d <= 4 && (!best || d < best.d)) best = { t, d };
  }
  return best?.t ?? null;
}
