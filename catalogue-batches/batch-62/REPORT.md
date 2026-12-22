# Batch 62 - Xerjoff (house sweep)

**Counts:** 170 distinct fragrance products (name + concentration) found on xerjoff.com. 5 already in the catalogue (Naxos, Erba Pura, Torino21, Casamorati Lira, Alexandria II; checked by file, not re-curated). New: 165 assignments, **136 files written (134 live, 2 draft), 29 skipped**. validate-batch 62: 0 errors.

**Source:** one official page per perfume, xerjoff.com/products/<slug>. The list came from the site's product sitemap (`sitemap_products_1.xml`, root locale) plus a check of the en-ae listing (237 products, same ones). robots.txt allows product pages; no bot blocks. The shell cannot reach xerjoff.com, so everything went through WebFetch, which serves stored copies dated Oct-Dec 2026. "Current" here means "page exists in the sitemap"; see doubts on stock.

**Sub-brands:** house key `xerjoff` for all. Casamorati products carry the prefix "Casamorati" in the name (like the existing Casamorati Lira, e.g. "Casamorati La Tosca"). Other lines (1861, Vibe, K Collection, Shooting Stars, Oud Stars, 17/17 Stone Label, Spotlight, Blends, Sketchbook, Coffee Break, Spray to Help, XJ Oud, Amphorae, Join the Club) get no prefix, as Naxos and Erba Pura have none; the line is recorded in review_notes. The UAE, Lisbon and Harrods exclusives are included because they have their own pages: "Exclusive One" to "Exclusive Seven Dubai" (names are the slug names; the pages title them One..Seven), Olissipo (Lisbon) and Emerald Star, Lunosa, Hermetic, Verde Accento, Casamorati Harrods (Harrods, slugs end in -harrods).

**Concentration:** every page's visible Type field says "Perfume" (Accento, Levar del Sole and Naxos re-checked: "Eau de Parfum" appears only in URLs, image names and meta text), so those are **Perfume** (D-017, same ruling as Alexandria II). Items typed "Attar & oil" (Amphorae, XJ Oud, Elixir) are **Attar**.

**Live (134):** all with house-labelled top/heart/base (basis published), notes verified from the house page, 4+ notes.

**Drafts (2, fewer than 4 notes):** Apollonia (iris, musk; "White Flowers" is generic), Allende (vanilla, magnolia, cocoa; vanilla appears in all three layers). Unlayered per D-011, pyramid in review_notes.

**Skipped (29, in skipped.csv):**
- No notes published, only an INCI list (15 Join the Club items plus 40 Noeuds): K' Bridge Club, Comandante!, Birdie, 40 Knots, 400, Don, Fatal Charme, Ascot Moon, More Than Words, Ivory Route, Shunkoin, Torino22, Torino23, Torino24, Torino25, 40 Noeuds (Join the Club pages say the notes are kept secret).
- Two fragrances on one page (Mixing Experience): Amber Star & Star Musk, Amber Gold & Rose Gold.
- Single-material oil: Kampuchea Noir (only Cambodian oud oil).
- Mini only: Emery (Shooting Stars) has only a 15 ml page.
- Bottle editions with the same house note list as a passport already written: Duran Duran NeoRio Green/Pink/Orange Flacon (Yellow Flacon page is the passport "Duran Duran NeoRio"), P.33 / P.18 / P.70 Blank Page Edition, Purple Accento Crystal Edition, Accento Overdose Pride Edition, Tony Iommi Deified Signed Edition.

**Not assigned at all:** gift sets, kits, discovery sets, advent calendar, candles (about 20), deodorant sprays, 15 ml travel sizes of existing items (Torino21/23/24/25 15 ml, Alexandria II travel), and five hair mists/sprays (Alexandria II, Lira, Bouquet Ideale, La Tosca, Gran Ballo; their Type is "Beauty", not a concentration; D-025 keeps hair perfumes out for now).

**Notes added to vocabulary (11):** acacia, brandy, diphylleia grayi, estragole, laurel leaf, lemon blossom, loganberry, mahonial, malt, ube, wine must. (amyris and maple syrup were mine too at first, but they have since reached the main vocabulary with other mappings, so I use theirs.)
Mapped to existing notes: Frankincense oil to olibanum, Nagarmotha/India cypriol to cypriol, Tagette to marigold, Salvia to sage, Palisander to rosewood, Pimento Berry to allspice, Bigarade to bitter orange, Cedrat to citron, Heliotropine to heliotrope, Liquorice to licorice, Gurjum to gurjun balsam, Muguet to lily of the valley, Balsam of Peru to peru balsam, Candied Fig to fig, Rose Geraniol to geranium, Milky Accord/Notes to milk, Moss Styrax to styrax, Incense Tobacco to tobacco. Same-layer duplicates were merged with both wordings in display.

**Left out as generic:** Aromatic/Fruity/Green/Herbal/Woody Notes, Fresh Exotic Spices, Floral Bouquet, Bouquet of White Flowers, White Flowers, Tropical Fruits, Dry Woods, Fruit Basket, Dried Fruit, Cashmere Notes, Marine Note, Green Accord, Liquor, Talcum, Candied Fruits, Red Fruits, Wild Berries, Shamama Accord. Also left out as ambiguous: Bourbon (Homme), Rose Santal, Tonkiphora Balsam, Fava, Orange Tarragone of Grasse, Muguet Peony. Each file's review_notes names what was dropped from it.

**Launch year / perfumer:** not_verified everywhere; the pages state neither, and no press search was done (about 136 products). Mefisto Gentiluomo's page says the original is from 1888 and Fiore d'Ulivo's says the late 1800s; not recorded as a launch year.

**Doubts for a reviewer:**
- **Stock:** nearly every page the tool returned shows "sold out" (both sizes), even older stable lines. This may be an artefact of the stored copies. I kept all of them because the pages exist in the sitemap (D-019 asks for a current page, not for stock); if Aleks wants only in-stock items, many passports could be dropped.
- **Concentration:** sold as "Perfume" by the house's Type field, but URLs say eau-de-parfum for most. Following D-017 and the Alexandria II precedent, ids end `-perfume`.
- Harrods and boutique exclusives (Lunosa, Emerald Star, Hermetic, Verde Accento, Casamorati Harrods, Exclusive One to Seven Dubai, Olissipo) are sold only at one boutique per their pages; kept because the pages exist on xerjoff.com.
- Attar items are tiny 15 ml oils; recorded as Attar. Elixir (K Collection) may be confused with the generic word; name left as the house's "Elixir".
- Names such as "Exclusive One Dubai" are built from the slug; the page title is just "One".
- P.13 Blank Page Edition is its own passport because its base list adds Balsam of Peru vs the Limited Edition; the P.18 and P.70 Blank Page lists matched their Limited Editions, hence skipped. P.33 Blank Page matched P.33.
- Some house lists look odd and were kept as printed where a real material: Allende has vanilla in all three layers (draft); Newcleus has rose petals in all layers; Accento Overdose lists Bulgarian rose, muguet and jasmine as base notes.
- Incense Tobacco (Luxor) became `tobacco` and could equally be incense plus tobacco.
- Editorial family/seasons/occasions/tags were assigned by a rule applied to the verified notes (not read perfume by perfume): treat as drafts for Aleks to overwrite.
- Computed accords: nothing looks plainly wrong; Aqua Regia and Allende lean sweet, Elle Anniversary shows no citrus (house top: bergamot is cited, but lychee/apple/red fruits dominate), Cruz del Sur II shows no citrus, which is correct (apple blossom, mango, pineapple).
