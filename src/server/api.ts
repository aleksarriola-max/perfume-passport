// The Perfume Passport API on Cloudflare Pages Functions + D1.
// Sign-in is by passkey only (WebAuthn): no passwords, no email, nothing to leak or phish.
// Privacy rule (spec 7.3): every collection query takes the user id from the session cookie,
// never from the request body or URL, so one reader can never read or change another's rows.
import {
  generateAuthenticationOptions,
  generateRegistrationOptions,
  verifyAuthenticationResponse,
  verifyRegistrationResponse,
  type AuthenticationResponseJSON,
  type AuthenticatorTransport,
  type RegistrationResponseJSON,
} from "@simplewebauthn/server";

// The slice of Cloudflare's D1 API this file uses.
export interface D1Like {
  prepare(sql: string): {
    bind(...values: unknown[]): {
      first<T = Record<string, unknown>>(): Promise<T | null>;
      all<T = Record<string, unknown>>(): Promise<{ results: T[] }>;
      run(): Promise<unknown>;
    };
  };
  batch(statements: unknown[]): Promise<unknown>;
}

export interface Env {
  DB: D1Like;
}

const SESSION_COOKIE = "__Host-pp_session";
const CHALLENGE_COOKIE = "__Host-pp_challenge";
const SESSION_DAYS = 30;
const CHALLENGE_MS = 5 * 60 * 1000;
const PERFUME_ID = /^[a-z0-9][a-z0-9-]{0,119}$/;
const RP_NAME = "Perfume Passport";

export interface LibraryEntry {
  perfumeId: string;
  favourite: boolean;
  owned: boolean;
  wishlist: boolean;
  rating: number | null;
  personalNote: string | null;
}

// ------------------------------------------------------------------------------------------------
// Small helpers
// ------------------------------------------------------------------------------------------------

const json = (body: unknown, status = 200, headers: HeadersInit = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers },
  });

const fail = (status: number, message: string) => json({ error: message }, status);

function b64url(bytes: Uint8Array): string {
  let s = "";
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function randomToken(bytes = 32): string {
  return b64url(crypto.getRandomValues(new Uint8Array(bytes)));
}

async function sha256(text: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return b64url(new Uint8Array(digest));
}

function readCookie(req: Request, name: string): string | null {
  const header = req.headers.get("cookie") ?? "";
  for (const part of header.split(";")) {
    const [k, ...v] = part.trim().split("=");
    if (k === name) return v.join("=") || null;
  }
  return null;
}

const cookie = (name: string, value: string, maxAgeSeconds: number) =>
  `${name}=${value}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAgeSeconds}`;

const clearCookie = (name: string) => cookie(name, "", 0);

// Relying party = the host the reader is on (perfume-passport.pages.dev, a custom domain, or localhost).
function relyingParty(req: Request) {
  const url = new URL(req.url);
  return { rpID: url.hostname, origin: url.origin };
}

async function readJson<T>(req: Request): Promise<T | null> {
  try {
    return (await req.json()) as T;
  } catch {
    return null;
  }
}

// ------------------------------------------------------------------------------------------------
// Sessions and challenges
// ------------------------------------------------------------------------------------------------

async function sessionUser(req: Request, db: D1Like): Promise<string | null> {
  const token = readCookie(req, SESSION_COOKIE);
  if (!token) return null;
  const row = await db
    .prepare("SELECT user_id FROM sessions WHERE token_hash = ? AND expires_at > ?")
    .bind(await sha256(token), Date.now())
    .first<{ user_id: string }>();
  return row?.user_id ?? null;
}

async function startSession(db: D1Like, userId: string): Promise<string> {
  const token = randomToken();
  await db
    .prepare("INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)")
    .bind(await sha256(token), userId, Date.now() + SESSION_DAYS * 86_400_000)
    .run();
  return cookie(SESSION_COOKIE, token, SESSION_DAYS * 86_400);
}

async function saveChallenge(db: D1Like, kind: "register" | "login", challenge: string, userId: string | null) {
  const id = randomToken(16);
  await db.prepare("DELETE FROM challenges WHERE expires_at < ?").bind(Date.now()).run();
  await db
    .prepare("INSERT INTO challenges (id, challenge, kind, user_id, expires_at) VALUES (?, ?, ?, ?, ?)")
    .bind(id, challenge, kind, userId, Date.now() + CHALLENGE_MS)
    .run();
  return cookie(CHALLENGE_COOKIE, id, CHALLENGE_MS / 1000);
}

// Challenges are single use: read and delete together.
async function takeChallenge(req: Request, db: D1Like, kind: "register" | "login") {
  const id = readCookie(req, CHALLENGE_COOKIE);
  if (!id) return null;
  const row = await db
    .prepare("SELECT challenge, user_id, expires_at FROM challenges WHERE id = ? AND kind = ?")
    .bind(id, kind)
    .first<{ challenge: string; user_id: string | null; expires_at: number }>();
  await db.prepare("DELETE FROM challenges WHERE id = ?").bind(id).run();
  if (!row || row.expires_at < Date.now()) return null;
  return row;
}

// ------------------------------------------------------------------------------------------------
// Passkeys
// ------------------------------------------------------------------------------------------------

async function registerOptions(req: Request, db: D1Like) {
  const { rpID } = relyingParty(req);
  const body = (await readJson<{ name?: string }>(req)) ?? {};
  const name = (body.name ?? "").trim().slice(0, 60) || "Perfume Passport reader";
  // A signed-in reader adding a second passkey keeps their account; otherwise this is a new account.
  const existing = await sessionUser(req, db);
  const userId = existing ?? crypto.randomUUID();
  const taken = existing
    ? (await db.prepare("SELECT id, transports FROM passkeys WHERE user_id = ?").bind(existing).all<{ id: string; transports: string | null }>()).results
    : [];
  const options = await generateRegistrationOptions({
    rpName: RP_NAME,
    rpID,
    userName: name,
    userDisplayName: name,
    userID: new TextEncoder().encode(userId),
    attestationType: "none",
    excludeCredentials: taken.map((c) => ({ id: c.id, transports: c.transports ? JSON.parse(c.transports) : undefined })),
    authenticatorSelection: { residentKey: "required", userVerification: "preferred" },
  });
  const setCookie = await saveChallenge(db, "register", options.challenge, userId);
  return json(options, 200, { "set-cookie": setCookie });
}

async function registerVerify(req: Request, db: D1Like) {
  const { rpID, origin } = relyingParty(req);
  const challenge = await takeChallenge(req, db, "register");
  if (!challenge?.user_id) return fail(400, "That sign-up took too long. Start again.");
  const response = await readJson<RegistrationResponseJSON>(req);
  if (!response) return fail(400, "The passkey response was missing.");
  let verification;
  try {
    verification = await verifyRegistrationResponse({
      response,
      expectedChallenge: challenge.challenge,
      expectedOrigin: origin,
      expectedRPID: rpID,
      requireUserVerification: false,
    });
  } catch {
    return fail(400, "The passkey couldn't be checked. Try again.");
  }
  if (!verification.verified || !verification.registrationInfo) return fail(400, "The passkey couldn't be checked. Try again.");
  const { credential } = verification.registrationInfo;
  const userId = challenge.user_id;
  await db.batch([
    db.prepare("INSERT OR IGNORE INTO users (id) VALUES (?)").bind(userId),
    db
      .prepare("INSERT INTO passkeys (id, user_id, public_key, counter, transports) VALUES (?, ?, ?, ?, ?)")
      .bind(credential.id, userId, credential.publicKey, credential.counter, JSON.stringify(credential.transports ?? [])),
  ]);
  const headers = new Headers({ "content-type": "application/json; charset=utf-8", "cache-control": "no-store" });
  headers.append("set-cookie", clearCookie(CHALLENGE_COOKIE));
  headers.append("set-cookie", await startSession(db, userId));
  return new Response(JSON.stringify({ signedIn: true }), { status: 200, headers });
}

async function loginOptions(req: Request, db: D1Like) {
  const { rpID } = relyingParty(req);
  const options = await generateAuthenticationOptions({ rpID, userVerification: "preferred" });
  const setCookie = await saveChallenge(db, "login", options.challenge, null);
  return json(options, 200, { "set-cookie": setCookie });
}

async function loginVerify(req: Request, db: D1Like) {
  const { rpID, origin } = relyingParty(req);
  const challenge = await takeChallenge(req, db, "login");
  if (!challenge) return fail(400, "That sign-in took too long. Try again.");
  const response = await readJson<AuthenticationResponseJSON>(req);
  if (!response?.id) return fail(400, "The passkey response was missing.");
  const key = await db
    .prepare("SELECT id, user_id, public_key, counter, transports FROM passkeys WHERE id = ?")
    .bind(response.id)
    .first<{ id: string; user_id: string; public_key: ArrayBuffer | number[] | Uint8Array; counter: number; transports: string | null }>();
  if (!key) return fail(400, "This passkey isn't registered here. Create an account first.");
  let verification;
  try {
    verification = await verifyAuthenticationResponse({
      response,
      expectedChallenge: challenge.challenge,
      expectedOrigin: origin,
      expectedRPID: rpID,
      requireUserVerification: false,
      credential: {
        id: key.id,
        publicKey: toBytes(key.public_key),
        counter: key.counter,
        transports: key.transports ? (JSON.parse(key.transports) as AuthenticatorTransport[]) : undefined,
      },
    });
  } catch {
    return fail(400, "The passkey couldn't be checked. Try again.");
  }
  if (!verification.verified) return fail(400, "The passkey couldn't be checked. Try again.");
  await db
    .prepare("UPDATE passkeys SET counter = ?, last_used_at = datetime('now') WHERE id = ?")
    .bind(verification.authenticationInfo.newCounter, key.id)
    .run();
  const headers = new Headers({ "content-type": "application/json; charset=utf-8", "cache-control": "no-store" });
  headers.append("set-cookie", clearCookie(CHALLENGE_COOKIE));
  headers.append("set-cookie", await startSession(db, key.user_id));
  return new Response(JSON.stringify({ signedIn: true }), { status: 200, headers });
}

// D1 returns BLOBs as arrays of numbers or ArrayBuffers depending on the runtime.
function toBytes(v: ArrayBuffer | number[] | Uint8Array): Uint8Array<ArrayBuffer> {
  if (v instanceof Uint8Array) return new Uint8Array(v);
  if (Array.isArray(v)) return new Uint8Array(v);
  return new Uint8Array(v);
}

// ------------------------------------------------------------------------------------------------
// Collection
// ------------------------------------------------------------------------------------------------

interface LibraryRow {
  perfume_id: string;
  favourite: number;
  owned: number;
  wishlist: number;
  rating: number | null;
  personal_note: string | null;
}

const toEntry = (r: LibraryRow): LibraryEntry => ({
  perfumeId: r.perfume_id,
  favourite: r.favourite === 1,
  owned: r.owned === 1,
  wishlist: r.wishlist === 1,
  rating: r.rating,
  personalNote: r.personal_note,
});

async function listLibrary(db: D1Like, userId: string) {
  const { results } = await db
    .prepare("SELECT perfume_id, favourite, owned, wishlist, rating, personal_note FROM library WHERE user_id = ? ORDER BY updated_at DESC")
    .bind(userId)
    .all<LibraryRow>();
  return json({ entries: results.map(toEntry) });
}

function parseEntry(body: unknown): Omit<LibraryEntry, "perfumeId"> | string {
  if (!body || typeof body !== "object") return "The change was missing.";
  const b = body as Record<string, unknown>;
  for (const k of ["favourite", "owned", "wishlist"]) if (typeof b[k] !== "boolean") return `${k} must be true or false.`;
  const rating = b.rating ?? null;
  if (rating !== null && !(Number.isInteger(rating) && (rating as number) >= 1 && (rating as number) <= 5)) return "Rating must be 1 to 5.";
  const note = b.personalNote ?? null;
  if (note !== null && (typeof note !== "string" || note.length > 2000)) return "Notes are limited to 2,000 characters.";
  return {
    favourite: b.favourite as boolean,
    owned: b.owned as boolean,
    wishlist: b.wishlist as boolean,
    rating: rating as number | null,
    personalNote: note === "" ? null : (note as string | null),
  };
}

async function putEntry(req: Request, db: D1Like, userId: string, perfumeId: string) {
  if (!PERFUME_ID.test(perfumeId)) return fail(400, "Unknown perfume.");
  const parsed = parseEntry(await readJson(req));
  if (typeof parsed === "string") return fail(400, parsed);
  const empty = !parsed.favourite && !parsed.owned && !parsed.wishlist && parsed.rating === null && parsed.personalNote === null;
  if (empty) {
    await db.prepare("DELETE FROM library WHERE user_id = ? AND perfume_id = ?").bind(userId, perfumeId).run();
  } else {
    await db
      .prepare(
        `INSERT INTO library (user_id, perfume_id, favourite, owned, wishlist, rating, personal_note, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, datetime('now'))
         ON CONFLICT (user_id, perfume_id) DO UPDATE SET
           favourite = excluded.favourite, owned = excluded.owned, wishlist = excluded.wishlist,
           rating = excluded.rating, personal_note = excluded.personal_note, updated_at = excluded.updated_at`,
      )
      .bind(userId, perfumeId, +parsed.favourite, +parsed.owned, +parsed.wishlist, parsed.rating, parsed.personalNote)
      .run();
  }
  return json({ entry: { perfumeId, ...parsed } });
}

// ------------------------------------------------------------------------------------------------
// Router
// ------------------------------------------------------------------------------------------------

export async function handle(req: Request, env: Env): Promise<Response> {
  const url = new URL(req.url);
  const path = url.pathname.replace(/\/+$/, "");
  const db = env.DB;
  if (!db) return fail(503, "The collection database isn't connected.");

  // Cross-site request guard: every change must be JSON (forces a CORS preflight that we never allow)
  // and come from this origin.
  if (req.method !== "GET" && req.method !== "HEAD") {
    const type = req.headers.get("content-type") ?? "";
    const from = req.headers.get("origin");
    if (!type.startsWith("application/json")) return fail(415, "Send JSON.");
    if (from && from !== url.origin) return fail(403, "Cross-site requests aren't allowed.");
  }

  try {
    if (req.method === "POST" && path === "/api/auth/register/options") return await registerOptions(req, db);
    if (req.method === "POST" && path === "/api/auth/register/verify") return await registerVerify(req, db);
    if (req.method === "POST" && path === "/api/auth/login/options") return await loginOptions(req, db);
    if (req.method === "POST" && path === "/api/auth/login/verify") return await loginVerify(req, db);

    const userId = await sessionUser(req, db);

    if (req.method === "GET" && path === "/api/me") {
      if (!userId) return json({ signedIn: false });
      const keys = await db.prepare("SELECT COUNT(*) AS n FROM passkeys WHERE user_id = ?").bind(userId).first<{ n: number }>();
      return json({ signedIn: true, passkeys: keys?.n ?? 0 });
    }

    if (req.method === "POST" && path === "/api/auth/logout") {
      const token = readCookie(req, SESSION_COOKIE);
      if (token) await db.prepare("DELETE FROM sessions WHERE token_hash = ?").bind(await sha256(token)).run();
      return json({ signedIn: false }, 200, { "set-cookie": clearCookie(SESSION_COOKIE) });
    }

    if (!userId) return fail(401, "Sign in to use your collection.");

    if (req.method === "GET" && path === "/api/library") return await listLibrary(db, userId);
    const m = path.match(/^\/api\/library\/([^/]+)$/);
    if (m && req.method === "PUT") return await putEntry(req, db, userId, decodeURIComponent(m[1]!));

    // Deleting the account removes passkeys, sessions and the whole collection (ON DELETE CASCADE).
    if (req.method === "DELETE" && path === "/api/account") {
      await db.prepare("DELETE FROM users WHERE id = ?").bind(userId).run();
      return json({ deleted: true }, 200, { "set-cookie": clearCookie(SESSION_COOKIE) });
    }

    return fail(404, "No such endpoint.");
  } catch (e) {
    console.error("api error", e);
    return fail(500, "Something went wrong on the server. Try again in a moment.");
  }
}
