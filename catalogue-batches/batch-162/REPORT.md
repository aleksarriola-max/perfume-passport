# Batch 162 - Al Rehab OILS recheck (continuation of batches 140 and 161)

**Counts:** 30 files written: **27 live, 3 draft**, 11 skipped lines (some cover groups). validate-batch 162: 0 errors. No id duplicates anything in catalogue/perfumes.

**Source:** alrehab.com (official), Aromatic oils category: listing page 1 (100 products) and page 2 (97 products) = 197 oil pages, each product page read once (own browser tab, closed at the end; ~2.5 s pause between pages; robots.txt respected: only /product/ and /product-category/ pages; no search, wp-json or cart; no block, 429 or captcha). Batch 140 only saw the first 100.
**Finding:** 35 oil pages have a labelled "Aromatic notes" tab (Top / Middle / Base); batch 140 never read it. 30 of them become new passports (concentration Perfume Oil, ids `al-rehab-<name>-perfume-oil`, layers `published`), 6 are existing batch-140 oils. Same names as batch-161 sprays (Alhayah Helwa, Almaqam Oud, Dhikra, Sabaya, Ameer and others) are separate passports per D-020.

**Drafts (live false):** Al Sharquiah (3 notes: vanilla, rose, musk), Sultana (same text, 3 notes), Alrehab Saffron (2 notes, from description prose: saffron, sandalwood; its text says "Perfume Oil"). For the first two the page pyramid has fewer than 4 notes, so one unlayered list (D-011).

**Notes added (2):** hoya (floral/base), maltol (gourmand/base, sweet). Everything else maps to existing notes (olibanium to olibanum, rose essence and Rosa to rose, amber crystal to amber, marine accord and sea notes to marine, guaiacwood to guaiac wood, reseda rose to reseda, bitter almond and almond candy to almond, tonka beans to tonka bean). Generic words dropped: fresh, spicy, floral, woody notes, floral notes, ambery, balsamic, flowery, fruity, citrus, tropical fruits, red fruits, white flowers, gourmand accord, green note. Also dropped as unclear: Cashmere Flower, Classic Buds, Piment.

**Existing batch-140 oils rechecked (no files edited):**
- Almassa Alhamra: tab (T Blackcurrant, Almond, Tropical Fruits, Lemon, Bergamot / M Peony, Magnolia, Frangipani, Jasmine, Orange Blossom / B Milk, Tonka Bean, Vanilla, Patchouli, Ambroxan, Praline). The 140 passport lacks lemon, bergamot, peony, frangipani, orange blossom, tonka bean, patchouli, ambroxan and is `house_prose`; it should become `published` with the full list.
- Choco Musk Marshmallow: tab T Lemon, Toffee, Coconut / M Chocolate / B Vanilla. 140 has only chocolate and vanilla (draft); the tab gives 5 notes, so it would become live.
- Avenue: 140 used the 3 ml page (mandarin, lemon, orange, draft). The 6 ml Avenue oil page has a tab: T Bergamot, Pepper / M Patchouli, White Flowers Bouquet / B Musk, Amber (5 notes with white flowers dropped = bergamot, pepper, patchouli, musk, amber). Two different pages, two different note sets under one name; reviewer to choose.
- Limonar, Royal Blue, Shajarat Al Oud: tab identical to the 140 passport (no change).
- Tobacco Signature, Royal Men: no notes tab on the page (only description); 140 data stands.

**Skipped:** about 130 oil pages with no notes tab and fewer than 2 named materials; duplicate pages of a name (the page with the tab was used); four marketing-prose oils with two materials (Sandal Rose, Rahaf, Musk Al Sheikh, Ameer 3 ml) because their text calls them fragrance oil or essential oil. See skipped.csv.

**Doubts for a reviewer:**
- Concentration Perfume Oil for products the house calls aromatic oil, essential oil or fragrance oil (same doubt as batch 140).
- Secret Man: "Sea Notes" read as marine (display kept); Sultan Al Oud and Sultan, Al Sharquiah and Sultana pages repeat the same text under near names (Al Sharquiah/Sultana identical).
- Soft, Anwar list a note in two layers (musk; honeysuckle and plum), as the page does.
- Arooq Al Oud: layers split on "&" in the page ("Fresh, Rose & Spicy"); only rose kept in top, generic words dropped. Almaqam Oud lists rose and saffron under Base and oud wood under Top, as the page does. Ghala Al Bahrain lists violet and maltol in the base, as the page does.
- "Hoya" (Taiba) read as the wax-flower note; "Piment" (Shadha) dropped as ambiguous.
- Several near-identical oil pages share a name (Sabaya x4, Aseel x4, Saat Safa x3, Taiba/Jiwar): only the page with the tab is used; Taiba is the `taiba` page (the "jiwar-6-ml" page is titled Taiba but has no tab).
- The category's second listing page has no products in raw HTML (loaded by script); its 97 products were read from the rendered page. Some oil pages found only there (Choco Musk, Nebras, Daimond, Golden Sand) have no tab.
- Launch years and perfumers not_verified everywhere. Accessed date 2026-12-23. Editorial values by a simple rule from the house's family line; curator draft only.
- Computed accords look plausible; Sultan Al Oud and Rawdat Taibah (leathery from leather/saffron) may deserve a glance.
- Process: the shared Chrome tab was navigated to another site by another session once; I opened my own tab and closed it at the end.
