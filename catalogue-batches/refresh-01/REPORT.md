# Refresh 01: official source fixes

Accessed date for all refreshed sources: 2026-12-13. `npm run validate`: 0 errors.

Counts: 18 perfumes. 15 sources fixed, 15 bottles added. 3 had no current official page and were left unchanged (Davidoff Cool Water Woman, Elizabeth Arden Green Tea, Ralph Lauren Polo Blue). 3 files had claim changes (Burberry Her, Bvlgari Man in Black, Miss Dior). YSL Libre had its source key renamed.

## Per perfume

**burberry-her-edp** (`burberry_her`)
- New URL: https://us.burberry.com/her-eau-de-parfum-50ml-p40804581
- Re-checked: concentration (EDP, supported); violet, jasmine, amber.
- Claim changes: the new page names only "red and dark berries" and a "white woody accord", so it no longer supports violet, jasmine or amber. They stay verified on GCI Magazine plus Now Smell This (I re-read Now Smell This, and it lists all three). I dropped the "Creamy Amber" display.
- Bottle: added.

**bvlgari-man-in-black-edp** (`bvlgari_mib`)
- New URL: https://www.bulgari.com/en-gb/product/MAN-IN-BLACK-EDP
- Re-checked: concentration, perfumer (Alberto Morillas) and all 7 notes.
- Claim changes: the new page has a redesigned refillable bottle and names tuberose, leather accord, benzoin and guaiac wood. It does not name rum, iris or tonka bean. Under the current-formula rule I removed those three (notes can only be verified or disputed). That leaves exactly 4 notes, so the perfume stays live. The page now labels top/heart/dry-down, but its top names no material, so the list stays unlayered.
- Bottle: added (opaque matte black).

**bvlgari-omnia-crystalline-edt** (`bvlgari_omnia_cryst`)
- New URL: https://www.bulgari.com/en-au/product/42056
- Re-checked: concentration, perfumer. The notes it describes match the editorial-page pyramid.
- Claim changes: none. The page says the bottle was redesigned and the scent is unchanged.
- Bottle: added.

**calvin-klein-eternity-edp** (`ck_us_eternity`)
- New URL: https://www.calvinklein.us/en/women/fragrance/fragrance/eternity-eau-de-parfum-for-women/LX000100-000.html
- Re-checked: concentration and the full labelled pyramid (10 notes). All match.
- Claim changes: none.
- Bottle: added.

**davidoff-cool-water-woman-edt** (`davidoff_cw`)
- No current official page found. zinodavidoff.com/fragrances is now a slideshow landing page, its site search did nothing, and web searches turned up only retailers. File left as is.

**dior-j-adore-edp** (`dior_jadore_edp`)
- New URL: https://www.dior.com/en_us/beauty/products/j%E2%80%99adore-eau-de-parfum-Y0998031.html
- Re-checked: concentration and all 4 notes (all supported).
- Claim changes: I trimmed the displays to what the page says. Removed the Comoro Islands origin and "Indian" for the sambac, and changed the rose display to "Damascus Rose".
- Bottle: added.

**dior-miss-dior-edp** (`dior_miss_dior_edp`)
- New URL: https://www.dior.com/en_int/beauty/products/miss-dior-eau-de-parfum-E000001556.html
- The old Y0996347 page now says "page not available".
- Re-checked: concentration, launch year (1947), formula_note and the notes.
- Claim changes: the EDP has been reinvented. The new page names only Centifolia rose absolute, vanilla, tonka bean absolute and a sandalwood accord. I removed lily of the valley, peony, iris, musk and benzoin under the current-formula rule. That leaves 4 notes, so it stays live.
- Bottle: added.

**elizabeth-arden-green-tea-edt** (`arden_green_tea_edt`)
- No current official page found. The UK site's searches show only Green Tea flankers, gift sets and a trio, with no standalone original Green Tea EDT. The old link was a 2-piece set, not the main bottle. File left as is.

**frederic-malle-musc-ravageur-edp** (`malle_musc_ravageur`)
- New URL: https://www.fredericmalle.com/product/19566/50126/parfums/musc-ravageur/by-maurice-roucel
- Re-checked: concentration, perfumer and all 6 notes, including the 3-note labelled pyramid. All supported.
- Claim changes: none.
- Bottle: added.

**lalique-encre-noire-edt** (`lalique_en`)
- New URL: https://us.lalique.com/products/encre-noire-eau-de-toilette-m13201-1-1/
- Re-checked: concentration, all 4 notes and the house_prose order. All supported.
- Claim changes: none.
- Bottle: added (opaque black glass).

**le-labo-santal-33-edp** (`lelabo_santal33`)
- New URL: https://www.lelabofragrances.com/santal-33-147.html (same path, now on the www host)
- Re-checked: concentration and the 5 house-named notes.
- Claim changes: none.
- Bottle: added.

**montblanc-legend-edt** (`montblanc_legend_collection`)
- New URL: https://www.montblanc.com/en-us/fragrances/collection/legend
- Re-checked: the labelled EDT pyramid (6 notes) and concentration.
- Claim changes: none.
- Bottle: added, with `source: montblanc_legend_100`, because the bottle was seen on the 100 ml product page.

**nina-ricci-l-air-du-temps-edt** (`nr_adt_edt`)
- New URL: https://www.ninaricci.com/fragrance/product/lair-du-temps-eau-de-toilette
- Re-checked: concentration, 1948, Francis Fabron and the labelled pyramid (6 notes).
- Claim changes: none.
- Bottle: added.

**penhaligon-s-halfeti-edp** (`pen_halfeti`)
- New URL: https://www.penhaligons.com/us/en/p/halfeti-eau-de-parfum-100ml--000000000065225962
- Re-checked: concentration plus oud accord, bergamot, rose (black rose) and grapefruit.
- Claim changes: none.
- Bottle: added.

**ralph-lauren-polo-blue-edt** (`rl_poloblue`)
- No current official page found. The old ralphlaurenfragrances.com EDT SKU now redirects to a "discontinued-products" page not found. The Polo Blue collection page lists the Parfum, the EDP and only an EDT 3-piece gift set. The ralphlauren.com fragrance URL returns "couldn't find that page". File left as is.
- Reviewer: under ruling 6 this passport may need to move to the EDP. That is outside this refresh.

**viktor-and-rolf-flowerbomb-edp** (`vr_flowerbomb_edp`)
- New URL: https://us.viktor-rolf.com/fragrance/flowerbomb-eau-de-parfum-by-viktor-rolf-VKR_002.html
- viktor-rolf.com/products now returns 404 (that domain is fashion only).
- Re-checked: concentration and the labelled peony / Centifolia rose / freesia layers. All supported.
- Claim changes: dropped the "accord" displays, because the new page doesn't use that word.
- Bottle: added.

**ysl-libre-edp** (special case)
- Renamed the key `ysl_libre_edt` to `ysl_libre_edp` everywhere in the file.
- New URL: https://www.yslbeautyus.com/fragrance/womens-fragrances/libre/libre-eau-de-parfum/109YSL.html (yslbeauty.com EDP links redirect US visitors there)
- Re-checked: concentration, perfumer and all 5 notes.
- Claim changes:
  - The EDP page now also supports concentration, lavender, orange blossom and vanilla, and I added it as a source for them.
  - It names only Carlos Benaïm, so the perfumer claim (Anne Flipo and Carlos Benaïm) now cites WWD and Now Smell This. I re-read Now Smell This, and it credits both.
  - Neroli and mandarin stay verified on the two 2019 press sources.
- Bottle: added.

**zara-red-temptation-edp** (`zara_rt`)
- New URL: https://www.zara.com/us/en/red-zara-temptation-edp-80ml--2-71-fl--oz---p20110972.html (same item; the UK page now redirects to search)
- Re-checked: concentration and the house_prose order and notes.
- Claim changes: none.
- Bottle: added.

## Doubts for a reviewer

- **Miss Dior:** the perfumer (François Demachy) and formula_note rest on the Dior Türkiye page about the previous version. The reinvented EDP's page names no perfumer, so both may be out of date.
- **Flowerbomb:**
  - The new page credits four perfumers, adding Dominique Ropion. The perfumer claim, from press, lists three.
  - The `vr_flowerbomb_page` collection source is on viktor-rolf.com and is probably dead. It was not in my list, so I didn't change it.
- **Encre Noire:** the new page labels a full pyramid. That could justify `basis: published` (cypress top; vetiver heart; cashmere wood and musk base). I left it unchanged.
- **Man in Black:** the earlier review note saying press and the house page agree is now outdated. My new note explains the change.
- **Bottles:** colours were picked by eye from small photos, so treat them as approximate.
- **Penhaligon's Halfeti:** the juice colour was hard to read behind the large label.
- **Validator notes:** removing rum, iris, peony, benzoin and lily of the valley may leave some vocabulary entries unused. These show only as warnings, and I didn't edit notes.yaml. Other perfume files appeared in the catalogue during this run (205 to 215). They aren't mine.
