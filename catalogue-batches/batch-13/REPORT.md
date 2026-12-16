# Batch 13 report

**Counts:** 19 files written (17 live, 2 draft). skipped.csv has 8 lines: 3 real skips and 5 id changes. `npx tsx scripts/validate-batch.ts 13` reports 0 errors.

**Assignments file:** batch 13's assignments.csv came without an `id` column, and the validator reads the first column as the id. I added `id` and `house_key` columns in front of the original columns and changed nothing else. The original is house,name,concentration. Ids use the catalogue's house keys and suffixes: `-elixir`, `-parfum`, `-edp`, `-edp-intense`, `-cologne-intense`, `-body-mist` and `-solid-perfume`.

**Drafts**
- paco-rabanne-phantom-parfum: only 3 notes. The Rabanne UK and US pages name vetiver, lavender trio and vanilla bean, and nothing else.
- prada-luna-rossa-carbon-edp: only 3 notes. Both prada.com and prada-beauty.com name lavender, licorice accord and cypress.

**Skipped**
- jo-malone-london-myrrh-and-tonka-cologne-intense: I found no current official page. Searches returned only retailers, and the Jo Malone listing pages couldn't be fetched. I hit the lookup budget.
- carolina-herrera-good-girl-edp-intense: no current official page. carolinaherrera.com's Good Girl line has no "Intense" product.
- victoria-s-secret-bare-vanilla-body-mist: the house label is "Fragrance Mist", which isn't in lists.yaml. The house pyramid is recorded in skipped.csv, and the label needs a list decision.

**Changed ids and concentrations (house label used)**
- jean-paul-gaultier-le-male-elixir became jean-paul-gaultier-le-male-elixir-parfum. The house label is "Le Male Elixir Parfum".
- mugler-angel-elixir became mugler-angel-elixir-edp. The house label is "Angel Elixir Eau de Parfum".
- lancome-la-vie-est-belle-elixir became lancome-la-vie-est-belle-l-elixir-edp. The house label is "La Vie est Belle L'Elixir Eau de Parfum".
- ariana-grande-cloud-intense-edp-intense became ariana-grande-cloud-2-0-intense-edp. The house sells it as "Cloud 2.0 Intense" and labels it Eau de Parfum.
- valentino-born-in-roma-uomo-intense-edp-intense became valentino-born-in-roma-uomo-edp-intense, with the name "Born in Roma Uomo".
- The house's own label really is Elixir for Sauvage Elixir, Y L'Elixir and Acqua di Giò Elixir. Those are written as name + Elixir (dior-sauvage-elixir, yves-saint-laurent-y-elixir, giorgio-armani-acqua-di-gio-elixir), following the precedent of chanel-bleu-de-chanel-parfum.
- Glossier You Solid is named "You", to match glossier-you-edp.

**Launch years:** where the passport keeps the original's name, rule 9 gives the original's year. Those years are cited from the original passport's own sources, which keep their earlier accessed dates. Named flankers (Le Male Elixir, Angel Elixir, Cloud 2.0 Intense, Stronger With You Absolutely, Absolu Aventus, La Vie est Belle L'Elixir) get their own year, or not_verified when fewer than two sources were found.

**other_versions:** every file links to the original's catalogue id except Velvet Rose & Oud, which has no original in the catalogue.

**Houses added:** none.

**Notes added:** calone (mineral, heart, aquatic/fresh), litsea cubeba (citrus, top, citrus/fresh), amber xtreme (amber, base, amber/woody). Amber Xtreme is a named ambery material on the Angel Elixir page. A reviewer may prefer to fold it into an existing amber note.

**Doubts for a reviewer**
- Glossier You Solid: the house label reads "Perfume solid". I recorded it as Solid Perfume.
- Born in Roma Uomo Intense: the product name says "Eau de Parfum Intense", but the page's concentration field says "Eau de Parfum". The page also showed a server-error banner.
- Velvet Rose & Oud: the page shows a price but no add-to-bag button. Its 3-note pyramid plus praline is listed unlayered (D-011).
- Versace Eros Parfum: one top note on the page read only "Madagascar Orpur", so I left it out. I read "Benzoin Orpur® Cashmeran" as two notes.
- Stronger With You Absolutely: four of its notes rest on Now Smell This and Carl Thompson. Carl Thompson is a grooming blog.
- Absolu Aventus was a 2023 limited edition, but it's on the current Creed page.
- Some perfumer credits appear in one press source only and are left not_verified: Raynaud/Maisondieu for La Vie est Belle L'Elixir. Several others got no press credit at all.
- Accessed dates are 2026-12-15, the real access date.
- Computed accords: Ombré Leather Parfum computes woody, green, smoky, fresh, sweet, with no leathery, although leather is the scent's theme. Its single leather note is outweighed by 8 others. Born in Roma Uomo EDP Intense puts fresh first (from ginger and lavandin), though it is sold as a warm vanilla scent. Dior Sauvage Parfum computes only 3 accords. The others look plausible.
