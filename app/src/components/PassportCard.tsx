// A result on Discover (spec 8.1): bottle, house, name, three main accords, one-line character.
import { Link } from "react-router";
import type { Passport } from "../data/types";
import { Bottle } from "./Bottle";
import { Stamp } from "./Stamp";
import { tint } from "../lib/tints";

interface Props {
  passport: Passport;
  why?: string[]; // notes that matched the search
  note?: string | null; // personal note, on the collection shelves
  rating?: number | null;
}

export function PassportCard({ passport: p, why, note, rating }: Props) {
  const top3 = p.accords.slice(0, 3);
  const tags = p.claims.tags.value ?? [];
  return (
    <li className="group relative">
      <Link
        to={`/p/${p.id}`}
        className="paper relative grid h-full grid-cols-[76px_1fr] gap-4 border border-rule p-4 pr-5 transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-14px_rgba(28,35,64,0.45)] focus-visible:-translate-y-0.5"
      >
        <Bottle look={p.bottle} house={p.house.name} name={p.name} concentration={p.concentration} accords={p.accords} className="h-28 w-[76px]" title="" />
        <div className="min-w-0">
          <p className="field-label">{p.house.name}</p>
          <h3 className="display mt-0.5 text-xl leading-tight text-ink">{p.name}</h3>
          <p className="mt-0.5 text-sm text-muted">{p.concentration}</p>
          <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Main accords">
            {top3.map((a) => (
              <li key={a.accord} className="flex items-center gap-1.5 text-sm text-ink">
                <span aria-hidden className="inline-block h-2.5 w-2.5 rounded-full border border-ink/25" style={{ background: tint(a.accord) }} />
                {a.accord}
              </li>
            ))}
          </ul>
          {tags.length > 0 && <p className="mt-2 text-sm text-muted">{tags.join(", ")}</p>}
          {why && why.length > 0 && <p className="mt-2 text-sm text-gold">Contains {why.join(", ")}</p>}
          {rating ? <p className="mt-2 text-sm text-ink" aria-label={`Your rating: ${rating} of 5`}>{"●".repeat(rating)}<span className="text-rule">{"●".repeat(5 - rating)}</span></p> : null}
          {note && <p className="mt-1 line-clamp-2 text-sm italic text-ink-soft">“{note}”</p>}
        </div>
        <Stamp house={p.house.name} accord={top3[0]?.accord} size={54} rotate={-12} className="pointer-events-none absolute -right-2 -top-3 opacity-80" />
      </Link>
    </li>
  );
}
