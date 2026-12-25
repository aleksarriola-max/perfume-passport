# Batch 223 - catalogue gap audit (Ormonde Jayne, Phlur, Marc-Antoine Barrois)

**Counts:** 12 new files, 12 live, 0 draft. Ormonde Jayne 6 (had 4), Phlur 3 (had 3), Marc-Antoine Barrois 3 (had 2). 1 new note (halwa), 0 new houses. validate-batch 223: 0 errors.

**Selection:** houses with key starting l-r, 1-12 perfumes and their own official site. Naomi Goodsir was the third pick but robots.txt lists ClaudeBot and anthropic-ai, so it was skipped unread (skipped.csv) and replaced by Marc-Antoine Barrois.

**Method:** own Chrome tab (closed at the end), robots.txt first for each house (Shopify defaults, no AI-bot names, no AI/TDM reservation). Text addressed to AI agents in the Shopify robots.txt files was ignored. One page at a time with pauses. The Ormonde Jayne sitemap request returned an HTTP error and was not retried; the collection page was used instead. No 429, CAPTCHA or block seen on product pages.

**Ormonde Jayne** (ormondejayne.com): Levant, Damask, Kashmir, Bukhara, Muscat, Tanger. Each page says Eau de Parfum and gives head/heart/soul, stored as top/heart/base like the existing passports.
**Phlur** (phlur.com): Father Figure, Cherry Stem, Golden Rule. Each page says 50mL Eau de Parfum and gives top/heart/base. Father Figure names Frank Voelkl as perfumer.
**Marc-Antoine Barrois** (marcantoinebarrois.com): Aldebaran, Tilia, Encelade, each with one unlayered notes list (D-011) and Quentin Bisch named as perfumer.

**For review:**
- Marc-Antoine Barrois concentration comes from the "Eaux De Parfum" category line on the page, not from the product text. Same as the existing B683 and Ganymede passports.
- Mappings: Deodar to cedar, Orange Brandy to brandy, Mineral/Dry Amber to amber, Orris Root and Iris Flower (Father Figure heart) to a single iris, Bukhara "Peach Blackcurrant" split into peach and blackcurrant (house prose names both). "Balsamic Accord" left out as generic.
- Launch year not on any page: not_verified. Editorial fields are a curator draft. No bottle blocks, no prices.

**Not done (skipped.csv):** Naomi Goodsir (robots), the three Marc-Antoine Barrois Extraits, about 25 more Ormonde Jayne parfums and six more Phlur perfumes (volume, not a block).
