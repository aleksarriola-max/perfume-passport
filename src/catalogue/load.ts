// Writes a validated catalogue to Postgres in one transaction, then runs the compute step.
// Connect as the database owner (Supabase's direct connection string): the owner bypasses
// row-level security. That connection string is a secret: scripts and server env only.
import type { ClientBase } from "pg";
import { computeAll } from "./compute.js";
import { placedNotes, type Catalogue } from "./read.js";
import type { Perfume } from "./schema.js";
import { validate } from "./validate.js";

export interface LoadResult {
  perfumes: number;
  live: number;
  retired: string[];
  changes: number;
}

const CLAIM_FIELDS = [
  "concentration", "launch_year", "perfumer", "family", "seasons", "occasions", "tags", "longevity", "sillage",
] as const;

/** Field-by-field snapshot used to write the changelog. */
function snapshot(p: Perfume): Record<string, unknown> {
  const s: Record<string, unknown> = { name: p.name, house: p.house, live: p.live };
  for (const f of CLAIM_FIELDS) {
    const c = p[f];
    s[f] = { value: c.value ?? null, status: c.status, other: c.other ?? null };
  }
  s.notes = (["top", "heart", "base", "unlayered"] as const).flatMap((layer) =>
    (p.notes[layer] ?? []).map((n) => `${layer}:${n.note}:${n.status}`),
  );
  s.formula_note = p.formula_note?.value ?? null;
  return s;
}

function sourcesOf(p: Perfume, field: string): string[] {
  if (field === "notes") {
    return [...new Set((["top", "heart", "base", "unlayered"] as const).flatMap((l) => (p.notes[l] ?? []).flatMap((n) => n.sources ?? [])))];
  }
  if (field === "formula_note") return p.formula_note?.sources ?? [];
  const c = (p as Record<string, unknown>)[field] as { sources?: string[] } | undefined;
  return c?.sources ?? [];
}

/** JSON with object keys sorted, so values read back from jsonb (which reorders keys) compare equal. */
function canonical(v: unknown): string {
  if (Array.isArray(v)) return `[${v.map(canonical).join(",")}]`;
  if (v && typeof v === "object") {
    return `{${Object.keys(v).sort().map((k) => `${JSON.stringify(k)}:${canonical((v as Record<string, unknown>)[k])}`).join(",")}}`;
  }
  return JSON.stringify(v ?? null);
}
const same = (a: unknown, b: unknown) => canonical(a) === canonical(b);

export async function loadCatalogue(db: ClientBase, c: Catalogue, opts: { gitCommit?: string } = {}): Promise<LoadResult> {
  const report = validate(c);
  if (report.errors.length) throw new Error(`Catalogue has ${report.errors.length} validation errors; run npm run validate`);

  await db.query("begin");
  try {
    // Previous state, for the changelog.
    const prev = new Map<string, Record<string, unknown>>();
    const { rows } = await db.query<{ perfume_id: string; snap: Record<string, unknown> }>(
      `select perfume_id, snap from (
         select distinct on (perfume_id) perfume_id, new_value as snap
         from public.catalogue_changelog where field = '__snapshot__'
         order by perfume_id, changed_at desc, id desc) s`,
    );
    for (const r of rows) prev.set(r.perfume_id, r.snap);

    // Houses and vocabulary.
    for (const [id, h] of Object.entries(c.houses)) {
      await db.query(
        `insert into public.houses (id, name, country) values ($1, $2, $3)
         on conflict (id) do update set name = excluded.name, country = excluded.country`,
        [id, h.name, h.country ?? null],
      );
    }
    for (const [name, v] of Object.entries(c.notes)) {
      await db.query(
        `insert into public.notes (name, family, layer_habit, display_variants) values ($1, $2, $3, $4)
         on conflict (name) do update set family = excluded.family, layer_habit = excluded.layer_habit,
           display_variants = excluded.display_variants`,
        [name, v.family, v.layer_habit, v.display_variants ?? []],
      );
    }
    await db.query("delete from public.note_accords");
    for (const [name, v] of Object.entries(c.notes)) {
      await db.query("insert into public.note_accords (note, accord, weight) values ($1, $2, 1.0)", [name, v.primary]);
      if (v.secondary) await db.query("insert into public.note_accords (note, accord, weight) values ($1, $2, 0.5)", [name, v.secondary]);
    }

    // Passports.
    let changes = 0;
    for (const p of c.perfumes) {
      await db.query(
        `insert into public.perfumes (id, house_id, name, concentration, launch_year, perfumer, family, seasons,
           occasions, tags, longevity_band, sillage_band, notes_basis, formula_note, other_versions, image_status,
           image_file, bottle, live, loaded_at)
         values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19, now())
         on conflict (id) do update set house_id = excluded.house_id, name = excluded.name,
           concentration = excluded.concentration, launch_year = excluded.launch_year, perfumer = excluded.perfumer,
           family = excluded.family, seasons = excluded.seasons, occasions = excluded.occasions, tags = excluded.tags,
           longevity_band = excluded.longevity_band, sillage_band = excluded.sillage_band,
           notes_basis = excluded.notes_basis, formula_note = excluded.formula_note,
           other_versions = excluded.other_versions, image_status = excluded.image_status,
           image_file = excluded.image_file, bottle = excluded.bottle, live = excluded.live, loaded_at = now()`,
        [
          p.id, p.house, p.name, p.concentration.value, p.launch_year.value ?? null, p.perfumer.value ?? null,
          p.family.value ?? null, p.seasons.value ?? [], p.occasions.value ?? [], p.tags.value ?? [],
          p.longevity.value ?? null, p.sillage.value ?? null, p.notes.basis, p.formula_note?.value ?? null,
          p.other_versions ?? [], p.image.status, p.image.file ?? null, p.bottle ? JSON.stringify(p.bottle) : null, p.live,
        ],
      );

      for (const t of ["sources", "perfume_notes", "field_claims"]) {
        await db.query(`delete from public.${t} where perfume_id = $1`, [p.id]);
      }
      for (const [key, s] of Object.entries(p.sources)) {
        await db.query(
          "insert into public.sources (perfume_id, key, kind, title, url, accessed) values ($1,$2,$3,$4,$5,$6)",
          [p.id, key, s.kind, s.title, s.url ?? null, s.accessed],
        );
      }
      for (const layer of ["top", "heart", "base", "unlayered"] as const) {
        for (const [i, n] of (p.notes[layer] ?? []).entries()) {
          await db.query(
            `insert into public.perfume_notes (perfume_id, note, layer, position, display, status, source_keys, other_claim)
             values ($1,$2,$3,$4,$5,$6,$7,$8)`,
            [p.id, n.note, layer, i, n.display ?? null, n.status, n.sources ?? [], n.other ? JSON.stringify(n.other) : null],
          );
        }
      }
      for (const f of CLAIM_FIELDS) {
        const claim = p[f];
        await db.query(
          `insert into public.field_claims (perfume_id, field, value, status, source_keys, other_claim)
           values ($1,$2,$3,$4,$5,$6)`,
          [p.id, f, claim.value === undefined ? null : JSON.stringify(claim.value), claim.status, claim.sources ?? [],
           claim.other ? JSON.stringify(claim.other) : null],
        );
      }

      // Changelog: one row per changed field, then a snapshot row to diff against next time.
      const before = prev.get(p.id) ?? {};
      const after = snapshot(p);
      for (const field of Object.keys(after)) {
        if (same(before[field] ?? null, after[field])) continue;
        changes++;
        await db.query(
          `insert into public.catalogue_changelog (perfume_id, field, old_value, new_value, source_keys, git_commit)
           values ($1,$2,$3,$4,$5,$6)`,
          [p.id, field, before[field] === undefined ? null : JSON.stringify(before[field]), JSON.stringify(after[field]),
           sourcesOf(p, field), opts.gitCommit ?? null],
        );
      }
      if (!same(before, after)) {
        await db.query(
          `insert into public.catalogue_changelog (perfume_id, field, old_value, new_value, git_commit)
           values ($1, '__snapshot__', null, $2, $3)`,
          [p.id, JSON.stringify(after), opts.gitCommit ?? null],
        );
      }
    }

    // A passport whose file was removed is retired (live = false), never deleted.
    const ids = c.perfumes.map((p) => p.id);
    const retired = await db.query<{ id: string }>(
      "update public.perfumes set live = false where not (id = any($1)) and live returning id",
      [ids],
    );
    for (const r of retired.rows) {
      changes++;
      await db.query(
        `insert into public.catalogue_changelog (perfume_id, field, old_value, new_value, git_commit)
         values ($1, 'live', 'true', 'false', $2)`,
        [r.id, opts.gitCommit ?? null],
      );
    }

    // Remove vocabulary entries nothing references any more.
    await db.query(
      `delete from public.notes n where not (n.name = any($1))
       and not exists (select 1 from public.perfume_notes pn where pn.note = n.name)`,
      [Object.keys(c.notes)],
    );

    await writeComputed(db, c);
    await db.query("commit");
    return { perfumes: c.perfumes.length, live: c.perfumes.filter((p) => p.live).length, retired: retired.rows.map((r) => r.id), changes };
  } catch (e) {
    await db.query("rollback");
    throw e;
  }
}

/** Replaces the computed tables with fresh results, stamped with the time they were computed. */
export async function writeComputed(db: ClientBase, c: Catalogue): Promise<void> {
  const { accords, similar } = computeAll(c);
  await db.query("delete from public.similar_perfumes");
  await db.query("delete from public.perfume_accords");
  const now = new Date().toISOString();
  for (const [id, list] of accords) {
    for (const [rank, a] of list.entries()) {
      await db.query(
        "insert into public.perfume_accords (perfume_id, rank, accord, score, bar, computed_at) values ($1,$2,$3,$4,$5,$6)",
        [id, rank + 1, a.accord, a.score, Math.round(a.bar * 1000) / 1000, now],
      );
    }
  }
  for (const [id, list] of similar) {
    for (const [rank, m] of list.entries()) {
      await db.query(
        `insert into public.similar_perfumes (perfume_id, rank, similar_id, score, shared_accords, shared_notes, reason, computed_at)
         values ($1,$2,$3,$4,$5,$6,$7,$8)`,
        [id, rank + 1, m.id, m.score, m.sharedAccords, m.sharedNotes, m.reason, now],
      );
    }
  }
}

export { placedNotes };
