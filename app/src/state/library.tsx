// The personal library: favourites, owned, wishlist, rating, note (spec 7.2, 8.3).
// Production: passkey sign-in and the D1-backed /api (functions/, src/server/api.ts). The server
// takes the reader from the session cookie, never from anything this file sends.
// Local development (VITE_LIBRARY=local): kept in this browser only, clearly labelled.
// The whole collection stays behind a notice until VITE_COLLECTION_ENABLED=true.
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { browserSupportsWebAuthn, startAuthentication, startRegistration } from "@simplewebauthn/browser";

export interface Entry {
  perfumeId: string;
  favourite: boolean;
  owned: boolean;
  wishlist: boolean;
  rating: number | null;
  personalNote: string | null;
}

export const COLLECTION_ENABLED = import.meta.env.VITE_COLLECTION_ENABLED === "true";
export const LOCAL_LIBRARY = import.meta.env.VITE_LIBRARY === "local";
const LOCAL_KEY = "perfume-passport.library.v1";

type Mode = "disabled" | "local" | "checking" | "signed-out" | "signed-in";
type Result = { ok: boolean; message: string };

interface LibraryState {
  mode: Mode;
  passkeysSupported: boolean;
  entries: Map<string, Entry>;
  error: string | null;
  get(id: string): Entry;
  update(id: string, patch: Partial<Omit<Entry, "perfumeId">>): Promise<void>;
  signUp(name: string): Promise<Result>;
  signIn(): Promise<Result>;
  signOut(): Promise<void>;
  deleteAccount(): Promise<Result>;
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

async function api<T>(method: string, path: string, body?: unknown): Promise<{ ok: boolean; status: number; data: T & { error?: string } }> {
  try {
    const res = await fetch(path, {
      method,
      credentials: "same-origin",
      headers: body === undefined ? undefined : { "content-type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    const data = (await res.json().catch(() => ({}))) as T & { error?: string };
    return { ok: res.ok, status: res.status, data };
  } catch {
    return { ok: false, status: 0, data: { error: "You're offline or the server didn't answer." } as T & { error?: string } };
  }
}

// The reader closing the passkey prompt isn't an error worth shouting about.
function passkeyMessage(e: unknown, fallback: string): string {
  const name = (e as { name?: string })?.name;
  if (name === "NotAllowedError" || name === "AbortError") return "Cancelled. Nothing was changed.";
  if (name === "InvalidStateError") return "This device already has a passkey for Perfume Passport. Use Sign in instead.";
  return fallback;
}

export function LibraryProvider({ children }: { children: ReactNode }) {
  const [signedIn, setSignedIn] = useState<boolean | null>(null);
  const [entries, setEntries] = useState<Map<string, Entry>>(() => (LOCAL_LIBRARY ? readLocal() : new Map()));
  const [error, setError] = useState<string | null>(null);

  const mode: Mode = !COLLECTION_ENABLED
    ? "disabled"
    : LOCAL_LIBRARY
      ? "local"
      : signedIn === null
        ? "checking"
        : signedIn
          ? "signed-in"
          : "signed-out";

  const loadEntries = useCallback(async () => {
    const r = await api<{ entries: Entry[] }>("GET", "/api/library");
    if (r.status === 401) return setSignedIn(false);
    if (!r.ok) return setError("Your collection couldn't be loaded. Try again in a moment.");
    setEntries(new Map(r.data.entries.map((e) => [e.perfumeId, e])));
  }, []);

  useEffect(() => {
    if (!COLLECTION_ENABLED || LOCAL_LIBRARY) return;
    api<{ signedIn: boolean }>("GET", "/api/me").then((r) => setSignedIn(r.ok && r.data.signedIn));
  }, []);

  useEffect(() => {
    if (mode === "signed-in") void loadEntries();
  }, [mode, loadEntries]);

  const get = useCallback((id: string) => entries.get(id) ?? blank(id), [entries]);

  const update = useCallback(
    async (id: string, patch: Partial<Omit<Entry, "perfumeId">>) => {
      const next = { ...(entries.get(id) ?? blank(id)), ...patch };
      const prev = entries;
      const m = new Map(entries);
      m.set(id, next);
      setEntries(m);
      setError(null);
      if (mode === "local") return writeLocal(m);
      if (mode !== "signed-in") return;
      const { perfumeId: _id, ...body } = next;
      const r = await api("PUT", `/api/library/${encodeURIComponent(id)}`, body);
      if (r.status === 401) {
        setEntries(prev);
        setSignedIn(false);
        setError("You've been signed out. Sign in again to keep saving.");
      } else if (!r.ok) {
        setEntries(prev);
        setError(r.data.error ?? "That change wasn't saved. Check your connection and try again.");
      }
    },
    [entries, mode],
  );

  const signUp = useCallback(async (name: string): Promise<Result> => {
    const opts = await api<Parameters<typeof startRegistration>[0]["optionsJSON"]>("POST", "/api/auth/register/options", { name });
    if (!opts.ok) return { ok: false, message: opts.data.error ?? "Sign-up couldn't start. Try again." };
    let response;
    try {
      response = await startRegistration({ optionsJSON: opts.data });
    } catch (e) {
      return { ok: false, message: passkeyMessage(e, "Your device couldn't create a passkey.") };
    }
    const done = await api("POST", "/api/auth/register/verify", response);
    if (!done.ok) return { ok: false, message: done.data.error ?? "The passkey couldn't be saved. Try again." };
    setSignedIn(true);
    return { ok: true, message: "Your collection is ready." };
  }, []);

  const signIn = useCallback(async (): Promise<Result> => {
    const opts = await api<Parameters<typeof startAuthentication>[0]["optionsJSON"]>("POST", "/api/auth/login/options", {});
    if (!opts.ok) return { ok: false, message: opts.data.error ?? "Sign-in couldn't start. Try again." };
    let response;
    try {
      response = await startAuthentication({ optionsJSON: opts.data });
    } catch (e) {
      return { ok: false, message: passkeyMessage(e, "Your device couldn't use its passkey.") };
    }
    const done = await api("POST", "/api/auth/login/verify", response);
    if (!done.ok) return { ok: false, message: done.data.error ?? "That passkey didn't work. Try again." };
    setSignedIn(true);
    return { ok: true, message: "Signed in." };
  }, []);

  const signOut = useCallback(async () => {
    await api("POST", "/api/auth/logout", {});
    setEntries(new Map());
    setSignedIn(false);
  }, []);

  const deleteAccount = useCallback(async (): Promise<Result> => {
    const r = await api("DELETE", "/api/account", {});
    if (!r.ok) return { ok: false, message: r.data.error ?? "Your account wasn't deleted. Try again." };
    setEntries(new Map());
    setSignedIn(false);
    return { ok: true, message: "Your account and collection are deleted." };
  }, []);

  const value = useMemo<LibraryState>(
    () => ({
      mode, passkeysSupported: typeof window !== "undefined" && browserSupportsWebAuthn(),
      entries, error, get, update, signUp, signIn, signOut, deleteAccount,
    }),
    [mode, entries, error, get, update, signUp, signIn, signOut, deleteAccount],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useLibrary(): LibraryState {
  const v = useContext(Ctx);
  if (!v) throw new Error("useLibrary outside LibraryProvider");
  return v;
}
