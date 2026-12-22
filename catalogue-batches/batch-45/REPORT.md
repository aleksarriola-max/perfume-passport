# Batch 45: Hermès house sweep (2026-12-21)

## Counts
- Perfumes found on hermes.com (US, UK, FR, CA listings; names + concentrations in scope): 77 (16 already in the catalogue, 54 written here, 7 skipped).
- Files written: 54 (5 live, 49 draft). Skipped: 7. Validator: 0 errors.
- Almost all drafts are drafts for one reason: Hermès names only 2 or 3 "main raw materials" per product, with no pyramid, so fewer than 4 verified notes.
- Live: 24 Faubourg EDP, 24 Faubourg EDT, Barénia EDP, Elixir des Merveilles EDP, L'Ambre des Merveilles EDP.

## Skipped (skipped.csv)
- Calèche Soie de Parfum, 24 Faubourg Eau délicate, Oud Esma (Essence de parfum), Cardamusc (Essence de parfum): house labels "Soie de parfum", "Eau délicate", "Essence de parfum" are not in lists.yaml concentrations. If you add them, these four can be done (current pages exist).
- Brin de Réglisse: no current official page found (not in the Hermessence listings).
- Eau de basilic pourpre: named in a section heading on the US Colognes page, no product page.
- Eau de narcisse bleu: NOT REACHED. Every hermes.com page I tried (LU, BE, CH, SG, UK) returned an error, so I could not confirm it is still sold. Not a house reason; needs a retry.
- Also not done: Musc Pallida "Essence de parfum" (same label problem), refills/travel sets/gift sets/body care (not separate perfumes).
- Fetch note: hermes.com often failed on the US page but worked on another country's page of the same product; each file says which site was opened. No bot checks were bypassed.

## Notes added (notes.yaml)
butterfly lily, black lemon, lantana, kumquat, oleander, olive wood, tamanu, marjoram, ginseng, ginkgo, hawthorn, massoia, green pepper.
Not added (generic or not a material): Physcool, "mineral coral accord", "lava stone", "grasses", "fresh herbs", "warm wood".

## Doubts for the reviewer
- L'Ambre des Merveilles: the French page showed it as unavailable online ("Me notifier") on 2026-12-21. The page is current but check it is still sold before release.
- Vanilla (L'Ambre) and chocolate / ambergris accord (Elixir) come from the one-line house descriptions, not the "main materials" line; that is what lifts both to 4 notes.
- Disputed fields: perfumer of 24 Faubourg (house Maurice Roucel vs Perfume Intelligence Bernard Bourgeois, applies to both files), perfumer of Amazone (house Maurice Maurin vs Perfume Intelligence Hilton McConnus), launch year of Poivre Samarcande (2004 vs Wikipedia 2006), launch year of Concentré de pamplemousse rose (house 2009 vs Now Smell This 2011).
- Rouge Hermès: year 2000 (first release under this name; started as Parfum d'Hermès 1984). Perfumer left not_verified.
- Musc Pallida EDP: launch year left not_verified (first seen 2018 as an essence; the EDP looks like a 2026 addition). Reviewer decision.
- Rule 9 years: Barénia EDP Intense carries 2024 (original), Terre d'Hermès EDP Intense carries 2006 (reusing the sources on the existing Terre passports; I did not reopen them), H24 EDP 2021, Voyage Parfum 2010 (the house Parfum page says 2011).
- Years with Now Smell This's house list plus Perfume Intelligence or Wikipedia as the two sources: those pages are indexes; the individual reviews were not each opened.
- Elixir des Merveilles, Kelly Calèche EDP: perfumer comes from press/reference, not the house page.
- Computed accords that look off: Hiris (powdery, floral, fine), Eau de citron noir (smoky from guaiac wood, plausible), Cuir d'Ange and Violette Volynka (leathery fine), Oud Alezan (floral, woody, leathery: oud maps to woody/leathery; looks odd for an oud-rose scent), L'Ombre des Merveilles (smoky from incense/black tea; plausible). Nothing changed.
- Editorial values are curator drafts, as in every file.
