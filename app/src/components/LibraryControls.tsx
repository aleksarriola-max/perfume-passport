// Favourite, owned, wishlist, my rating and my note, on the passport page (spec 8.2).
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { useLibrary } from "../state/library";

export function LibraryControls({ perfumeId, name }: { perfumeId: string; name: string }) {
  const lib = useLibrary();
  const e = lib.get(perfumeId);
  const [draft, setDraft] = useState(e.personalNote ?? "");
  useEffect(() => setDraft(e.personalNote ?? ""), [e.personalNote]);

  if (lib.mode === "disabled") {
    return (
      <p className="text-sm text-muted">
        Saving to your collection opens once its privacy checks pass. <Link to="/collection" className="underline decoration-rule underline-offset-2">Why</Link>
      </p>
    );
  }
  if (lib.mode === "checking") return null;
  if (lib.mode === "signed-out") {
    return (
      <p className="text-sm text-ink">
        <Link to="/collection" className="underline decoration-gold underline-offset-2">Sign in</Link> to save {name} to your collection.
      </p>
    );
  }

  const toggles = [
    { key: "favourite", label: "Favourite" },
    { key: "owned", label: "I own it" },
    { key: "wishlist", label: "Wishlist" },
  ] as const;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2" role="group" aria-label={`Save ${name}`}>
        {toggles.map((t) => {
          const on = e[t.key];
          return (
            <button
              key={t.key}
              aria-pressed={on}
              onClick={() => lib.update(perfumeId, { [t.key]: !on })}
              className={`border px-3 py-1.5 text-sm transition-colors ${on ? "border-ink bg-ink text-paper" : "border-ink/40 text-ink hover:border-ink"}`}
            >
              {on ? "✓ " : ""}{t.label}
            </button>
          );
        })}
      </div>
      <fieldset>
        <legend className="field-label">My rating</legend>
        <div className="mt-1 flex gap-1">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              onClick={() => lib.update(perfumeId, { rating: e.rating === n ? null : n })}
              aria-pressed={e.rating === n}
              aria-label={`${n} of 5${e.rating === n ? ", selected; press again to clear" : ""}`}
              className={`h-8 w-8 rounded-full border text-sm ${e.rating && n <= e.rating ? "border-gold bg-gold text-paper" : "border-rule text-muted hover:border-gold"}`}
            >
              {n}
            </button>
          ))}
        </div>
      </fieldset>
      <div>
        <label htmlFor={`note-${perfumeId}`} className="field-label">My note</label>
        <textarea
          id={`note-${perfumeId}`}
          value={draft}
          maxLength={2000}
          onChange={(ev) => setDraft(ev.target.value)}
          onBlur={() => draft !== (e.personalNote ?? "") && lib.update(perfumeId, { personalNote: draft.trim() || null })}
          rows={3}
          placeholder="Only you can see this"
          className="mt-1 w-full border border-rule bg-paper/60 p-2 text-ink placeholder:text-muted focus:border-ink focus:outline-none"
        />
      </div>
      {lib.mode === "local" && <p className="text-xs text-muted">Local preview: saved in this browser only.</p>}
      {lib.error && <p className="text-sm text-disputed" role="alert">{lib.error}</p>}
    </div>
  );
}
