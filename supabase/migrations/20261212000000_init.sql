-- Perfume Passport, initial schema (spec Section 7.2).
--
-- Catalogue tables are written only by the load and compute scripts, which use the service-role key
-- (it bypasses row-level security). The public can read live passports and nothing else.
-- user_library belongs to its user: every policy checks auth.uid().

-- ---------------------------------------------------------------------------------------------
-- Catalogue
-- ---------------------------------------------------------------------------------------------

create table public.houses (
  id            text primary key,              -- key from catalogue/houses.yaml
  name          text not null,                 -- exactly as the house spells it
  country       text
);

create table public.notes (
  name             text primary key,           -- vocabulary name, lower case
  family           text not null,
  layer_habit      text not null check (layer_habit in ('top', 'heart', 'base')),
  display_variants text[] not null default '{}'
);

create table public.note_accords (
  note    text not null references public.notes (name) on delete cascade,
  accord  text not null,
  weight  numeric(2,1) not null check (weight in (1.0, 0.5)),
  primary key (note, accord)
);
-- exactly one primary accord per note
create unique index note_accords_one_primary on public.note_accords (note) where weight = 1.0;

create table public.perfumes (
  id                  text primary key,        -- file name in catalogue/perfumes
  house_id            text not null references public.houses (id),
  name                text not null,
  concentration       text not null,
  launch_year         int,
  perfumer            text,
  family              text,
  seasons             text[] not null default '{}',
  occasions           text[] not null default '{}',
  tags                text[] not null default '{}',
  longevity_band      text,
  sillage_band        text,
  notes_basis         text not null check (notes_basis in ('published', 'house_prose', 'unlayered')),
  formula_note        text,
  other_versions      text[] not null default '{}',
  image_status        text not null default 'placeholder' check (image_status in ('placeholder', 'licensed')),
  image_file          text,
  bottle              jsonb,               -- the real bottle as described in the catalogue
  live                boolean not null default false,
  loaded_at           timestamptz not null default now(),
  unique (house_id, name, concentration)       -- spec 3.0: one passport per house + name + concentration
);
create index perfumes_live on public.perfumes (live);

create table public.sources (
  perfume_id  text not null references public.perfumes (id) on delete cascade,
  key         text not null,
  kind        text not null check (kind in ('official', 'official_qa', 'press', 'reference', 'book', 'retailer', 'editorial')),
  title       text not null,
  url         text,
  accessed    date not null,
  primary key (perfume_id, key)
);

create table public.perfume_notes (
  perfume_id  text not null references public.perfumes (id) on delete cascade,
  note        text not null references public.notes (name),
  layer       text not null check (layer in ('top', 'heart', 'base', 'unlayered')),
  position    int  not null,                    -- order within the layer, as the source lists it
  display     text,                             -- e.g. "Calabrian Bergamot"
  status      text not null check (status in ('verified', 'disputed')),
  source_keys text[] not null default '{}',
  other_claim jsonb,                            -- for disputed notes: {value, sources}
  primary key (perfume_id, layer, note)
);
create index perfume_notes_note on public.perfume_notes (note);

-- Provenance for every other field (spec 3.1). One row per field.
create table public.field_claims (
  perfume_id  text not null references public.perfumes (id) on delete cascade,
  field       text not null,
  value       jsonb,
  status      text not null check (status in ('verified', 'disputed', 'editorial', 'derived', 'not_verified', 'not_reported', 'not_credited')),
  source_keys text[] not null default '{}',
  other_claim jsonb,                            -- the other side of a dispute: {value, sources}
  primary key (perfume_id, field)
);

-- Computed results (spec 3.4, 4.1). Written by the compute step only.
create table public.perfume_accords (
  perfume_id   text not null references public.perfumes (id) on delete cascade,
  rank         int  not null,
  accord       text not null,
  score        numeric(4,1) not null,
  bar          numeric(4,3) not null,
  computed_at  timestamptz not null,
  primary key (perfume_id, rank)
);

create table public.similar_perfumes (
  perfume_id     text not null references public.perfumes (id) on delete cascade,
  rank           int  not null,
  similar_id     text not null references public.perfumes (id) on delete cascade,
  score          int  not null,
  shared_accords text[] not null,
  shared_notes   text[] not null,
  reason         text not null,
  computed_at    timestamptz not null,
  primary key (perfume_id, rank)
);

-- Every change to catalogue data, old and new value (spec 7.1). Never rewritten.
create table public.catalogue_changelog (
  id          bigint generated always as identity primary key,
  changed_at  timestamptz not null default now(),
  perfume_id  text not null,
  field       text not null,
  old_value   jsonb,
  new_value   jsonb,
  source_keys text[] not null default '{}',
  git_commit  text
);
create index catalogue_changelog_perfume on public.catalogue_changelog (perfume_id, changed_at desc);

-- ---------------------------------------------------------------------------------------------
-- User library (private)
-- ---------------------------------------------------------------------------------------------

create table public.user_library (
  user_id      uuid not null references auth.users (id) on delete cascade,
  perfume_id   text not null references public.perfumes (id) on delete cascade,
  favourite    boolean not null default false,
  owned        boolean not null default false,
  wishlist     boolean not null default false,
  rating       smallint check (rating between 1 and 5),
  personal_note text check (char_length(personal_note) <= 2000),
  updated_at   timestamptz not null default now(),
  primary key (user_id, perfume_id)
);

-- ---------------------------------------------------------------------------------------------
-- Row-level security: on for every table.
-- ---------------------------------------------------------------------------------------------

alter table public.houses              enable row level security;
alter table public.notes               enable row level security;
alter table public.note_accords        enable row level security;
alter table public.perfumes            enable row level security;
alter table public.sources             enable row level security;
alter table public.perfume_notes       enable row level security;
alter table public.field_claims        enable row level security;
alter table public.perfume_accords     enable row level security;
alter table public.similar_perfumes    enable row level security;
alter table public.catalogue_changelog enable row level security;
alter table public.user_library        enable row level security;

-- Reference tables: readable by everyone.
create policy "public read" on public.houses       for select to anon, authenticated using (true);
create policy "public read" on public.notes        for select to anon, authenticated using (true);
create policy "public read" on public.note_accords for select to anon, authenticated using (true);

-- Passports: only live ones are public. Drafts stay invisible.
create policy "public read live" on public.perfumes for select to anon, authenticated using (live);

-- Everything hanging off a passport follows its live flag.
create policy "public read live" on public.sources for select to anon, authenticated
  using (exists (select 1 from public.perfumes p where p.id = perfume_id and p.live));
create policy "public read live" on public.perfume_notes for select to anon, authenticated
  using (exists (select 1 from public.perfumes p where p.id = perfume_id and p.live));
create policy "public read live" on public.field_claims for select to anon, authenticated
  using (exists (select 1 from public.perfumes p where p.id = perfume_id and p.live));
create policy "public read live" on public.perfume_accords for select to anon, authenticated
  using (exists (select 1 from public.perfumes p where p.id = perfume_id and p.live));
create policy "public read live" on public.similar_perfumes for select to anon, authenticated
  using (exists (select 1 from public.perfumes p where p.id = perfume_id and p.live)
     and exists (select 1 from public.perfumes p where p.id = similar_id and p.live));
create policy "public read live" on public.catalogue_changelog for select to anon, authenticated
  using (exists (select 1 from public.perfumes p where p.id = perfume_id and p.live));

-- No insert/update/delete policies on catalogue tables: only the service role writes them.

-- User library: a user reads and writes only their own rows.
create policy "own rows: read"   on public.user_library for select to authenticated using ((select auth.uid()) = user_id);
create policy "own rows: insert" on public.user_library for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "own rows: update" on public.user_library for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "own rows: delete" on public.user_library for delete to authenticated using ((select auth.uid()) = user_id);

-- Explicit grants, so the schema doesn't depend on Supabase's defaults.
grant usage on schema public to anon, authenticated;
grant select on public.houses, public.notes, public.note_accords, public.perfumes, public.sources,
  public.perfume_notes, public.field_claims, public.perfume_accords, public.similar_perfumes,
  public.catalogue_changelog to anon, authenticated;
grant select, insert, update, delete on public.user_library to authenticated;
revoke all on public.user_library from anon;
