# Batch 153 - Nabeel Perfumes house sweep, part 2 (listing pages 10 to 21)

**Counts:** 55 new files written, 54 live, 1 draft, 5 skipped lines (duplicate or non-perfume listings, none of them assignments). validate-batch 153: 0 errors. No passport duplicates anything already in catalogue/perfumes (the sprays of Patchouli, Oud Vetiver, Arabian Musk and Sandal are new `-perfume` ids; batch 149 added only their oils).

**Source and method:** www.nabeel.com, listing /productlist.php?perfume=1. The page parameter is `pagenum=N` (my first tries with `page=N` returned blank pages, not a block). I read pages 10 to 21 one at a time in my own browser tab with a 2 second pause, then one official detail page per fragrance (`product_detail.php?ajax=true...proname=<code>`), 55 passports from 56 detail pages. No block, 429, CAPTCHA or terms dialog was met; the cookie banner was not touched. Tab closed at the end. Prices are shown on the site and not recorded. Pages 22 to 34 are batch 154.

**What was taken:** items whose detail page says "Spray Perfume(s)" (concentration Perfume, D-017) or "Oil Perfumes" (Perfume Oil). Oils: Rayeq, Salalah, Kuwait, Madina, Manama. Everything else is a spray. Page 19 and 20 held nothing in scope (bakhoor, sanitisers). Gift boxes (Nasaem, Nabeel) and Page 18's sanitiser spray were left out.

**Notes and layers:** every page labels top / middle / base, so layers are `published` (middle recorded as heart). Only named materials kept. Mappings: agarwood/oudh to oud, aldehyde(ic notes) to aldehydes, sandal and Pure Mysore Sandalwood to sandalwood, orris to iris, Orange Flower to orange blossom, tagete to tagetes, Gurjum (Balm) to gurjun balsam, Gaiac/Guaiacwood to guaiac wood, Oliban/Smoked Olibanum to olibanum, Cassis to blackcurrant, Jacinth to hyacinth, Muguet to lily of the valley, Sweet Orange to orange, Green Apple to apple, White Peach to peach, White Musk(s)/Musks to musk, Mosses to moss (D-015), Tree Moss to treemoss, Black Suede to suede, Violet Leaves to violet leaf, Fresh Pine / Fresh Woody (Pine) to pine, Bitter Almond to almond, Mint & Eucalyptus to mint + eucalyptus, Marine Note to marine, Ozonic Notes to ozone, Rose (Bulgarian, Damascene, Damascena, Turkish, Centifolia, Rose Oil, Petals, Red) to rose, Rose Wood to rosewood. A note once per layer: variants merged into one entry with both wordings in display. Same note in two layers is kept in both.
Dropped as generic or unclear: floral, woody, spicy, oriental, fruity, citrus(es), herbal, mossy, earthy, powdery, sweet, sharp, ambery, balsamic, aromatic, fresh, green(note), rosy, musky, leathery, spices, "spicy/oriental/fruity/green/sweet/powder notes", "sweet woody", white flowers, precious woods, wood, oriental fruit, sweet fruits, dried fruits, candied fruit, aquatic/aqueous notes, "aquatic flower", vanilla berries (batch 149 convention), "Buddah", "Pamber", "Rehan", "Tamarine Tree Leaves".

**Concentration:** from the house label (Spray Perfumes gives Perfume, Oil Perfumes gives Perfume Oil). Same name in both formats are separate passports (D-020).

**Draft:** nabeel-shams-al-aseel-perfume (only vanilla and geranium are named materials; per D-011 it is one unlayered list and the page pyramid is in review_notes).

**Skipped:** duplicate "Arab Tradition spray" (page 12, same name and notes as "Arab Tradition", page 16, which is the passport); incense / bakhoor / oudh chips, deodorants and air fresheners, gift sets, hand sanitisers (see skipped.csv).

**New notes:** none (notes.yaml is empty). All materials map to the existing vocabulary. **New house:** none.

**Doubts for a reviewer:**
- Same wholesale-style spec pages as batch 149: very long pyramids with typos ("Voilet", "Artimisa", "JVETIVER", "Carraway", "PAMBER"). Typos I could read were mapped (Voilet to violet, Artimisa to artemisia, JVETIVER to vetiver, Carraway to caraway); "PAMBER" in Oud Dhabi was dropped (could be amber).
- Many pages share copied pyramids (Madina and Black Sand identical; Makh Mikh and Salalah identical; Desert Oud and Manama nearly identical; Qasaed and Sabooha overlap). Taken as the house lists them.
- Names do not always match what is listed: "Bakhoor Al Salam", "Bakhoor Watani", "Bakhoor Adam" are sold as spray perfumes (page says Spray Perfumes), so they are in; the other "Bakhoor ..." listings are incense and were left out.
- Computed accords can disagree with names (Desert Oud computes fruity, sweet, floral, woody: the house lists many fruit notes; Oud Turath computes floral first). Left as listed.
- "Myrrh / Opoponax" recorded as myrrh only (display keeps both words; no opopanax note exists). "Jasmine Ylang-Ylang" (Creation No 55) split into jasmine and ylang-ylang, both with the combined display. "Jacinth" read as hyacinth. "Bitter Almond" mapped to almond. "Gurjum" read as gurjun balsam. "Rehan" (Arabic for basil) not mapped as I could not confirm the house meant basil.
- Shared ids with batch 149 differ only by suffix (e.g. nabeel-patchouli-perfume-oil exists; nabeel-patchouli-perfume is the new spray).
- Launch years and perfumers not_verified everywhere (not on pages; no press searched). Editorial family, seasons, occasions and tags were generated by a simple rule from the first word of the house's olfactive family line; Aleks should review.
- Other helper tabs were open in the same browser group while I worked; I only used and closed my own tab.
