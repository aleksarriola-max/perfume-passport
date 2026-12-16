# Batch 11 report

**Counts:** 10 files written (10 live, 0 draft), 15 skipped (one of them is the Roja id change). `validate-batch.ts 11` reports 0 errors.

**Skipped**
- Already in the catalogue (6): maison-francis-kurkdjian-baccarat-rouge-540-edp, dior-homme-intense-edp, ysl-y-edp, jo-malone-wood-sage-sea-salt-cologne, jo-malone-english-pear-freesia-cologne, dolce-gabbana-light-blue-edt. These assignments use house keys (ysl, jo-malone, dolce-gabbana) and ids that differ from the catalogue's (yves-saint-laurent, jo-malone-london, dolce-and-gabbana), so the duplicates weren't caught when the batch was assigned.
- Concentration can't be verified (6): lattafa-asad-edp and lattafa-yara-edp (only retailers, plus lattafa-usa.com and a lattafa.com blog post whose ownership is unclear), afnan-9pm-edp (no house site found), mancera-cedrat-boise-edp (the house page names notes but no concentration), bath-body-works-a-thousand-wishes-fine-fragrance-mist (the mist page is behind a captcha), louis-vuitton-imagination-edp (the house calls it only "Perfume").
- Concentration not in lists.yaml (2): al-rehab-choco-musk-perfume-oil ("Perfume Oil"; not researched) and clive-christian-x-for-men-perfume (the house says "20% perfume concentration"; same question as O-002). skipped.csv records the facts found, so either can be written quickly once Aleks decides.
- roja-elysium-pour-homme-parfum-cologne: replaced, see below.

**Notes added:** hay (green, heart, aromatic/sweet), passion fruit (fruity, top, fruity/sweet), white pepper (spicy, top, spicy only).

**Houses added:** armaf, glossier, roja (Roja Parfums), victoria-s-secret.

**Changed id/concentration:** Roja no longer sells Elysium Pour Homme Parfum Cologne. Its page offers Parfum (50 ml) and EDP (100 ml), so this is written as roja-elysium-pour-homme-edp. The page has one pyramid that isn't tied to either concentration.

**Judgement calls and doubts**
- The brief's `npx tsx scripts/validate-batch.ts catalogue-batches/batch-11` fails ("No batch folder"): the script takes only the number. Use `npx tsx scripts/validate-batch.ts 11`.
- accessed dates are 2026-12-13, the real access date, not the brief's 2026-12-12.
- Glossier You: Into The Gloss (Glossier's own editorial site) is counted as official for the perfumers and the year. Now Smell This independently agrees.
- Thank U, Next: LUXE Brands' press release on PR Newswire Asia is counted as official (licensee, D-010). "Macaroon Sugar" is left out. The name is styled "Thank U, Next" as the house writes it.
- Bombshell: "Vanilla Orchid" is recorded as orchid, because the house's making-of article lists orchid and no vanilla. The perfumer is disputed between Adriana Medina (house article) and Mark Knitowski with Givaudan (2010 release). Cedar, amber and musk come only from the house's making-of article.
- Chergui: the house names no notes, so all 9 notes come from Bois de Jasmin and Now Smell This, which agree. Bois de Jasmin's list read "hay sugar" and is taken as hay. The year is disputed: 2001 (Bois de Jasmin) vs 2005 (Now Smell This, the export Eau de Parfum).
- Allure Homme Édition Blanche: the year and perfumer come from the 2008 EDT Concentrée. Now Smell This gives the year only through its review date (Mar 2008); Osmoz states 2008.
- Armani Code: the notes come from the current (2023 relaunch) house page. The perfumer is not verified: the 2004 credit has one source and may not apply to the current formula.
- Bad Boy: the product page says "Pink and White Pepper" and "Clary Sage"; the press kit says "Red and White Pepper" and "Sage". The product page is used.
- Computed accords: Glossier You leads with fruity, because ambrette's and pink pepper's secondary accords are both fruity. It reads more musky and woody, so a reviewer may want to look at the existing ambrette mapping. Bad Boy leads with sweet. The others look plausible.
