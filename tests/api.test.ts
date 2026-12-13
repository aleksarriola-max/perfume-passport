// The collection API against a real local D1 (Miniflare, via wrangler's getPlatformProxy).
// The core check is spec 7.3: reader A can never read or change reader B's collection.
// Passkey sign-up and sign-in are tested end to end in a browser (scripts/e2e-passkeys.py).
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { getPlatformProxy } from "wrangler";
import { handle, type Env } from "../src/server/api.js";

const ORIGIN = "https://perfume-passport.pages.dev";
let env: Env;
let dispose: () => Promise<void>;

async function sha256(text: string) {
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return btoa(String.fromCharCode(...new Uint8Array(d))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

// A signed-in reader: a user row plus a session, exactly what a passkey sign-in leaves behind.
async function reader(): Promise<{ id: string; cookie: string }> {
  const id = crypto.randomUUID();
  const token = crypto.randomUUID() + crypto.randomUUID();
  await env.DB.prepare("INSERT INTO users (id) VALUES (?)").bind(id).run();
  await env.DB.prepare("INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)").bind(await sha256(token), id, Date.now() + 60_000).run();
  return { id, cookie: `__Host-pp_session=${token}` };
}

function call(method: string, path: string, opts: { cookie?: string; body?: unknown; origin?: string | null; type?: string } = {}) {
  const headers: Record<string, string> = {};
  if (opts.cookie) headers.cookie = opts.cookie;
  if (opts.body !== undefined) headers["content-type"] = opts.type ?? "application/json";
  if (opts.origin !== null && method !== "GET") headers.origin = opts.origin ?? ORIGIN;
  return handle(new Request(ORIGIN + path, { method, headers, body: opts.body === undefined ? undefined : JSON.stringify(opts.body) }), env);
}

const entry = (over: Record<string, unknown> = {}) => ({ favourite: true, owned: false, wishlist: false, rating: 4, personalNote: "mine", ...over });

beforeAll(async () => {
  const proxy = await getPlatformProxy<Env>({ persist: false });
  env = proxy.env;
  dispose = proxy.dispose;
  const { readFileSync } = await import("node:fs");
  const sql = readFileSync(new URL("../d1/migrations/0001_init.sql", import.meta.url), "utf8")
    .split("\n").filter((l) => !l.trim().startsWith("--")).join("\n");
  for (const stmt of sql.split(";").map((s) => s.trim()).filter(Boolean)) await env.DB.prepare(stmt).bind().run();
}, 60_000);

afterAll(async () => dispose?.());

describe("collection privacy (spec 7.3)", () => {
  it("signed-out requests get nothing", async () => {
    expect((await call("GET", "/api/library")).status).toBe(401);
    expect((await call("PUT", "/api/library/dior-sauvage-edt", { body: entry() })).status).toBe(401);
    expect(await (await call("GET", "/api/me")).json()).toEqual({ signedIn: false });
  });

  it("a reader sees only their own rows, and can't touch another reader's", async () => {
    const a = await reader();
    const b = await reader();
    expect((await call("PUT", "/api/library/dior-sauvage-edt", { cookie: a.cookie, body: entry() })).status).toBe(200);

    // B lists: empty. A lists: one row.
    expect((await (await call("GET", "/api/library", { cookie: b.cookie })).json()).entries).toEqual([]);
    const aList = (await (await call("GET", "/api/library", { cookie: a.cookie })).json()).entries;
    expect(aList).toEqual([{ perfumeId: "dior-sauvage-edt", ...entry() }]);

    // B writes the same perfume, even naming A's id in the body: it lands in B's own row only.
    await call("PUT", "/api/library/dior-sauvage-edt", { cookie: b.cookie, body: entry({ user_id: a.id, userId: a.id, personalNote: "b's" }) });
    // B clearing the perfume removes B's row, never A's.
    await call("PUT", "/api/library/dior-sauvage-edt", { cookie: b.cookie, body: entry({ favourite: false, rating: null, personalNote: null }) });
    const aAgain = (await (await call("GET", "/api/library", { cookie: a.cookie })).json()).entries;
    expect(aAgain).toEqual([{ perfumeId: "dior-sauvage-edt", ...entry() }]);
    const rows = await env.DB.prepare("SELECT user_id FROM library").bind().all<{ user_id: string }>();
    expect(rows.results.map((r: { user_id: string }) => r.user_id)).toEqual([a.id]);
  });

  it("a forged or expired session is treated as signed out", async () => {
    expect((await call("GET", "/api/library", { cookie: "__Host-pp_session=forged" })).status).toBe(401);
    const id = crypto.randomUUID();
    await env.DB.prepare("INSERT INTO users (id) VALUES (?)").bind(id).run();
    await env.DB.prepare("INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)").bind(await sha256("old"), id, Date.now() - 1).run();
    expect((await call("GET", "/api/library", { cookie: "__Host-pp_session=old" })).status).toBe(401);
  });

  it("deleting an account removes its collection, passkeys and sessions", async () => {
    const a = await reader();
    await call("PUT", "/api/library/chanel-no-5-edp", { cookie: a.cookie, body: entry() });
    expect((await call("DELETE", "/api/account", { cookie: a.cookie, body: {} })).status).toBe(200);
    expect((await call("GET", "/api/library", { cookie: a.cookie })).status).toBe(401);
    const left = await env.DB.prepare("SELECT COUNT(*) AS n FROM library WHERE user_id = ?").bind(a.id).first<{ n: number }>();
    expect(left?.n).toBe(0);
  });

  it("sign-out ends the session", async () => {
    const a = await reader();
    expect((await call("POST", "/api/auth/logout", { cookie: a.cookie, body: {} })).status).toBe(200);
    expect((await call("GET", "/api/library", { cookie: a.cookie })).status).toBe(401);
  });
});

describe("input and cross-site guards", () => {
  it("rejects bad entries", async () => {
    const a = await reader();
    expect((await call("PUT", "/api/library/x", { cookie: a.cookie, body: entry({ rating: 6 }) })).status).toBe(400);
    expect((await call("PUT", "/api/library/x", { cookie: a.cookie, body: entry({ favourite: "yes" }) })).status).toBe(400);
    expect((await call("PUT", "/api/library/x", { cookie: a.cookie, body: entry({ personalNote: "n".repeat(2001) }) })).status).toBe(400);
    expect((await call("PUT", "/api/library/..%2Fetc", { cookie: a.cookie, body: entry() })).status).toBe(400);
  });

  it("rejects changes from another site or not sent as JSON", async () => {
    const a = await reader();
    expect((await call("PUT", "/api/library/x", { cookie: a.cookie, body: entry(), origin: "https://evil.example" })).status).toBe(403);
    expect((await call("PUT", "/api/library/x", { cookie: a.cookie, body: entry(), type: "text/plain" })).status).toBe(415);
  });

  it("passkey verify steps refuse without a live challenge", async () => {
    expect((await call("POST", "/api/auth/register/verify", { body: {} })).status).toBe(400);
    expect((await call("POST", "/api/auth/login/verify", { body: { id: "x" } })).status).toBe(400);
  });

  it("issues passkey options bound to this site", async () => {
    const res = await call("POST", "/api/auth/register/options", { body: { name: "Aleks" } });
    const opts = await res.json();
    expect(opts.rp).toEqual({ name: "Perfume Passport", id: "perfume-passport.pages.dev" });
    expect(opts.authenticatorSelection.residentKey).toBe("required");
    expect(res.headers.get("set-cookie")).toMatch(/__Host-pp_challenge=.*HttpOnly; Secure; SameSite=Lax/);
  });
});
