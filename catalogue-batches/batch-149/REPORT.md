# Batch 149 - Nabeel Perfumes (UAE) house sweep (PARTIAL)

**Counts:** 35 new files written, 34 live, 1 draft, 4 skipped lines (all duplicates or unidentifiable listings, not assignments). validate-batch 149: 0 errors. No Nabeel passports existed in catalogue/perfumes before.

**Source:** the house's own site, www.nabeel.com (found via search; contact page shows SAIF Zone, Sharjah and info@nabeel.com). Listing: /productlist.php?perfume=1 ("269 results", 34 pages of 8). One official product detail page per fragrance (`product_detail.php?...proname=<code>`), read one at a time in my own tab with a 2 second pause. robots.txt only disallows /testsite and /beta. No block, 429 or CAPTCHA met. I did not click the cookie banner. A try at www.nabelperfumes.com (a guess, not Nabeel's) gave a certificate error and was dropped. Prices appear on the site and are not recorded.

**INCOMPLETE:** I read listing pages 1 to 9 only (72 of 269 listings) and stopped for volume (about 25 pages remain, each costing a full page read), not because of a block. Pages 10 to 34 are unread. A follow-up batch should cover them. The site mixes in incense (bakhoor), deodorants, air fresheners, gift sets, hand sanitiser and chips; I took only items sold as "Spray Perfume" or "Oil Perfume". Page 1 to 9 gift boxes (Makh Mikh, Hala Bil Khamis) were left out as sets.

**Concentration:** house category "Spray Perfumes" gives Perfume (D-017); "Oil Perfumes" / "Oil Perfume" gives Perfume Oil. The same name in both formats (Nasaem, Tajebni, Nabeel, Amber, Bergamot, Rose) are separate passports (D-020). Where the only oil page is a 6 x 6 ml roll-on pack (City Girl, Nabeel), it is used as the oil passport. The Nasaem, Al Ghadeer and Tajebni roll-on packs were not added again.

**Drafts:** nabeel-dastoor-perfume (house names only rose, oud, patchouli; the rest are generic "oriental, ambery").

**New house:** nabeel (Nabeel Perfumes, United Arab Emirates). **New note:** cananga (floral, heart; floral + fruity). All other notes were already in the vocabulary.

**Mappings:** agarwood/oudh/"Teck & Oud" to oud, orris to iris, terragon to tarragon, tagete to tagetes, aldehyde(ic notes) to aldehydes, sandal and "Mysore/Sri Lanka sandalwood" to sandalwood, "Gurjum Balm" to gurjun balsam, Taif/Bulgarian/Centifolia/Damascena rose and "Rose Wax" to rose (display keeps the house wording), "Orange Flowers" to orange blossom, "Tree Moss" to treemoss, plain "Moss"/"Mosses" to moss (D-015), "Amber Notes" to amber, "Milky" to milk, "Lotus Flower" to lotus. Same note twice in one layer is one entry with both wordings in display.
Dropped as generic or unclear: floral, woody, spicy, oriental, fruity, citrus, herbal, mossy, earthy, powdery, sweet, sharp, ambery, "white flowers", "precious/sweet woods", "breath of spices", "animal notes", "vanilla berries" (unclear material), "wood".

**Doubts for a reviewer:**
- The house's note lists are long, wholesale-style spec pages (many generic words, typos such as "Hyacith", "Terragon"); I kept only named materials. The single-material oils (Rose, Sandal, Amber, Bergamot, Patchouli, Oud Vetiver, Arabian Musk) list long pyramids that are not what the name suggests, so computed accords may not match the name (Patchouli computes woody, fruity, sweet, aromatic; Rose computes floral, woody, sweet). Left as the house lists them.
- "Precious Amber Wood" (Lamya) mapped to amberwood; "Teck & Oud" recorded as oud only.
- Ids are `nabeel-<name>-perfume` or `-perfume-oil`. The house name "Nabeel" gives nabeel-nabeel-perfume(-oil).
- Page 4 to 5 listing "NABEEL 12ml OIL PERFUME" has an empty product code; skipped.
- The detail page URL is an ajax fragment (`product_detail.php?ajax=true...`); that is the only product page the site links.
- Launch years and perfumers not_verified everywhere (not on pages; no press searched).
- Computed accords otherwise look plausible for the house's families.
- Browser: opened my own tab; closed at the end. The tool blocked a JS call touching the query string, so I used page reads instead.
