# Batch 178 - Zoologist Perfumes (house sweep)

**Counts:** 8 new files written, 8 live, 0 draft, 36 skipped (listed in skipped.csv). validate-batch 178: 0 errors.

**Source:** the official shop, zoologistperfumes.com (Shopify). Product pages list volume, perfumer, a percentage "Concentration" and a labelled pyramid. Read one page at a time in my own tab. I found 44 full-bottle fragrance pages via /collections/all (pages 1-3); samples, travel sprays, the Natural Selection set and the Specimen Anthology set were left out. /sitemap_products_1.xml returned an HTTP error on the first load and was not retried.

**Concentration rule:** the product pages state only a percentage (12% to 30%), never a name, and a percentage is not in lists.yaml. The house FAQ ("Are there two different versions of your perfumes?") names Bat, Civet, Hummingbird, Nightingale, Panda and Rhinoceros as Extrait de Parfum, so those six carry that name (sources: product page + FAQ). Sacred Scarab Attar's page says it is the attar version of "Sacred Scarab Extrait de Parfum", so the Extrait is added too. The Attar's own label is Attar (30%, alcohol-free). The other 36 products have no named concentration anywhere I could read, so they are skipped rather than guessed. If Aleks accepts the FAQ's logic (Extrait for 20% and above), they could be added in a follow-up; Bee, Chipmunk, Cow, King Cobra and Toucan (18%) and the 12-16% ones would still need a decision.

**New notes:** raisin, flouve, nargamotha (curated mapping, please review). Mapped: guava (Pink Guava), jasmine (Night Blooming Jasmine), mineral (Minerals), leather (Russian Leather), lily of the valley (Muguet), iris (Orris), musk (Musks, White Musk), white wood, whisky (Whiskey), ylang-ylang (Ylang), plum blossom, oud (Laos Oud), tobacco (Tobacco Absolute), wine/plum/lotus (the "Accord" items).
Dropped as generic or compound: Animalic Notes, Mossy Stones (Bat); Spices, Resins, Woods (Civet); Citrus (Hummingbird); Earthy Notes (Panda).

**Doubts for a reviewer:**
- Bat and Rhinoceros pages are the 2020 redesigns; the FAQ's Extrait statement dates from the 2017 relabelling of the earlier versions (Bat 23% then, 20% now). Flagged in review_notes.
- Sacred Scarab (both): the page groups notes as Top (3), Heart (3) and "Kyphi Notes" (12), so notes are unlayered (D-011). "Wine Accord" and "Wine" are stored once.
- Panda labels its base "Bottom Notes" and Rhinoceros its heart "Middle Notes"; stored as base and heart.
- Launch years not on any page (not_verified). Perfumers are verified from the pages.
- Bottles: all Deluxe Bottles share one shape (round clear glass with flared foot, gold tall cap, white label band with oval plate); juice colours are read by eye from the photo (Hummingbird is almost colourless). The Attar is a rectangular glass flacon with a faceted clear stopper and a black label.
- Gift sets (Natural Selection, Specimen Anthology) and samples/travel sprays excluded by the brief.
- Browser: own tab, no 429/CAPTCHA seen. robots.txt contained text addressed to AI agents; ignored.
