# Batch 120 - Floris London (house sweep)

**Counts:** 30 new files, 30 live, 0 draft, 7 skipped (Ledger Series, no concentration on page). validate-batch 120: 0 errors.

**Sources:** one official product page per perfume on us.florislondon.com (floris.com redirects there), read in Chrome. Product list taken from the house's /collections/all and /collections/fragrance pages. The house labels top/middle/base notes, so notes are `published` layers. No prices recorded.
Already in the catalogue, not rewritten: No. 89 EDT, Santal EDT, Santal Intense EDP.
Not added: gift sets, sample sets, bath/body, grooming, candles, diffusers, bespoke, catalogue.

**Skipped (7):** Islay, Edwardian Bouquet, Red Rose, Sandalwood, Malmaison Encore, Vetiver, Soulle Ámbar (all Ledger Series). Their own pages show notes but no concentration; only Rose Geranium and Stephanotis are labelled "Limited Edition Eau de Parfum" (on their own limited-edition pages), and those two are added. Not in assignments (ids invented for the log).

**Notes added:** camphor, citronella, citrus blossom, dianthus, lime blossom, oat. Mapped to existing: orris to iris, cedarwood to cedar, green grass to cut grass, frankincense to olibanum (as existing Floris passports), cassis to blackcurrant, armoise to artemisia, lentisque not used, aquatic dew accord to aquatic, oak wood to oak, fennel seed to fennel, cacao to cocoa, red rose/rose absolute to rose.
Generic words dropped (not notes): citrus, green, herbal, woody, spice, powdery notes, aromatic notes, balsamic, woody amber.

**Doubts:**
- Launch years and perfumers are not_verified everywhere (not on the pages; no press searched).
- Cherry Blossom EDP, Cherry Blossom Intense and Cherry Blossom Hair Mist show identical note lists on the house pages.
- Hair Mist concentration follows the house's product name (lists.yaml has Hair Mist).
- Ledger Series skips: a reviewer may accept "Limited Edition Eau de Parfum" for all of them if Floris confirms.
- Dianthus (Wilde) kept as its own note rather than assumed to be carnation. Armoise read as artemisia (interpretation).
- Frankincense stored as olibanum (display Frankincense) for consistency with existing Floris files; both notes exist in the vocabulary.
- Names: "Stephanotis" and "Rose Geranium" are the EDP limited editions.
- Computed accords look fair. Platinum 22 computes sweet/powdery first; plausible given oat, orris, tonka, cacao.
- Accessed date 2026-12-22 (today), not the brief's 2026-12-12, as in batch 77.
- Robots.txt on the site carried text addressed to AI agents; ignored. A scripted same-site fetch of products.json was refused by auto mode and not retried; pages were read via normal navigation and DOM text.
