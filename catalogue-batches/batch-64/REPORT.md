# Batch 64 - Rabanne (house sweep, house key `paco-rabanne`)

**Counts:** 65 distinct perfume products (name + concentration) found on the house's own site; 10 already in the catalogue (skipped by file check: 1 Million EDT, 1 Million Elixir, Invictus EDT, Phantom EDT, Phantom Parfum, Fame EDP, Olympea EDP, Lady Million EDP, Black XS EDT, Paco Rabanne Pour Homme EDT). 55 assignments: **48 files written (24 live, 24 draft), 7 skipped**. validate-batch 64: 0 errors.

**Sources / method:** rabanne.com only. robots.txt (allows sitemaps) points to per-country fragrance sitemaps; I read the product sitemaps for UK, US, FR and WW (EUR), and fetched one product page per perfume (mostly the UK page, US or WW where the UK page would not load or the product exists only there). Every perfume has one `official` source. No bot blocks hit. Notes: the fetch tool returns stored copies dated Sep-Dec 2026; the shell cannot reach api.rabanne.com. Retailers and databases were not used.

**Live (24):** 1 Million Parfum (published layers), 1 Million Lucky, 1 Million Golden Oud, Million Gold for Her EDP, Invictus Victory Absolu, Olympea Solar, Pure XS EDT, Pure XS For Her, Black XS For Her, Ultraviolet Woman, Ultraviolet Man, XS, Oud Montaigne, Oud Montaigne Extrait, Night Soul, Armure Mara, Midnight Sex, Rose 1969, Brutalist Amber, Burning Leather, Silver Skin, Calandre, After Club, Mesh Metal.

**Drafts (24, fewer than 4 house-named notes):** the house gives only a three-note pyramid (one note per layer, rest generic) for 1 Million Black, 1 Million Royal, Million Gold, Million Gold Elixir, Million Gold for Her Parfum, Million Gold for Her Pure Diamonds, Million Red for Her, Invictus Parfum, Invictus Aqua, Phantom Elixir, Phantom Intense, Phantom Rock, Fame Parfum, Fame Intense, Fame Pink, Fame Feline, Fame Couture, Fame Winter Crush, Olympea Absolu, Olympea Flora, Lady Million Royal. Two-note drafts (third layer generic): Invictus Platinum, Invictus Victory Elixir, Olympea Parfum. Pyramids are recorded in review_notes (D-011).

**Skipped (skipped.csv, 7):**
- Parfum Elixir label, not in lists.yaml: 1 Million Night Elixir, Invictus Elixir, Phantom in Red, Fame in Love, Olympea Elixir (5). If Aleks adds "Parfum Elixir" as a concentration (like D-025), these five can be written; pages and notes are in hand.
- Invictus Victory: house label "Extreme eau de parfum", not in lists.yaml.
- Fame Hairmist (30 ml): no concentration label on the page and only one named note (jasmine).
- Not assigned at all (excluded types): candles (Solar Mesh, Leather Drive, Behind the Curtain), body lotions, deodorants, shower gels, shampoo, after-shave, travel sprays and miniatures, samples, refills, gift sets, towels/keyrings/bags, makeup, discovery set.
- Not found on any current Rabanne sitemap or page, so not added (D-019): Paco, Lady Million Fabulous/Prive/Empire, Black XS Be a Legend, Pure XS Night, Ultraviolet Man Zero, Olympea Intense/Legend, Invictus Legend, Phantom Legion, Fame Blooming Pink, Million Gold Elixir old editions.

**Notes added to vocabulary (5):** monoi, marine, soap (from "black soap"), tamarind, popcorn. Existing notes were not changed. Others mapped onto existing ones (display kept): sea salt accord to sea salt, tuberose accord to tuberose, oak moss to oakmoss, ambrox to ambroxan, "Amber Wood" to amber, pimento etc. not needed.

**Years / perfumers:** years only where the house page states them (1 Million Lucky 2018, Golden Oud 2023, Million Gold for Her 2024, Invictus Victory Elixir 2023, Invictus Platinum 2022, Invictus Aqua 2016, Calandre 1969). Same-name concentrations reuse the existing passports' sources (rule 9): 1 Million Parfum 2008, Invictus Parfum 2013, Fame Parfum 2022, Olympea Parfum 2015. Perfumers only where the page names them. Fame Winter Crush is "holiday collector of 2026" and left unverified.

**Doubts for a reviewer:**
- Out-of-stock pages (page live, "Notify me"): Invictus Platinum, Pure XS (UK), Black XS For Her (UK; WW page shows available), Lady Million Royal and Olympea Solar (one size each). Included under D-019 but currency is unconfirmed. Limited editions kept as drafts/live where they have a page: Fame Couture, Fame Winter Crush, Million Gold for Her Pure Diamonds, 1 Million Golden Oud (limited quantity), Invictus Aqua (limited re-release).
- Oud Montaigne Extrait: title says Extrait, the page's concentration line says Eau de Parfum; stored as Eau de Parfum.
- 1 Million Black: the pineapple gloss for "tropical freshness" came from the page summary; drop that note if it is not on the page. Only matters for the draft.
- Pure XS For Her: "blown grain" and "milkwood" are named but not recognised materials, so left out; popcorn is the new note. Live on four notes (ylang-ylang, vanilla, popcorn, musk).
- Ultraviolet Woman: "red pepper" left out (unclear whether it is the chilli already listed). 1 Million Parfum: "woody amber" left out as generic. Invictus Victory Elixir: "almond facet" left out.
- 1 Million Lucky and Golden Oud: labelled pyramid has three notes, description names more unlabelled, so one unlayered list (D-011). Million Gold for Her EDP same.
- Invictus Victory Absolu and Armure Mara: description order not treated as house_prose; unlayered.
- XS, Pure XS For Her, Black XS For Her: worldwide (ww) page used because the UK page was missing or did not load.
- Computed accords: 1 Million Parfum shows no smoky/leathery first (leathery 4th), acceptable; Ultraviolet Man has no aquatic/aromatic top; nothing plainly wrong. Note "soap" accord mapping (fresh + powdery) is only used in one draft.
- Product names are plain ("Pure XS For Her", "Million Gold for Her" for both EDP and Parfum, told apart by concentration).
