# Batch 124 - Zara (house sweep)

**Counts:** 220 files written, **72 live, 148 draft**, 22 skipped. validate-batch 124: 0 errors.

**Source:** one official Zara US product page per perfume (zara.com/us/en), from the women's perfumes listing (220 links) and the men's perfumes listing (119 links). Pages were read in Chrome (own tab, closed at the end) with same-site requests from the open tab. robots.txt only disallows /itxrest/*/search/, which was not used. No captcha, block or bot check appeared.
One concentration label per page title: EDP, EDT, Parfum, Elixir (title also says "Elixir Parfum"), Extrait de Parfum, Solid Perfume, "Intense Parfum" (stored as Parfum Intense), "Intense EDP/EDT" (Eau de Parfum Intense, Eau de Toilette Intense).

**Layers:** Zara gives no top/heart/base labels, only prose. `house_prose` is used only where the text uses opening/heart/base wording AND every named material is placed that way (13 files). All other files are `unlayered`. Generic wording (woods, spices, floral, "amber" with no material) is not a note.
**Drafts:** most Zara pages name only 2 or 3 materials, so 148 are drafts (reason in each file's review_notes). Launch year is `not_verified` everywhere (not on the pages, no press searched). Perfumer is recorded only where a Zara page credits one: Jordi Fernandez (Blackberry Oud, Amber Affogato), Dalia Izem (Musk au Lait), Jerome Epinette (Oud Vibrant Leather, Bogoss Vibrant Leather EDP), Frank Voelkl (Sacred Hinoki, Volcanic Amber, Deep-Canopy collection line).

**Skipped (22, in skipped.csv):**
- Concentration label not in lists.yaml: Golden Decade and Hypnotic Vanilla "Extrait Absolu Parfum"; 6 hair perfumes (Fashionably London, Elegantly Tokyo, Cocoa Sunset, Solar Mango, Dawn, Midnight; D-025); Cocoa Sunset "Hair & Body Mist".
- No concentration on the page title: Juicy Guava, Eclat Boheme (75 ml and 15 ml), Coeur Nocturne (75 ml).
- Name cut off on the page: "Day A Fragrance By" and "Night A Fragrance By" (EDP; text credits Jerome Epinette with Origins).
- No materials or scent description on the page (an editorial draft would be pure guesswork): Vibrant Leather Elixir, For Him Black Edition Intense Parfum, Seoul 532-8 and Seoul 532-8 Winter EDT, Lisboa Colombo EDT, Man Blue Spirit Summer EDT, White T-Shirt EDP, Deep Canopy EDP (its page text describes Sacred Hinoki).

**Not assignments (left out, not logged as skips):** candles (8), body butter, body oils (2), perfume balm, lip oils (4), and every gift set / discovery set / duo pack (about 30; e.g. Cocoa Sunset Discovery Set, Collector Set, Vanilla 01 + 02). Man Uomo EDT and Man Green Savage appear only inside duo/set pages, so they have no standalone page and were not added.

**Duplicates folded (same name + concentration, several pages):** women's and men's pages for Fashionably London EDP, Energetically New York EDP/Elixir, Elegantly Tokyo EDP, Salty Ocean Bouquet, Elegantly Tokyo/Dolce Nostalgia/Prima Parte (30 ml and 100 ml), Golden Decade EDP (2 pages), Golden Decade Elixir (2 pages), Rose Gourmand, Amber Fusion, Sublime Epoque, Orchid, Gardenia, Hibiscus, Almost Pink, Wonder Rose, Red Vanilla, Absolutely Dark, Vanilla 02 Cold Caramel, Blue Temptation (60/120 ml), Sunrise on the Red Sand Dunes Intense, Ebony Wood, Amber & Fig Cashmere, etc. One passport each; the first listed page is the source.
Already in the catalogue (not rewritten): Red Zara Temptation EDP, Vibrant Leather EDP.

**Notes added to the vocabulary (7):** taro, sparkling wine, gingerbread, snake fruit, evernyl, ginger lily, mezcal. Mapped to existing notes: white musk/Ecomusk to musk, agarwood and pink oud to oud, cassis to blackcurrant, Chantilly cream to whipped cream, mocha to coffee, lollipop accord to candy, starfruit to carambola, Banana flower to banana blossom, ambrox to ambroxan, "aquatic fruits" to water fruits, "vanilla suede" to suede (single descriptor).

**Doubts for the reviewer:**
- Where several Zara pages exist for one perfume the text sometimes differs slightly; the men's Elegantly Tokyo EDP page carries the Elixir text, so the women's page was used.
- Name spellings follow the page title ("Ubbe Latte", "Energetically New York" while the men's title says "Energetically York", "ZaraIllusion" vs "Zara Illusion Radiance", "Fifth Paradise (NY)", "Man 800 Black"). Titles with the Jo Malone collection line credit the collection, not a perfumer, so perfumer stays not_verified there.
- Mylene Alran is named on Sunrise on the Red Sand Dunes EDP ("presents") but not plainly as perfumer, so not recorded. Frank Voelkl's credit is a collection line ("Created by Frank Voelkl, The Matter of Nature"), recorded as perfumer for Sacred Hinoki and Volcanic Amber; check.
- Red Eclipse and Blue Zenith take their 3 notes from the duo-set page (second official page), since their own pages name none.
- "Intense Parfum" mapped to Parfum Intense; "Extrait Absolu" is a plausible new concentration if Aleks wants it.
- Computed accords: Sacred Hinoki shows no woody (hinoki, juniper, suede...) and Man Blue Spirit Winter no woody; these follow the existing mapping, not changed. No other obvious misfit.
- Editorial values (family, seasons, occasions, tags) are presets by scent style, a curator draft for Aleks to overwrite.
- Pages show US prices and stock; none recorded.
