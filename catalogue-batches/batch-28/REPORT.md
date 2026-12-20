# Batch 28 report

**Counts:** 20 files written (15 live, 5 draft), 5 lines in skipped.csv (1 skipped for no page, 1 skipped for robots, 3 ids replaced). Validator: 0 errors, 5 draft warnings. None of the 22 was already in catalogue/perfumes under another id. All 22 were reached; no tool usage limit was hit.

**Drafts**
- houbigant-quelques-fleurs-l-original-edp: house gives only generic head Green / heart Floral / base Woody; the description names jasmine and tuberose, then the page text is cut off (2 notes).
- kenzo-world-edp: only the KENZO WORLD collection page was readable (individual product page errored); it names peony, jasmine and Ambroxan (3).
- penhaligon-s-bluebell-edt: house names hyacinth and clove; "citrus accord" is generic (2).
- serge-lutens-fille-en-aiguilles-edp: only pine needles is a named material (1).
- serge-lutens-santal-majuscule-edp: only sandalwood and bitter cacao (2).

**Skipped**
- maison-margiela-replica-lipstick-on-edp: no current page on maisonmargiela.com (not in the Replica listing or search); also an EDT, not EDP.
- byredo-rose-of-no-man-s-land-extrait (the row named Rose Noir): byredo.com product pages (US, CH) are robots-disallowed; not bypassed.

**Changed id/concentration** (old ids in skipped.csv with "Replaced by")
- diptyque-fleur-de-peau-eau-de-toilette-intense (placeholder) -> diptyque-eau-duelle-edt: house label is Eau de toilette, not EDP.
- frederic-malle-synthetic-jungle-edp -> frederic-malle-synthetic-nature-edp: the house page is titled Synthetic Nature.
- penhaligon-s-endymion-cologne -> penhaligon-s-endymion-eau-de-cologne: house label is Eau de Cologne.
- Kept as assigned: jo-malone-london-orange-bitters-cologne (page says Cologne), xerjoff-casamorati-lira-edp (name kept as Casamorati Lira; the house page title is Lira).

**New houses:** houbigant (France).

**Notes added (notes.yaml):** dill, beechwood, gunpowder.

**Synonyms used:** "Frankincense" as olibanum; "Blood Orange" and "Sweet Orange" as orange; "Prune" as plum; "White Amber" as amber; "White Musk" as musk; "Bitter Cacao" as cocoa; "Pine Needles" as pine; "Pink Peppercorn" as pink pepper; "Carrot Seeds" as carrot; "Fir Balsam" as fir; "Moss Accord" as moss; "Oak Moss Accord" as oakmoss; "Milk Mousse Accord" as whipped cream (judgement); "Ambrox" as ambroxan.

**Doubts for Aleks**
- Launch year and perfumer are verified only for Cologne Indélébile (2015, Dominique Ropion; house plus two press pieces), Synthetic Nature (2021, Anne Flipo; Now Smell This and Tatler Asia both call it new, neither states a date) and Houbigant (1912, Robert Bienaimé, house page; check whether L'Original counts as its own launch under D-014). Everything else is not_verified; I did not look for two independent sources.
- Amouage Honour Woman and Lyric Man: the house page lists notes twice (layered list and a Perfume Notes section) and the two disagree. Honour Woman: Black Pepper and vetiver kept. Lyric Man: pine, nutmeg and saffron left out because their layers differ between the lists. Please check against the live page.
- Penhaligon's Endymion: the product page gave lavandin, coffee accord, cedarwood plus bergamot, suede, geranium; a US listing card showed a different short list (sage, coffee absolute, frankincense). Verify.
- Replica Flower Market, At the Barber's and Autumn Vibes have product pages but were absent from the US Replica listing page I fetched; check they are still current.
- Jo Malone Orange Bitters has a three-note house pyramid, so by D-011 it is an unlayered list that also uses mandarin, prune and amber from the description; the tartan-bow wording suggests a seasonal edition.
- Mugler Alien Man page also carries Alien Eau de Parfum copy (aniseed, apricot), which I ignored.
- Computed accords to check: Penhaligon's Endymion shows leathery from suede with no coffee/gourmand accord; Amouage Honour Woman and Creed Himalaya both show smoky (from leather/opoponax-adjacent and gunpowder mapping respectively); Diptyque Eau Duelle has no amber accord though vanilla is a note (vanilla maps sweet); Kenzo World (draft) gets amber from Ambroxan. Gunpowder is mapped smoky + spicy by judgement.
