# Batch 86 - Montale (Parfums Montale Paris), house sweep

**Counts:** 102 single fragrances on the house's "All fragrances" listing (montaleparfums.com/en), all labelled "Eau de Parfum". 4 already in the catalogue (Arabians Tonka, Black Aoud, Intense Café, Roses Musk). **98 new files: 96 live, 2 draft, 0 skipped.** validate-batch 86: 0 errors.

**Sources:** one official product page per perfume (house labels top/heart/base, so notes are `published`). Not added: gift/discovery sets, candles, body creams, travel sprays. No extrait, oil or other concentration is sold on the site; the other category pages (new, bestsellers, collections) show nothing outside the 102.
The house names no launch year or perfumer on its pages and no press was searched, so both are `not_verified` everywhere.

**Drafts:** Sweet Vanilla (apricot, vanilla; "powdery notes" is generic), Amber Musk (amber, musk, cedar after merging).

**Notes added:** sumac, butter cream, muscenone, leather oud.
Mapped to existing notes: grey amber to amber, teakwood to teak, white/black/tahara musk to musk, cedarwood and white cedar to cedar, orris to iris, patchouli leaves to patchouli, rose petals/rose water/damask/Taïf rose to rose, orange flower to orange blossom, tiare flower to tiare, cacao and cocoa bean to cocoa, vanilla sugar to vanilla, almond powder to almond, milky mousse to milk, pine resin to pine, incense oil/resin to incense, and similar origin wordings (Sicilian citron, Mysore sandalwood, etc.). Same-layer duplicates are merged with both wordings in display.

**Doubts:**
- Id collision: `montale-arabians-edp` already holds Arabians Tonka, so the house's separate perfume "Arabians" got `montale-arabians-base-edp`. Reviewer may prefer another id.
- Intense Café and Roses Musk exist as passports; INTENSE Roses Musk, Ristretto Intense Café, Intense Black Aoud and Intense Starry Nights are separate perfumes and were added.
- Intense Pepper: heart is only "Floral Notes" (generic, dropped); Sweet Vanilla base "Powdery Notes" dropped.
- Judgement calls: "Leather Oud" (Omahata Love) kept as one new note rather than split; "Butter Cream" new note; "Milky Mousse" read as milk; "Pine Resin" read as pine; Vanilla Cake and Fruits of the Musk lean on these.
- Page names: "INTENSE" written as Intense; Mukhallat (house page title) vs url "mukhalat"; Intense Amber url is "so-amber"; Spicy Aoud url is "aoud-spicy-musk-limited-edition" (title says Spicy Aoud, page is live, so added).
- Editorial family/season/occasion/tags are assigned mechanically from the house's category and need review. Computed accords look plausible; woody dominates the Oud line as expected. Chocolate Greedy and Intense Iris show powdery from cocoa/iris.
- Access: the house site loaded normally in Chrome; product pages were read same-origin from one open tab at about 1.5 s intervals. No captcha, block or robots restriction was met or bypassed. Accessed date written as 2026-12-22.
