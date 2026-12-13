-- One row per live passport, already shaped for the app: one query instead of seven.
-- security_invoker makes the view run with the caller's rights, so the row-level security on the
-- underlying tables still applies (drafts stay invisible).
create view public.passports with (security_invoker = true) as
select
  p.id,
  jsonb_build_object(
    'id', p.id,
    'house', jsonb_build_object('id', h.id, 'name', h.name),
    'name', p.name,
    'concentration', p.concentration,
    'notesBasis', p.notes_basis,
    'formulaNote', p.formula_note,
    'otherVersions', to_jsonb(p.other_versions),
    'image', jsonb_build_object('status', p.image_status, 'file', p.image_file),
    'bottle', p.bottle,
    'claims', (
      select coalesce(jsonb_object_agg(fc.field, jsonb_build_object(
        'value', fc.value, 'status', fc.status, 'sources', to_jsonb(fc.source_keys), 'other', fc.other_claim)), '{}'::jsonb)
      from public.field_claims fc where fc.perfume_id = p.id),
    'notes', (
      select coalesce(jsonb_agg(jsonb_build_object(
        'note', pn.note, 'display', pn.display, 'layer', pn.layer, 'status', pn.status,
        'sources', to_jsonb(pn.source_keys), 'other', pn.other_claim, 'family', n.family)
        order by case pn.layer when 'top' then 0 when 'heart' then 1 when 'base' then 2 else 3 end, pn.position), '[]'::jsonb)
      from public.perfume_notes pn join public.notes n on n.name = pn.note
      where pn.perfume_id = p.id),
    'accords', (
      select coalesce(jsonb_agg(jsonb_build_object('accord', a.accord, 'score', a.score, 'bar', a.bar) order by a.rank), '[]'::jsonb)
      from public.perfume_accords a where a.perfume_id = p.id),
    'similar', (
      select coalesce(jsonb_agg(jsonb_build_object(
        'id', s.similar_id, 'score', s.score, 'sharedAccords', to_jsonb(s.shared_accords),
        'sharedNotes', to_jsonb(s.shared_notes), 'reason', s.reason) order by s.rank), '[]'::jsonb)
      from public.similar_perfumes s where s.perfume_id = p.id),
    'sources', (
      select coalesce(jsonb_object_agg(src.key, jsonb_build_object(
        'kind', src.kind, 'title', src.title, 'url', src.url, 'accessed', src.accessed)), '{}'::jsonb)
      from public.sources src where src.perfume_id = p.id)
  ) as data
from public.perfumes p
join public.houses h on h.id = p.house_id
where p.live;

grant select on public.passports to anon, authenticated;
