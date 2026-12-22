# Batch 60 - Amouage (house sweep)

**Counts:** 73 distinct fragrance products found on amouage.com (product sitemap with 108 entries, plus collection pages). 15 already in the catalogue (by file: Reflection Woman, Reflection Man, Interlude Man, Honour Woman, Epic Man, Lyric Man, Dia Woman, Gold Woman, Jubilation XXV Man, Jubilation 25 Woman, Guidance, Ashore, Crimson Rocks, Boundless, Beach Hut Man). New: 58 assignments, **54 files written (46 live, 8 draft), 4 skipped**. `validate-batch 60`: 0 errors.

**Sources:** one official source per perfume, `https://amouage.com/products/<slug>` (accessed 2026-12-21). The fetch tool served stored copies of the pages (dated 2026-12-01 to 12-22). robots.txt allows product pages and sitemaps; no bot blocks hit. Every page lists notes twice (a "Notes & Ingredients" section and a "Perfume Notes" section), sometimes with different wording; the first section is used, and differences are written in each file's review_notes.

**Skipped by type (not assigned):** gift sets, sampler sets, 2 ml samples (2 sample pages), hand cream, body lotion, bath and shower gels, hair perfumes, a "Placeholder Decision 2ml" listing.

**Live (46):** Lyric Woman, Epic Woman, Honour Man, Interlude Black Iris Man, Overture Man, Overture Woman, Material, Honour 43 Woman, Epic 56 Woman, Opus V, VII, XII, XIII, XIV, XVI, Dia Man, Memoir Man, Memoir Woman, Journey Man, Journey Woman, Portrayal Woman, Enclave, Imitation Woman, Gold Man, Lineage, Purpose, Purpose 50, Dia 40 Woman, Jubilation 40 Man, Love Tuberose, Lilac Love, Blossom Love, Love Delight, Guidance 46, Lustre, Reasons, Outlands, Existence, Decision, Elsewhere, Reflection 45 Man, Interlude 53 Man, Sequence, Line 618, Remain, Meander.

**Drafts (8, only 2-3 house-named notes):** the Attars Rose Aqor, Santal Sohar (2: "Basil-Rose" not recorded), Vanilla Barka, Oud Ulya, Luban Al Akhdar, Leather Sadah, Tonka Misfah, Suede Ibri. Each has one note per layer; per D-011 they are unlayered and the pyramid is in review_notes.

**Skipped (skipped.csv):**
- Opus XV King Blue: title says "Extrait de Parfum", category line says "EDP".
- Decision 42, Overture 41, Love Hibiscus: page gives only a percentage, no clear product-type label (Overture 41 and Decision 42 mention "Eau de Parfum" only in descriptive text while sitting among the Exceptional Extraits).
- Not assigned: Sunshine Woman turned up in search only at a legacy URL (`/fragrance/sunshine-woman.html`) that would not load and is not in the current sitemap (D-019). No page was found for Fate, Bracken, Beach Hut Woman, Interlude Woman (already in catalogue but absent from the sitemap), or other past lines.

**Concentrations:** pages say "EDP", "Extrait" (the house's "Exceptional Extrait" line, stored as Extrait; ids end `-extrait`), "30% Essence De Parfum" (Essences line, stored as Essence de Parfum, D-025), or "Attar".

**Notes added to vocabulary (8):** schinus molle, fenugreek, ambrarome, suederal, geraniol, amyris, broom, amaretto. Mapped to existing notes: orris to iris, frankincense/olibanum to olibanum, agarwood to oud, pimento berry to allspice, Chantilly cream to whipped cream, cappuccino to coffee, Madonna lily to lily, rhum to rum, anise to aniseed, bigarade to bitter orange, cyclamen aldehydes to cyclamen, Cistus-Labdanum to labdanum, Pink Bay/Peppercorn to pink pepper.

**Perfumers/years:** perfumers are taken from the house page where it names one (not for Epic Woman, Epic 56, Oud Ulya, whose pages do not clearly tie a perfumer to the product). Launch years are all not_verified (the house pages give none; no press searched).

**Doubts for a reviewer:**
- Almost every page shows "Variant sold out or unavailable" (some US pages say "not available online in the US"); the pages stay in the sitemap and are not marked discontinued, so D-019 is treated as met. Please confirm that is the intent.
- Perfumer names come from a fetch tool's reading of each page's "perfumer" section; worth a spot check (Opus XIII/XIV Zarokian, Lilac Love/Blossom Love two perfumers).
- Layer conflicts between the page's two note sections: Portrayal Woman (written unlayered with all six named notes), Memoir Woman (tuberose added from the second section in place of the generic "white blossoms"), Epic Woman ("Pink Bay" recorded as pink pepper because the second section says Pink Pepper), Overture Woman (apple vs pear), Opus XIV (clove only in the second section, left out), Interlude Black Iris (base differs).
- Not recorded as generic or trade names: Saffiano, Mystikal, Prunol, Black Ink Accord, Animalic accord, Dry Wood Accord, Ambery Woods, "Wood", "Infusion Patina: sandalwood and oakwood" (Essences line).
- Interlude 53 is called "Extrait de Parfum" in one spot and tagged "Extrait"; stored as Extrait.
- Essences, Extraits and the Library Opus pages are one US-site copy; other regional pages were not compared.
- Computed accords look reasonable; Journey Man shows citrus and smoky up front (bergamot, neroli, bitter orange top plus incense), Existence and Rose Aqor show "smoky" from frankincense only. Opus V Woods Symphony shows no smoky (civet and agarwood only).
