# Batch 26 report

**Counts:** 17 files written (14 live, 3 draft), 8 lines in skipped.csv (5 skipped, 3 ids replaced). Validator: 0 errors, 3 draft warnings. None of the 22 was already in catalogue/perfumes under its assigned id; the Byredo and Le Labo requests duplicate existing EDP passports (see below). All 22 were reached; no tool usage limit was hit.

**Drafts**
- comme-des-garcons-odeur-53-edt: the house describes the scent as abstract images (oxygen, flaming rock, mown grass, metal, nail polish), no materials, so 0 notes.
- diptyque-vetyverio-edt: vetiver, grapefruit, rose (3).
- xerjoff-torino21-edp: the house page says the notes are secret (0). Its editorial values are weak.

**Skipped**
- atelier-cologne-orange-sanguine-cologne-absolue and atelier-cologne-cedrat-enivrant-cologne-absolue: ateliercologne.com (US, EU, FR URLs) returned only a brand overview with perfumer names, no notes or concentration. Not bypassed; retailers do not count.
- byredo-gypsy-water-parfum: no product labelled Parfum found (house sells EDP, hair perfume, perfumed oil, Absolu); byredo.com pages are robots-disallowed.
- le-labo-santal-33-parfum: house sells Santal 33 only as Eau de Parfum (already in catalogue).
- guerlain-lhomme-ideal-cologne: no such product; the range is EDT, L'Intense EDP and Parfum. I did not add L'Homme Idéal EDT as a substitute.

**Changed id/concentration** (old ids in skipped.csv with "Replaced by")
- comme-des-garcons-odeur-53-edp became ...-edt: house sells Eau de Toilette only.
- maison-crivelli-oud-maracuja-edp became ...-extrait-de-parfum: the house label.
- xerjoff-torino-21-edt became xerjoff-torino21-edp: house spelling and Eau de Parfum.

**New houses:** aesop (Australia), comme-des-garcons (Japan), atelier-cologne (France; unused, both perfumes skipped).

**Notes added (notes.yaml):** green tea, matcha, cristalon, javanol, cut grass, tangerine, rice, animalis.

**Synonyms used:** "Somalian Incense" and "Frankincense" as olibanum; "Madagascan Pepper" as pepper; "Gaïac Wood" as guaiac wood; "Carvi Graines" as caraway; "Orange Flower Absolute" as orange blossom; "Orris" as iris; "Opopanax" as opoponax; "Green Tangerine" as tangerine; "White Musks" as musk; "Orange Zest" as orange; "Narcissis" (house typo) as narcissus; Cedarwood as cedar.

**Doubts for Aleks**
- Launch years are not verified for any perfume (house pages give none; I did not look for two independent sources). Perfumers verified from house pages only for Aesop Tacit (Céline Barel), Goutal Petite Chérie (Annick Goutal and Isabelle Doyen) and Maison Crivelli Oud Maracujá (Jordi Fernandez, but the page says "in collaboration with", so check the wording).
- Margiela Matcha Meditation: the page's Specifications list and its description paragraph disagree (the paragraph mentions cedar); I used the Specifications list as published layers.
- Cristalon and Javanol are aroma chemicals the house names for Wonderwood; I mapped both to woody only, by judgement. Wonderwood computes woody, spicy, smoky, citrus.
- Goutal Petite Chérie: annickgoutal.com/en gives layers (pear, cut grass / musk rose / vanilla, white musks); the US product-finder page lists only pear, rose, vanilla. I used the layered one.
- Parfums de Marly Carlisle: the US page showed the 125 ml as sold out; page is current.
- Computed accords to check: Tom Ford Vanilla Sex computes floral, musky, powdery, sweet, woody (vanilla's sweet ranks low because it is only one of five notes and the animalis accord maps to musky); Creed Love in White has no "clean/white" accord for its rice note, which I mapped powdery + sweet.
