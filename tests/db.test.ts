// Integration test against a real local Postgres 16: applies the migration, loads the pilot,
// and checks row-level security from the public's and two users' points of view.
// Needs Postgres server binaries (initdb, pg_ctl). Run with: npm run test:db
import { execSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, chmodSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import pg from "pg";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { readCatalogue } from "../src/catalogue/read.js";
import { loadCatalogue } from "../src/catalogue/load.js";
import { passportRecords } from "../src/catalogue/export.js";
import { readdirSync } from "node:fs";

const BIN = process.env.PG_BIN ?? "/usr/lib/postgresql/16/bin";
const PORT = 54329;
const USER_A = "00000000-0000-0000-0000-00000000000a";
const USER_B = "00000000-0000-0000-0000-00000000000b";

let dir = "";
let db: pg.Client;
const asRoot = process.getuid?.() === 0;
const pgCmd = (cmd: string) => execSync(asRoot ? `su postgres -c "${cmd}"` : cmd, { stdio: "pipe" });

async function as(role: "anon" | "authenticated", userId: string | null, fn: () => Promise<void>) {
  await db.query("begin");
  try {
    await db.query(`set local role ${role}`);
    await db.query("select set_config('request.jwt.claim.sub', $1, true)", [userId ?? ""]);
    await fn();
  } finally {
    await db.query("rollback");
  }
}

async function expectDenied(sql: string, params: unknown[], pattern: RegExp) {
  await db.query("savepoint s");
  await expect(db.query(sql, params)).rejects.toThrow(pattern);
  await db.query("rollback to savepoint s");
}

beforeAll(async () => {
  dir = mkdtempSync(join(tmpdir(), "pp-pg-"));
  chmodSync(dir, 0o777);
  if (asRoot) execSync(`chown postgres ${dir}`);
  pgCmd(`${BIN}/initdb -D ${dir}/data -A trust -U postgres`);
  pgCmd(`${BIN}/pg_ctl -D ${dir}/data -o '-k ${dir} -p ${PORT} -c listen_addresses=' -l ${dir}/log -w start`);
  const admin = new pg.Client({ host: dir, port: PORT, user: "postgres", database: "postgres" });
  await admin.connect();
  await admin.query("create database passport");
  await admin.end();
  db = new pg.Client({ host: dir, port: PORT, user: "postgres", database: "passport" });
  await db.connect();
  await db.query(readFileSync("tests/sql/supabase-stub.sql", "utf8"));
  for (const f of readdirSync("supabase/migrations").filter((f) => f.endsWith(".sql")).sort()) {
    await db.query(readFileSync(join("supabase/migrations", f), "utf8"));
  }
  await db.query("insert into auth.users (id, email) values ($1, 'a@example.com'), ($2, 'b@example.com')", [USER_A, USER_B]);
}, 60_000);

afterAll(async () => {
  await db?.end();
  if (dir) {
    try { pgCmd(`${BIN}/pg_ctl -D ${dir}/data -m fast stop`); } catch { /* already stopped */ }
    rmSync(dir, { recursive: true, force: true });
  }
});

describe("loading the pilot", () => {
  it("loads every perfume, with every field sourced", async () => {
    const c = readCatalogue("catalogue").catalogue;
    const r = await loadCatalogue(db, c, { gitCommit: "test" });
    expect(r.perfumes).toBe(c.perfumes.length);
    expect(r.live).toBe(c.perfumes.filter((p) => p.live).length);
    const { rows } = await db.query("select count(*)::int n from public.field_claims");
    expect(rows[0].n).toBe(c.perfumes.length * 9); // 9 claim fields each
    const notes = await db.query("select count(*)::int n from public.perfume_notes");
    const expectedNotes = c.perfumes.reduce((n, p) => n + ["top", "heart", "base", "unlayered"].reduce((m, l) => m + ((p.notes as unknown as Record<string, unknown[]>)[l]?.length ?? 0), 0), 0);
    expect(notes.rows[0].n).toBe(expectedNotes);
    const unsourced = await db.query(
      "select count(*)::int n from public.field_claims where status in ('verified','disputed') and cardinality(source_keys) = 0",
    );
    expect(unsourced.rows[0].n).toBe(0);
  });

  it("stores computed accords and similarities with the time they were computed", async () => {
    const a = await db.query("select accord from public.perfume_accords where perfume_id = 'hermes-terre-d-hermes-edt' order by rank");
    expect(a.rows.map((r) => r.accord)).toEqual(["citrus", "fresh", "spicy", "woody"]);
    const s = await db.query("select reason, computed_at from public.similar_perfumes where perfume_id = 'chanel-no5-edp'");
    expect(s.rows[0]?.reason ?? "Shares").toMatch(/^Shares \d of \d accords/);
    expect(s.rows[0].computed_at).toBeInstanceOf(Date);
  });

  it("logs nothing on an unchanged reload", async () => {
    const r = await loadCatalogue(db, readCatalogue("catalogue").catalogue);
    expect(r.changes).toBe(0);
  });

  it("logs a correction with the old and new value", async () => {
    const c = readCatalogue("catalogue").catalogue;
    c.perfumes.find((p) => p.id === "ysl-libre-edp")!.seasons.value = ["spring", "autumn"];
    const r = await loadCatalogue(db, c, { gitCommit: "fix1" });
    expect(r.changes).toBe(1);
    const { rows } = await db.query(
      "select old_value, new_value, git_commit from public.catalogue_changelog where perfume_id = 'ysl-libre-edp' and field = 'seasons' order by id desc limit 1",
    );
    expect(rows[0].old_value.value).toEqual(["spring", "autumn", "winter"]);
    expect(rows[0].new_value.value).toEqual(["spring", "autumn"]);
    expect(rows[0].git_commit).toBe("fix1");
  });

  it("retires a passport whose file is removed, without deleting it", async () => {
    const c = readCatalogue("catalogue").catalogue;
    c.perfumes = c.perfumes.filter((p) => p.id !== "chanel-no5-edp");
    const r = await loadCatalogue(db, c);
    expect(r.retired).toEqual(["chanel-no5-edp"]);
    const { rows } = await db.query("select live from public.perfumes where id = 'chanel-no5-edp'");
    expect(rows[0].live).toBe(false);
    await loadCatalogue(db, readCatalogue("catalogue").catalogue); // restore
  });

  it("refuses to load a catalogue with validation errors", async () => {
    const c = readCatalogue("catalogue").catalogue;
    c.perfumes[0]!.tags.value = ["not-a-tag", "fresh"];
    await expect(loadCatalogue(db, c)).rejects.toThrow(/validation errors/);
  });
});

describe("row-level security: the public", () => {
  it("sees live passports only, never drafts", async () => {
    await as("anon", null, async () => {
      const { rows } = await db.query("select id from public.perfumes");
      expect(rows).toHaveLength(readCatalogue("catalogue").catalogue.perfumes.filter((p) => p.live).length);
      expect(rows.map((r) => r.id)).not.toContain("davidoff-cool-water-edt");
      const notes = await db.query("select * from public.perfume_notes where perfume_id = 'davidoff-cool-water-edt'");
      expect(notes.rows).toHaveLength(0);
      const claims = await db.query("select * from public.field_claims where perfume_id = 'davidoff-cool-water-edt'");
      expect(claims.rows).toHaveLength(0);
    });
  });

  it("can read sources and computed accords for live passports", async () => {
    await as("anon", null, async () => {
      const s = await db.query("select count(*)::int n from public.sources where perfume_id = 'creed-aventus-edp'");
      expect(s.rows[0].n).toBe(3);
      const a = await db.query("select count(*)::int n from public.perfume_accords where perfume_id = 'creed-aventus-edp'");
      expect(a.rows[0].n).toBe(5);
    });
  });

  it("cannot write the catalogue", async () => {
    await as("anon", null, async () => {
      await expectDenied("update public.perfumes set name = 'x'", [], /permission denied/);
      await expectDenied("insert into public.notes (name, family, layer_habit) values ('x','citrus','top')", [], /permission denied/);
      await expectDenied("delete from public.field_claims", [], /permission denied/);
    });
  });

  it("cannot see anyone's library", async () => {
    await as("anon", null, async () => {
      await expectDenied("select * from public.user_library", [], /permission denied/);
    });
  });
});

describe("the passports view", () => {
  it("returns exactly what the local export builds from the files", async () => {
    const { rows } = await db.query("select data from public.passports order by id");
    const fromDb = rows.map((r) => r.data);
    const fromFiles = passportRecords(readCatalogue("catalogue").catalogue).sort((a, b) => a.id.localeCompare(b.id));
    const norm = (x: unknown) => JSON.parse(JSON.stringify(x, (_k, v) => (v && typeof v === "object" && !Array.isArray(v)
      ? Object.fromEntries(Object.entries(v).sort(([a], [b]) => a.localeCompare(b))) : v)));
    expect(norm(fromDb)).toEqual(norm(fromFiles));
  });

  it("still hides drafts from the public (security_invoker)", async () => {
    await as("anon", null, async () => {
      const { rows } = await db.query("select id from public.passports");
      expect(rows).toHaveLength(readCatalogue("catalogue").catalogue.perfumes.filter((p) => p.live).length);
      expect(rows.map((r) => r.id)).not.toContain("davidoff-cool-water-edt");
    });
  });
});

describe("row-level security: two users", () => {
  beforeAll(async () => {
    // User A saves a perfume, through RLS, as themselves.
    await db.query("begin");
    await db.query("set local role authenticated");
    await db.query("select set_config('request.jwt.claim.sub', $1, true)", [USER_A]);
    await db.query(
      "insert into public.user_library (user_id, perfume_id, favourite, rating, personal_note) values ($1, 'creed-aventus-edp', true, 5, 'mine')",
      [USER_A],
    );
    await db.query("commit");
  });

  it("A reads their own row", async () => {
    await as("authenticated", USER_A, async () => {
      const { rows } = await db.query("select * from public.user_library");
      expect(rows).toHaveLength(1);
      expect(rows[0].personal_note).toBe("mine");
    });
  });

  it("B cannot read A's row", async () => {
    await as("authenticated", USER_B, async () => {
      const { rows } = await db.query("select * from public.user_library");
      expect(rows).toHaveLength(0);
    });
  });

  it("B cannot change or delete A's row", async () => {
    await as("authenticated", USER_B, async () => {
      const u = await db.query("update public.user_library set personal_note = 'hacked' where user_id = $1", [USER_A]);
      expect(u.rowCount).toBe(0);
      const d = await db.query("delete from public.user_library where user_id = $1", [USER_A]);
      expect(d.rowCount).toBe(0);
    });
    const { rows } = await db.query("select personal_note from public.user_library where user_id = $1", [USER_A]);
    expect(rows[0].personal_note).toBe("mine");
  });

  it("B cannot write a row in A's name", async () => {
    await as("authenticated", USER_B, async () => {
      await expectDenied(
        "insert into public.user_library (user_id, perfume_id, owned) values ($1, 'ysl-libre-edp', true)",
        [USER_A],
        /row-level security/,
      );
    });
  });

  it("B cannot move their own row into A's name", async () => {
    await as("authenticated", USER_B, async () => {
      await db.query("insert into public.user_library (user_id, perfume_id, owned) values ($1, 'ysl-libre-edp', true)", [USER_B]);
      await expectDenied("update public.user_library set user_id = $1 where user_id = $2", [USER_A, USER_B], /row-level security/);
    });
  });

  it("a signed-in user still cannot write the catalogue", async () => {
    await as("authenticated", USER_A, async () => {
      await expectDenied("update public.perfumes set live = true", [], /permission denied/);
    });
  });

  it("a rating outside 1-5 is refused", async () => {
    await as("authenticated", USER_A, async () => {
      await expectDenied("update public.user_library set rating = 7 where user_id = $1", [USER_A], /check constraint/);
    });
  });
});
