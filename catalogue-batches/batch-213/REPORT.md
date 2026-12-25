# Batch 213 - top-ups for Miller Harris, Raahi Parfums, Giardini di Toscana (Czech & Speake checked)

**Counts:** 29 new files, 21 live, 8 draft. 10 Miller Harris (3 Perfume Oil, 7 Eau de Parfum; all live), 18 Raahi Parfums Attar (10 live, 8 draft), 1 Giardini di Toscana (Oro Toscano Extrait de Parfum, live). 3 new notes (nettle, earl grey tea, terracotta). No new houses (houses.yaml empty).

**Robots:** millerharris.com, raahiparfums.com, giardiniditoscana.com and czechandspeake.com all allow crawling (Shopify robots.txt, no ClaudeBot/anthropic-ai rule, no AI or text-and-data-mining reservation). Text addressed to AI agents on those sites was ignored. Pages were read one at a time in my own Chrome tab, about 4 s apart; no 429, CAPTCHA or block. Page text was read with DOM text only; product lists came from each site's product sitemap.

**Miller Harris:** Scherzo Extrait and Tea Tonique Extrait do not exist in the house's product sitemap, so nothing to read. New: Lumière Dorée, Rose Silence and Tea Tonique Perfume Oil (house product name "Perfume Oil 9ml"; Rose Silence tab title also says Eau de Parfum, followed the product name); Dance Amongst the Lace (perfumer Bertrand Duchaufour per page), L'Eau Magnetic (perfumer Angeline Leporini per page), Citron Citron (unlayered, no labelled pyramid), Le Jasmin, Lost in the City, Wander Through the Parks, Violet Ida. Four of these are marked out of stock but still on the site. All layered from the house's HEAD / HEART / LASTING IMPRESSIONS lists.

**Raahi Parfums:** "Attar" IS in lists.yaml (D-020), so Attar products were read. About 45 attar/oil/EDP listings were read; most single-flower attars name 1-2 materials. 18 got passports (all notes unlayered, flat house lists; Amber Aura, Frangipani and Raas Leela merge list and description because they differ). 8 are drafts with 3 specific notes (generic items like "spice", "white florals", "floral dew" excluded). 24 skipped for fewer than 3 notes (see skipped.csv). Ruh / Absolute Oil products not read (label not in lists.yaml).

**Giardini di Toscana:** all 19 other products already in catalogue. Oro Toscano Extrait de Parfum is on the site (Sold out) with a full pyramid; added live. Perfumer not named (Silvia Martinelli referred to as the author of the signature but not credited as perfumer), so not_verified.

**Czech & Speake / Régime des Fleurs:** the six products already exist as Eau de Parfum; the site only has cologne-named 4-piece travel sets. Nothing added.

**For review:** note mappings are curator guesses (nettle, earl grey tea, terracotta; Champa flower to champaca; "Baies roses" kept as pink berries; Wet earth to earth; Damp soil to soil; Lemon aquatic accord to aquatic). Editorial fields are a draft. No bottle blocks. No launch years stated anywhere (not_verified).
