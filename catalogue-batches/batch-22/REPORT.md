# Batch 22 report

**Counts:** 20 files written (19 live, 1 draft), 4 lines in skipped.csv (2 skipped, 2 ids replaced). Validator: 0 errors, one draft warning. None of the 22 was in catalogue/perfumes under another id.

**Draft**
- hermes-terre-d-hermes-parfum: the house page names only cedar, grapefruit and shiso (3 notes, no layers). Perfume Shrine (2009) lists a longer pyramid, but it is a single press source and Now Smell This's list comes from a UK retailer's text, so neither counts.

**Skipped**
- bvlgari-aqva-pour-homme-edt: bulgari.com product pages (41369, 91152, 91156, 91122) return only a gift-selection or homepage shell, so the page can't be read or confirmed as current (D-019).
- dolce-and-gabbana-devotion-edp: the current house page is labelled Eau de Parfum but names no notes ("bright top notes, sensual base notes"; "vanilla notes" in the meta text only), no year, no perfumer.

**Changed id/concentration (old ids have "Replaced by" lines in skipped.csv)**
- jean-paul-gaultier-ultra-male-edt became jean-paul-gaultier-ultra-male-edt-intense: the house sells only "Eau de Toilette Intense" (D-020). Both house pages show "Exclusive Out of Stock".
- xerjoff-alexandria-ii-edp became xerjoff-alexandria-ii-perfume: the house page says "Type: Perfume" (D-017); only the URL slug and image names say parfum/EDP. Page shows 50 ml and 100 ml sold out.

**New houses:** Lattafa and Afnan (batch-22/houses.yaml, both United Arab Emirates).

**Notes added (notes.yaml):** rangoon creeper, mandora, shiso, incense, ginger flower, mace, castoreum, dates, teak.

**Synonyms used:** frankincense as olibanum (Epic Man); green tangerine and tangerine as mandarin (Olympéa, Yara); night blooming jasmine as jasmine; black suede as suede; red seaweed as red algae; muguet as lily of the valley; "Amber Woods", "Ambery Wood Accord" and "Amber Wood" as amberwood; "Dates Accord" as dates; "Sugared Moss" as moss (D-015); Indonesian pepper as pepper.

**Sources of note:** lattafa.com redirects to lattafa-usa.com, so both are treated as Lattafa's own site. Afnan notes come from us.afnan.com and uae.afnan.com.

**Doubts for Aleks**
- Libre Le Parfum: concentration "Parfum" comes from the product name; neither YSL page shows a separate concentration line. Launch year left unverified (only Now Smell This, Aug 2022). Four notes from the house (lavender, orange blossom, saffron, Bourbon vanilla); press adds mandarin, ginger, bergamot, honey, vetiver but looks like reworded YSL copy. The US page showed a server error and no add-to-bag; please confirm it is on sale.
- Lattafa Yara: the fetched US page is the 10 ml roll-on / 20 ml oil, whose title says "Edp Spray"; lattafa.com gives no concentration. Eau de Parfum is recorded, but check the 100 ml label. Heart notes are generic (gourmand accord, tropical fruits), so there are only top and base notes.
- Lattafa Khamrah: the two house pages disagree on the heart (lily of the valley vs mahonial); only notes both give in the same layer are recorded. 100 ml variant shown as "sold out or unavailable".
- Armaf Club de Nuit Intense Man: spec field says Eau de Toilette, title says EDT, meta description says EDP. EDT taken.
- Afnan 9pm: UAE page's prose (pear, lavender, mint) contradicts its own note list; only the structured list used.
- Gucci Bloom: four notes, but musk comes from the house's Gucci Stories interview, not the product page. Jasmine kept as plain jasmine (interview says jasmine sambac). Orris is press-only, so left out.
- Gucci Guilty Pour Femme: year and perfumer unverified. NST says the original Guilty is 2010; I did not confirm that this eau de parfum is a different composition.
- Eau des Merveilles: nine notes, six of them from two press pieces (Now Smell This 2006, CaFleureBon 2020) that describe the long-standing formula, not the current bottle. Oak and cedar are left out.
- Tuscan Leather and Amouage Epic Man have a verified year but one has no verified perfumer (Epic Man: only Now Smell This names Randa Hammami). Several other passports have no year or perfumer verified: Sailing Day, Alexandria II (CaFleureBon only: 2012, Chris Maurice), Kayali Juicy Apple, Phlur Heavy Cream (the EDP was due 20 Oct 2026; the original mist's year wasn't found), Khamrah perfumer, Yara perfumer, Armaf, Afnan.
- Several house pages showed no plain add-to-bag (Fame, Olympéa, Angel Nova, Sailing Day, Epic Man sold out, Kayali pre-order/out of stock, Phlur "join membership to purchase"). Each has a note in its review_notes.
- Terre d'Hermès Parfum launch year is 2006 (the original, ruling 9); the house Parfum page says 2009 for the concentration.
- Computed accords: Sailing Day shows amber, floral, powdery, fresh, aquatic and no citrus or green; plausible for its seaweed/ambergris base. Epic Man leads with spicy (many spices), then woody, leathery, smoky, musky; fine. Gucci Bloom shows sweet and musky beside floral only because of the four-note list. Chance Eau Fraîche leads with woody (teak, vetiver) ahead of citrus; teak was added as woody only, so a reviewer may prefer a different mapping.
- The two "Replaced by" lines are there only so the validator's assignment check passes.
