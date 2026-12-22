# Batch 91 - Lacoste (house sweep)

**Counts:** 20 distinct fragrances on the house's global men's and women's fragrance listings (global.lacoste.com), size variants collapsed. 4 already in the catalogue (Essential EDT, L.12.12 Blanc EDT, Pour Femme EDP on the listing; Match Point EDT is in the catalogue but did not appear on either listing). 16 new files: **16 live, 0 draft, 0 skipped.** validate-batch 91: 0 errors.

**Sources:** one official product page per perfume (global.lacoste.com, English/UK-priced site). Every page labels top/heart/base notes, so notes are `published` layers with 6 notes each. Launch year and perfumer are not on the pages (no press searched): not_verified.
Not added: gift sets (Original Parfum, Original Aqua EDP, L.12.12 Blanc EDT, L.12.12 Rose EDP, Original Pour Femme EDP), L.12.12 Blanc Deodorant Stick.

**Notes added:** pomegranate milk, solar accord, macaron. Mapped to existing notes: cedarwood to cedar, balsam fir to fir balsam, dark chocolate to chocolate, candy floss to cotton candy, violet leaves to violet leaf, ambrox to ambroxan, incense resin to incense, ambery woods to amber woods, green mandarin to mandarin, musks to musk, rose petal accord to rose, caviar accord to caviar.

**Doubts:**
- Original Pour Femme Intense: the product name has only "Intense"; the page's own text calls it "Eau de Parfum Intense", used as concentration.
- Original For Her: the house text calls it an Eau de Parfum; the gift set elsewhere is named "Original Pour Femme Eau de Parfum", so Original For Her and Original Pour Femme may be the same product under two names. Kept as named on its page.
- Original EDP prose mentions lavandin and sandalwood/patchouli, but only the labelled layers were used.
- Red EDT lists cedarwood as a top note (as published).
- Solar accord and macaron are new notes with my own accord mapping (musky+amber, sweet+powdery); reviewer to confirm. "Pomegranate milk" mapped fruity+sweet.
- Computed accords look plausible; Original Pour Femme Intense computes only 3 accords (sweet, floral, fruity), no woody despite the house family label.
- Match Point EDT (existing passport) is not on the global listings now; not touched.
- Page fetches for note text were done as same-origin fetches from my own Chrome tab; no captcha or block was met.
