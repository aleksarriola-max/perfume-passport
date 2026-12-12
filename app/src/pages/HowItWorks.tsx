// The "how it works" page: the five statuses, the accord rule and the similarity rule, in plain words.
import { Link } from "react-router";
import { SIMILARITY } from "../data/types";

const statuses = [
  ["Verified", "Confirmed by the house itself, or by two independent sources from different sites. Shops never count: they copy one another."],
  ["Disputed", "Sources I trust disagree. The page shows the value I judged most likely, marks it disputed, and names the other claim and its source."],
  ["My take", "My own judgement from a fixed list: family, seasons, occasions, character. Opinion, labelled as opinion."],
  ["Worked out", "Computed from other fields by a public rule on this page: main accords and similar perfumes."],
  ["Not verified, not credited, not reported yet", "No usable source. The page says so rather than guessing."],
] as const;

export function HowItWorks() {
  return (
    <div className="paper">
      <div className="mx-auto max-w-3xl px-5 py-12 text-lg leading-relaxed text-ink">
        <h1 className="display text-4xl">How it works</h1>
        <p className="mt-4">
          Every perfume gets the same passport, measured with the same ruler. Every fact has a source and a date, every opinion is labelled,
          and anything unknown says so.
        </p>

        <h2 className="display mt-12 text-2xl">What each label means</h2>
        <dl className="mt-4 space-y-4">
          {statuses.map(([t, d]) => (
            <div key={t} className="border-t border-rule pt-3">
              <dt className="font-semibold">{t}</dt>
              <dd className="text-ink-soft">{d}</dd>
            </div>
          ))}
        </dl>

        <h2 id="accords" className="display mt-12 scroll-mt-8 text-2xl">How main accords are worked out</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-6">
          <li>Each note maps to one main accord, counted as 1, and sometimes a second, counted as ½. Bergamot is citrus, with a little fresh.</li>
          <li>For each accord, add up the notes that map to it.</li>
          <li>Rank the accords by score. A tie goes to the accord whose notes sit lower in the pyramid, because base notes are the ones that last; then to the accord with more notes; then alphabetically.</li>
          <li>Keep the top five, dropping any that scored under 1, but always keep at least three.</li>
          <li>Each bar is drawn against the strongest accord, which is always a full bar.</li>
        </ol>
        <p className="mt-3 text-ink-soft">
          The same rule runs for every perfume, so two perfumes with the same accords earned them the same way. If the rule ever describes a perfume
          plainly wrong, the note mapping is corrected for the whole catalogue, never one passport by hand.
        </p>

        <h2 id="similar" className="display mt-12 scroll-mt-8 text-2xl">How similar perfumes are found</h2>
        <p className="mt-4">
          Every other perfume scores {SIMILARITY.accordPoints} points for each main accord it shares and {SIMILARITY.notePoints} point for each shared note.
          It's shown only if it scores at least {SIMILARITY.minScore} and shares at least {SIMILARITY.minSharedAccords} accords. A tie goes to the pair
          sharing the rarer note: sharing birch means more than sharing bergamot. Up to {SIMILARITY.maxMatches} are shown, each with the shared accords and
          notes spelled out so you can check the claim.
        </p>
        <p className="mt-3 text-ink-soft">No hidden weights, no model, no percentage pretending to be science. If nothing passes, the page says nothing else smells quite like it yet.</p>

        <h2 className="display mt-12 text-2xl">Where the facts come from</h2>
        <p className="mt-4">
          The houses' own pages first, then press archives and reference works. Community perfume databases are not used: their terms don't allow it.
          Longevity and sillage stay “not reported yet” until there's a source that can be cited, or I've worn the perfume myself, labelled as such.
        </p>
        <p className="mt-3 text-ink-soft">
          Bottles are drawn illustrations. Photographs belong to the houses, and no brand logos are reproduced.
        </p>

        <p className="mt-12"><Link to="/" className="underline decoration-gold underline-offset-2">Back to Discover</Link></p>
      </div>
    </div>
  );
}
