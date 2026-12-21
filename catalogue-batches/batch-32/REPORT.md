# Batch 32 report

**Counts:** 23 files written (21 live, 2 draft), 7 lines in skipped.csv (5 perfumes skipped or already in catalogue, 2 ids replaced). Validator: 0 errors. All 22 assignments were reached; no tool usage limit was hit. Of the 23 files, 17 were assigned and 6 are Maison Louis Marie extras (D-023). About 4 to 8 lookups per perfume.

Files by house: Maison Louis Marie 10 (No.02, No.09, No.13 Perfume Oils; No.04 EDP; 6 extras), Serge Lutens 1, Floris 1, Penhaligon's 2, Amouage 2, Tom Ford 1, Diptyque 4, Jo Malone London 2.

**Drafts**
- serge-lutens-fils-de-joie-edp: the house names only three notes (jasmine, musk, civet).
- jo-malone-london-myrrh-and-tonka-cologne-intense: the house names only three notes (lavender, myrrh, tonka bean).

**Skipped** (see skipped.csv)
- maison-louis-marie-no-09-vallee-de-farney-edp-check: already in catalogue (maison-louis-marie-no-09-vallee-de-farney-edp).
- penhaligon-s-ellenisia-edp: penhaligons.com shows Ellenisia only as a 1.5 ml sample listing with no concentration label; no full-size official page could be read (D-019).
- tom-ford-lost-cherry-intense-edp: tomfordbeauty.com sells only Lost Cherry Eau de Parfum (already in catalogue); no Intense. Not substituted.
- le-labo-another-13-parfum-check (name Rose 31 Parfum): the Le Labo Rose 31 page shows no Parfum; Rose 31 EDP is already in catalogue. Not substituted.
- byredo-mixed-emotions-edp: byredo.com is blocked by robots.txt (US and CH pages), so skipped without trying to bypass.

**Changed ids** (old ids in skipped.csv with "Replaced by")
- penhaligon-s-lords-edt -> penhaligon-s-halfeti-cedar-edp (name column was Halfeti Cedar, Eau de Parfum).
- diptyque-fleur-de-peau-edt-check -> diptyque-fleur-de-peau-edt (house sells an EDT and an EDP; EDP already in catalogue).
- Serge Lutens Fils de Joie, the Maison Louis Marie oils and No.04 EDP kept their assigned ids.

**Maison Louis Marie extras (D-023, six of the cap)**: Antidris Cassis EDP, No.12 Bousval EDP, No.14 Icila EDP, No.15 Vanille Infinie EDP, No.03 L'Etang Noir Perfume Oil, No.05 Kandilli Perfume Oil. Still not in the catalogue, left for a later batch (cap reached): Antidris Cassis, No.12 Bousval, No.14 Icila and No.15 Vanille Infinie Perfume Oils, and No.10 Aboukir Perfume Oil. No.01 Scalpay appears on the house site only as a candle; no EDP page was found for No.03, No.05 or No.10.

**New houses:** none.

**Notes added (notes.yaml):** civet, ylang jasmine, tobacco flower, benzoin musk.

**Verified years/perfumers**
- Fils de Joie: 2020 (Now Smell This + Persolaise); perfumer not verified (only the Persolaise title says Christopher Sheldrake).
- Floris Santal Intense: 2024 (house blog + Now Smell This); perfumer not verified.
- Amouage Gold Woman: 1983 and Guy Robert (Now Smell This + Candy Perfume Boy).
- Diptyque: Eau des Sens 2016, Olivier Pescheux (Now Smell This + CaFleureBon); Do Son 2005, Fabrice Pellegrin (Now Smell This + Bois de Jasmin); Tam Dao 2003, perfumer disputed (Molière vs Molière and Pellegrin); Fleur de Peau EDT 2018 (Now Smell This + A&E World), perfumer not verified.
- Not verified (single source or none): Halfeti Cedar (Now Smell This 2020 only), Quercus (1996 from one article), Dia Woman (2002 and Jean-Claude Ellena from CaFleureBon only), White Suede (Now Smell This 2009, one site), Oud & Bergamot (Now Smell This 2010, Christine Nagel, one site), Myrrh & Tonka, and all Maison Louis Marie passports (the house gives neither).

**Doubts for Aleks**
- Many house pages were returned as stored copies by the fetch tool (Penhaligon's, Jo Malone, Diptyque, Serge Lutens, Maison Louis Marie). Worth a spot check on the live site.
- Serge Lutens Fils de Joie: sergelutens.com/products/fils-de-joie-eau-de-parfum-spray redirects to the shop home page, and the product does not appear on the Collection Noire listing I could read. The page used is the Collection Noire path. Confirm the perfume is still sold (D-019).
- Penhaligon's Halfeti Cedar: the house labels only head peach, heart mineral accord, base cedarwood Atlas, so under D-011 one unlayered list is used (peach, cedarwood, plus rum and vanilla from the description).
- Amouage Dia Woman: the house page has a second "Perfume Notes" list that differs slightly from the pyramid (clary sage and peach vs tarragon and bush peach blossom). Only the pyramid is used.
- Jo Malone Oud & Bergamot: notes come from two house pages (story page: bergamot, cedarwood, oud; scent page adds orange), unlayered under D-011. Nothing in the house text gives more.
- Diptyque Eau des Sens: the house calls it a bitter-orange scent made from the whole tree, but lists orange blossom, angelica root, patchouli and juniper as notes. Computed accords are aromatic, floral, woody with no citrus; this follows the house list, not the description.
- Maison Louis Marie No.03 L'Etang Noir: the house lists Vanilla in both middle and base; kept once (middle). "Tobacco Flower" is added as a floral note (not tobacco leaf); "Benzoin Musk" is added as its own note; "Ylang Jasmine" (Kandilli) is kept as the house's single note rather than split.
- Serge Lutens Fils de Joie computes musky, floral, leathery (civet mapped musky plus leathery). It is a draft, so it does not ship.
- Floris Santal Intense: the house story that it follows an 1800s Floris Santal is not its launch year; 2024 comes from the house blog and Now Smell This.
- Lancôme Ô d'Azur and the Etat Libre d'Orange Fils de Dieu are not in this batch (D-023).
