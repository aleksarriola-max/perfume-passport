# Batch 186 - Ahmed Al Maghribi (house sweep)

**Counts:** 35 new files, 35 live, 0 draft, 20 skipped (logged). validate-batch 186: 0 errors.

**Source:** the house's official shop, ae.ahmedalmaghribi.com (www.ahmedalmaghribi.com redirects there). robots.txt: no Claude/anthropic block and no AI or text-and-data-mining reservation (it blocks only Amazon's product-discovery bot and allows everything else); read before anything else. Product URLs come from the site's own sitemap (/en/sitemap.xml, dated 2025) plus the homepage. Each page was read one at a time with 4 s pauses (same-origin requests from my own Chrome tab); no 429, CAPTCHA or block seen. Concentration comes from the page's "Fragrance Type" field; notes and layers from its Top/Heart/Base Notes.

**Done:** 35 perfumes (EDP 24, Extrait de Parfum 10 [page label "Extrait de Parfum / Parfum", first label used], EDT 1: Awfa). Every one has a published pyramid, verified concentration and the bottle block (except Shay Jadeed and Dulook, see below). New note: candied fruits (Laathani).

**Skipped (20, in skipped.csv):**
- Tanuf, Hirfah, Bombay Oud: Fragrance Type "Other", no concentration stated.
- 5 Dehn Al Oud items (3 ml dabber oils): type "Dehn al Oud", not in lists.yaml. Kalakasi and Ajdaad pages also lack usable notes.
- 12 Concentrated Oils (Ehyaa, Nehayah, Ghawi, Ghali, Kafa, Wesaf, Qeyafah, Firdaus, Hayyin, Kiswah, Rawdha oil, Bidun Esam oil): type "Concentrated Oil", not in lists.yaml. If Aleks wants them, add "Concentrated Oil" to the list (D-020 style) and they can be added from the same pages.
- Not perfumes, left out: gift sets, bakhoor, Oud Ma'attar, air fresheners, hair mist, body gel.

**Not on the site any more:** 27 sitemap URLs (e.g. Thaqaf, Abaan, Saadaik, Sage, Cherry, Supreme, Silk Oud, Shy, Pearl Oud, Gardenia, Zuraique, Oud Afghano ...) return a generic "Buy Best Perfumes Online" page with no product, in either category path. Treated as no longer sold; not written. Kaaf and Dulook sit under occidental-fragrance (Kaaf's sitemap path is wrong).

**Doubts for a reviewer:**
- Out of stock on 2026-12-23 but page live: Bin Shaikh, Anab, Bin Ameer, Kaaf. Kept live (like French Avenue's sold-out page); flagged in review_notes.
- Completeness: the shop's category listing is rendered by script, so I could not list it. The sitemap may miss newer products (Dulook was not in it; found via the homepage). The K-Series page is a campaign page, not a product.
- Generic or unclear materials dropped: fresh notes, powdery/woody/aromatic accords, citrus(es), white flowers, tropical/mixed exotic fruits, fruity, rose resins, bakhoor accords, ambral, animalic nuance, boozy nuance, sea accord. Mapped: agarwood and "Kinam/Thai/Indian/Cambodian oud" to oud, white musk and musk accord to musk, orris to iris, amber resins/amber bean to amber, cedarwood to cedar, Marine Salt to sea salt, Sea Notes to marine, litchi to lychee, cacao to cocoa. Duplicates inside one layer collapsed (e.g. rose, oud, oakmoss).
- Oud Classic, Little Hearts pages prefix each layer with a label ("Lively and Indulgent:") and Ignite Rose is in capitals; text normalised, no content added.
- Shay Jadeed's page photo is the same file as Malyoon's, so no bottle for it. Dulook has no bottle (photo not checked).
- Bottles are approximate, from the official product photos viewed as a contact sheet; opaque set where the juice is not visible.
- Launch year, perfumer, longevity and sillage: not stated as facts on pages in usable form, so not_verified or not_reported. Editorial fields are a curator draft.
- Country of the house set to United Arab Emirates from the site (ae domain, Dubai boutique wording); no separate source recorded.
- Browser: used my own tab, closed at the end. Pages contained no text addressed to AI agents.
