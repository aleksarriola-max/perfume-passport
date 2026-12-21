# Batch 29 report

**Counts:** 17 files written (17 live, 0 draft), 10 lines in skipped.csv (5 perfumes skipped, 5 ids replaced; Maison Alhambra, Dior, Lanvin, Britney Spears and Swiss Arabian are the skipped ones). Validator: 0 errors. None of the 22 was already in catalogue/perfumes under another id (Dior Hypnotic Poison Eau Sensuelle is a different product from the existing Hypnotic Poison EDT). All 22 were reached; no tool usage limit was hit. Lookups were about 2 to 4 per perfume (house page, a regional page or search for the URL); I did not search press for launch years or perfumers.

**Skipped**
- swiss-arabian-shaghaf-oud-edp: official page gives notes but no concentration; the validator needs a verified concentration, so no passport.
- maison-alhambra-jean-lowe-immensité-edp (real name Jean Lowe Immortal): no official product page; maisonalhambra.com is a password-protected landing page, maison-alhambra.com robots.txt unreadable (not bypassed).
- dior-hypnotic-poison-eau-sensuelle-edt: not on dior.com Poison pages (US, UK); no current page.
- lanvin-eclat-d-arpege-edp: Interparfums (licensee) lists notes but no concentration; lanvin.com pages errored (robots/unreadable, not bypassed).
- britney-spears-midnight-fantasy-edp: no page on the licensee (elizabetharden.com); britneyspearsperfume.com is an unattributed site with no product page.

**Changed id/concentration** (old ids in skipped.csv with "Replaced by")
- lattafa-bade-e-al-oud-honor-and-glory-edp -> lattafa-badee-al-oud-honor-and-glory-edp (house spelling Badee Al Oud Honor And Glory).
- afnan-supremacy-not-only-intense-edp -> afnan-supremacy-not-only-intense-extrait-de-parfum (house label Extrait De Parfum).
- ajmal-aristocrat-for-him-edp -> ajmal-aristocrat-edp (house title Aristocrat Eau de Parfum for Men).
- burberry-touch-for-men-edt -> burberry-touch-edt (house title Burberry Touch).
- rihanna-fenty-eau-de-parfum -> fenty-beauty-fenty-edp (house key fenty-beauty, product Fenty Eau de Parfum).

**New houses:** sabrina-carpenter (United States), fenty-beauty (United States). swiss-arabian, maison-alhambra and lanvin were not needed because those perfumes were skipped.

**Notes added (notes.yaml):** creme brulee, milk, driftwood, pine tar, linden blossom.

**Sources:** all official house pages, plus the LUXE Brands release (licensee, D-010) for Ariana Grande God Is a Woman concentration and launch year (2021, the only verified year in the batch). Perfumer and launch year are not_verified everywhere else.

**Doubts for Aleks**
- Ajmal Aristocrat: the UK and India house pages disagree on layers and notes. I used one unlayered list of notes common to the UK ingredient list and the India page (7 notes) and left out oud (India only) and the UK description's tonka, vanilla and lemon. Please check against the live pages.
- Al Haramain Detour Noir: the page's table and description differ on sandalwood; it is left out.
- Lattafa Qaed Al Fursan: a fetch summary said the page states "launched in 2016"; one unconfirmed sentence, so launch year stays not_verified.
- Lattafa Badee Al Oud Honor And Glory and Afnan Supremacy Not Only Intense: the house pages were live but marked sold out when read.
- Armaf Odyssey Mandarin Sky: the product page URL slug is odyssey-mega-for-men, title is Odyssey Mandarin Sky.
- Paris Hilton Heiress: the house pyramid has nine items; Champagne Mimosa, Sea Breeze, Dewberry Blossom and Blonde Woods were left out as unclear or generic. Layers kept per D-011.
- Sabrina Carpenter Sweet Tooth: Chocolate Marshmallow is mapped to marshmallow by judgement; Cashmere Wood and the house "Chantilly STT" accord are left out.
- Fenty: the landing page names blueberry and geranium, the product page does not (it says middle notes only); all seven are kept unlayered.
- Burberry Touch: the house gives top and heart in prose and "depth" for the rest, so unlayered; musk is not a separate note.
- Moschino Fresh Couture, Elizabeth Arden 5th Avenue and Ariana Grande God Is a Woman concentrations were not otherwise cross-checked; the Moschino page may be a sibling of the Pink Fresh Couture line, so check it is the original.
- Computed accords to check: Armaf Odyssey Mandarin Sky shows no fruity/fresh accord and starts with woody; Lattafa Qaed Al Fursan has no fruity accord despite pineapple (pineapple sits only in the top); Rasasi Hawas Ice shows fruity before citrus; Paris Hilton Heiress shows no floral. All follow the mapping, none was bent. Pine tar is mapped smoky + woody and driftwood woody only, by judgement.
