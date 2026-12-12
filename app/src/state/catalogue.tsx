import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Passport } from "../data/types";
import { CatalogueError, loadPassports } from "../data/source";
import { buildIndex } from "../data/search";

type State =
  | { status: "loading" }
  | { status: "error"; message: string; kind: "config" | "network" }
  | { status: "ready"; passports: Passport[]; byId: Map<string, Passport>; index: ReturnType<typeof buildIndex> };

const Ctx = createContext<State>({ status: "loading" });

export function CatalogueProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>({ status: "loading" });
  useEffect(() => {
    let alive = true;
    loadPassports()
      .then((passports) => {
        if (!alive) return;
        const sorted = [...passports].sort((a, b) => a.house.name.localeCompare(b.house.name) || a.name.localeCompare(b.name));
        setState({ status: "ready", passports: sorted, byId: new Map(sorted.map((p) => [p.id, p])), index: buildIndex(sorted) });
      })
      .catch((e: unknown) => {
        if (!alive) return;
        const kind = e instanceof CatalogueError ? e.kind : "network";
        setState({ status: "error", kind, message: e instanceof Error ? e.message : "The catalogue couldn't be loaded." });
      });
    return () => {
      alive = false;
    };
  }, []);
  return <Ctx.Provider value={state}>{children}</Ctx.Provider>;
}

export const useCatalogue = () => useContext(Ctx);

/** For components that render only once the catalogue is ready. */
export function useReadyCatalogue() {
  const s = useCatalogue();
  return useMemo(() => (s.status === "ready" ? s : null), [s]);
}
