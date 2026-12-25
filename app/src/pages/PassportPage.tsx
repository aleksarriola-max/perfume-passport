// The passport page (spec 8.2): one perfume, the exact order of Section 3.2.
// Identity, notes, accords, longevity and sillage, seasons and occasions, character, similar perfumes.
import { Link, useParams } from "react-router";
import { motion, useReducedMotion } from "motion/react";
import { useReadyCatalogue } from "../state/catalogue";
import { Bottle } from "../components/Bottle";
import { officialPage } from "../data/officialPage";
import { Stamp } from "../components/Stamp";
import { Notes } from "../components/Notes";
import { AccordBars } from "../components/AccordBars";
import { Scale } from "../components/Scale";
import { ClaimValue, Refs, SourceList, sourceNumbers, StatusTag } from "../components/Cite";
import { LibraryControls } from "../components/LibraryControls";
import { NotFound } from "./NotFound";
import { pageWash } from "../lib/tints";
import { LONGEVITY, OCCASIONS, SEASONS, SILLAGE, type Passport } from "../data/types";

const NO_MATCH = "Nothing else in the catalogue smells quite like this yet.";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-rule/80 pt-2">
      <dt className="field-label">{label}</dt>
      <dd className="mt-0.5 text-base text-ink">{children}</dd>
    </div>
  );
}

function Section({ title, children, id, first = false }: { title: string; children: React.ReactNode; id?: string; first?: boolean }) {
  return (
    <section aria-labelledby={id} className={first ? "" : "border-t border-rule pt-5"}>
      <h2 id={id} className="display mb-4 text-xl text-ink">{title}</h2>
      {children}
    </section>
  );
}

function MiniStamps({ all, active, label }: { all: readonly string[]; active: string[]; label: string }) {
  return (
    <ul className="flex flex-wrap gap-2.5" aria-label={label}>
      {all.map((s) => {
        const on = active.includes(s);
        if (!on && all.length > 4) return null;
        return (
          <li
            key={s}
            className={`grid h-[4.25rem] w-[4.25rem] place-items-center rounded-full border text-sm ${on ? "border-gold text-gold" : "border-dashed border-rule text-muted/70"}`}
            style={on ? { boxShadow: "inset 0 0 0 3px var(--color-paper), inset 0 0 0 4px var(--color-gold)" } : undefined}
          >
            <span aria-label={on ? s : `not ${s}`}>{s}</span>
          </li>
        );
      })}
    </ul>
  );
}

export function PassportPage() {
  const { id } = useParams();
  const cat = useReadyCatalogue()!;
  const reduce = useReducedMotion();
  const p = id ? cat.byId.get(id) : undefined;
  if (!p) return <NotFound what="passport" />;
  const nums = sourceNumbers(p.sources);
  const c = p.claims;
  const mainAccord = p.accords[0]?.accord;
  const season = (c.seasons.value ?? [])[0];

  return (
    <article className="paper" style={{ backgroundImage: `${pageWash(p.accords)}, url(/guilloche.svg)`, backgroundSize: "auto, 340px 340px" }}>
      <div className="mx-auto max-w-6xl px-5 pb-16 pt-8">
        <nav aria-label="Breadcrumb" className="text-sm text-muted">
          <Link to="/" className="underline decoration-rule underline-offset-2 hover:text-ink">Discover</Link>
          <span aria-hidden> / </span>
          <span>{p.house.name}</span>
        </nav>

        {/* The spread: identity on the left page, the smell on the right. */}
        <motion.div
          className="relative mt-5 grid border border-rule bg-paper/55 lg:grid-cols-2 [transform-style:preserve-3d]"
          initial={reduce ? false : { rotateY: -10, opacity: 0 }}
          animate={{ rotateY: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: [0.25, 0.8, 0.3, 1] }}
          style={{ transformOrigin: "left center" }}
        >
          <div className="pointer-events-none absolute -top-5 right-1 z-10 origin-top-right scale-[0.68] md:-top-6 md:right-6 md:scale-100">
            <Stamp house={p.house.name} accord={mainAccord} season={season} animate size={120} />
          </div>

          {/* Left page: identity */}
          <div className="relative border-b border-rule p-6 pt-14 sm:pt-6 md:p-9 lg:border-b-0 lg:border-r">
            <div className="lg:sticky lg:top-6">
            <div className="grid gap-6 sm:grid-cols-[minmax(0,10rem)_1fr] sm:items-end">
              <Bottle look={p.bottle} house={p.house.name} name={p.name} concentration={p.concentration} accords={p.accords} className="mx-auto h-60 w-36 sm:mx-0" />
              <div>
                <p className="field-label text-sm">{p.house.name}</p>
                <h1 className="display mt-1 text-4xl leading-[1.02] text-ink md:text-5xl">{p.name}</h1>
                <p className="mt-2 text-lg text-ink-soft">
                  {p.concentration}
                  <Refs keys={c.concentration.sources} numbers={nums} />
                </p>
              </div>
            </div>

            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4">
              <Field label="Launched"><ClaimValue claim={c.launch_year} numbers={nums} /></Field>
              <Field label="Perfumer"><ClaimValue claim={c.perfumer} numbers={nums} /></Field>
              <Field label="Family"><ClaimValue claim={c.family} numbers={nums} /></Field>
              <Field label="Concentration">{p.concentration}</Field>
              {p.otherVersions.length > 0 && <Field label="Other versions">{p.otherVersions.join(", ")}</Field>}
            </dl>
            {p.formulaNote && <p className="mt-4 text-sm text-ink-soft">{p.formulaNote}</p>}
            {(() => {
              const page = officialPage(p);
              return page ? (
                <p className="mt-4 text-sm text-ink">
                  Bottle drawn as an illustration.{" "}
                  <a href={page.url} target="_blank" rel="noopener noreferrer" className="underline decoration-gold underline-offset-2">
                    See the real bottle at {page.host}
                  </a>
                  <span className="sr-only"> (opens in a new tab)</span>
                </p>
              ) : (
                <p className="mt-4 text-xs text-muted">Bottle shown as an illustration, not a photograph.</p>
              );
            })()}

            <div className="mt-8 border-t border-rule pt-5">
              <h2 className="display mb-3 text-xl text-ink">In my collection</h2>
              <LibraryControls perfumeId={p.id} name={p.name} />
            </div>
            </div>
          </div>

          {/* Right page: the smell, how it behaves, when it fits */}
          <div className="space-y-8 p-6 md:p-9">
            <Section title="Notes" id="notes-h" first><Notes passport={p} numbers={nums} /></Section>
            <Section title="Main accords" id="accords-h"><AccordBars accords={p.accords} delay={reduce ? 0 : 1.1} /></Section>
            <Section title="How it wears" id="wear-h">
              <div className="grid gap-6 sm:grid-cols-2">
                <Scale label="Longevity" bands={LONGEVITY} claim={c.longevity} numbers={nums} />
                <Scale label="Sillage" bands={SILLAGE} claim={c.sillage} numbers={nums} />
              </div>
            </Section>
            <Section title="When it fits" id="fits-h">
              <p className="field-label mb-2">Seasons <StatusTag status={c.seasons.status} /></p>
              <MiniStamps all={SEASONS} active={c.seasons.value ?? []} label="Seasons" />
              <p className="field-label mb-2 mt-5">Occasions <StatusTag status={c.occasions.status} /></p>
              <MiniStamps all={OCCASIONS} active={c.occasions.value ?? []} label="Occasions" />
            </Section>
            <Section title="Character" id="char-h">
              <p className="text-lg text-ink">
                {(c.tags.value ?? []).join(", ")}
                <StatusTag status={c.tags.status} />
              </p>
            </Section>
          </div>
        </motion.div>

        <Similar p={p} />

        <section aria-labelledby="sources-h" className="mt-12 max-w-3xl">
          <h2 id="sources-h" className="display text-xl text-ink">Sources</h2>
          <p className="mt-1 text-sm text-muted">
            Facts need one source from the house or two independent ones. Values marked “my take” are opinion.{" "}
            <Link to="/how-it-works" className="underline decoration-rule underline-offset-2 hover:text-ink">How it works</Link>
          </p>
          <div className="mt-4"><SourceList sources={p.sources} numbers={nums} /></div>
        </section>
      </div>
    </article>
  );
}

function Similar({ p }: { p: Passport }) {
  const cat = useReadyCatalogue()!;
  return (
    <section aria-labelledby="similar-h" className="mt-12">
      <h2 id="similar-h" className="display text-2xl text-ink">Smells similar</h2>
      {p.similar.length ? (
        <ul className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {p.similar.map((m) => {
            const o = cat.byId.get(m.id);
            if (!o) return null;
            return (
              <li key={m.id}>
                <Link to={`/p/${o.id}`} className="block h-full border border-rule bg-paper/70 p-4 transition-colors hover:border-ink">
                  <p className="field-label">{o.house.name}</p>
                  <p className="display text-xl text-ink">{o.name}</p>
                  <p className="mt-2 text-sm text-ink-soft">{m.reason}</p>
                </Link>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="mt-3 text-lg text-ink-soft">{NO_MATCH}</p>
      )}
      <p className="mt-3 text-sm text-muted">
        Scored in the open: 2 points per shared accord, 1 per shared note. <Link to="/how-it-works#similar" className="underline decoration-rule underline-offset-2 hover:text-ink">How it works</Link>
      </p>
    </section>
  );
}
