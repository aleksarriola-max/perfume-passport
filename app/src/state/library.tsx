// The personal library: favourites, owned, wishlist, rating, note (spec 7.2, 8.3).
// Production: Supabase Auth + the user_library table, protected by row-level security.
// Local development: kept in this browser only, clearly labelled.
// The whole collection stays behind a notice until VITE_COLLECTION_ENABLED=true, which is set only
// after the live cross-account RLS test passes (spec 7.3).
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "../lib/supabase";
import { DATA_SOURCE } from "../data/source";

export interface Entry {
  perfumeId: string;
  favourite: boolean;
  owned: boolean;
  wishlist: boolean;
  rating: number | null;
  personalNote: string | null;
}

export const COLLECTION_ENABLED = import.meta.env.VITE_COLLECTION_ENABLED === "true";
export const LOCAL_LIBRARY = DATA_SOURCE === "local";
const LOCAL_KEY = "perfume-passport.library.v1";

type Mode = "disabled" | "local" | "signed-out" | "signed-in";

interface LibraryState {
  mode: Mode;
  email: string | null;
  entries: Map<string, Entry>;
  error: string | null;
  get(id: string): Entry;
  update(id: string, patch: Partial<Omit<Entry, "perfumeId">>): Promise<void>;
  signIn(email: string): Promise<{ ok: boolean; message: string }>;
  signOut(): Promise<void>;
}

const blank = (perfumeId: string): Entry => ({ perfumeId, favourite: false, owned: false, wishlist: false, rating: null, personalNote: null });

const Ctx = createContext<LibraryState | null>(null);

function readLocal(): Map<string, Entry> {
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    const list = raw ? (JSON.parse(raw) as Entry[]) : [];
    return new Map(list.map((e) => [e.perfumeId, e]));
  } catch {
    return new Map();
  }
}
function writeLocal(m: Map<string, Entry>) {
  try {
    localStorage.setItem(LOCAL_KEY, JSON.stringify([...m.values()]));
  } catch {
    /* storage unavailable: the in-memory copy still works for this visit */
  }
}

interface Row {
  perfume_id: string;
  favourite: boolean;
  owned: boolean;
  wishlist: boolean;
  rating: number | null;
  personal_note: string | null;
}
const fromRow = (r: Row): Entry => ({
  perfumeId: r.perfume_id, favourite: r.favourite, owned: r.owned, wishlist: r.wishlist, rating: r.rating, personalNote: r.personal_note,
});

export function LibraryProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [entries, setEntries] = useState<Map<string, Entry>>(() => (LOCAL_LIBRARY ? readLocal() : new Map()));
  const [error, setError] = useState<string | null>(null);

  const mode: Mode = !COLLECTION_ENABLED ? "disabled" : LOCAL_LIBRARY ? "local" : session ? "signed-in" : "signed-out";

  useEffect(() => {
    if (!COLLECTION_ENABLED || LOCAL_LIBRARY || !supabase) return;
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (mode !== "signed-in" || !supabase) return;
    supabase
      .from("user_library")
      .select("perfume_id, favourite, owned, wishlist, rating, personal_note")
      .then(({ data, error: e }) => {
        if (e) setError("Your collection couldn't be loaded. Try again in a moment.");
        else setEntries(new Map((data as Row[]).map((r) => [r.perfume_id, fromRow(r)])));
      });
  }, [mode]);

  const get = useCallback((id: string) => entries.get(id) ?? blank(id), [entries]);

  const update = useCallback(
    async (id: string, patch: Partial<Omit<Entry, "perfumeId">>) => {
      const next = { ...(entries.get(id) ?? blank(id)), ...patch };
      const prev = entries;
      const m = new Map(entries);
      m.set(id, next);
      setEntries(m);
      setError(null);
      if (mode === "local") {
        writeLocal(m);
        return;
      }
      if (mode !== "signed-in" || !supabase || !session) return;
      const { error: e } = await supabase.from("user_library").upsert({
        user_id: session.user.id,
        perfume_id: id,
        favourite: next.favourite,
        owned: next.owned,
        wishlist: next.wishlist,
        rating: next.rating,
        personal_note: next.personalNote,
        updated_at: new Date().toISOString(),
      });
      if (e) {
        setEntries(prev);
        setError("That change wasn't saved. Check your connection and try again.");
      }
    },
    [entries, mode, session],
  );

  const signIn = useCallback(async (email: string) => {
    if (!supabase) return { ok: false, message: "Sign-in isn't connected yet." };
    const { error: e } = await supabase.auth.signInWithOtp({ email, options: { emailRedirectTo: `${window.location.origin}/collection` } });
    return e ? { ok: false, message: `The sign-in link wasn't sent: ${e.message}` } : { ok: true, message: `Check ${email} for your sign-in link.` };
  }, []);

  const signOut = useCallback(async () => {
    await supabase?.auth.signOut();
    setEntries(new Map());
  }, []);

  const value = useMemo<LibraryState>(
    () => ({ mode, email: session?.user.email ?? null, entries, error, get, update, signIn, signOut }),
    [mode, session, entries, error, get, update, signIn, signOut],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useLibrary(): LibraryState {
  const v = useContext(Ctx);
  if (!v) throw new Error("useLibrary outside LibraryProvider");
  return v;
}
