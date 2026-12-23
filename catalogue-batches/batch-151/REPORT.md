# Batch 151 - Molinard (Grasse), house sweep

**Counts:** 51 new files, 47 live, 4 draft, 2 skipped. validate-batch 151: 0 errors. No new house (molinard already in catalogue/houses.yaml).

**Source:** the house's own shop, molinard.com (Shopify; English path /en/products/..., page text is in French). Product list from the house sitemap (sitemap_products_1.xml). One page per fragrance, read one at a time in my own tab with a pause between reads; no block, 429 or CAPTCHA seen. Only pages and sitemap that robots.txt allows. Text addressed to AI agents in robots.txt was ignored. Tab closed at the end.

**Already in the catalogue, not duplicated:** molinard-habanita-edp (eau-de-parfum-habanita, also the 30 ml page and the Habanita roll-on page, which show the same pyramid).

**Not added (not separate fragrances):** the roll-on 7.5 ml pages and selector variants (same EDP, the format is a size), 1 ml/sample/echantillon pages, candles, soaps, room fragrances, creams, shower gels, kits, bags, coffrets that are only gift sets, refill-only accessories. The Acqua Lotus, Ambre Lumiere, Rose Emois and Secret Sucre pages are sold as "coffret 90 ml + roll-on" but are titled Eau de Parfum <name>; they are added as the EDP and cite the coffret page (no separate bottle page exists). Homme III EDT and Eau de Cologne France are cited from their 250 ml "Recharge" pages for the same reason.

**Drafts (4):**
- Vanille EDP: house names only vanilla and benzoin (2 distinct materials).
- Concreta Habanita, Concreta Iris, Concreta Tubereuse Vertigineuse (Solid Perfume, house calls them "parfum solide"): no labelled pyramid, only 3, 2 and 1 named materials. Concreta Fleur d'Oranger has 4 named materials and is live (unlayered).

**Skipped (2), see skipped.csv:**
- Cher Wood (coffret page titled only "COFFRET CHERWOOD", never states a concentration; the validator requires a verified concentration, so no passport).
- Eau de Parfum A Corps Cuivre: appears only in "associated products" blocks, no product page in the sitemap.

**Notes added to vocabulary:** sarsaparilla, calamansi, nougat, water jasmine (Jasmin d'eau). Mapped: cedrat to citron, bois de rose to rosewood, mousse de chene to oakmoss, plain Mousse to moss (D-015), feuille de the to tea, the vert to green tea, verveine citronnee to verbena, bois ambre to amberwood, accord cuir to leather, fleur de vanille / gousse de vanille to vanilla, fleur de coco to coconut, amande caramelisee to almond, pomme verte to apple. Generic items dropped (logged in each file's review_notes): marine, green, fruity, floral, powdery and woody "notes", fougere, exotic fruits, black fruits, white flowers, green leaves.

**Changed ids:** none; no assignments were given. Ids are molinard-<name>-<edp|edt|edc|solid-perfume>.

**Doubts for a reviewer:**
- Concentration is the house's product title (Eau de Parfum / Eau de Toilette / "Eau de Cologne France" -> Eau de Cologne / Concreta -> Solid Perfume from "parfum solide"). Patchouli Intense is titled "Eau de Parfum Patchouli Intense", so it is EDP, not "Eau de Parfum Intense". Habanita La Cologne is titled Eau de Toilette Habanita Cologne.
- Launch years stored only where the house page says so: Molinard de Molinard 1979, Bel Air 2019, Nirmala 1955 (page says created 1955; it reinterprets a 1938 Nirmalaraje), Vetiver 2021, Iris Ardent 2024. Not stored: Madrigal (name in catalogues since 1935, composition changed), Patchouli (joined range 1993), Muguet ("from 1930"), Concreta (1925 is the format's patent, not the scents), Iris (made for the 175th anniversary, year not stated).
- Perfumer not_verified everywhere: pages say Celia Lerouge-Benard "imagined" several scents but never use the word perfumer; not stored.
- Pages that disagree with their own pyramid (pyramid kept, extras excluded and mentioned in review_notes): Molinard de Molinard (ylang-ylang), Le Reve Nirmala (violet, chocolate), Chypre Charnel (vetiver vs ambroxan), Oud Magnetique (ylang-ylang), Vetiver (bergamot, iris), Iris Ardent (cypress, pepper, amber), Rose Emois (ylang-ylang), Ambre Lumiere (amber described as base, labelled heart).
- Rose Turkia: "Rose" in top and "Rose Damascena de Turquie" in heart, kept as two layers.
- Muguet source is the dedicated EDP page (slug lwguet-first-eau, a typo slug).
- Computed accords: Vents et Marees and Mediterranee lose "aquatic" because their marine notes are generic and dropped (Vents et Marees computes floral, citrus, sweet, musky, woody); Citrus Noir shows smoky from incense/vetiver; Rose and Rose Emois show woody ahead of floral. Mapping of existing notes not touched.
- Editorial family/seasons/occasions/tags are mechanical drafts from the house's own family wording.
