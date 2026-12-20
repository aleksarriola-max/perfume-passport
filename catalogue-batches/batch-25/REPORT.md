# Batch 25 report

**Counts:** 16 files written (9 live, 7 draft), 10 lines in skipped.csv (6 skipped, 4 ids replaced). Validator: 0 errors, 7 draft warnings. None of the 22 was already in catalogue/perfumes under another id. All 22 were reached; no tool usage limit was hit.

**Drafts**
- guy-laroche-drakkar-noir-edt: the house page names Eau de Toilette and "aromatic fougere" but no materials (0 notes). Year (1982) and perfumer (Pierre Wargnye) come only from Wikipedia, so not recorded.
- hugo-boss-boss-bottled-night-edt: only louro amarelo wood is named (1).
- hugo-boss-boss-orange-edt: apple, frankincense, vanilla (3); the page was sold out.
- lacoste-match-point-edt: basil, gentian, vetiver (3), from the Brazil page only; other country pages returned generic content.
- liz-claiborne-curve-for-men-cologne: cardamom, sandalwood (2) from image alt texts; the page's alt text and file name disagree on one note (driftwood vs lavender), left out.
- jean-paul-gaultier-le-male-elixir-absolu-parfum-intense: plum, lavender, tonka bean (3).
- bvlgari-omnia-amethyste-edt: patchouli and red peach accord (2).

**Skipped**
- jovan-musk-for-men-cologne: jovan.com has no product pages or notes.
- adidas-dynamic-pulse-edt: no official page found; the licensee site blocked fetching (not bypassed).
- davidoff-hot-water-edt: davidoff.com is the cigar site; the fragrance site blocked fetching (not bypassed).
- giorgio-armani-stronger-with-you-oud-edp: Armani UAE page states no concentration.
- yves-saint-laurent-black-opium-intense-edp: YSL page is marked discontinued (and labelled EDP Intense).
- cartier-baiser-vole-edp: every cartier.com URL returned a client error.

**Changed id/concentration** (the old ids are in skipped.csv with a "Replaced by" line)
- tommy-hilfiger-tommy-girl-edc became tommy-hilfiger-tommy-girl-edt, and tommy-hilfiger-tommy-edc became tommy-hilfiger-tommy-edt: both house pages sell a "3.4oz eau de toilette spray".
- chanel-allure-homme-sport-eau-extreme-edt became chanel-allure-homme-sport-eau-extreme-edp: Chanel lists only Eau de Parfum.
- jean-paul-gaultier-le-male-elixir-absolu became ...-parfum-intense: the house label is "Parfum Intense".

**New houses:** nautica, tommy-hilfiger, jovan (unused, all its perfumes skipped), liz-claiborne, guy-laroche.

**Notes added (notes.yaml):** green leaf, cranberry, ozone (family mineral, as note_families has no aquatic), sailcloth, louro amarelo.

**Synonyms used:** "Black Currant" as blackcurrant; "Apple Tree Blossom" as apple blossom; "Silver Armoise" as artemisia; "Frankincense" as olibanum; "Kalamanzi" as kalamansi; "Cedarwood/Cedarwoods" as cedar; "Water Lotus" as lotus; "Mandarin Orange" as mandarin; "Red Peach Accord" as peach; "Iced Mango Accord" as mango; "Black Amber" as amber; "Tonka Bean Absolute" as tonka bean.

**Doubts for Aleks**
- Launch years are verified only for Polo Black (2005, house page). Others are not_verified: the house pages give none and I did not find two independent sources. Perfumers are verified only for Dior Homme Parfum (Francis Kurkdjian, as the page says the scent was "reinvented" by him; the page is a recomposition so no year, per D-014).
- Ralph Lauren Polo Sport: the page's top/mid/base tab seems to hold another product's notes (tangerine, pineapple), so only the 4 "key notes" are used. ralphlauren.com itself served a bot check and was not used; ralphlaurenfragrances.com was.
- Tommy (men's): the page does not say whether it is the 1995 formula. "Amber apple" is recorded as apple.
- Tommy Girl: the house's "Middle" list contains grapefruit and lemon and the base contains jasmine, recorded as printed.
- Dior Homme Parfum and Black XS: the Dior page names iris, patchouli, vetiver, coumarin and cut hay without layers. Black XS labels only its top line, so it is unlayered; "praline-cinnamon accord" is recorded as praline and cinnamon.
- Nautica Voyage: the house shows top and base only; recorded as published layers without a heart.
- Computed accords to check: Boss Orange shows amber and smoky (from olibanum); Nautica Voyage computes aquatic, floral, powdery ahead of fresh and fruity; Drakkar Noir has none (no notes).
