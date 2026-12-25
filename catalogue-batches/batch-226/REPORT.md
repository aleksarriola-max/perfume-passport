# Batch 226 - gap fill (Carner Barcelona, BDK Parfums, Vilhelm Parfumerie, Ellis Brooklyn)

**Counts:** 49 new files, 49 live, 0 draft. Carner Barcelona 31 (had 5), BDK Parfums 12 (had 11), Ellis Brooklyn 6 (had 11), Vilhelm Parfumerie 0 (had 4). 3 new notes (timbersilk, galangal, betel leaf), 0 new houses. validate-batch 226: 0 errors.

**Method:** own Chrome tab (closed at the end), robots.txt first for each host (Shopify defaults, no AI-bot names, no AI/TDM reservation; the text addressed to AI agents in them was ignored). One page at a time with 3-4 s pauses. No 429, CAPTCHA or block seen. Existing ids listed first; only ids that did not exist were created. Ids follow each house's pattern (`<house>-<url slug>-edp`; BDK Extrait `-extrait`; Carner Extrait de Parfum `-extrait-de-parfum`).

**Carner Barcelona** (carnerbarcelona.com): product list from the product sitemap. 28 Eau de Parfum plus Bestium, Felino, Drakon and Crema Vainilla (page prints Extrait de Parfum). All pages give Top/Mid-or-Heart/Base.
**BDK Parfums** (read on us.bdkparfums.com; bdkparfums.com redirects there, so sources use the us. host): Rouge Smoking (EDP and Extrait), Nuit de Sable, Oud Abramad, Velvet Tonka (EDP and Extrait), Sel d'Argent, Villa Neroli, Vanille Leather, French Bouquet, Impadia, Vanille Caviar. Oud Paradisio, Silver Ceremony and Stellar Silk are "Absolue de Parfum" and were skipped.
**Ellis Brooklyn** (www.ellisbrooklyn.com): Sweet, Sun Fruit, Vanilla Milk, Florist, Worth Avenue, Isla Sirena. House Top/Mid/Dry mapped to top/heart/base. Perfumers are named on every page and stored. Mists, oils, vials, minis and duos not touched.
**Vilhelm Parfumerie: nothing created.** vilhelmparfumerie.com redirected my tab to us.vilhelmparfumerie.com on every collection and product load (lucky-yellow returned a 404 on .com); the us. pages print no concentration, and the .com product sitemap range could not be used. Logged in skipped.csv with the product names seen.

**For review:**
- Sold-out but live pages used: Nuit de Sable, Oud Abramad, French Bouquet (BDK), Worth Avenue (Ellis, waitlist). Sun Fruit is on a "last chance" sale page. D-019 asks for a current official page; say if sold-out pages should go.
- Dropped as not a single material: Mystikal, Oxygen Accord, Wood Floated Accord, Cosmofruit, Crema Catalana Accord, Lavender Suede Accord, Plum Leaves. Same-layer duplicates kept once (Rose & Dragon rose, Nuit de Sable rose and rose oxide, Impadia rose, Vanilla Milk vanilla); each is listed in that file's review_notes.
- Mappings: orris/Florentine iris to iris, agarwood to oud, olibanum to frankincense, Ambrox Super to ambroxan, Malabar pepper to black pepper, Hot sand accord to sand, Salty/Salted accord to salt, Peony Rose to peony, Cashmere (Ellis Sweet) to cashmere.
- New notes added for review: timbersilk (woody/amber), galangal (spicy/woody), betel leaf (green/spicy).
- Launch year not on any page (not_verified). Carner and BDK perfumers not stored (not in page text; BDK's section is collapsed). Editorial fields are a curator draft. No bottle blocks, no prices.
