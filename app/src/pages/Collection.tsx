// My collection (spec 8.3): three shelves, my numbers, private to me.
import { useState } from "react";
import { useReadyCatalogue } from "../state/catalogue";
import { useLibrary } from "../state/library";
import { PassportCard } from "../components/PassportCard";
import type { Passport } from "../data/types";

function Shelf({ title, items, empty }: { title: string; items: { p: Passport; note: string | null; rating: number | null }[]; empty: string }) {
  return (
    <section aria-labelledby={`shelf-${title}`} className="border-t border-rule pt-5">
      <h2 id={`shelf-${title}`} className="display text-2xl text-ink">
        {title} <span className="text-base text-muted">{items.length}</span>
      </h2>
      {items.length ? (
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {items.map(({ p, note, rating }) => <PassportCard key={p.id} passport={p} note={note} rating={rating} />)}
        </ul>
      ) : (
        <p className="mt-2 text-ink-soft">{empty}</p>
      )}
    </section>
  );
}

function SignIn() {
  const lib = useLibrary();
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  return (
    <form
      className="mt-6 max-w-md"
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        const r = await lib.signIn(email.trim());
        setMsg({ ok: r.ok, text: r.message });
        setBusy(false);
      }}
    >
      <label htmlFor="email" className="field-label">Email</label>
      <div className="mt-1 flex gap-2">
        <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email"
          className="min-w-0 flex-1 border border-rule bg-paper/60 px-3 py-2 text-ink focus:border-ink focus:outline-none" />
        <button disabled={busy} className="border border-ink bg-ink px-4 py-2 text-paper disabled:opacity-60">
          {busy ? "Sending…" : "Send sign-in link"}
        </button>
      </div>
      <p className="mt-2 text-sm text-muted">No password. We email you a link; your collection is visible only to you.</p>
      {msg && <p className={`mt-3 text-sm ${msg.ok ? "text-ink" : "text-disputed"}`} role="status">{msg.text}</p>}
    </form>
  );
}

export function Collection() {
  const cat = useReadyCatalogue()!;
  const lib = useLibrary();

  return (
    <div className="paper">
      <div className="mx-auto max-w-6xl px-5 py-10">
        <h1 className="display text-4xl text-ink">My collection</h1>

        {lib.mode === "disabled" && (
          <div className="mt-4 max-w-2xl text-lg text-ink">
            <p>My collection opens once its privacy checks pass on the live database.</p>
            <p className="mt-2 text-ink-soft">
              Each person's shelves must be readable by them and nobody else. Until that is tested on the real database, nothing about you is stored.
            </p>
          </div>
        )}

        {lib.mode === "signed-out" && (
          <>
            <p className="mt-4 max-w-2xl text-lg text-ink">Sign in to keep your favourites, what you own and what you want, with your own ratings and notes.</p>
            <SignIn />
          </>
        )}

        {(lib.mode === "local" || lib.mode === "signed-in") && <Shelves />}
      </div>
    </div>
  );

  function Shelves() {
    const items = [...lib.entries.values()]
      .map((e) => ({ e, p: cat.byId.get(e.perfumeId) }))
      .filter((x): x is { e: typeof x.e; p: Passport } => !!x.p);
    const pick = (k: "favourite" | "owned" | "wishlist") =>
      items.filter((x) => x.e[k]).map((x) => ({ p: x.p, note: x.e.personalNote, rating: x.e.rating }));
    const owned = pick("owned");
    const accordCounts = new Map<string, number>();
    // weighted by strength, so a perfume's leading accord counts more than its fifth
    for (const { p } of owned) for (const a of p.accords) accordCounts.set(a.accord, (accordCounts.get(a.accord) ?? 0) + a.bar);
    const topAccord = [...accordCounts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0]?.[0];
    const anything = items.some((x) => x.e.favourite || x.e.owned || x.e.wishlist);
    const examples = ["creed-aventus-edp", "guerlain-shalimar-edp", "hermes-terre-d-hermes-edt"]
      .map((id) => cat.byId.get(id))
      .filter((p): p is Passport => !!p);
    const starters = examples.length >= 3 ? examples : cat.passports.slice(0, 3);

    return (
      <>
        <div className="mt-3 flex flex-wrap items-baseline justify-between gap-4">
          <p className="text-muted">
            {lib.mode === "local" ? "Local preview: saved in this browser only." : <>Signed in as {lib.email}. Only you can see this page.</>}
          </p>
          {lib.mode === "signed-in" && (
            <button onClick={() => lib.signOut()} className="text-sm text-ink underline decoration-rule underline-offset-2">Sign out</button>
          )}
        </div>

        {anything ? (
          <>
            <dl className="mt-8 grid max-w-2xl grid-cols-3 gap-6">
              <div><dt className="field-label">I own</dt><dd className="display text-4xl text-ink">{owned.length}</dd></div>
              <div><dt className="field-label">I want</dt><dd className="display text-4xl text-ink">{pick("wishlist").length}</dd></div>
              <div>
                <dt className="field-label">Accord I own most</dt>
                <dd className="display text-2xl leading-[2.5rem] text-ink">{topAccord ?? <span className="text-base text-muted">nothing owned yet</span>}</dd>
              </div>
            </dl>
            <div className="mt-10 space-y-10">
              <Shelf title="Favourites" items={pick("favourite")} empty="Mark a passport as a favourite and it lands here." />
              <Shelf title="Owned" items={owned} empty="Mark what's on your shelf at home." />
              <Shelf title="Wishlist" items={pick("wishlist")} empty="Keep the ones you want to try or buy." />
            </div>
          </>
        ) : (
          <div className="mt-8">
            <h2 className="text-lg text-ink">Your shelves are empty. Start with one of these, or <a href="/" className="underline decoration-gold underline-offset-2">browse the catalogue</a>.</h2>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {starters.map((p) => <PassportCard key={p.id} passport={p} />)}
            </ul>
          </div>
        )}
      </>
    );
  }
}
