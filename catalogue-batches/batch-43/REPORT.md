# Batch 43 report: Chanel (house sweep, 2026-12-21)

Validator: `npx tsx scripts/validate-batch.ts 43` gives 0 errors.

## Counts
- Chanel's listings: women 163 and men 97 results on the US site (the page counts include sets, refills, twist-and-spray formats and body care), plus Les Exclusifs (26 entries), Les Extraits (11) and Les Eaux (7 sprays). Collapsed to distinct name + concentration this is about 90 perfumes.
- Already in the catalogue (31 `chanel-` ids): skipped from the assignment list.
- Assigned 58. Files written 56 (34 live, 22 draft). Skipped 2 assigned rows, plus 8 unassigned items logged in skipped.csv with reasons.
- Files: `assignments.csv`, `skipped.csv`, `notes.yaml`, `perfumes/*.yaml`. No `houses.yaml` needed (chanel already exists).

## How the list was found
Chanel US collection pages (women, men, Les Exclusifs, Les Extraits, Les Eaux, and each line: N°5, Coco Mademoiselle, Chance, Gabrielle, Coco, Allure, N°19, Cristalle, Bleu, Allure Homme, Allure Homme Sport, Égoïste, Pour Monsieur, Antaeus), plus the French site's women page. Pagination (`?page=2`) is blocked by robots.txt and was not bypassed. The main women/men pages were therefore only read for page 1, and the per-line pages were used instead. Lines whose pages themselves have a "View more" (N°5 shows 19 of 30, Coco Mademoiselle 14 of 27, Chance 12 of 30) may hide a product I did not see. Nothing was stopped by fetch quota.

## Skipped
- chanel-beige-extrait-de-parfum: house page shows "Sold out" (D-019).
- chanel-no5-extrait: the only page is the sold-out set; no separate current page confirmed.
- Not assigned, not a lists.yaml concentration or not a perfume: Coco Mademoiselle Crush Absolu ("Ambery - Intense"), Coco Mademoiselle L'Eau Privée ("Eau Pour la Nuit"), Coco Mademoiselle Hair Perfume, Chance Eau Fraîche Hair and Body Oil, the Les Exclusifs Scented Body Oils, All-Over Sprays, Sheer Moisture Mists, Fragrance Primers.

## Drafts (22), all under 4 house-named notes
31 Rue Cambon EDP (3), Allure EDT (3), Allure Homme Sport Cologne (3), Allure Homme Sport Superleggera EDP (2), Allure Sensuelle EDP (3), Bel Respiro EDP (0, the house names no materials), Bleu de Chanel L'Exclusif Parfum (2), Bois des Îles EDP (3), Boy Chanel EDP (2), Chance Eau Fraîche EDP (3), Chance Eau Tendre EDP (2), Chance EDT (3), Chance Hair Mist (3), Cristalle Eau Verte EDP (3), Cristalle EDT (3), Jersey EDP (3), La Pausa EDP (3), N°19 EDT (2), Paris-Deauville (3), Paris-St. Moritz (2), Paris-Venise (3), Sycomore Extrait de Parfum (3).

## New notes
`hawthorn` (floral, heart; floral + sweet) for Beige. Everything else maps to existing notes (white musk to `musk`, rose geranium to `geranium`, pink peppercorn to `pink pepper`, cistus labdanum to `labdanum`, frankincense to `olibanum`).

## Doubts for a reviewer
- **Stored copies.** Nearly every Chanel page came back as a stored copy (retrieved Sep to Dec 2026), not a live load. Each showed a price and Add to bag, but D-019 stock should be confirmed live. Coromandel and 1932 Extraits showed the button but "Loading in progress" with no stock text. The Les Exclusifs pages list "starting from $355" next to a $595 6.8 oz price.
- **Eau de Cologne**: the page's metadata says "Eau de Parfum" and its text "Eau de Toilette"; the product title is Eau de Cologne, which I used.
- **Pour Monsieur EDP**: the catalogue already has Pour Monsieur EDT (1955). Chanel now sells an Eau de Parfum; Now Smell This calls the 1988 version an "Eau de Toilette Concentrée". Perfumer given as Henri Robert (original) only.
- **Disputed years**: N°5 Eau Première (2008 house vs 2007 NST), N°19 EDT (1970 house vs 1971 NST), Allure Homme (1999 Wikipedia vs 1998 NST), 1957 (2018 NST vs 2019 10 Magazine), Le Lion (2020 NST vs 2021 The Gloss). Years inferred from article dates are noted in the files.
- **Not verified for lack of a second site**: Beige, Jersey (Now Smell This only), 1932 perfumer, N°19 Poudré perfumer, Cristalle Eau Verte, Cristalle EDT perfumer, N°5 L'Eau year (NST Sep 2016 vs Wikipedia 2015, uncited), Paris-Paris and Paris-St. Moritz year/perfumer, Chance Eau Fraîche and Eau Tendre EDP perfumer, hair mists, Gabrielle L'Eau.
- Flanker concentrations (Gabrielle Parfum, Coco Mademoiselle EDT, Coco EDT, Gardénia/N°22/etc. Extraits) carry the original perfume's launch year per rule 9; the house gives no date for the new concentration.
- Coromandel: the house history page names Polge only; Wikipedia and Now Smell This add Christopher Sheldrake. I recorded the house value.
- Existing `chanel-cristalle-edp` and `chanel-no-22-edp` ids: Chanel's current Cristalle page lists only Eau Verte EDP and the EDT; I did not check the old Cristalle EDP page.
- Computed accords look reasonable. Cuir de Russie Extrait reads floral first because jasmine and rose outweigh the single birch/labdanum notes; Sycomore Extrait shows sweet because of vanilla. No mapping was changed.
- No `bottle:` blocks were written.
