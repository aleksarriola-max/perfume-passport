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
  const [name, setName] = useState("");
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState<"in" | "up" | null>(null);

  if (!lib.passkeysSupported) {
    return (
      <p className="mt-6 max-w-xl text-ink-soft">
        My collection signs you in with a passkey, and this browser doesn't support them. Try a current version of Chrome, Safari, Edge or Firefox.
      </p>
    );
  }

  const run = async (which: "in" | "up") => {
    setBusy(which);
    setMsg(null);
    const r = which === "in" ? await lib.signIn() : await lib.signUp(name.trim());
    setMsg({ ok: r.ok, text: r.message });
    setBusy(null);
  };

  return (
    <div className="mt-6 grid max-w-3xl gap-8 sm:grid-cols-2">
      <section aria-labelledby="have-account">
        <h2 id="have-account" className="display text-xl text-ink">Been here before</h2>
        <p className="mt-1 text-sm text-ink-soft">Use the passkey you saved on this device or your phone.</p>
        <button onClick={() => run("in")} disabled={!!busy} className="mt-3 border border-ink bg-ink px-4 py-2 text-paper disabled:opacity-60">
          {busy === "in" ? "Waiting for your passkey…" : "Sign in with a passkey"}
        </button>
      </section>
      <form aria-labelledby="new-account" onSubmit={(e) => { e.preventDefault(); void run("up"); }}>
        <h2 id="new-account" className="display text-xl text-ink">New here</h2>
        <label htmlFor="pk-name" className="field-label mt-2 block">Name for your passkey (optional)</label>
        <input id="pk-name" value={name} maxLength={60} onChange={(e) => setName(e.target.value)} autoComplete="nickname"
          className="mt-1 w-full border border-rule bg-paper/60 px-3 py-2 text-ink focus:border-ink focus:outline-none" />
        <button disabled={!!busy} className="mt-3 border border-ink px-4 py-2 text-ink hover:bg-ink hover:text-paper disabled:opacity-60">
          {busy === "up" ? "Creating your passkey…" : "Create my collection"}
        </button>
      </form>
      <p className="text-sm text-muted sm:col-span-2">
        No password and no email. Your device keeps the passkey, unlocked with your face, fingerprint or PIN. Your collection is visible only to you.
      </p>
      {msg && <p className={`text-sm sm:col-span-2 ${msg.ok ? "text-ink" : "text-disputed"}`} role="status">{msg.text}</p>}
    </div>
  );
}

function DeleteAccount() {
  const lib = useLibrary();
  const [armed, setArmed] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  return (
    <div className="mt-12 border-t border-rule pt-5 text-sm">
      {!armed ? (
        <button onClick={() => setArmed(true)} className="text-ink-soft underline decoration-rule underline-offset-2">Delete my account</button>
      ) : (
        <p className="text-ink">
          This deletes your passkey record and everything on these shelves, for good.{" "}
          <button onClick={async () => setMsg((await lib.deleteAccount()).message)} className="font-medium text-disputed underline underline-offset-2">Delete everything</button>{" "}
          <button onClick={() => setArmed(false)} className="text-ink-soft underline decoration-rule underline-offset-2">Keep my account</button>
        </p>
      )}
      {msg && <p role="status" className="mt-2 text-ink">{msg}</p>}
    </div>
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

        {lib.mode === "checking" && <p className="mt-4 text-muted" role="status">Checking whether you're signed in…</p>}

        {(lib.mode === "local" || lib.mode === "signed-in") && <Shelves />}
        {lib.mode === "signed-in" && <DeleteAccount />}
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
            {lib.mode === "local" ? "Local preview: saved in this browser only." : "Signed in. Only you can see this page."}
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
