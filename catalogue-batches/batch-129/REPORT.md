# Batch 129 - Memo Paris (house sweep)

**Counts:** 44 candidates found on the house's US site (us.memoparis.com; product list read from the site's own product feed, each page opened). 3 already in the catalogue (African Leather, Inlé, Marfa) and not repeated. **39 new files written: 39 live, 0 draft, 5 skipped.** validate-batch 129: 0 errors.

**Source:** one official US product page per perfume (kind official). The pages label Top, Heart and Base, so notes are `published` layers. Perfumer comes from the same page ("Perfumer - ..."). Launch years are not on the pages and no press was searched, so launch_year is not_verified everywhere. No prices recorded.

**Skipped (skipped.csv):**
- Madurai Hair Perfume, Odéon Hair Perfume: label "Hair perfume" is not in lists.yaml.
- Moon Fever, Shams Oud: only 1.5ml sample listings; the full-size page address redirects to a collection page, so no current page (D-019).
- Essences Filages: eight single-ingredient layering essences on one page, one note each (same reasoning as O-001).
Also not added: gift sets, duets, discovery sets, candles, soaps, body products, travel cases, Wild Scarf (a silk scarf).

**Notes added to vocabulary:** red tea (Winter Palace). Everything else maps to existing notes. No perfume oils exist at this house.

**Mappings to check:** orris to iris; oakwood to oak; guaiacwood to guaiac wood; agarwood and "floral oud" to oud (display keeps wording); "aquatic nuance" to marine; "cassis celeste" to blackcurrant (display kept); "cistus labdanum absolute" to labdanum; "marine/spicy/green/white leather" and "suede leather" to leather/suede with display; "marshmallow/salty/creamy musk" to musk with display; "light rain" to rain; "cypriol heart" to cypriol (the house's wording in Indian Leather and Argentina).
Generic words left out: "green notes" (Tamarindo), "aromatic accord" (Kedu).
Same-layer duplicates merged into one rose entry with both wordings: Odéon, Odéon X Jean Jullien (rose absolute + candied rose), Portobello Road (rose essence + rose absolute).

**Doubts for a reviewer:**
- Artist editions (Cap Camarat X Olimpia Zagnoli, Darling Point X Thomas Lélu, Odéon X Jean Jullien) have their own product pages with identical notes to the standard version. Added as their own passports (name differs); delete if you treat them as one perfume.
- Iberian Leather: page names an artist but no perfumer, so perfumer is not_verified.
- Red tea is mapped aromatic + sweet as a guess about how it smells; the house gives no detail.
- Indian Leather top has one note and Cappadocia top has one (cypriol, saffron) as the house lists them; still 4+ notes overall, layered as published.
- Existing African Leather, Inlé, Marfa files were not touched.
- `aquatic` is defined in batch 77's notes.yaml but not in the main file; this batch avoids it (uses `marine`).
- Accords look fair; Odéon Sunset computes only four accords. Browser: pages loaded normally in Chrome; no captcha or block met.
