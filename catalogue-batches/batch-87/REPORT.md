# Batch 87 - Mancera (house sweep)

**Counts:** the house's own "All perfumes" page (manceraparfums.com/en, France EN) lists 72 single perfumes (gift sets, discovery sets and diffusers not counted). 5 are already in the catalogue (Aoud Vanille, Instant Crush, Red Tobacco, Roses Vanille, Cedrat Boise), so 67 are new candidates. **66 files written: 66 live, 0 draft, 1 skipped.** validate-batch 87: 0 errors.

**Sources:** one official product page per perfume (kind official), read in Chrome in my own tab (page text only; no captcha or block met). Pages label head, heart and base notes, so `basis: published`. Launch year and perfumer are not on the pages and no press was searched: both `not_verified` everywhere.

**Concentration:** taken from the house page title. "Eau de Parfum" for most. Nine pages are titled just "Perfume" (Hazel Latte, Intense Cedrat Boise, Intense French Riviera, Intense Instant Crush, Intense Red Tobacco, Gold Intensitive Aoud, Choco Violette, Velvet Vanilla, Xplicit Poppy), so concentration is Perfume (D-017); the ids end -perfume.

**Skipped (1):** Wood Season (current page, but it names no concentration anywhere), logged in skipped.csv.

**Notes added:** speculoos, pecan, cola, copal, cannabis, sunflower.

**Doubts:**
- Concentration read from page titles only. Existing passport mancera-cedrat-boise-perfume is "Perfume" on the same basis. Mochi Musk's title says Eau de Parfum.
- Intense Instant Crush, Intense Red Tobacco, Intense Cedrat Boise, Intense French Riviera are separate house products from the existing Instant Crush, Red Tobacco and Cedrat Boise passports; their names keep "Intense" and their concentration is Perfume.
- Generic entries dropped (woody notes, ambery notes, citrus fruits, spices, fresh herbs, sweet candy, basket of fruits, white flowers, aquatic flowers). Also dropped as unclear: "Milk Flower" (Hazel Latte), "Tahitian Flower" (Wild Candy), "Sauvignon Accord" (Xplicit Poppy), "Cedar Moss" (Amberful).
- Interpretations: "Gaiacwood" read as guaiac wood (Eternal Wood, Gold Prestigium, Hindu Kush); "Sea Sprays & Iodine Notes" kept as one sea spray entry with the house wording in display; "tiara" in Intense French Riviera read as tiare; "Woodsy Amber" as amber; "Oil of Cannabis" as new note cannabis; "Sunflower" as new note sunflower; "Steams Marine" (house typo) as marine; "Vanilla Ice Cream" as vanilla; "Pistachio Ice Cream" as pistachio.
- Spelling follows the house: "Feminity", "Lovely Garden" (URL says graden), "Fig Me Up" (URL figmeup), "Soleil d'Italie".
- Some pages were marked out of stock or unavailable for sale at times; the pages are live, so counted as current (D-019).
- WebFetch gave lossy summaries (dropped Head notes), so all notes were read from the page DOM in Chrome instead.
- Editorial values are drafts by title descriptor only; computed accords look plausible on a skim (not every one checked).
