# Batch 59 - Creed (house sweep)

**Counts:** 43 fragrances on the house's own UK site (creedfragrances.co.uk, "Fragrance (43)" filter of /collections/all-fragrances, read through ?page=1-3, plus the men's and women's collections) plus Spice and Wood found by search = 44 distinct products. 12 already in the catalogue (Aventus, Absolu Aventus, Silver Mountain Water, Green Irish Tweed, Millésime Impérial, Royal Oud, Himalaya, Viking, Erolfa, Fleurissimo, Carmina, Love in White; by file). 32 assignments: **31 files written (31 live, 0 draft), 1 skipped**. validate-batch 59: 0 errors.

**Sources:** one official source per perfume, its product page on creedfragrances.co.uk. Nothing else was used, so launch year and perfumer are not_verified everywhere (the pages give neither; no press searched). No blocks hit; robots.txt respected (no sort/filter URLs, no products.json). The creedfragrance.com (EU/US) site was read for the nav and for Spice and Wood only. Fetches were served from stored copies dated Nov-Dec 2026, and no page states stock status clearly (every page shows "Add to Cart", "Email when available" and "Max limit reached" together), so "current" means "still listed".

**Written (31, all Eau de Parfum, all live, layers published head/heart/base):** Aventus For Her, Aventus Cologne, Iris Debonair, Wild Vetiver, Oud Zarian, Queen of Silk, Eladaria, Centaurus, Royal Princess Oud, Royal Mayfair, Original Vetiver, Wind Flowers, Delphinus, Fragaria, Original Santal, Millésime 1849, Spring Flower, Viking Cologne, Virgin Island Water, Tabarome Millésime, Acqua Fiorentina, Love in Black, Bois du Portugal, Néroli Sauvage, Royal Water, Love in White For Summer, White Flowers, White Amber, Jardin d'Amalfi, Pure White Cologne, Sublime Vanille.

**Skipped (skipped.csv):** Spice and Wood. creedfragrances.co.uk/products/spice-wood only returns the collection grid and it is not in the UK fragrance list. The creedfragrance.com page (Les Royales Exclusives) is Out of stock / Sold out and shows only an ingredient list, no notes. D-019 and the 4-note rule are not met.

**Not assigned (by design):** 14 gift sets, 8 atomiser refill sets (Aventus, Aventus Cologne, Aventus For Her, Carmina, Queen of Silk, Love in White, Spring Flower, Wind Flowers), 3 travel/discovery sets (3 and 5 x 10ml), sample sets (Amber Inspiration, Women's Inspiration), 2 leather sample wallets, grooming/bath & body sets, Aventus Traveller. No candles, body care or minis were sold as separate fragrances.

**Notes added to vocabulary:** none (notes.yaml is a comment only). Mapped to existing notes: Timur Berry/Pepper to timut pepper, Frankincense to olibanum, Agarwood to oud, Liquorice Root to licorice, Jamaican Pepper to allspice, Pink Berries to pink pepper, Orris/Orris Butter/Tuscan Iris/French Iris Pallida to iris, Tolu Balm to tolu balsam, Redcurrant to red currant, Juniper Berries to juniper, Laurel to bay, White Musk(s) to musk, Cedarwood variants to cedar, Coconut Milk to coconut, Sweet Orange to orange, Petit Grain Bigarade to petitgrain, Rice Notes to rice, Hay Notes to hay, Leather Accord to leather. "Accord" suffixes went into display.

**Excluded as generic (recorded in each file's review_notes):** Spice Accord, Aromatic Essence, Spices, Green Notes, Fruity Accord, Solar Notes, Powdery Notes, Leathery Notes, Tropical Fruits, White Flowers, Salty Marine Accord.

**Changed id/concentration:** none. All assignments are Eau de Parfum with the id suffix -edp.

**Doubts for a reviewer:**
- Aventus Cologne and Viking Cologne: the listing image alt text says "Cologne", but the line under the product title on the page says Eau de Parfum; I used Eau de Parfum. The same goes for Pure White Cologne. Aventus itself (existing passport) is also called "Cologne" in a UK grid alt text; not re-checked.
- Duplicate-layer merges: Millésime 1849 lists Turkish Rose and Bulgarian Rose in the heart; merged into one rose entry with both names in display. Iris Debonair's "Bergamot & Absinthe" was split into two notes. Wind Flowers has jasmine (head) and jasmine sambac (heart) as separate notes, orange blossom in head and base.
- Pure White Cologne: the fetch tool split "Petit Grain, Bigarade"; read as Petit Grain Bigarade.
- "Timur Berry" (Wild Vetiver) mapped to timut pepper, and "Laurel" to bay: judgement calls.
- Spice and Wood is skipped, but it may be in the house's range through the EU site; reconsider if a current page with notes turns up.
- The pages show inconsistent meta prices (not recorded; no prices used). Fragaria is labelled Limited Edition.
- Computed accords: Aventus For Her and Aventus Cologne show "smoky" (birch), as the existing Aventus does. Iris Debonair shows no floral/powdery despite iris (iris maps to a non-floral accord in the vocabulary; not changed). Royal Princess Oud shows leathery from oud. Nothing else looked clearly wrong.
- Launch years and perfumers could be added from press later; none were searched.
