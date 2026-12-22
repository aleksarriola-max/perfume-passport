# Batch 70 - Frédéric Malle (house sweep)

**Counts:** the house's US perfume listing (fredericmalle.com/products/19566/perfume) shows 34 fragrances. 9 are already in the catalogue (Carnal Flower, Cologne Indélébile, Iris Poudre, Lipstick Rose, Musc Ravageur, Portrait of a Lady, Rose Tonnerre, Synthetic Nature, Vetiver Extraordinaire). 25 new candidates: **24 files written (23 live, 1 draft), 3 skipped.** validate-batch 70: 0 errors.

**Sources:** one official US product page per perfume (description expanded via "Read More"). Notes are the house's headline line plus materials named in its description; all unlayered except The Night, Promise, Dawn and The Moon, whose pages label top/middle/base. No press searched, so launch years are not_verified everywhere; perfumers come from the pages ("by ..."). No bot checks, CAPTCHAs or popups were met.

**Draft (1):** Northern Love (only sandalwood, vanilla, cinnamon named; its "spicy accord" top note names no material).

**Skipped (skipped.csv):** Portrait of a Lady and Promise "Hair Perfume" (label not in lists.yaml, D-025); Sale Gosse EDT (page says "Coming soon", not on sale).

**Notes added:** cassia (floral/sweet), capsicum (spicy/green). Mapped to existing notes: frankincense and olibanum to olibanum, anise to aniseed, pimento to allspice, carrot seed to carrot, amber woods to amberwood, marine blend to marine, Timut pepper and "pepper" (Rose & Cuir) to timut pepper.

**Merged wordings:** Promise middle layer (Bulgarian rose oil + Turkish rose absolute -> one rose entry, both in display); Rose & Cuir pepper/Timut pepper; Acne Studios incense/frankincense.

**Doubts:**
- Sold-out/out-of-stock flags: Lys Méditerranée and Music for a While show "Sold out" by the buy button; The Moon and Acne Studios "Temporarily out of stock". Kept (page still listed). Une Fleur de Cassie and others show "Sold out" only as hidden template text.
- Outrageous!: the page's headline line (neroli, apple, orange blossom) and its details text (mandarin, cedar, ambroxan) differ; all named materials kept.
- Dawn and The Moon: headline notes outside the pyramid (amber wood, cedar; nutmeg) are listed as excluded in review_notes per D-011.
- Monsieur. is stored as "Monsieur" (house writes a full stop). Bigarade Concentrée, L'Eau d'Hiver, Eau de Magnolia and Outrageous! are Eau de Toilette on the pages.
- Hair Perfume passports may be wanted later if Aleks adds the label.
- Accords look reasonable; Rose & Cuir computes smoky (vetiver) - fair.
