# Batch 83 - Parfums de Marly (house sweep)

**Counts:** 36 fragrances found on parfums-de-marly.com (EU store; 53 products in the Fragrances collection, the rest are sets, duos, coffrets, travel formats, discovery sets, gifts). 11 already in the catalogue (Althaïr, Carlisle, Delina, Galloway, Greenley, Herod, Layton, Pegasus, Percival, Perseus, Valaya). New assignments: 21. **21 files written (21 live, 0 draft), 5 skipped.** validate-batch 83: 0 errors.

**Sources:** each perfume's own product page (parfums-de-marly.com/products/<slug>). Concentration is taken from the page title or the page's own description. The house labels top/heart/base itself, so notes are `published` layers. No launch years or perfumers are on the pages, so both are not_verified (no press searched). robots/bot blocks: none hit. A region popup was closed with its X. Pages were read one at a time with 2-3 s pauses.

**Concentrations (house wording):** Eau de Parfum (Palatine, Oriana, Haltane, Kalan, Sedley, Athalia, Godolphin, Delina La Rosée, Safanad, Meliora, Cassili, Oajan, Valaya Exclusif); Parfum (Althaïr Exclusif, Pegasus Exclusif, Layton Exclusif, Delina Exclusif); Extrait de Parfum (Crécy, Valero, Eragon, Carios; the Les Extraits line).

**Skipped (skipped.csv):**
- Athénaïs and Castley: the house page names no concentration anywhere (title, description, ingredients), and retailer labels are not allowed.
- Valaya Hair Perfume and Delina Hair Perfume (Body Line): "Hair Perfume" is not added (D-025).
- Delina Body Oil: body-care oil, not a concentration in lists.yaml.
- Not assigned at all: sets, travel duos/sets, coffrets, discovery sets, samples, GWP items, body/hand creams.

**Notes added to vocabulary:** none (all mapped to existing notes).

**Mappings worth a glance:** Ambrox -> ambroxan; Cedrat -> citron; Chantilly (Oriana) -> whipped cream; Red Thyme -> thyme; Cedarwood -> cedar; Lavander (Kalan, house typo) -> lavender; Bourbon Vanilla/Vanilla Bean -> vanilla; Musks/White Musks -> musk.

**Doubts for a reviewer:**
- Oajan: house base list ends with "Davan" (cut off). Probably davana, but left out of the notes rather than guessed (9 notes remain).
- Cassili: "Currant" (not blackcurrant or red currant) left out.
- Generic words not recorded as notes: "Woods" (Crécy), "Blond Woods" (Godolphin), "White Flowers" (Cassili, Valaya Exclusif).
- Chantilly -> whipped cream is my reading of the word.
- "Parfum" vs Extrait: the four Les Extraits perfumes say "Extrait de Parfum" in the house text; the Exclusifs are labelled just "Parfum" in the page title.
- Meliora is sold out on the site but its page and listing are current. Palatine and Valaya Exclusif show only as standalone products in the JSON/collection pages of the EU store; Palatine does not appear in the Fragrances grid but its product page is live.
- Sedley accords read aromatic/citrus first; nothing looked wrong in the computed accords.
- Editorial values are drafts. Source date 2026-12-22.
