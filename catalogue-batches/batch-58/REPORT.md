# Batch 58 - Burberry (house sweep)

**Counts:** 40 distinct fragrance products found on burberry.com (US, UK, INT, ROW, AE, BE pages and the UK sitemaps). 9 already in the catalogue (Her EDP, Her EDP Intense, Her Elixir, Goddess EDP, Hero EDT, Mr. Burberry EDT, Touch EDT, Brit for Her EDP, Weekend for Women EDP). New: 31 assignments, **30 files written (18 live, 12 draft), 1 skipped**. validate-batch 58: 0 errors.

**Sources:** one official burberry.com product page per perfume (US where readable, else UK). Listing pages (us/int/row/ae/be `/l/beauty/...`, `/c/burberry-hero/`, `/c/burberry-goddess/`, `/c/burberry-prorsum/`) and `uk.burberry.com` product sitemaps were used to list products. robots.txt was not violated (paths used are not disallowed). The tool served stored copies dated Oct-Dec 2026. The top-level `/c/beauty/fragrance/` page returned only a country selector; some `us`/`uk` listing URLs returned client errors, so other regional listings were used. No bot block was worked around.

**Live (18):** Her EDT; Goddess Amber Vanilla (EDP Intense); Hero EDP; Mr. Burberry EDP; Touch EDP; London EDP; London EDT; Burberry for Women EDP; Burberry for Men EDT; Weekend for Men EDT; My Burberry EDP; My Burberry Blush EDP; My Burberry Black Parfum; Prorsum Collection Garden Rain, Cashmere Embrace, Knight, Kensington Trench, Est. 1856.

**Drafts (12, only 3 verified notes):** Her Wisteria EDP; Her Parfum; Goddess Parfum; Goddess EDP Intense; Hero Parfum; Hero Parfum Intense; Hero Elixir; Brit for Her EDT; Brit for Him EDT; Prorsum Collection Open Skies, Gabardine, London.

**Skipped (skipped.csv):** Her London Dream EDP: search shows product pages on many country sites but every fetch failed, and it is on none of the Her listings read.

**Not assigned (reasons):**
- Refills (Hero EDP, Hero EDT, Hero Parfum, Hero Parfum Intense, Goddess EDP, EDP Intense, Parfum, Amber Vanilla), gift sets (Her, Goddess, Hero), body/shower products, and other sizes of the same product.
- Burberry Signatures line (Windsor Tonic, High Tea, Midnight Journey, Garden Roses, Hawthorn Bloom, Tudor Rose, Amber Heath, Snow Blossom, Oud Storm, Rose Ember, Golden Haze; two "collectable limited edition" versions): in the UK sitemap only; the product URLs now show a listing page, no product page (D-019).
- Her Blossom, Her Petals, Brit Rhythm, Burberry Body, Burberry Classic, Mr. Burberry Indigo/Element, Touch for Men: not found as products on any current page (some are only named in category blurbs).
- Pages whose concentration label is already an existing passport: Mr. Burberry EDT, Touch EDT, Her EDP (not redone).

**Notes added to vocabulary (12):** petrichor, salty mineral, cotton, cashmere, berries, rain, amyris, maple syrup, wisteria, clementine, vanilla wood, dewberry. Mapped to existing notes: green pear to pear, pink peppercorn to pink pepper, damask and centifolia rose to rose (merged in My Burberry EDP, both wordings in display), oak moss to oakmoss, liquorice to licorice, Longjing tea to tea, white oudwood to oud, orange marmalade to orange, tonka to tonka bean, cedarwood oils to cedar.

**Perfumers/years:** only where the house page names them: My Burberry Blush and My Burberry Black Parfum (Francis Kurkdjian), Prorsum Collection (Garden Rain Caroline Sabas, Open Skies Violaine Collas, Gabardine and Cashmere Embrace Nisrine Grillié and Yann Vasnier, London Mathieu Nardin, Knight Tanguy Guesnet, Kensington Trench Meabh McCurtin, Est. 1856 Florian Gallo). All launch years not_verified (no press searched).

**Doubts for a reviewer:**
- Page text was read through a fetch tool that summarises pages; wording like "Top"/"heart" labels and note lists should be spot-checked against the live pages for the layered ones (My Burberry EDP, Weekend for Men EDT) and for the house_prose ones (Her Parfum, Goddess Parfum, My Burberry Blush).
- Several perfumes were kept unlayered because the page names layers only in part or uses its own words ("solar notes", "lower tones"): London EDP/EDT, For Women, For Men, Mr. Burberry EDP, Goddess Amber Vanilla.
- Names: "Burberry for Women" and "Burberry for Men" are the house's own names (existing catalogue ids use "Brit for Her", "Weekend for Women"). London EDP is the women's Burberry London and London EDT the men's. The Weekend EDT page is titled just "Burberry Weekend"; its notes match the men's, so it is named "Weekend for Men" (not stated on the page).
- Currency: Her EDT, Brit for Her EDT, Brit for Him EDT, For Women, For Men, London EDT/EDP, Weekend EDT, Touch EDP, Mr. Burberry EDP and My Burberry Black have live product pages (Add to Bag) but do not appear in the current US/ROW women's or men's listings I could read. Weekend EDT (UK) and Hero EDP, Her Parfum (US) carry "Coming Soon / not available" text while being in listings or sitemaps.
- Prorsum "accord" notes: I recorded house-named accords that read as scents (petrichor, morning rain, salty mineral, cashmere, English berries) and skipped generic ones (vegetal accord, blonde woods accord) and non-materials (Gabardine Headspace). Kensington Trench is live only because "morning rain" counts as a fourth note; Cashmere Embrace relies on "cashmere accord". Without those two they would be drafts.
- Goddess Amber Vanilla: category page says "Parfum", product page Eau de Parfum Intense; product page used.
- Wisteria: "musky trail" treated as generic, so it is a draft; Hero Elixir "leathery vanilla" recorded as vanilla only.
- My Burberry Black: "amber patchouli" recorded as patchouli. The page text "renowned perfumer Francis Kurkdjian" is taken as the perfumer credit.
- Computed accords that look off: Goddess Parfum "sweet, leathery, fruity" (suede maps to leathery); Burberry London EDT shows "smoky" first (tobacco, leather, oakmoss). Nothing bent to fit.
- The new notes' mappings (cotton, cashmere, petrichor, rain, salty mineral) are curator judgement.
