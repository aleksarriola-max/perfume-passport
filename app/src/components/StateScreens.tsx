import { useCatalogue } from "../state/catalogue";
import type { ReactNode } from "react";

/** Renders children only once the catalogue is ready; otherwise a clear loading or error page. */
export function CatalogueGate({ children }: { children: ReactNode }) {
  const s = useCatalogue();
  if (s.status === "ready") return <>{children}</>;
  if (s.status === "loading") {
    return (
      <div className="paper min-h-[60dvh] px-5 py-24 text-center" role="status">
        <p className="display text-2xl text-ink">Opening the catalogue…</p>
      </div>
    );
  }
  return (
    <div className="paper min-h-[60dvh] px-5 py-24">
      <div className="mx-auto max-w-xl">
        <h1 className="display text-3xl text-ink">The catalogue isn't available right now</h1>
        <p className="mt-4 text-lg text-ink">{s.message}</p>
        <p className="mt-2 text-ink-soft">
          Nothing is shown rather than a partial catalogue. {s.kind === "network" ? "Reload the page in a minute." : ""}
        </p>
        {s.kind === "network" && (
          <button onClick={() => window.location.reload()} className="mt-6 border border-ink px-4 py-2 text-ink hover:bg-ink hover:text-paper">
            Reload
          </button>
        )}
      </div>
    </div>
  );
}
