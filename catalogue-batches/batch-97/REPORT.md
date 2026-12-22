# Batch 97 - Roja Parfums (house sweep)

**Counts:** 58 new files written, **58 live, 0 draft**, 0 assignments skipped (5 non-assignment items logged in skipped.csv). validate-batch 97: 0 errors.

**Source:** the house's own site, rojalondon.com (www.rojaparfums.com redirects there). One official product page per passport; each page labels top / heart / base notes, so layers are `published`. Listing read from the house's collection pages (pages 1-12) and its sitemap, plus each product page, in Chrome. No bot check, captcha or block was met; robots.txt allows these pages and was read first.

**Covered:** every perfume on the site in Parfum or EDP, one passport per perfume per concentration (women, men, unisex, Aoud line, Isola, boutique exclusives such as Harrods, Goodman's, Bergdorf, Neiman Marcus, country editions).
Already in the catalogue and untouched: Danger Pour Homme Parfum, Scandal Pour Homme Parfum, Elysium Pour Homme EDP. Danger and Scandal Pour Homme have no current page on rojalondon.com.

**Not added (skipped.csv):** hair perfumes (not in lists.yaml, D-025). Also left out, not perfumes to wear: candles, diffusers, reed refills, travel and discovery sets, gift sets, Crystal bottle editions and sizes of the same perfume and concentration (one passport each).

**Notes added (17):** casmir wood, may flower, grass, dry woods, cashmere, velvione, chlorophyll accord, rose oxide, palmarosa, butter, scone, patisserie accord, caramelised nuts, caramelised sugar, grand marnier, snowflake accord, elemodor cyclescent. Mapped to existing notes: Rose de Mai to rose, Jasmin de Grasse to jasmine, Orris / Orris Sur Cedre / Orris Butter to iris (merged where two appear in one layer, both wordings in display), Aoud / Aoud Wood / "A garwood" to oud, Cassis to blackcurrant, Baies Rose to pink berries, Candyfloss to cotton candy, Gurjum to gurjun balsam, Anise to aniseed, Moss Base / Moss Notes / Mosses to moss.

**Left out as generic or not materials:** "Citrus", "Citrus Notes", "Green Notes", "Spice Notes", "Hivernal".

**Doubts for a reviewer:**
- Launch year and perfumer are not_verified everywhere (not on the pages; no press searched). Pages quote Roja Dove in a "Perfumer's Insight" but do not credit the composition.
- Danger Pour Femme: page title says Parfum, the only size label says 75ml EDP. Stored as Eau de Parfum. Sold out at check time.
- Elysium Pour Femme: one page sells both EDP and Parfum, and a separate Parfum page exists; the notes differ slightly (tuberose only on the EDP page). Each passport follows its own page.
- Burlington 1819 lists only top and base; Espresso Aoud only heart and base; Qatar's only top note is "Citrus" (generic), so heart and base only.
- Amber Aoud Crystal page shows the same notes as the Aoud page, under an "Amber Aoud" title. Crystal editions treated as bottle editions, not separate passports.
- Apex Eau Intense and Elysium Eau Intense: house label is EDP, "Eau Intense" kept in the name.
- Boutique exclusives (Harrods, Goodman's, Bergdorf, Neiman Marcus) have live pages on the house site and are included.
- Sold-out items: stock status was not used to decide currency (page live, D-019).
- Computed accords look fair. Two small oddities: Lost in Paris computes sweet, citrus, spicy (no fruity); Roja Parfum (the house's "ROJA" perfume) reads amber-first.
- Process note: /tmp/gen is shared with other sessions; another session's gen.py overwrote mine mid-run and I accidentally ran it once. It wrote into catalogue-batches/batch-96 only. Please check batch-96 was not altered.
