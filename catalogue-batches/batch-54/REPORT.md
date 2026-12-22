# Batch 54 - Versace (house sweep)

**Counts:** the house sells 29 distinct new name+concentration fragrances on versace.com. 9 already in the catalogue or earlier batches (Eros EDT, Eros Parfum, Eros Flame EDP, Dylan Blue [Pour Homme] EDT, Dylan Turquoise EDT, Bright Crystal EDT, Crystal Noir Parfum, Pour Homme EDT, Man Eau Fraiche EDT; ids checked by file, not re-verified). New: 29 assignments, 29 files written, **29 live, 0 draft, 0 skipped**. Validator: 0 errors.

**How the list was found:** versace.com US category pages show only 24 products and need a "load more" (disallowed by robots.txt, so not used). I read the permitted sitemap (sitemap-index.xml -> sitemap-en_us-pdp_0.xml, sitemap-en_gb-pdp_0.xml) and spot-checked the AE and IT ones. US and UK carried the same fragrance set, apart from UK-only Eros EDP 50 ml (size) and no Eros Pour Femme EDT. The three fragrance ranges: men (Eros line, Dylan Blue, Pour Homme, Eau Fraîche), women (Crystal Noir, Bright Crystal, Dylan Blue/Turquoise/Purple/Blush Pink Pour Femme, Eros Pour Femme, Yellow Diamond, Crystal Emerald) and Atelier Versace (16 EDPs). The shell was blocked from versace.com, so every page was read with WebFetch only. Nothing was bypassed.

**Excluded, not fragrances or other forms:** shower gels, body lotions, shampoo, after shave balms, deodorant sprays, body gel. Sizes (30/50/100/200 ml) are one product. No gift sets, candles, minis or refills appeared in the sitemaps.

**Written (29):** Eros EDP; Eros Najim Parfum; Eros Energy EDP; Eau Fraîche Extrême EDP; Crystal Noir EDT; Bright Crystal Parfum; Dylan Blue Pour Femme EDP; Dylan Purple EDP; Dylan Blush Pink EDP; Crystal Emerald EDP; Eros Pour Femme EDT and EDP; Yellow Diamond EDT; Atelier Versace: Ambre Nectar, Patchouli Précieux, Rêve de Myrrhe, Rose Flamboyante, Fleur de Maté, Safran Royal, Encens Suprême, Figue Blanche, Iris d'Élite, Vanille Rouge, Tabac Impérial, Santal Boisé, Cédrat de Diamante, Éclat de Rose, Gingembre Pétillant, Jasmin au Soleil (all EDP).

**Sources:** each passport has its own versace.com US product page as the official source (accessed 2026-12-21). No press sources were searched: years and perfumers are recorded only where the house page states them. Perfumers (house pages): Fleur de Maté Olivier Cresp; Figue Blanche Marypierre Julien; Vanille Rouge and Gingembre Pétillant Jordi Fernandez; Tabac Impérial and Cédrat de Diamante Marie Salamagne; Santal Boisé Christophe Raynaud; Éclat de Rose and Jasmin au Soleil Nathalie Lorson. Launch year only for Eros EDP (2012, original Eros, reusing the two press sources already in the catalogue, rule 9). All other launch years are not_verified (flankers; no sourced year found).

**Layers:** the house labels top/heart/base on every page, so basis is published, except Santal Boisé (only 2 labelled notes plus 2 in the description: one unlayered list, D-011). Fleur de Maté (top + heart only, 4 notes), Cédrat de Diamante (top + heart, 4 notes), Éclat de Rose, Gingembre Pétillant and Ambre Nectar have a missing layer the house did not label; cistus/incense (Fleur de Maté) and vanilla (Gingembre) stay out of the pyramid.

**Notes added (notes.yaml):** cashmere wood (woody/musky), helvetolide (musky/fruity), wormwood (aromatic/green). Not found in other batches' notes.yaml at writing time. No new house (versace exists).

**Doubts for a reviewer:**
- "Pink berries" (Ambre Nectar, Rêve de Myrrhe, Rose Flamboyante) left out as unspecified. "Strawberry apple" (Dylan Blush Pink) left out. "Patchulini" (Patchouli Précieux), Mohanial/Belambre (Dylan Purple), shisolia/pétalia/rosyfolia and clover/forget-me-not accords (Dylan Blue Pour Femme) left out as trade names or non-materials.
- Eros Pour Femme EDP page contradicts itself: title and details say EDP, the "Discover the scent" text says Eau de Toilette and names the EDT's notes. Title and labelled details used.
- Eros Energy and Dylan Blush Pink: US page title says 100 ml, details say 50 ml, and the pages read as out of stock. Both are listed on US and UK sitemaps, so treated as current (D-019); reviewer may disagree.
- Many pages were served from a stored copy (WebFetch notes retrieval dates in Sep-Oct 2026), not live. `accessed` is set to 2026-12-21, the date they were read.
- "Acajou" mapped to mahogany (as the Bright Crystal EDT passport does); "Nymphaea" to water lily; "Jasmine tea" to tea; "orange flower" to orange blossom; "cashmere wood" kept separate from cashmeran.
- Encens Suprême: incense appears in top (essence) and base (resinoid); shown once, in the top. Iris d'Élite: orris in top and base, one iris note in the top. Vanille Rouge: rose in top and heart, shown once.
- Computed accords: Rose Flamboyante computes woody, musky, floral, citrus, spicy (rose is a single heart note); Gingembre Pétillant has no amber/vanilla because the base is unlabelled. Neither mapping was changed.
- Names: Atelier ones are stored without the "Atelier Versace" prefix. Existing "Dylan Blue" (Pour Homme) and "Man Eau Fraîche" (house now says Eau Fraîche) were not changed.
- Regional pages beyond US, UK, AE and IT were not read (120 locales); extra local-only products are possible but unlikely.
