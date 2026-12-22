# Batch 53 - Dolce&Gabbana (house sweep)

**Counts:** 59 distinct current perfumes (name + concentration) found on dolcegabbana.com. 5 were already in the catalogue (The One EDP, The One for Men EDP, Light Blue EDT, K EDP, Light Blue Pour Homme EDT; not re-checked). 54 assignments: **35 files written (5 live, 30 draft), 19 skipped**.
Catalogue also holds Light Blue Eau Intense and Light Blue Pour Homme EDP Intense; I did not see them on any current listing (UK/US/AD/CY), so I left them untouched.

**Sources:** the house's own site only: UK (en-gb), US (en-us), plus category pages of en-ca, en-au, en-ae, en-ad, en-cy. Listings are paginated ("24 of 67 products") and I could only read the first 24 per page, so I walked the sub-collection pages (Light Blue, The One, Dolce, Q, Devotion, Velvet, K, Pour Homme, Highlights) instead. The shell cannot reach the site (proxy 403) and I did not try to get around it. en-jp redirected off-site and was not read.

**Live (5):** Velvet Zafferano, Velvet Amber Sage, Velvet Tender Oud, Velvet Desert Oud, Dolce Shine (all Eau de Parfum).

**Drafts (30, 1-3 notes each):** the house names few materials on most pages. Written as drafts: Velvet Crystal Smoke, Infusion, Passion Oud, Blue Musk, Black Patchouli, Desire, Exotic Leather, Amber Sun (1 note), Mughetto (2), Honey Santal; The One Gold EDPI; The Only One EDP and EDPI; Devotion EDPI; Dolce EDP; Dolce Blue Jasmine EDP; Dolce Violet EDT; Dolce Lily EDT; Dolce Rose EDT; L'Imperatrice EDT (2); Q EDP (2) and EDPI; The One for Men EDT and Gold EDPI; Light Blue Pour Homme EDP (1); Light Blue Capri In Love EDP; Light Blue Capri In Love Pour Homme EDP; K EDPI (2) and EDT; Intenso EDP (2).

**Skipped (skipped.csv, 19):** 18 perfumes whose house page names no material at all (only family headings such as "ambery floral notes"): The One Elixir, The One EDPI, Your Devotion EDPI, My Devotion EDPI, Devotion EDP (same as batch 22), Light Blue EDP, Dolce Magnolia EDP, Q Parfum, Q Elixir, The One for Men Elixir and Parfum, Devotion for Men EDP and Parfum, K Elixir and Parfum, Pour Homme EDT (only "citrus, fresh herbs, spices, smoky woods"), DGVIB3 EDP, Velvet Amber Skin. Plus Fefé: the house page calls it an alcohol-free fragrance mist (ylang, musk, sandalwood), no perfume concentration; "Fragrance Mist" is in lists.yaml only because of Victoria's Secret, so I left it for Aleks to decide.
**Not assigned at all:** gift sets/duos/trios, refills (Light Blue EDT, Q EDP, Devotion EDP), perfume gels (Dolce EDP, Dolce Violet EDT, Dolce Blue Jasmine EDP, Light Blue Alcohol Free), Velvet hair mists, candles, travel/discovery sets, K beard oil, The Bambola Look, Velvet Collection set. Light Blue Summer Vibes EDT: its old URL now shows the Capri In Love page, so it is not current.

**Concentrations:** the house's own label from the product title (Eau de Parfum, Eau de Toilette, Eau de Parfum Intense, Parfum). Elixir products show no label on the page beyond the name, so they were skipped anyway. Ids use the existing convention (`-eau-de-parfum-intense`, `-edp`, `-edt`). Names: "K" and "Q" (house title "K by Dolce&Gabbana"), matching the existing K passport.

**Notes added to vocabulary (notes.yaml):** `jasmine tea` (green, top; green + floral) and `longoza` (floral, heart; floral only) for Light Blue Capri In Love EDP. Reused with display variants: tobacco ("Tobacco Leaf"), cedar ("Cedarwood"), olibanum ("Frankincense"), blackcurrant ("Cassis"), chili ("Spicy Chili Pepper"), apple ("Green Apple"), cherry ("Dark Cherry"), cypress ("Seawater Cypress"), fig ("Capri Green Fig"), rose ("Damask Rose"; the house's damask rose and rose centifolia are one note).

**Years and perfumers:** all `not_verified`. No house page gives them and I did not run press checks for 35 flankers. Several have an obvious original (Light Blue 2001, K 2019, The One 2006, Dolce 2014) that a second pass could fill (rule 9).

**Doubts for a reviewer:**
- Page text comes through a summarising fetch tool, not raw HTML. Note lists were re-read with verbatim quotes for the five live ones; the drafts rest on one read each.
- Velvet Amber Sage: house text puts praline and cinnamon bark in the heart and tonka and cedarwood in the base, but has no top and does not place sage or amber, so I kept it unlayered.
- Velvet Black Patchouli: the UK page showed no price or availability and the US page could not be read; it is listed on the UK Velvet collection page.
- Dolce Rose EDT: UK page shows "Notify me", US page shows Add to Cart. Kept as a draft; red currant seen only on the UK page.
- Possible gaps: items behind "Load more" (UK Velvet collection shows 24 of 32, US 24 of 31) could include Velvet products I never saw; the 19 category pages I read account for all products I could find.
- "Narghile accord" (Passion Oud) and "blondwood" (L'Imperatrice) were left out as non-materials; "mineral woods" and "dark woods" as generic.
- Computed accords: Velvet Tender Oud leads with leathery/powdery (suede, almond, oud) although the house leads with roses; Dolce Shine shows no musky because the text does not name musk. Left as computed.
- Longoza and jasmine tea mappings are my own judgement.
