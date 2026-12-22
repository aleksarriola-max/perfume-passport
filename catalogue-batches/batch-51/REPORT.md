# batch-51 Jo Malone London sweep (2026-12-21)

Discovery: the jomalone.co.uk fragrance pages (colognes, view-all-colognes, view-all-cologne-intense, cologne-absolu, 30/50/100ml, gents/cologne) and every product page. WebFetch returned stored copies dated 2026-09 to 2026-12, not live pages. Worth a re-check before release.

Counts
- House lists 43 single fragrances: 28 Cologne (incl. 3 vegetable-series 30ml), 12 Cologne Intense (Special-Edition Myrrh & Tonka is the same scent), 3 Absolu. Gift sets, candles, bath and body excluded.
- Already in catalogue: 12. New assignments: 31.
- Written: 30 files (23 live, 7 draft). Skipped: 1. Validator: 0 errors.
- No Parfum, Eau de Parfum or Eau de Toilette is on any Jo Malone page I opened.

Skipped
- Vetiver & Golden Vanilla Cologne Intense: UK product URL redirects to the homepage; the .fr page shows it sold out (D-019).

Drafts (3 or fewer house-named notes): English Pear & Sweet Pea, Orange Marmalade, Whisky & Cedarwood, Sea Salt & Bergamot, Moonlit Camomile, Scarlet Beetroot (3 each), Hinoki & Cedarwood Cologne Intense (2).

Year and perfumer
- Verified from 2+ press: Pomegranate Noir (2005, Beverley Bayne), English Oak & Hazelnut (2017, Yann Vasnier), Mimosa & Cardamom (2015, Marie Salamagne), Sea Salt & Bergamot (year 2026 only), Poppy & Barley (perfumer Mathilde Bijaoui only).
- Everything else is not_verified. Several have a single press hint, written in review_notes: Ginger Biscuit (Christine Nagel, 2013), Whisky & Cedarwood (Yann Vasnier, 2017), Honeysuckle & Davana (Anne Flipo, 2018), Frangipani (2019), Rose & White Musk Absolu (2018), Violet & Amber Absolu (2019), Gardenia & Oud Absolu (2020). A second source would confirm these. I did not search for the Intense line (house pages give nothing).

Notes added (notes.yaml): moonflower, frangipani, butternut, beetroot, grapevine, black cardamom.
Mappings used: pimento to allspice, Casablanca lily to lily, camomile to chamomile, peppermint to mint, Kyara incense to incense, orange flower to orange blossom, Carrot Blossom to carrot, honeycomb to honey.

Doubts
- Absolu: the house calls them "Cologne Absolu" (not in lists.yaml). I used the listed "Absolu" (product names end in Absolu). Change or drop if you disagree.
- Sea Salt & Bergamot: Now Smell This calls it Cologne Intense; the house page and The Walpole say Cologne. House label used.
- Every house pyramid is 2 or 3 notes, so all files are unlayered (D-011), with description-named materials added. Generic "Aromatic Clean Accord" (Hinoki) is excluded.
- Velvety Butternut, Carrot Blossom, Scarlet Beetroot (30ml vegetable series) and Fig & Lotus (30ml only) show a price but no stock status; Scarlet Poppy is called limited edition. Confirm they are still sold.
- Computed accords look plausible. Slightly odd: Carrot Blossom (woody first, from carrot/patchouli), Ginger Biscuit (no gourmand accord exists in the list).
- Existing Jo Malone passports were not touched.
