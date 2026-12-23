# Batch 137 - Khadlaj Perfumes (house sweep)

**Counts:** 167 perfume files written (one per house + name + concentration), **166 live, 1 draft** (Pure Musk Eau de Parfum, 3 notes), **61 skipped**. validate-batch 137: 0 errors.

**Source:** the house's own shop, khadlaj-perfumes.com (official; 331 products). Each file cites its own product page. Read in Chrome (own tab, closed at the end) from the site's public product listing and the open page; no block, captcha or login was met. robots.txt allows product pages. Gift sets, bakhoor, oud muattar (incense), air fresheners and the travel pouch are not perfumes and were left out.

**Concentrations:** taken from the house's own wording on each page: Eau de Parfum, Extrait de Parfum, Perfume Oil (the house sells its attars as "concentrated perfume oil"). The shop's generic "Perfume Spray" label was never used on its own.

**Notes:** `published` where the page labels Top/Middle/Base notes; `house_prose` where the text gives an explicit order ("opens with... heart... base"); `unlayered` where the order was incomplete (Atyaab Oud al Lail, Onyx Galaxy, Azure Velvet, Amber Pure). Generic words (citrus, fruity accords, florals, woods, blossoms) were dropped. Same-material wordings in one layer are merged with both in display (e.g. Ihthiraam: African oud and cashmere oud).

**Notes added to the vocabulary:** nagarmotha, wine. Mapped to existing notes: orris to iris, agarwood/oudh to oud, cedarwood to cedar, litchi to lychee, tonka to tonka bean, amber suede to suede, amber wood to amberwood, anise to aniseed, plum tree blossoms to plum blossom, gurjum to gurjum balsam.

**Skipped (61, see skipped.csv):**
- 42 where the notes sit in long marketing prose or mixed layouts that could not be read into layers reliably (La Fede Magnum Extreme Blue and Wild Green, Opera, Lavish, Uno, Code, Maison, Barwaaz, Oud Pour Rouge/Shaikh and others). They have official pages and a follow-up manual read would add most of them.
- 12 oud oils or sprays that name no notes, 4 whose text names only generic families (Maya, Oud and Musk, Shiyaaka Men, Shiyaaka Gold).
- Shiyaaka Carbon (coming soon), Shiyaaka Sky (no concentration label), Saqr Al Badiya (URL says extrait, text says eau de parfum).

**Doubts for the reviewer:**
- Notes were read from the product text with a note-word dictionary and spot-checked, not hand-checked line by line for all 167. A pass over 15 to 20 files is advised. Known judgement calls: Atyaab-style oils (Astoora, Fatima, Azaari, Raniya, Aaliya, Al Riyan, Jameel and similar) have short terse lists; Astoora and Fatima carry identical notes on the house site.
- Odd house spellings read as: "Vanila" as vanilla, "Caremel" as caramel, "Pachouli" as patchouli, "Gaiac" as guaiac wood, "Cooked Sugar" and "Powdered Sugar" as sugar, "Amber Suede" as suede, "Cashmere Accord" as cashmere.
- Perfumer: the page names the founder, Mohamed Iqbal Abdul Sattar, as creator of Oud Pure Oud Jumeirah, Barakat, Galazaid and Musk Pure Musk Blend; recorded as verified for those four, not_verified elsewhere. Launch years are not_verified everywhere (no press searched).
- Karus Secret Musk lists "Musk, Sugary" as top and "Saffron" alone as base; kept as the house wrote it.
- Names follow the house; "Pure Musk" exists both as an oil and as an Eau de Parfum (separate passports). La Fede Intoxicate Mystique is labelled extrait in the page text although its URL says eau de parfum; text used.
- Computed accords look plausible; editorial family, seasons, occasions and tags were derived by rule from the notes and are a draft (Muse and Cream Velvet as Gourmand/Amber could be overwritten).
- The robots.txt of this site contains a paragraph addressed to AI agents; it was ignored.
