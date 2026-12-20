# Batch 21 report

**Status: incomplete.** The WebFetch tool hit its usage limit partway through (reported reset: 2026-12-16 13:00 America/New_York), so 5 assignments were never researched and one file is a placeholder draft. They are listed below as "not reached" and should be picked up on resume (remove their skipped.csv lines when you write them).

**Counts:** 13 files written (12 live, 1 draft), 7 lines in skipped.csv: 1 real skip, 1 replaced id, 5 not reached. None of the 19 was already in catalogue/perfumes under another id. I checked by name across catalogue/perfumes and every batch folder. `npx tsx scripts/validate-batch.ts 21` reports 0 errors (1 warning, for the draft).

**Assignments file:** batch 21's assignments.csv came without `id` and `house_key` columns. As in earlier batches, I added both in front of the original columns and changed nothing else. All house keys already exist, so batch-21/houses.yaml is not needed and was not created.

**Draft**
- serge-lutens-la-fille-de-berlin-edp: the current house page (Eau de parfum, add to cart) verifies the concentration, but the text the fetch tool could read had no note list (only an INCI tab). The UK house page and the press reviews (Now Smell This 2013, Bois de Jasmin, Kafkaesque) could not be read because of the fetch limit. Its editorial values are placeholders.

**Skipped**
- byredo-super-cedar-edp: byredo.com product URLs show up in a site search, but every fetch is robots_disallowed. So the page can't be checked as current (D-019), and its label and notes can't be read. Same problem as Rose of No Man's Land in batch 18.
- Not reached (WebFetch limit): acqua-di-parma-colonia-essenza-edc, penhaligon-s-halfeti-leather-edp, chanel-sycomore-edp, dior-oud-ispahan-edp, hermes-un-jardin-sur-la-lagune-edt. On resume, link Colonia Essenza to acqua-di-parma-colonia-edc and Halfeti Leather to penhaligon-s-halfeti-edp through other_versions.

**Changed id/concentration**
- initio-rehab-edp became initio-rehab-extrait-de-parfum. The house page labels Rehab "Extrait de Parfum" in its Hedonist Collection card. Only retailers say EDP. This is the same case as Musk Therapy in batch 18. The old id has a "Replaced by" line in skipped.csv.
- Baccarat Rouge 540 Extrait is named "Baccarat Rouge 540", concentration Extrait de Parfum, like the house's own title and the existing EDP passport. The id is the full house key plus -extrait-de-parfum. (The EDP passport uses the older `mfk-` prefix.)

**other_versions:** the BR540 Extrait links to mfk-baccarat-rouge-540-edp, and Hacivat X links to nishane-hacivat-extrait. The originals in catalogue/ were not edited, so the links only go one way for now. A reviewer may want the back-links added when merging.

**Notes added:** turmeric (spicy, heart; spicy/woody) and tolu balsam (amber, base; amber/sweet), both for Rose Prick; kalamansi (citrus, top; citrus/fresh) and mate (green, heart; green/aromatic), both for Under the Lemon Trees. Kalamansi is kept apart from lime because it's a different fruit.

**Synonyms used:** orris as iris (Millésime Impérial); orange flower as orange blossom; Ambrox as ambroxan; green apple as apple; Pua noa noa (Tahitian gardenia) as gardenia; "benjoin" as benzoin; green tea extract as tea; two Café Rose roses as one rose; "cardamom accord" and "sandalwood accord" as cardamom and sandalwood (ruling 4).

**Doubts for a reviewer**
- BR540 Extrait: its launch year (2015, disputed) is copied with its sources from the EDP passport under ruling 9. I didn't re-read those sources. The perfumer isn't verified because the house page names no one.
- Millésime Impérial: "Blackcurrant & Violet Leaves" could mean blackcurrant fruit or leaves, so I left blackcurrant out. I also left out the "salty marine accord" as generic. That leaves 6 notes.
- Greenley: the house gives only petitgrain in the heart. The launch year is unverified because NST (Sep 2020) and Perfumer & Flavorist (Mar 2021) both report it as new.
- Under the Lemon Trees: NST (Dec 2018, pre-order) and P&F (Feb 2019) disagree on the year, so none is shown. NST also calls it EDP, but the house says EDT.
- Ylang 49: the fetch didn't show a plain add-to-cart button for the main product, only a quantity selector and shipping options. Please confirm by hand that it's on sale.
- Althaïr: the page has add to cart for 125 ml, but the iconics strip marks it sold out.
- Hacivat (catalogue): the Hacivat X house page dates the original Hacivat to 2017, and nishane-hacivat-extrait has its launch year not_verified. That could be filled in.
- Launch years or perfumers that are single-source or unverified: Althaïr perfumer (NST: Merati-Kashani and Ermenidis), Café Rose perfumer (BdJ: Antoine Lie), Straight to Heaven year (NST 2007, pre-launch), Lemon Trees perfumer (P&F: Violaine Collas). Millésime Impérial, Hacivat X, Rehab and Rose Prick have no perfumer source at all.
- Computed accords: Rose Prick leads with spicy (turmeric, Sichuan pepper), ahead of floral. That's plausible for the house's spiky-rose idea, but a reviewer may expect floral first. Ylang 49 and Rehab lead with woody ahead of floral or aromatic. Millésime Impérial shows no aquatic because its marine accord is excluded. L'Ombre dans l'Eau leads with green (blackcurrant leaf and bud), which suits it. The others look plausible.
