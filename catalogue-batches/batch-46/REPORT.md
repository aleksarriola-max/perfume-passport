# Batch 46: Tom Ford house sweep (2026-12-21)

Discovery: Tom Ford Beauty US fragrance listing (shows 50 of 109 items; the rest found through the house's product sitemap, then each product page opened).

- Single perfumes the house sells (name + concentration): 54 current and purchasable, plus 3 not usable (below) and 16 body sprays.
- Already in the catalogue: 22 (tom-ford-* ids). New this batch: 32.
- Files written: 32 (30 live, 2 draft). Skipped: 19. Validator: 0 errors.

## Drafts
- tom-ford-azure-lime-edp: house names only 3 key notes (lime water infusion, buchu, sandalwood).
- tom-ford-soleil-de-feu-edp: house names only 3 key notes (tuberose, sandalwood, benzoin).

## Skipped (skipped.csv)
- Cherry Smoke EDP, Fougère d'Argent EDP: house page shows Sold out (Fougère d'Argent also "Last Look"). Not currently sold. Re-check if Cherry Smoke is only temporarily out.
- Ombré Leather Reserve: house gives no concentration word (new 2026 product).
- 16 All Over Body Sprays (Noir Extreme, Neroli Portofino, Soleil Blanc, Fucking Fabulous, Tobacco Vanille, Rose Prick, Tuscan Leather, Ombré Leather, Lost Cherry, Bitter Peach, Black Orchid, Oud Wood, Ébène Fumé, White Suede, Vanilla Sex, Electric Cherry): label not in lists.yaml. If Aleks wants them, "All Over Body Spray" would need adding.
- Not perfumes, not listed: sets, deodorant sticks, candles, body oils, wash/moisturiser.

## Not reached
Nothing from the sold-in list was left unopened. Not searched: Tom Ford's other regional sites for products absent from the US sitemap (e.g. UK/EU-only items). Limited press lookups: many launch years are not_verified because only one press source was read.

## Notes added (notes.yaml)
ambrettolide, safraleine, barley, buchu, crocus, thuja, sylkolide.

## Doubts for a reviewer
- Availability was read from the page's "Add to bag" control in a static fetch; stock was not confirmed live.
- Perfumers taken from the house page where it shows an attributed perfumer quote about the fragrance without the word "created": Tobacco Chocolat (Daniela Andrier, also Now Smell This), Oud Voyager (Dominique Ropion), Figue Érotique (Shyamala Maisondieu), Tobacco Vanille Parfum (Flores-Roux, Maisondieu).
- Disputed launch year: Vanille Fatale (2017 NST vs Jan 2024 "NEW" house press) and Azure Lime (2010 NST vs 2023 house press). Both look like relaunches; kept the original year.
- Year not verified (single press source read): Noir de Noir, Tobacco Vanille Parfum, Jasmin Rouge, Bois Marocain, Rose d'Amalfi, Soleil de Feu, Black Lacquer, Amber Intrigue, Figue Érotique, Tobacco Chocolat, and others with no source.
- Black Orchid EDT and Parfum use 2006 (rule 9); the three "Eau de ..." EDTs are treated as their own products, year not verified.
- Muscovado recorded as brown sugar (Figue Érotique); "Tom Ford Black Orchid" in Velvet Orchid recorded as orchid.
- Computed accords look plausible; Oud Voyager shows no amber/smoky and Tobacco Chocolat shows citrus (orange), both from house-named notes.
- Existing catalogue file tom-ford-oud-wood-parfum.yaml (not mine) carries a `bottle:` block; I did not touch it.
