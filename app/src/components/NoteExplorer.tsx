// The note explorer (spec 4, 8.1): start from a note you love and see everything built around it.
import { useMemo } from "react";
import type { Passport } from "../data/types";

const FAMILY_ORDER = ["citrus", "aromatic", "green", "fruity", "floral", "spicy", "woody", "amber", "gourmand", "musk", "animalic", "mineral", "aldehydic"];

export function NoteExplorer({ passports, selected, onSelect }: { passports: Passport[]; selected: string | null; onSelect: (n: string | null) => void }) {
  const groups = useMemo(() => {
    const counts = new Map<string, { family: string; n: number }>();
    for (const p of passports) {
      for (const note of new Set(p.notes.map((n) => n.note))) {
        const fam = p.notes.find((n) => n.note === note)!.family;
        const c = counts.get(note) ?? { family: fam, n: 0 };
        c.n++;
        counts.set(note, c);
      }
    }
    const byFamily = new Map<string, { note: string; n: number }[]>();
    for (const [note, { family, n }] of counts) {
      const list = byFamily.get(family) ?? [];
      list.push({ note, n });
      byFamily.set(family, list);
    }
    return [...byFamily.entries()]
      .sort(([a], [b]) => (FAMILY_ORDER.indexOf(a) + 99) % 99 - (FAMILY_ORDER.indexOf(b) + 99) % 99)
      .map(([family, notes]) => ({ family, notes: notes.sort((a, b) => b.n - a.n || a.note.localeCompare(b.note)) }));
  }, [passports]);

  return (
    <div id="note-explorer" className="mt-5 border border-rule bg-paper/70 p-5">
      <p className="text-ink">Pick a note to see every passport that contains it.</p>
      <div className="mt-4 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((g) => (
          <div key={g.family}>
            <p className="field-label capitalize">{g.family}</p>
            <ul className="mt-1 flex flex-wrap gap-x-3 gap-y-1">
              {g.notes.map(({ note, n }) => {
                const on = selected === note;
                return (
                  <li key={note}>
                    <button
                      onClick={() => onSelect(on ? null : note)}
                      aria-pressed={on}
                      className={`text-base ${on ? "bg-ink px-1.5 text-paper" : "text-ink hover:underline decoration-gold underline-offset-2"}`}
                    >
                      {note} <span className={on ? "text-paper/60" : "text-muted"}>{n}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
