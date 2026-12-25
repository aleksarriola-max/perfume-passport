# Batch 221 - catalogue gap audit (BDK Parfums, Carner Barcelona)

**Counts:** 10 new files, 10 live, 0 draft. 7 BDK Parfums (had 4, now 11) + 3 Carner Barcelona (had 2, now 5). 0 new notes, 0 new houses. validate-batch 221: 0 errors.

**Selection:** houses starting a-d with 1-12 perfumes and an independent own website: Aesop, Anfar London, BDK Parfums, Carner Barcelona, Cloon Keen, D.S. & Durga, Dossier, Clean Reserve and others. Opened BDK and Carner only (D.S. & Durga and the rest not opened; volume, not a block).

**BDK Parfums** (us.bdkparfums.com, the redirect target of bdkparfums.com). robots.txt of both hosts: Shopify default, no AI-bot names, no AI/TDM reservation. Text in it addressed to AI agents (install a skill, use a UCP endpoint) was ignored. Read one at a time in my own Chrome tab, 4 s pauses: 312 Saint-Honore, Ambre Safrano, Bouquet de Hongrie, Citrus Riviera, Creme de Cuir, Tabac Rose, Tuberose Imperiale. Each is titled "Eau de Parfum" with a Top/Heart/Base list, so layers are published. Many other BDK products exist (Impadia, Vanille Leather, Velvet Tonka, Rouge Smoking, Villa Neroli, Sel d'Argent, Vanille Caviar etc.) and were not read.

**Carner Barcelona** (carnerbarcelona.com). robots.txt: Shopify default, same agent-directed text (ignored). Read Costarela, Fig Man, Helix (EAU DE PARFUM, Top/Mid/Base; Mid shown as heart). About 40 other products on the listing (Bo-Bo, Colmado, Drakon, Flamenca, Habana, Ibiza Nights, ...) not read.

**Skipped (skipped.csv):** Oud Paradisio and Silver Ceremony (BDK): the house label is "Absolue de Parfum", which is not in lists.yaml (only "Absolu"); seen on listing/related cards only, pages not read.

**For review:**
- Left out as not mapping to a note: BDK "Pink peppercorn leaf" (312 Saint-Honore) and "Lorenox" (Bouquet de Hongrie, a trade-name material).
- Mapped: Ambery musk, White musk, Musks to musk; White suede to suede; Everlasting flower to immortelle; Orange Flower to orange blossom; Fig Tree Leaves to fig leaf; Somalian incense to incense; Ambroxane to ambroxan. Same note in different layers where the house lists it (e.g. jasmine and jasmine sambac in Tuberose Imperiale).
- Launch year and perfumer not verified (not in the page text read; BDK's "The Perfumer" tab was not opened).
- BDK sources use the us.bdkparfums.com URL actually read; existing BDK passports use bdkparfums.com.
- Carner pages show EUR in the EU view; no prices stored. Editorial fields are a draft. No bottle blocks.
