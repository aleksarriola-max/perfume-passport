# Batch 216 - Korres and Fresh (skincare brands with own fragrance ranges)

**Counts:** 16 new files, 16 live, 0 draft. 12 Korres + 4 Fresh. 4 new notes, 2 new houses. `validate-batch.ts 216`: 0 errors.

**Korres** (korres.com, Greek skincare, own Shopify store). robots.txt read first: standard Shopify file, no ClaudeBot/anthropic-ai block, no AI or text-and-data-mining reservation; it carries text addressed to AI agents (agents.md, UCP/MCP endpoints), ignored. 12 product pages read one at a time in my own Chrome tab (US store); no 429, CAPTCHA or block. Each page labels Top/Heart/Base Notes, so layers are published. The product titles state the concentration: 11 Eau de Toilette and 1 Eau de Parfum (Aegean Bronze). Perfumer and launch year not stated: not_verified. Notes were read from the page's description (product JSON-LD, the same text as the page).

**Fresh** (fresh.com, US skincare, own site). robots.txt allows crawling, no AI restriction. The fragrance listing shows 6 Eau de Parfum; 4 are on sale and were read (Rose Morning, Hesperides Grapefruit, Citron de Vigne, Sugar Lychee). Pages label head / heart / "soul" notes; "soul" is stored as the base layer (judgment call, in each review_notes). Perfumer and launch year not stated.

**Mapping choices (for review):** cedarwood to cedar, oak moss to oakmoss, black currant to blackcurrant, Italian/Amalfi lemon to lemon, Orris to iris, Mastic tree absolute to mastic, Brazilian Rosewood to rosewood, Oriental Lily to lily, Vanilla Bean to vanilla, white sandalwood to sandalwood, "Musky" to musk; displays kept. New notes (curator guesses): black sugar, burnt sugar, lemon tree leaves, pinot accord.
**Generic entries left out** (no named material), recorded in review_notes: Korres Kyma "Watery", Lefko "Powder", Sikinos "Salty Notes".

**Skipped (see skipped.csv):** Molton Brown (robots.txt names ClaudeBot/anthropic-ai, ai-train=no), Rituals (only 3 notes per perfume), Bella Freud, Neal's Yard Remedies, Ulla Johnson, Pixi (each under 5 perfumes), Lush (no pyramid or concentration), The Maker (no official site found), Fresh Lily Jasmine and Sugar Lemon (Notify Me, not on sale), minis, sets, duos.
Only two houses qualified; a third was not found. No bottle blocks.
