# Batch 110 - Armaf (PARTIAL house sweep)

**Counts:** 14 files written, 14 live, 0 draft, 2 logged in skipped.csv. validate-batch 110: 0 errors.
**This is NOT the whole house.** armaf.com (Shopify, the house's own US shop; robots.txt allows product pages) lists 530 products, about 400 of them single fragrances (collection filter: 291 Eau de Parfum, 18 EDT + 4 "EDT", 13 Extrait de Parfum, 5 Parfum, 1 Pure Parfum, plus unisex/men/women lines, body mists, sprays, sets). Only 14 were read and written; the rest (Odyssey, Club de Nuit, Tres Nuit, Tag, Oros, Eter, Profumi d'Art, Scentasy, Dubai Nights, Miss Armaf, Le Parfait, Venetian, Ventana and others) remain to do.

**Source:** one official product page per perfume, read in Chrome (page text). Pages label top/middle/base, so layers are `published`. Launch years not on pages: not_verified. Perfumer only for Club de Nuit Maleka (Olivier Cresp, house text).

**Skipped:** Odyssey Artisto (page gives no concentration); Club de Nuit Urban Man Elixir (only the gift-set page was read; standalone page still to read).

**Notes added:** fir resin.

**Doubts:**
- Page slugs mislead: /products/club-de-nuit-iconic is titled Club de Nuit Urban Man (written as Urban Man). Club de Nuit Iconic EDP itself is not yet done.
- House typos read as: Affron = saffron, Andalwood = sandalwood, "is Cinnamon/Bergamot" = cinnamon/bergamot. Agarwood stored as oud. "Pear Plum" left out as ambiguous. Generic woody/spicy accords dropped.
- Odyssey Mandarin Sky Elixir stored as Eau de Parfum (house label), Elixir kept in the name.
- Pages with several SKUs exist for the same fragrance (e.g. Club de Nuit Woman x3, Milestone x3); dedupe before the next tranche.
- Bulk extraction by script inside the page was blocked by the browser tool's data filter, so I did not use it; pages were read one by one.
- Computed accords look fair.
