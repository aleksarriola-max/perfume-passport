# Batch 27 report

**Counts:** 20 files written (17 live, 3 draft), 9 lines in skipped.csv (2 skipped, 7 ids replaced). Validator: 0 errors, 3 draft warnings. None of the 22 was already in catalogue/perfumes. All 22 were reached; no tool usage limit was hit.

**Drafts**
- azzaro-wanted-by-night-edp: the house page (EN and FR) gives only a "woody, ambery, spicy" accord, no materials (0 notes).
- dolce-and-gabbana-light-blue-pour-homme-eau-de-parfum-intense: the house names only lemon and clary sage (2).
- montblanc-explorer-ultra-blue-edp: top bergamot, base patchouli; heart "marine accord" is not a material (2). The Canadian page shows it sold out online and the French/Belgian URLs redirect to a listing without it, so check it is still current.

**Skipped**
- chloe-nomade-absolu-de-parfum: chloe.com pages (US, GB, AU) are robots-disallowed or refused automated access. Not bypassed.
- marc-jacobs-daisy-eau-so-fresh-edt: marcjacobs.com is robots-disallowed. Not bypassed. (Mancera's own domain also refused robots, but manceraparfums.com was readable.)

**Changed id/concentration** (old ids in skipped.csv with "Replaced by")
- jean-paul-gaultier-le-beau-le-parfum-edp -> ...-eau-de-parfum-intense (house label).
- paco-rabanne-1-million-elixir-parfum -> ...-parfum-intense (house label).
- giorgio-armani-my-way-intense-edp -> giorgio-armani-my-way-eau-de-parfum-intense (name My Way, label Eau de Parfum Intense).
- valentino-born-in-roma-donna-intense-edp -> valentino-born-in-roma-donna-eau-de-parfum-intense.
- dolce-and-gabbana-light-blue-intense-pour-homme-edp -> ...-light-blue-pour-homme-eau-de-parfum-intense.
- burberry-her-elixir-edp -> burberry-her-elixir (house label "Elixir de Parfum", stored as the list value Elixir).
- gucci-guilty-parfum -> gucci-guilty-pour-homme-parfum (same product, full name).
- Kept as assigned: armani-emporio-armani-because-it-s-you-edp, montale-arabians-edp (the house product is Arabians Tonka), prada-paradoxe-intense-edp (house label Eau de Parfum).

**New houses:** none.

**Notes added (notes.yaml):** red currant, champagne, peach blossom, ambrofix, chinotto, pepperwood, grape.

**Synonyms used:** "Santal Wood" as sandalwood; "Madagascar Black Pepper" as black pepper; "Wild Rosemary" as rosemary; "Cedarwood" as cedar; "Dark Red Berries" as red berries; "Bitter Almond" as almond; "Peach Tree Flower" as peach blossom; "Champagne Rosé" as champagne; "Turkish Rose and Bulgarian Rose" as one rose; "Black Grape" as grape; "Violet Leaves Accord" as violet leaf; "Moss Accord" as moss; "French Lavandin Abrialis" as lavandin; "Lemon Sfumatrice" as lemon.

**Doubts for Aleks**
- Launch years are not verified for any perfume (house pages give none; I did not look for two independent sources). No perfumer is named on any house page, so all are not_verified.
- Armani Because It's You: the UK page gives layers but no concentration; Eau de Parfum rests on the title of the house's international page as listed in search (the page redirected when fetched). Second source key h2. Please double-check.
- Partial pyramids (D-011): 1 Million Elixir, Born in Roma Donna Intense and Paradoxe Intense have 3-note house pyramids, so each is one unlayered list of all house-named notes. Versace Eros Flame keeps its 7-note pyramid; extra materials from its description are excluded.
- Ambrofix (Prada) kept as its own note, not merged with ambroxan; mapped amber + woody by judgement. Champagne mapped fruity + fresh, chinotto citrus + fruity, grape fruity + sweet, by judgement.
- Gucci Guilty Pour Homme Parfum: the house text uses opening/heart/base wording, but I treated it as unlayered rather than house_prose; revisit if you want layers.
- Burberry Her Elixir: the label "Elixir de Parfum" is stored as Elixir (not in lists.yaml as such).
- Computed accords to check: 212 VIP Rosé (fruity, floral, musky, spicy: spicy comes from pink pepper); Eros Flame (woody first, citrus last, though the house family is hesperidic/amber/woody); Prada Paradoxe Intense (no citrus though neroli is the top note; neroli maps floral first).
