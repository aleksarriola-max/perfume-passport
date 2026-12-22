# Batch 63 - Mugler (house sweep)

**Counts:** about 36 distinct fragrance products found on Mugler's own sites (mugler.com US/CA, mugler.co.uk, inter.mugler.com, mugler.fr). 7 already in the catalogue (A*Men EDT, Alien EDP, Alien Goddess EDP, Alien Man EDT, Angel EDP, Angel Elixir EDP, Angel Nova EDP). 30 candidates assigned: **23 files written (18 live, 5 draft), 7 skipped.** `validate-batch 63`: 0 errors.

**Method and limits:** house pages only (no retailers). Category pages on every site show only 6 products with "Load more" (robots.txt blocks the query-string paging, so I did not page); the list was completed from line pages (Alien, Angel, A*Men, Les Exceptions, Starlicious, Cologne), the UK nav/house pages, and search hits restricted to Mugler domains. The fetch tool returns stored copies (Sep-Dec 2026) and a "server error" banner often appears on pages, so "current" means "listed on the site in those copies". No bot block hit; sitemap URLs returned client errors and I did not work around them. A few more Mugler products may exist that I could not list.

**Live (18):** Angel Blush EDP; Alien Pulp EDP; Alien Hypersense EDP; Alien Extraintense EDP; Alien Goddess Supra Florale EDP; Alien Goddess Intense EDP; A*Men Stellar EDP; A*Men Fantasm EDP; Angel Fantasm EDP; Angel Nova EDT; Starlicious Berry Licorice EDT; Mugler Cologne EDT; Les Exceptions: Over The Musk, Chyprissime, Ambre Redoutable, Mystic Aromatic, Naughty Fruity, Wonder Bouquet (all EDP).

**Drafts (5, only 3 house-named notes):** Angel Stellar EDP (bergamot, pistachio, bourbon vanilla); Starlicious Pistachio Praline EDT; Starlicious Pineapple Musk EDT; Womanity EDP (fig wood, fig leaf, caviar); Les Exceptions Cuir Impertinent EDP (leather, osmanthus, star anise).

**Skipped (skipped.csv):** A*Men Pure Havane and A*Men Ultimate (listed in search, but every page fetch failed); Les Exceptions Fougère Furieuse (only on mugler.fr, no concentration or notes stated); Aura Mugler and Angel Eau Croisière (mugler.com puts them under "discontinued-products"); Angel Muse (only an old page, on no current listing); Alien Flora Futura (price N/A, out of stock, on no listing). Also not assigned: all refills, gift sets and mini discovery sets, shower gels, body lotions, deodorant, candle, purse spray; "Angel Elixir Eau de Parfum Florale" is the same product (M020604286) as the existing Angel Elixir passport; "Innocent" and "Aura Mugler" appear only as navigation categories.

**Notes added to vocabulary:** cactus flower, caviar (mineral / aquatic + musky), brioche. Mapped to existing notes: damask rose to rose, white musk to musk, grey amber to amber, cedarwood to cedar, tobacco leaves to tobacco, mirabelle plum to plum, everlasting flower to immortelle, dark chocolate to chocolate, green mandarin to mandarin, bourbon vanilla to vanilla, wheat bran to wheat. No new house (mugler exists).

**Changed ids/concentrations:** none. Names: Les Exceptions scents are named "Les Exceptions <scent>" with the ids to match; Mugler Cologne id is `mugler-cologne-edt`.

**Years/perfumers:** launch year only where the page states it (A*Men Stellar 2025, Angel Stellar 2025, A*Men Fantasm 2024, Angel Fantasm 2024). Perfumers only where the house page names them. No press searched, so everything else is not_verified.

**Doubts for a reviewer:**
- Alien Goddess Supra Florale: heading says "Perfume", meta title and comparison text say EDP; stored as Eau de Parfum. D-017 would give "Perfume" if the heading is taken as the house label.
- A*Men Fantasm: one image alt text says Eau de Toilette; page text and title say EDP (used).
- Alien Goddess Intense, Angel Nova EDT: pages are live and not marked discontinued but every size was out of stock in the stored copy. Flora Futura was dropped on the same ground plus no listing; the line between them is a judgement. Angel Nova EDT launch (page: 2021) not used because the original is 2020.
- Layers: Hypersense, Extraintense, Goddess Intense, A*Men Fantasm and Angel Fantasm have pages whose table and description disagree, so they are unlayered. A*Men Stellar, Angel Nova EDT and Naughty Fruity use `house_prose` from description wording that names top/heart/base but is not a labelled pyramid.
- Over The Musk: "white florals" named without a material, so no floral note. Ambre Redoutable: vanillin and coumarin are not recorded as notes.
- Many pages are stored copies with a server-error banner; Angel Stellar's UK page was the only one read for it.
- Computed accords: Womanity (green, aquatic, woody) is driven by caviar mapped to aquatic; it describes a salty accord and may read oddly. Cuir Impertinent shows floral, leathery, spicy (no smoky from the leather accord). Nothing else looked clearly wrong.
- Editorial values (family, seasons, occasions, tags) are drafts for Aleks, as on every file.
