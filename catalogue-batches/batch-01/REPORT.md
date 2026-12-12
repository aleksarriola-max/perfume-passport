# Batch 01 report

## Counts

- Assignments: 25
- Files written: 20 (17 live, 3 draft)
- Skipped: 5, plus 1 assignment replaced by a file under a new id (rochas-moustache-edt became rochas-moustache-edp)
- `npm run validate:batch -- 01`: 0 errors, 2 warnings (the two drafts that have only 3 notes)

## Drafts (live: false)

- **dior-dior-homme-intense-edp**: Dior names only 3 notes (iris, ambrette, cedar). The press I found reviews the original Dior Homme, not the Intense, so it supports only the launch year (2005). Perfumer is not_verified.
- **coach-coach-edp**: Coach names only 3 notes (raspberry, Turkish rose, suede musk). Pear, pink pepper and the other notes appear in one press source only.
- **rasasi-hawas-for-him-edp**: rasasi.com would not load. The only house-like page is om.rasasistore.com ("Welcome to Rasasi Perfumes", with regional sister stores), and I couldn't confirm Rasasi owns it. Its description also names sandalwood and cedar, which its own note lists leave out. If a reviewer confirms the store is Rasasi's, this file can go live (10 notes, published layers).

## Skipped

- **jovan-musk-for-men-cologne**: jovanmusk.com was unreachable. Only retailers confirm the Cologne or any notes.
- **moschino-toy-boy-edp**: I found no Moschino product page. The EDP is confirmed by one press site only (two Now Smell This posts) plus retailers. Notes and perfumer (Yann Vasnier) have two press sources, but concentration does not.
- **nautica-blue-edt**: nautica.com returned errors and only retailers and blogs remain. Several similar names (Blue, Pure Blue, Blue Sail) also leave the identity unclear.
- **nautica-voyage-edt**: nautica.com returned errors and there is one press source only (FashionBeans).
- **rochas-femme-edt**: Rochas's site no longer lists Femme (its product URL lands on the catalogue page). The EDT is confirmed by one press source only (Now Smell This 2006). It may no longer be made by the house.

## Changed id / concentration

- **rochas-moustache-edt → rochas-moustache-edp**: Rochas sells Moustache only as an Eau de Parfum. The old id is listed in skipped.csv as replaced. Launch year 1949 is the original, but the current EDP looks like a modern reworking. Its perfumer is not_verified.

## Notes added to the vocabulary (batch-01/notes.yaml)

blackcurrant bud, cade, caraway, galbanum, hyacinth, opoponax, peony, star anise, styrax, amber wood, apricot, narcissus, plum, raspberry, white currant.

Twenty-two other notes I had drafted (coriander, honey, violet leaf, cardamom, lavandin, verbena and others) had meanwhile reached catalogue/notes.yaml through other merges, so I used the main entries. "Incense from Oman" maps to the existing olibanum, and "Tobacco Leaf" to tobacco (as display variants). Other batches may add some of my 15 under different mappings, so check for clashes at merge.

## Doubts for the reviewer

- **dior-sauvage-edp**: Dior's FAQ gives the order (layers from house_prose). Patchouli is named on the same page with no position, and I placed it in the base next to vanilla. Perfumer is not_verified: Dior's Sauvage page credits Demachy only for the Parfum.
- **dior-hypnotic-poison-edt**: Caraway and musk come from two press sources from about 2006, so they may describe an older formula. I placed them in Dior's top and base layers next to the notes the press pairs them with.
- **dior-poison-edt**: The tuberose ingredient text on Dior's Poison page is written about J'adore l'Absolu, which looks like a copy slip. Without tuberose the file still has 4 house notes. Perfumer is marked disputed because Persolaise adds Jean Guichard to Fléchier.
- **dior-miss-dior-edp**: Launch year 1947 follows the "original release" rule, but the current EDP is a much later composition by Demachy. I treated the perfumer source, tr.dior.com, as official; please confirm. Perfumer for dior-miss-dior-originale-edt is not_verified: Wikipedia, citing The Telegraph, gives Vacher and Carles for 1947, and I found no second source.
- **moschino-toy-2-edp**: No house page found. Concentration and notes rest on two press sites (Now Smell This, Moodie Davitt), which probably draw on the same press kit.
- **xerjoff-naxos-edp**: Xerjoff's page says only "Type Perfume", so the Eau de Parfum comes from two press sources (Kafkaesque, Temptalia). Launch year is not_verified.
- **Headline-only checks**: I confirmed the ÇaFleureBon sources for dior-j-adore-edp and rochas-eau-de-rochas-edt from their headlines only.
- **dior-j-adore-edp and dior-fahrenheit-edt**: I relied on Wikipedia only where it cites a book or press. I did not count Fahrenheit's uncited "Maurice Roger" credit.
- **Fetch summaries**: Some house pages came back through the fetch tool's summary rather than verbatim text (Eau de Rochas layers, Miss Dior Originale). Layer positions there are worth a quick look.
- **Computed accords**: Mostly plausible.
  - dior-dune-edt computes as floral, fruity, citrus, with no amber. Dior calls the scent floral-amber, but its only base is an unnamed "woody accord".
  - dior-sauvage-edp computes with no aromatic, even though lavender is in the heart.
  - Neither is a mapping error. Both come from which notes the house names.
Coordinator fixes at merge (2026-12-12):
- dior-sauvage-edp: patchouli removed (house gives it no position; layers never guessed).
- dior-hypnotic-poison-edt: house pyramid has 3 notes -> unlayered per D-011, with press-sourced caraway and musk.
- dior-poison-edt: tuberose removed (house text belongs to J'adore l'Absolu).
- Vocabulary: hyacinth uses the main entry; "amber wood" merged into existing "amberwood".
