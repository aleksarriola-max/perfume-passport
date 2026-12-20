# Batch 21 report

**Counts:** 18 files written (13 live, 5 draft), 2 lines in skipped.csv (Byredo Super Cedar skipped, Rehab EDP id replaced). The 5 assignments that were "not reached" on the first pass are now written: Colonia Essenza and Halfeti Leather (live, with other_versions), and Sycomore, Oud Ispahan and Un Jardin sur la Lagune (drafts). None of the 19 was already in catalogue/perfumes under another id when I started.

**Problem for the coordinator: the validator now fails with 26 errors, all "duplicate id" / "same house + name + concentration".** Between my first and second pass, 13 of my batch-21 files were copied into catalogue/perfumes/ (timestamps 12:41 to 12:48 on 2026-12-20). Only tom-ford-rose-prick-edp is byte-identical to my copy; the other 12 differ, i.e. they are earlier snapshots of my files (e.g. La Fille de Berlin there is still the 0-note draft). I did not touch catalogue/. Once the five new files are merged and the 12 stale copies are replaced by (or reconciled with) the batch-21 versions, or the batch folder is retired, the validator should be clean: apart from the duplicates it shows only draft warnings.

**Second-pass changes**
- La Fille de Berlin: now has rose and pepper from the house's UK page ("spicy rose eau de parfum with hints of pepper"), launch year 2013 and perfumer Christopher Sheldrake (Now Smell This and Bois de Jasmin, both Feb 2013). Still a draft (2 notes); the only longer note list found is Luckyscent's, a retailer.
- Sycomore (draft, 3 notes: vetiver, cedar, vanilla): launch year (1930 original vs 2008 Les Exclusifs release) and perfumer (Polge vs Sheldrake with Polge) left not_verified because sources differ.
- Oud Ispahan (draft, 2 notes: oud, rose): Now Smell This (2012) adds labdanum and sandalwood and credits Demachy, but is a single source. The Indonesian page is out of stock.
- Un Jardin sur la Lagune (draft, 3 notes: magnolia, pittosporum, Madonna lily): Hermès fetch worked; 2019 and Christine Nagel come from the house page.
- Halfeti Leather: house pyramid has 3 notes, so unlayered per D-011 (bergamot, plum, leather, plus oud); incense and dried fruits dropped as generic. 2020 and Christian Provenzano from the house.
- New note pittosporum added to notes.yaml.

**Assignments file:** batch 21's assignments.csv came without `id` and `house_key` columns. As in earlier batches, I added both in front of the original columns and changed nothing else. All house keys already exist, so batch-21/houses.yaml is not needed and was not created.

**Draft**
- La Fille de Berlin (2 notes), Sycomore (3), Oud Ispahan (2), Un Jardin sur la Lagune (3): fewer than 4 house-named notes; see the second-pass notes above.

**Skipped**
- byredo-super-cedar-edp: byredo.com product URLs show up in a site search, but every fetch is robots_disallowed. So the page can't be checked as current (D-019), and its label and notes can't be read. Same problem as Rose of No Man's Land in batch 18.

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
