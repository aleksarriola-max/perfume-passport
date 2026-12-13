// Discover (spec 8.1): search, filters, note explorer, surprise stamp, passport cards.
import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { useReadyCatalogue } from "../state/catalogue";
import { closestTerm, search } from "../data/search";
import {
  applyFilters, EMPTY_FILTERS, FILTER_LABELS, FILTER_OPTIONS, filterToLoosen, optionCounts, visibleFilters,
  type FilterKey, type Filters,
} from "../data/filters";
import { PassportCard } from "../components/PassportCard";
import { Stamp } from "../components/Stamp";
import { NoteExplorer } from "../components/NoteExplorer";
import type { Passport } from "../data/types";

function readFilters(sp: URLSearchParams): Filters {
  const f: Filters = structuredClone(EMPTY_FILTERS);
  for (const k of Object.keys(f) as FilterKey[]) f[k] = sp.getAll(k);
  return f;
}

export function Discover() {
  const cat = useReadyCatalogue()!;
  const [sp, setSp] = useSearchParams();
  const navigate = useNavigate();
  const q = sp.get("q") ?? "";
  const note = sp.get("note");
  const filters = readFilters(sp);
  const [explorerOpen, setExplorerOpen] = useState(!!note);
  const PAGE = 24;
  const [limit, setLimit] = useState(PAGE);
  useEffect(() => setLimit(PAGE), [sp]);
  const shown = visibleFilters(cat.passports);

  const set = (mut: (p: URLSearchParams) => void) => {
    const next = new URLSearchParams(sp);
    mut(next);
    setSp(next, { replace: true });
  };

  const searched = useMemo(() => {
    let list = search(cat.index, q).map((h) => h.passport);
    if (note) list = list.filter((p) => p.notes.some((n) => n.note === note));
    return list;
  }, [cat, q, note]);

  const { results, why } = useMemo(() => {
    const hits = search(cat.index, q);
    let list: Passport[] = applyFilters(hits.map((h) => h.passport), filters);
    if (note) list = list.filter((p) => p.notes.some((n) => n.note === note));
    const whyMap = new Map(hits.map((h) => [h.passport.id, h.matchedNotes]));
    return { results: list, why: whyMap };
  }, [cat, q, note, sp]); // eslint-disable-line react-hooks/exhaustive-deps

  const active = (Object.keys(filters) as FilterKey[]).some((k) => filters[k].length) || !!note || !!q;
  const surprise = () => {
    const pool = results.length ? results : cat.passports;
    const p = pool[Math.floor(Math.random() * pool.length)];
    if (p) navigate(`/p/${p.id}`);
  };

  return (
    <>
      <section className="on-ink bg-ink text-paper">
        <div className="mx-auto grid max-w-6xl items-end gap-8 px-5 pb-10 pt-6 md:grid-cols-[1fr_auto]">
          <div>
            <h1 className="display max-w-3xl text-4xl leading-[1.05] text-paper md:text-5xl">
              What is this perfume like, and is it for&nbsp;me?
            </h1>
            <p className="mt-4 max-w-xl text-lg text-paper/75">
              One passport for every perfume: the notes, who made it, when it fits, and what else smells like it. Every fact sourced.
            </p>
            <form role="search" className="mt-7 max-w-2xl" onSubmit={(e) => e.preventDefault()}>
              <label htmlFor="q" className="field-label mb-1 block text-paper/70!">Search perfumes, houses and notes</label>
              <input
                id="q"
                type="search"
                value={q}
                onChange={(e) => set((p) => (e.target.value ? p.set("q", e.target.value) : p.delete("q")))}
                placeholder="Try Aventus, Hermès or vanilla"
                autoComplete="off"
                className="w-full border-b-2 border-gold-bright/70 bg-transparent py-3 text-xl text-paper placeholder:text-paper/45 focus:border-gold-bright focus:outline-none"
              />
            </form>
          </div>
          <button
            onClick={surprise}
            className="group justify-self-start text-left md:justify-self-end"
            aria-label={results.length && active ? "Surprise me: open a random passport from these results" : "Surprise me: open a random passport"}
          >
            <Stamp house="Surprise me" accord="open one" season="any passport" on="ink" size={128} rotate={8} className="transition-transform duration-200 group-hover:rotate-[-4deg] group-active:scale-95" />
          </button>
        </div>
      </section>

      <div className="paper">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 lg:grid-cols-[17rem_1fr]">
          <aside aria-label="Filters" className="space-y-6">
            {shown.map((key) => {
              const counts = optionCounts(searched, filters, key);
              return (
                <fieldset key={key}>
                  <legend className="field-label mb-2">{FILTER_LABELS[key]}</legend>
                  <div className="flex flex-wrap gap-1.5">
                    {FILTER_OPTIONS[key].map((opt) => {
                      const on = filters[key].includes(opt);
                      const n = counts.get(opt) ?? 0;
                      if (!n && !on) return null;
                      return (
                        <button
                          key={opt}
                          aria-pressed={on}
                          onClick={() =>
                            set((p) => {
                              const vals = p.getAll(key).filter((v) => v !== opt);
                              p.delete(key);
                              for (const v of on ? vals : [...vals, opt]) p.append(key, v);
                            })
                          }
                          className={`border px-2.5 py-1 text-sm transition-colors ${on ? "border-ink bg-ink text-paper" : "border-rule bg-paper/60 text-ink hover:border-ink"}`}
                        >
                          {opt} <span className={on ? "text-paper/60" : "text-muted"}>{n}</span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              );
            })}
            {!shown.includes("longevity") && (
              <p className="text-sm text-muted">Longevity and sillage filters arrive once most passports have that data.</p>
            )}
          </aside>

          <section aria-labelledby="results-heading">
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-rule pb-3">
              <h2 id="results-heading" className="text-base text-ink" aria-live="polite">
                {active ? `${results.length} of ${cat.passports.length} passports` : `${cat.passports.length} passports`}
                {note && <> containing <strong className="font-semibold">{note}</strong></>}
              </h2>
              <div className="flex gap-4 text-sm">
                <button onClick={() => setExplorerOpen((o) => !o)} aria-expanded={explorerOpen} aria-controls="note-explorer" className="text-ink underline decoration-rule underline-offset-2 hover:decoration-ink">
                  {explorerOpen ? "Close the note explorer" : "Explore by note"}
                </button>
                {active && (
                  <button onClick={() => setSp(new URLSearchParams(), { replace: true })} className="text-muted underline decoration-rule underline-offset-2 hover:text-ink">
                    Clear all
                  </button>
                )}
              </div>
            </div>

            {explorerOpen && (
              <NoteExplorer
                passports={cat.passports}
                selected={note}
                onSelect={(n) => set((p) => (n ? p.set("note", n) : p.delete("note")))}
              />
            )}

            {results.length ? (
              <>
                <ul className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {results.slice(0, limit).map((p) => (
                    <PassportCard key={p.id} passport={p} why={q ? why.get(p.id) : undefined} />
                  ))}
                </ul>
                {results.length > limit && (
                  <div className="mt-8 text-center">
                    <button onClick={() => setLimit((l) => l + PAGE)} className="border border-ink px-5 py-2 text-ink hover:bg-ink hover:text-paper">
                      Show {Math.min(PAGE, results.length - limit)} more
                    </button>
                    <p className="mt-2 text-sm text-muted">Showing {limit} of {results.length}</p>
                  </div>
                )}
              </>
            ) : (
              <EmptyResults q={q} filters={filters} note={note} onSurprise={surprise} set={set} />
            )}
          </section>
        </div>
      </div>
    </>
  );

  function EmptyResults({ q, filters, note, onSurprise, set }: {
    q: string; filters: Filters; note: string | null; onSurprise: () => void; set: (m: (p: URLSearchParams) => void) => void;
  }) {
    const loosen = filterToLoosen(search(cat.index, q).map((h) => h.passport), filters);
    const near = q ? closestTerm(cat.index, q) : null;
    return (
      <div className="mt-10 max-w-lg">
        <p className="display text-2xl text-ink">
          {q ? <>Nothing matches “{q}”{note ? ` with ${note}` : ""}.</> : "Nothing matches these filters."}
        </p>
        <ul className="mt-4 space-y-2 text-ink">
          {near && (
            <li>
              Did you mean{" "}
              <button className="underline decoration-gold underline-offset-2" onClick={() => set((p) => p.set("q", near))}>{near}</button>?
            </li>
          )}
          {loosen && (
            <li>
              Loosen <strong className="font-semibold">{FILTER_LABELS[loosen.key].toLowerCase()}</strong> first: that brings back {loosen.count}.{" "}
              <button className="underline decoration-gold underline-offset-2" onClick={() => set((p) => p.delete(loosen.key))}>Clear {FILTER_LABELS[loosen.key].toLowerCase()}</button>
            </li>
          )}
          <li>
            Or <button className="underline decoration-gold underline-offset-2" onClick={onSurprise}>open a random passport</button>.
          </li>
        </ul>
      </div>
    );
  }
}
