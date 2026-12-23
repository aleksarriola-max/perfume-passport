# Batch 161 - Al Rehab sprays (house sweep, continuation of batch 140)

**Counts:** 85 files written: **78 live, 7 draft**, 217 skipped lines. validate-batch 161: 0 errors. No passport duplicates anything in catalogue/perfumes.

**Source:** alrehab.com (official), one product page per perfume, 305 pages from the 'Perfume spray' category (4 listing pages). robots.txt respected (only /product/ and /product-category/ pages; no search, wp-json or cart). No block, 429 or captcha met. Pages were fetched one at a time with a 2.5 s pause from my own browser tab (closed at the end).

**Concentration:** the category 'Perfume spray' is read as **Perfume** (owner ruling, D-017); ids are `al-rehab-<name>-perfume`. Exception: ALSAFEER, whose own page text says "Eau de Parfum" (house label), is `al-rehab-alsafeer-eau-de-parfum`. Same names as the 8 existing oil passports (Almassa Alhamra, Royal Blue, Limonar, Shajarat Al Oud, Avenue, Choco Musk Marshmallow, Royal Men, Tobacco Signature) are separate passports per D-020; only the first five exist as sprays with notes.

**What the pages give:** about 85 spray pages have a labelled "Aromatic notes" tab (Top / Middle / Base notes). Batch 140 did not see this tab. These are stored as `basis: published` when they name 4+ materials (77 files). 8 more perfumes have no tab but their description names materials (stored unlayered): Mutheer (6 notes, live), Imperial Oud, Overdose (3 notes), Choco Musk, Glowing Night, Vanilla Coffee, Florida, Black Horse (2 notes each) = 7 drafts. 217 skipped: generic description (fewer than 2 named materials), a few non-spray or duplicate pages (see skipped.csv).

**Drafts (live false, fewer than 4 notes):** Choco Musk, Glowing Night, Imperial Oud, Vanilla Coffee, Florida, Black Horse, Overdose.

**Notes added (3):** sea breeze, limewood, dihydromyrcenol. Everything else mapped to existing notes (e.g. cassis to blackcurrant, cedrat to citron, orris to iris, agarwood to oud, muguet to lily of the valley, Ambrox Super to ambroxan, gurjum to gurjum balsam, Dry Woods kept as the existing note `dry woods`). Generic words dropped: floral/florals, flowers, white flowers, woody notes, fruity, powdery notes, spices, tropical fruits, gourmand accord, fougere, resins, green note, moroccan (a split-off word of "Moroccan Jasmine").

**Duplicate pages (one passport per name, first/cleaner used):** Choco Musk Marshmallow (-2, -3), Choco Musk Pistachio (pistachhio typo page), Sultan (-8, -3; notes identical). Skipped as non-spray: Pink Lady, Royal Blue (-2 and the other oil pages), Almassa Alhamra oil page, Soft (not in the spray category). No changed ids.

**Doubts for a reviewer:**
- Several pages have identical copied pyramids under different names (Miss You and Rooh Hayati; Royal Blue spray and oil; Taj Al Ameer vs Ameer). Stored as the pages say.
- Messy layouts where a line wrap splits a layer, read as "same layer": Taj Al Ameer, Sabaya (no middle layer), Sweet Oud, Taj Al Wazeer, Arooq Al Oud (generic words fresh/spicy/floral dropped). Check these against the live page.
- Typos read as: "eliotropem" = heliotrope (Caramello), "BPISTACHIO" = pistachio (Raw'a), "Reseda Rose" = note `reseda` (display Reseda Rose; Rasha), "Mandarin Lemon" = mandarin (Royal Blue), "Musky" in a notes list = musk (several).
- Almaqam Oud lists rose and saffron under Base and oud wood under Top, as the page does.
- Mutheer: the description's order is clear but its last stage is not called base, so it is unlayered.
- Prose-only drafts take materials from marketing sentences ("French vanilla", "almond candy"); only named materials kept.
- Screening of the 220 pages without a notes tab used a keyword list plus reading; a few with named notes could have been missed.
- Launch years and perfumers not_verified everywhere (not on pages; no press searched). Accessed date 2026-12-23.
- Editorial family/season/occasion/tags were set by a simple rule from the house's "Fragrance Family" line; curator draft only.
- Page text on one page contained stray "[cite: 1]" markers (Shorouq); ignored.
- Computed accords look plausible in the validator output; Choco Musk Marshmallow computes sweet, citrus, amber (lemon and coconut named, no vanilla weight in the top) and may deserve a look.
