# Batch 185 - Al Wataniah (house sweep)

**Counts:** 84 perfume files (80 live, 4 draft), 2 skipped. validate-batch 185: 0 errors.

**Source:** official shop https://www.alwataniah.com (Shopify; page titles "Al Wataniah Perfumes | Premium Arabian Perfumes"). robots.txt contains only `User-agent: OAI-SearchBot / Allow: /`; no disallow for Claude/anthropic and no AI or text-and-data-mining reservation, so I proceeded. The domain was found by direct guess (search returned only retailers, never used as a source). All 124 listing items on /collections/all (4 pages) were seen; every fragrance product page was read one at a time in my own tab. Each page states Type (Eau de Parfum) and labelled top/middle/base notes, so layers are `published`.

**Left out as not fragrances:** air fresheners (10), body mists 90 ml (4) and perfumed body mists 250 ml (about 25), the Sabah Al Ward 3x30 ml gift set. "Launching soon" names on the home page (Onyx, Everest, The Crest, Kayaan Extrait, etc.) are not on sale and were not added.

**Skipped (skipped.csv):** Hala and Watani Intense Gold: the page lists only generic accords (e.g. "Fresh Floral Accords", "Floral, Woody"), no named materials.

**Drafts (live: false, under 4 named notes):** Ameerati (page lists only generic descriptors; only musk named), Marjaan, Royal Oak II, Watani Purple.

**Doubts for a reviewer:**
- Sold out when read (still listed on the site): Ain Emarat, Ain Emarat Extrait, Al Daiem Elixir, Alya, Anwan, Castilla, Kayaan Gold, Kayaan Midnight, Royal Oak I. Kept as passports and flagged in review_notes. Sold-out status for items on collection pages 2-4 was not checked. Drop them if "sold out" should count as not on sale.
- Ain Emarat Extrait: named Extrait but its Type field says Eau de Parfum; page field used.
- "Oakmass" (Sabah Al Ward Sugar, Thahaani, Kayaan Gold) is probably oakmoss; not mapped, left out.
- Choco Truffle lists identical notes under top and heart, so it is unlayered.
- Generic descriptors dropped (citrus, floral, fresh, fresh spicy, green, woody, powdery, gourmand, tropical, fruity candy, animalic, yellow, etc.), also zest, liquor, mocha, dry fruits, resins, water flowers, african orange flower (not mapped).
- Mapped: Lavendar to lavender, Lavadin to lavandin, Mandarin Orange to mandarin, Cassis and Black Currant to blackcurrant, Litchi to lychee, Orris and Tuscan Iris to iris, Baies Rose and Pink Peppercorn to pink pepper, Cedar Wood to cedar, Casablanca Lily to lily, Agarwood (Oud) Floral to oud, Bourbon/Madagascar/Black Vanilla Husk to vanilla, Blue Lotus to lotus, Dark Chocolate to chocolate, Cloves to clove, Caravay to caraway, Pitosporum to pittosporum, Red Berries to berries, Aromatic Tea to tea, Cherry Peony to peony, Ozonic Note to ozone. Page spellings kept as `display`. No new notes were needed (notes.yaml empty).
- House country left unset (the site states UAE delivery and prices; "Saudi Arabian" came from the brief only).
- Launch year and perfumer not stated on pages: not_verified. Editorial family/seasons/occasions/tags are a heuristic curator draft.
- Bottle block NOT added to any file: bottles were not examined from the photos (volume of pages); a follow-up pass can add them.
- No CAPTCHA, 429 or block seen. Prices were seen but not stored.
