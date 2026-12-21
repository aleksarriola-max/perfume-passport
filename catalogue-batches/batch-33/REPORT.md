# Batch 33 report

**Counts:** 21 files written (11 live, 10 draft), 6 lines in skipped.csv (1 perfume skipped, 5 ids replaced). Validator: 0 errors. All 22 assignments were reached; no tool usage limit was hit (one fetch of moodiedavittreport.com was rate-limited and not retried). About 5 to 8 lookups per perfume.

Files by house: Maison Louis Marie 5 (all Perfume Oils), Hermès 2, Chanel 2, Yves Saint Laurent 2, Lancôme 1, Dior 2, Gucci 1, Valentino 1, Prada 1, Burberry 1, Versace 1, Jean Paul Gaultier 1, Carolina Herrera 1.

**Live (11):** the five Maison Louis Marie oils (No.12 Bousval, No.14 Icila, No.15 Vanille Infinie, Antidris Cassis, No.10 Aboukir), Chanel Gabrielle Chanel Essence, Chanel Coco Mademoiselle Eau de Parfum Intense, YSL Mon Paris Intensément, Valentino Born in Roma Donna Yellow Dream, Versace Dylan Turquoise EDT, Carolina Herrera Good Girl Suprême.

**Drafts (10), all because the house names fewer than 4 materials**
- hermes-galop-d-hermes-parfum: 3 (rose, leather, saffron).
- hermes-terre-d-hermes-eau-givree-edp: 3 (citron, juniper berry, Timut pepper).
- yves-saint-laurent-black-opium-le-parfum: 3 (coffee, vanilla, white jasmine on the international page).
- lancome-idole-now-edp: 3 (rose, orchid accord, Madagascar vanilla).
- dior-miss-dior-parfum: 2 (mandarin, star jasmine; "ambery woods" is generic).
- dior-poison-girl-edp: 3 (orange, Venezuelan tonka bean, Grasse rose).
- gucci-flora-gorgeous-orchid-edp: 3 (vanilla duo, vanilla orchid, ozonic accord).
- prada-candy-edp: 3 (white musks, benzoin, caramel accord).
- burberry-her-eau-de-parfum-intense: 2 (wild strawberry, orange blossom).
- jean-paul-gaultier-gaultier-divine-edp: 2 (fleur de lys, meringue; "salty note" is not a material).

**Skipped (1)**
- maison-louis-marie-no-10-aboukir-edp: maisonlouismarie.com has No.10 Aboukir only as a Perfume Oil (and a candle); the Eau de Parfum URL does not exist and search finds no house page (D-019). The Perfume Oil is written instead, as its own assignment.

**Changed ids** (old ids in skipped.csv with "Replaced by")
- hermes-galop-d-hermes-edp -> hermes-galop-d-hermes-parfum (house label is Parfum).
- chanel-coco-mademoiselle-intense-edp -> chanel-coco-mademoiselle-eau-de-parfum-intense (house label Eau de Parfum Intense; name Coco Mademoiselle).
- valentino-born-in-roma-yellow-dream-edp -> valentino-born-in-roma-donna-yellow-dream-edp (house name includes Donna).
- burberry-her-intense-edp -> burberry-her-eau-de-parfum-intense (name Her, label Eau de Parfum Intense).
- jean-paul-gaultier-divine-edp -> jean-paul-gaultier-gaultier-divine-edp (house name Gaultier Divine).

**New houses:** none.

**Notes added (notes.yaml):** eucalyptus, timut pepper, meringue.

**Verified years/perfumers**
- Galop d'Hermès: 2016, Christine Nagel (house + Now Smell This + Bois de Jasmin).
- Terre d'Hermès Eau Givrée: 2022 (Now Smell This + Openers); Christine Nagel (house, Now Smell This, Wallpaper).
- Gabrielle Chanel Essence: 2019 (Now Smell This + Daily Maverick); Olivier Polge (house + both).
- Coco Mademoiselle Eau de Parfum Intense: 2001 as the original (Chanel history page + The Candy Perfume Boy); Olivier Polge for this version (Now Smell This + Candy Perfume Boy).
- Idôle Now: 2023 (Now Smell This + Elle Brasil); perfumers not verified.
- Miss Dior Parfum: 2024 (LVMH + Marie Claire UK); Francis Kurkdjian (house + both).
- Poison Girl EDP: 2016 (Now Smell This + Wonderland); perfumer not verified.
- Gucci Flora Gorgeous Orchid: 2024 (Now Smell This + Grazia Middle East); perfumer not verified (Marie Salamagne in Grazia only).
- Prada Candy: 2011, Daniela Andrier (Now Smell This + CaFleureBon).
- Versace Dylan Turquoise: 2020, Sophie Labbé (Now Smell This + Grazia).
- Gaultier Divine: 2023, Quentin Bisch (Now Smell This + Malta Independent).
- Good Girl Suprême: 2020 (Zoe Report + El Nuevo Día); perfumers not verified.
- Disputed: Mon Paris Intensément (2020 Now Smell This vs 2018 Vivir; perfumer not verified), Black Opium Le Parfum (2022 Parfum Plus Magazine vs 2023 Histyle; four perfumers agreed by both).
- Not verified: Valentino Yellow Dream (one source, Dec 2020), Burberry Her Eau de Parfum Intense, all Maison Louis Marie oils (the house gives neither).

**Doubts for Aleks**
- Many house pages were returned as stored copies by the fetch tool (Maison Louis Marie, Gucci, Burberry, Chanel, Dior). Worth a spot check on the live sites.
- Burberry Her: the current house product (wild strawberry, orange blossom) appears to be a newer version than the 2019 Her Intense (blackberry, jasmine, benzoin; Francis Kurkdjian per Now Smell This). Escentual (2025) says the original is discontinued. I used only the current house page and left year and perfumer unverified. The moodiedavittreport.com article that might date the new version was rate-limited and not read.
- Miss Dior Parfum: launch year 2024 treated as its own launch (D-014), while the other Miss Dior passports use 1947. Please confirm which rule you want.
- Coco Mademoiselle Intense: launch year 2001 (original, ruling 9) but perfumer Olivier Polge (the Intense), while the catalogue's Eau de Parfum credits Jacques Polge. Intentional; flagging the mismatch.
- Lancôme Idôle Now: the Canadian house page labels it "Eau de Parfum Florale"; the US page says Eau de Parfum. Recorded as Eau de Parfum.
- Dior Poison Girl: a second Dior page (Y0263210) is titled Eau de Parfum but its text says Eau de Toilette and lists 7 notes; only the page clearly labelled Eau de Parfum (Y0996078) is used, so it stays a draft with 3 notes. An EDT passport could be built from the other page in a later batch.
- Black Opium Le Parfum: house keywords also say "eau de parfum"; recorded as Parfum, like the catalogue's Libre Le Parfum.
- Valentino page's header says Eau de Parfum while its title says Eau de Toilette; Eau de Parfum used.
- Prada Candy: the house page is a Pradasphere page, not a shop page; it is the only official page found and it still carries a product label.
- Computed accords look fair; Gucci Flora Gorgeous Orchid computes sweet, aquatic, floral (ozone maps aquatic), which matches the house's "ozonic floral gourmand".

**Recheck of two earlier 404s (catalogue/ not touched)**
- diptyque-fleur-de-peau-edt: working official page found, live storefront with Add to bag. US: https://us.diptyqueparis.com/en-us/products/eau-de-toilette-fleur-de-peau-fleur100 (the old www.diptyqueparis.com/en_us/p/fleur-de-peau-eau-de-toilette-100ml.html now 302-redirects there). UK: https://uk.diptyqueparis.com/en-uk/products/eau-de-toilette-fleur-de-peau-fleur100 (the passport's current URL ends in "-fleur", which is the 50 ml code; the 100 ml page is "-fleur100", and a 50 ml page "...-fleur50" exists on emea.diptyqueparis.com). The pages carry no text description of the bottle, so bottle colours must be taken by eye from the images.
- penhaligon-s-halfeti-cedar-edp: https://www.penhaligons.com/us/en/product/halfeti-cedar-000000000065168144 loads as a Halfeti Cedar product page (Eau de Parfum, 100 ml, head peach / heart mineral accord / base cedarwood Atlas) and is the URL already in the passport, so that one is not a 404 in this check. The UK equivalent https://www.penhaligons.com/uk/en/product/halfeti-cedar-000000000065168144 returns a generic fragrances listing, not a product page, and the passport's UK category URL (penhaligons.com/uk/en/categories/collections/trade-routes/halfeti-cedar-...) is a listing-style path. A second US page, https://www.penhaligons.com/us/en/p/halfeti-cedar-eau-de-parfum-100-ml--000000000065188926, exists but showed "out of stock" and may be a store variant. Neither page describes the bottle in text. Fetched copies were stored versions, so a quick browser check is advisable before relying on the bottle photo link.
