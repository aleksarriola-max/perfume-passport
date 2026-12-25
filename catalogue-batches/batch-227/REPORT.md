# Batch 227 - catalogue gap audit (D.S. & Durga, Santa Maria Novella)

**Counts:** 13 new files, 13 live, 0 draft. D.S. & Durga 7 (had 3), Santa Maria Novella 6 (had 1). 5 new notes (maple, wet wood, dry leaves, pine rosin, tree resin), 0 new houses. validate-batch 227: 0 errors.

**Selection:** from the candidates, houses with 1-12 perfumes and their own site. Maison Crivelli has 19 perfumes (out of range); Tiffany and Trussardi are licensed. Picks: Aesop, D.S. & Durga, Dossier first.
- Aesop: Cloudflare "Just a moment" bot check on the fragrance page; stopped, not retried (skipped.csv).
- Dossier: robots.txt names ClaudeBot (and Claude-SearchBot, Claude-User); skipped unread.
- Replaced by Santa Maria Novella; Shiseido was tried as a further replacement but has no current fragrance listing on its US or UK sites, so it yielded nothing.

**Method:** own Chrome tab (closed at the end), robots.txt first for each house; one page at a time with 4 s pauses (Aesop's robots asks Crawl-delay 5, and no Aesop product page was opened). Text addressed to AI agents inside the Shopify robots.txt files was ignored. No 429 seen. Read pages: D.S. & Durga product pages on dsanddurga.com, and us.smnovella.com product pages (the site the existing Melograno passport cites).

**D.S. & Durga:** Amber Kiso, Big Sur Eucalyptus, Black Magenta, Bowmakers, Cognac Reign, Coriander, Ain't That Sweet. Each page is titled/labelled Eau de Parfum and lists Top, Heart and Base notes.
**Santa Maria Novella:** Incenso, Ambra, L'Iris, Magnolia, Bizzarria, Gelsomino. Each page says Eau de Parfum and lists Top, Heart and Base notes under "The notes".

**For review:**
- Mappings: Japanese Cedar and Cedarwood to cedar, Sawara Cypress to cypress, Pacific Spray to sea spray, Eucalyptus Globulous/Cone to eucalyptus (top and base, never twice in one layer), Orris Concrete/Fiorentina to iris, Magenta Dianthus to dianthus, Violin Varnish to varnish accord, Maplewood to maple wood, Condensed Milk to milk, Date to dates, Limousin Oak to oak, Tonka to tonka bean, Magnolia Champaca to champaca, Timur Pepper to timur, White Rose Accord to rose. "Asahi Zuru Maple" got a new note "maple" (not the wood).
- Left out as generic or non-material: Outdoors Accord, Antique Wood, Sweets, Bizzaria Accord.
- Ain't That Sweet's page title is only the name; the product label on the page says Eau de Parfum, so the concentration is taken from that label.
- Launch year and perfumer not on any page: not_verified. Editorial fields are a curator draft. No bottle blocks, no prices.
- Not done: see skipped.csv (about 10 more D.S. & Durga EDPs and the rest of Santa Maria Novella, volume only).
