# Batch 12 report

**Counts:** 18 files written (15 live, 3 draft), 10 lines in skipped.csv: 5 real skips, 2 already in the catalogue and 5 id changes. `npx tsx scripts/validate-batch.ts 12` reports 0 errors.

**Drafts**
- chanel-bleu-de-chanel-parfum: only 2 notes (cedar, New Caledonian sandalwood). The house page and its staff Q&A name no more, and AFP adds only "citrus".
- jean-paul-gaultier-le-beau-edt: only 3 notes (bergamot, coconut wood, tonka bean). The house, Now Smell This and Osmoz all give the same three.
- dolce-and-gabbana-the-one-for-men-edp: only 3 notes (Tarocco blood orange, clary sage, sandalwood). A press search found only retailers.

**Skipped**
- No current official product page (D-019): al-rehab-choco-musk-perfume-oil (alrehab.com is the official site, but its home page doesn't list Choco Musk and its search is blocked to robots), hollister-wave-for-him-edt (only retailers came up, and hollisterco.com couldn't be fetched), american-eagle-ae-original-edc (ae.com's cologne listing has no AE Original).
- Concentration not in lists.yaml: dior-sauvage-elixir-elixir. "Elixir" isn't in the list, and Dior's page uses no listed concentration. skipped.csv records the house notes I found.
- Already in the catalogue: giorgio-armani-stronger-with-you-intensely-edp (as emporio-armani-stronger-with-you-intensely-edp) and valentino-uomo-born-in-roma-edt (as valentino-born-in-roma-uomo-edt).

**Changed ids and names**
- ysl-myslf-edp became yves-saint-laurent-myslf-edp, and dolce-gabbana-the-one-for-men-edp became dolce-and-gabbana-the-one-for-men-edp, to use the catalogue's house keys. The existing dolce-and-gabbana-the-one-edp is the women's The One, so the men's EDP is not a duplicate.
- chanel-bleu-de-chanel-parfum-parfum became chanel-bleu-de-chanel-parfum, with the name "Bleu de Chanel" and concentration Parfum, to match chanel-bleu-de-chanel-edp.
- clive-christian-x-for-men-perfume became clive-christian-x-masculine-perfume. The house now sells it as "X Masculine".
- Concentration "Perfume" (D-017) is used for Clive Christian X Masculine ("20% perfume concentration"), Louis Vuitton Imagination, and Kilian Angels' Share and Love, Don't Be Shy.

**Polo Blue:** ralph-lauren-polo-blue-edp is written from the current Ralph Lauren EDP page. Its pyramid differs from the EDT's. Top is bergamot and cardamom, heart is Blue Orris accord (as iris) and clary sage, and base is vetiver and Patchouli Coeur. Nothing is reused from the EDT file. The EDP page names no year or perfumer, so both are not_verified; the EDT's 2002/2003 and Benaim/Laudamiel are not carried over. The EDT file is untouched.

**Houses added:** clive-christian, d-s-durga ("D.S. & Durga"), kilian ("Kilian Paris"), louis-vuitton, phlur.

**Notes added:** cognac (gourmand, top, sweet/woody), dragon fruit (fruity, top, fruity/fresh), hibiscus (floral, heart, floral/fruity), spearmint (aromatic, top, aromatic/fresh), spruce (woody, top, green/woody), sweet pea (floral, top, floral/fresh), treemoss (green, base, green/woody, the same as oakmoss, per D-015).

**Doubts for a reviewer**
- X Masculine: I'm assuming it is the same perfume as X for Men under a new name; batch 11 assumed the same. The page summary also listed cinnamon in the base; I record it once, in the heart.
- Imagination: the year 2021 rests on the dates of two launch articles (Robb Report Malaysia in June, Wanted in August); neither prints a release date. I record the house's key note "Amber" once, as ambroxan ("Ambrox"), because its text names Ambrox.
- MYSLF: the perfumer is disputed. Luxus Plus credits Andrier, Raynaud and Maisondieu; Now Smell This credits Raynaud only. I record Ambrofix as ambroxan.
- Miss Dior Blooming Bouquet: the current house notes (sweet pea, bergamot, rose, peony, white musks) differ from Osmoz's 2014 list, so the scent seems to have been reworked. The year and perfumer (2014, Demachy) are left not_verified.
- Bleu de Chanel Parfum: the launch year is the original's, 2010 (rule 9). The perfumer, Olivier Polge, has only AFP explicitly behind it.
- Herod: both sizes showed as sold out on the house page, though the page itself is live. The One for Men: the house pages show no price or bag button. Both may need a check that they are still sold.
- Missing Person: the house lists musk in both top and base, and the file keeps it in both.
- Kilian Love, Don't Be Shy: the house writes it "Love, don't be shy"; the file keeps the assignment's capitalisation.
- accessed dates are 2026-12-15, the real access date.
- Computed accords: Burning Barbershop computes aromatic, floral, sweet, fresh, citrus, with no smoky, because its only smoky element is the "Burnt Oil" accord, which I left out as it isn't a material. Missing Person puts musky last, even though it is sold as a musk scent. The others look plausible.
