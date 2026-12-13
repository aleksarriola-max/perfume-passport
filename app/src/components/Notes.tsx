// The notes: a pyramid that unfolds top, heart, base, one layer at a time (spec 3.3, 9), or — when
// the house publishes no layers — one list that unfolds the same way (decision D-001a).
import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router";
import type { Passport, PassportNote } from "../data/types";
import { Refs } from "./Cite";

const LAYERS = [
  { key: "top", name: "Top", hint: "the first impression, roughly the first 15 minutes" },
  { key: "heart", name: "Heart", hint: "the character once the top fades" },
  { key: "base", name: "Base", hint: "what is still there hours later" },
] as const;

/** "Calabrian Bergamot" -> "Calabrian bergamot", "Pineapple Accord" -> "pineapple": origin words keep
 *  their capitals, the note itself is lower case, house "accord" suffixes are dropped. */
export function noteLabel(n: { note: string; display: string | null }): string {
  if (!n.display) return n.note;
  const own = new Set(n.note.toLowerCase().split(/\s+/));
  const words = n.display.replace(/\s+accord$/i, "").split(/\s+/);
  const firstOwn = words.findIndex((w) => own.has(w.toLowerCase()));
  // Origin words before the note keep their capitals ("Calabrian bergamot"); so do place names after
  // "from"/"of" ("incense from Oman"). Everything else is lower case ("tobacco leaf").
  const out = words.map((w, i) => {
    const prev = words[i - 1]?.toLowerCase();
    const keep = (firstOwn > 0 && i < firstOwn) || prev === "from" || prev === "of";
    return keep ? w : w.toLowerCase();
  });
  const label = out.join(" ");
  return label.toLowerCase() === n.note.toLowerCase() ? n.note : label;
}

function NoteItem({ n, numbers, motionProps }: { n: PassportNote; numbers: Map<string, number>; motionProps?: object }) {
  return (
    <motion.li className="inline-flex items-baseline whitespace-nowrap" {...motionProps}>
      <Link to={`/?note=${encodeURIComponent(n.note)}`} className="hover:underline decoration-rule underline-offset-2">
        {noteLabel(n)}
      </Link>
      <Refs keys={n.sources} numbers={numbers} />
      {n.status === "disputed" && <span className="ml-1 text-sm text-disputed">disputed</span>}
    </motion.li>
  );
}

export function Notes({ passport: p, numbers }: { passport: Passport; numbers: Map<string, number> }) {
  const reduce = useReducedMotion();
  const layered = p.notesBasis !== "unlayered";
  const unfold = (i: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: -10, clipPath: "inset(0 0 100% 0)" },
          animate: { opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" },
          transition: { delay: 0.25 + i * 0.32, duration: 0.45, ease: [0.25, 0.8, 0.3, 1] as const },
        };

  if (!layered) {
    const notes = p.notes.filter((n) => n.layer === "unlayered");
    return (
      <div>
        <motion.ul className="flex flex-wrap gap-x-5 gap-y-2 text-lg text-ink" {...unfold(0)}>
          {notes.map((n, i) => (
            <NoteItem key={n.note} n={n} numbers={numbers}
              motionProps={reduce ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { delay: 0.3 + i * 0.08 } }} />
          ))}
        </motion.ul>
        <p className="mt-3 text-sm text-muted">The house names these notes without saying which come first, so we don't guess an order.</p>
      </div>
    );
  }

  const widths = ["w-[62%]", "w-[82%]", "w-full"];
  return (
    <div>
      <ol className="flex flex-col items-center gap-2" aria-label="Notes pyramid">
        {LAYERS.map((L, i) => {
          const notes = p.notes.filter((n) => n.layer === L.key);
          if (!notes.length) return null;
          return (
            <motion.li key={L.key} className={`${widths[i]} border border-rule bg-paper/70 px-4 py-3 text-center`} {...unfold(i)}>
              <p className="field-label">
                {L.name} <span className="visually-hidden">notes: {L.hint}</span>
              </p>
              <ul className="mt-1 flex flex-wrap justify-center gap-x-4 gap-y-1 text-lg text-ink">
                {notes.map((n) => <NoteItem key={n.note} n={n} numbers={numbers} />)}
              </ul>
            </motion.li>
          );
        })}
      </ol>
      {p.notesBasis === "house_prose" && (
        <p className="mt-3 text-sm text-muted">Order taken from the house's own description of how the scent unfolds.</p>
      )}
    </div>
  );
}
