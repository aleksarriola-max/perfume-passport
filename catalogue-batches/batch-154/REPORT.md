# Batch 154 - Nabeel Perfumes house sweep, part 3 (listing pages 22 to 34)

**Counts:** 43 new files written (36 Perfume, 7 Perfume Oil), 43 live, 0 draft, 9 skipped lines (duplicates or listings with no product code). validate-batch 154: 0 errors, 0 warnings. Not merged, not committed.

**Source and method:** the house's own site, www.nabeel.com, listing /productlist.php?perfume=1. Pages are reached with `&pagenum=N&filter=` (the `&page=N` form used in a first try returns a blank page). I read listing pages 22 to 34 (all 13) and one official product detail page per fragrance, one page at a time in my own browser tab with about 2 seconds between reads; tab closed at the end. No block, 429, CAPTCHA, Access Denied or terms dialog met; cookie banner not clicked. Prices appear on the site and are not recorded. Another helper's tabs shared the same browser group; I used only my own tab.

**Taken:** items whose detail page category is "Spray Perfumes" / "Spray Perfume" (Perfume, D-017) or "Oil Perfumes" (Perfume Oil). Page 22 to 34 also hold incense, bakhoor, incense sticks and refills, air fresheners, a gift set (Oody Woody) and an assorted bakhoor box; none taken. Raunaq exists as an oil from batch 149; the spray is its own passport (D-020). Same for any name sold in both formats.

**Skipped (skipped.csv):**
- Already passports: Al Ghadeer, Nabeel, Lamya, Nasaem oils (100 ml aluminium cans on page 25).
- Empty product code, so the Details page cannot be opened: Nabeel Black oil, Qisaty oil, Rosette oil (page 25), Tawasul oil (page 26), Fulad spray (page 31). Same situation as batch 149's empty-code listing. Fulad Azm (page 34) is added.

**Concentration:** from the house's own product category (Spray Perfume(s) -> Perfume, Oil Perfumes -> Perfume Oil). Launch year and perfumer: not_verified everywhere (not on the pages; no press searched).

**Layers:** every page labels top, middle and base (or "end") notes, so basis is published (middle recorded as heart). Several pages put the three lists on one line; read the same way.

**New notes (notes.yaml):** wallflower (floral, heart; floral + sweet; Mastermind Noir), pamplewood (woody, top; woody + citrus; Asateer). No new house (nabeel already merged).

**Mappings:** Oud/Oudh/Agarwood/"Oud accord" to oud; Cedarwood to cedar; Gaiacwood/Guaiacwood to guaiac wood; Sandal to sandalwood; Tonka/Tonkabean to tonka bean; Orris to iris; Muguet to lily of the valley; Waterlily to water lily; Lotus Flower to lotus; "Pepper Timut" to timut pepper; Tagete to tagetes; Rose Bulgarian/Turkish/Damascene/Damascena to rose; Pink Peony to peony; Benzoin Resinoid/Siam to benzoin; Cistus Labdanum to labdanum; Mosses to moss; "Oak Moss" to oakmoss; "Smoked Olibanum"/"Oliban" to olibanum; "Fresh Woody (Pine)" to pine; Sweet Orange to orange; Orange Flowers to orange blossom; Tremoss to treemoss; Suede Leather/Black Suede to suede; Musks/White Musk/Cashmere Musk to musk; Amber Crystals/Dry Amber to amber; Bitter Almond to almond; Safran to saffron; Violet Leaves to violet leaf; Green Leaves to green leaf; Tobacco Leaf to tobacco; Marine Note to marine; "Ozonic Notes" dropped; Cloves, Laurel Leaves, Juniper Berries to clove, laurel leaf, juniper. House typos (Cahsmeran, Cachmeran) go to cashmeran with no display. Same note twice in one layer is one entry with both wordings in display.
Dropped as generic or unclear: fresh/fruity/citrus/citric/floral/woody/sweet/spicy notes, spices, balsamic, earthy, chypre, gourmand, white flowers, aquatic(notes), "floral transparent", vanilla berries, dried/candied fruit, frutta secca, blond wood, wood, precious woods, smoky note, kharismal, gajak, "Cyprus" (Al Bashiq, unclear), green notes.

**Doubts for a reviewer:**
- Several pages copy another fragrance's note list exactly: African Treasure (oil) = Aseer Al Shawq Bronze; Dalaa = Farfesha; Noble = Ajoob; Touch Me Intense = Nader. Also Sukoon/Crown of Emirates/Asateer share most of a list. Recorded as the house lists them; the lists may be copy-paste errors on the site.
- Long wholesale-style pyramids (Al Bashiq, Maghateer, Irth, Ocean) with many generic words; only named materials kept. Single-fragrance accords can look off: Desert Leather computes floral, sweet, fruity, amber, leathery (leather sits in the base but light top/heart notes outweigh it); Mamnoon computes amber first from only 6 notes (tangerine, green tea, cedar, jasmine, musk, amber); Ocean computes no aquatic or fresh because the aquatic words are dropped as generic. Left as listed.
- Judgement mappings: "Baie Rose" to pink pepper; "Toasted Sugar" to sugar; "Benzoin/tolu" recorded as benzoin and tolu balsam; "Marine Note" and "Ozonic Notes" (marine kept, ozonic dropped) are borderline generic; pamplewood and wallflower added as new notes with my own accord mapping.
- 713 is sold as "713 (ALU) 100 ml Oil Perfume"; name recorded as 713.
- Some pages are labelled in the house's older style ("Spray Perfume" vs "Spray Perfumes"); both treated as Spray Perfume.
- Overlap with batch 153 (pages 10 to 21) was not checked; run a duplicate-id check at merge time.
