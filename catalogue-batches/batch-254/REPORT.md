# Batch 254 - gap audit of small niche houses (no new perfumes)

**Counts:** 0 new files, 0 live, 0 draft. 0 new notes. 0 new houses. 12 logged in skipped.csv.

**Method:** robots.txt read first for each site, then the product list, in my own Chrome tab, one page at a time. No CAPTCHA, 403, 429 or other block was met. No JavaScript was run on pages. None of the robots.txt files named ClaudeBot or anthropic-ai or reserved AI/TDM use (the Shopify ones are plain `User-agent: *` Allow with crawl-trap Disallows; rasasi.com is `Disallow:` empty). Shopify robots.txt files also carry comment text addressed to AI agents (install a shop.com skill); it was ignored.

**Houses checked, all already in houses.yaml:**
- Goutal (annickgoutal.com): the 13 eau de parfums on sale are all in the catalogue. Nothing new.
- ERIS Parfums (erisparfums.com): the 8 products listed are all in the catalogue. Nothing new.
- Sora Dora (soradora.fr): every Extrait and Eau de Parfum on sale (Raphael, Gladiator, Gladiator Ultimus, Lu Bu, 7, Ylop, Jany, Mallow, Red, Broceliande, Greasque, Kamel Oud, Mandorle, Orchidee Rouge, Vanuatu) is in the catalogue. Discovery kits and the candle are not perfumes.
- strangelove nyc (strangelovenyc.com): all six extraits and oils are in. Only gap is Lost in Flowers Reserve (limited vintage edition), whose page names two materials only: skipped.
- Maison Louis Marie (maisonlouismarie.com/collections/perfumes, 43 items read on both pages): every Eau de Parfum and Perfume Oil is already in. The three Hair and Body Mists are skipped, since that label is not in lists.yaml.
- Rasasi (rasasi.com Oriental and Occidental lists, already the catalogue's source): the unlisted entries are either legacy Occidental panels with no notes (Adorable, Ambition, Jewel, Seduction sampled; others are the same legacy format and were not opened) or three-vial gift-pack panels (La Yuqawam Orchid Prairie and Jasmine Wisp, Junoon, Musk) with several scents in one text and only an "EDP" abbreviation. Skipped.
- Serge Lutens: not audited. Shiseido owns it, so it is not independent.

**Not opened (cost/benefit):** the remaining legacy Rasasi Occidental panels (Ambition Women, Blue Lady, Catherine, Chastity, Cherish, Deserve, Emotion, Feelings, First Love, Instinct, Knowledge, Numero Uno, Rasasi Life, Relation, Royale, Truly, Twinkle, Wisdom, Admire, Vanity) and the Oriental body-care items (Hums, Perfume Aqua, Sonia, Wahami). Four sampled legacy panels all lacked notes, so a follow-up would likely find nothing shippable unless a note list turns up.
