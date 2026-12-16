# Batch 19 report

**Counts:** 11 files written (9 live, 2 draft), 1 skipped. That covers the 11 assignments plus Mancera Instant Crush, which came over from refresh-04 item 5. None of the 12 was already in the catalogue under another id. I checked by name across catalogue/perfumes and every batch folder. The only near match, calvin-klein-eternity-edp, is Eternity for women, a different perfume. `npx tsx scripts/validate-batch.ts 19` reports 0 errors (2 warnings, both for the drafts), and `npm run validate` reports 0 errors (323 perfumes).

**Assignments file:** batch 19's assignments.csv came without `id` and `house_key` columns. As in batches 13 to 18, I added both in front of the original columns (house,name,concentration) and changed nothing else. I also added a row for mancera-instant-crush-edp. Ids use the existing house keys and the usual suffixes. Two keys are new and are added in batch-19/houses.yaml: `mancera` (Mancera, France) and `juliette-has-a-gun` (Juliette Has a Gun, France).

**Drafts**
- montblanc-legend-red-edp: the house page labels only three notes (blood orange, sage, mahogany woods) and names no others, so the list is unlayered (D-011) with 3 notes. Now Smell This (2022) adds grapefruit, cardamom, cedar, juniper berry and tonka bean, but it is the only source, and every other result was a retailer.
- azzaro-chrome-edt: the house page names only white musk and a woody-tea accord as materials (citrus, aquatic and green are generic). Bespoke Unit's pyramid is a single, uncited source.

**Skipped**
- burberry-brit-for-her-edp: no current official page found (D-019). The US and UK Burberry women's fragrance pages list no Brit product, the burberry.com site search is robots_disallowed, and searches gave only retailers. The US listing showed only 21 of its 59 items in text, so a page could exist further down.

**Changed id/concentration:** none. Every house labels its perfume with the assigned concentration (Versace's "EDT" reads as Eau de Toilette on the page).

**Notes added:** fennel (aromatic, top; aromatic/spicy) and gentian (green, heart; green/woody), both for Good Fortune's fennel and gentian co-distillate.

**Synonyms used:** bitter orange leaves as petitgrain (Versace Pour Homme, as on existing passports); orris as iris (Luna Rossa Ocean); pine needle oil as pine; "crystal moss accord" and "moss accord" as plain moss (D-015); Moroccan rose and Isparta rose as rose; blood orange as orange; mineral amber as amber; white musk as musk; the woody-tea accord as tea.

**other_versions:** none. No batch-19 perfume has an original or other concentration in the catalogue. Legend Red isn't a version of Legend, and Eternity for Men isn't a version of Eternity.

**Doubts for a reviewer**
- Good Fortune: the US house page says it is discontinued. The Europe & UK house store still has a product page (50 ml, notify-when-in-stock), so it counts as a current page under D-019. The fetch tool served a stored copy of that page with no retrieval date, though, so please check it is still up.
- Mmmm...: the labelled house pyramid has only neroli, orange blossom and patchouli. Six more notes (jasmine sambac, iris, raspberry, caramel, sandalwood, vanilla) come from the house's recipe-style "Perfume notes" text and its meta description. Wallpaper* (2016) lists four of them for this perfume. If Aleks doesn't count the recipe text, the file drops to a 3-note draft.
- Eternity for Men: two current Calvin Klein US pages give different pyramids (single bottle: sandalwood, rosewood, green botanics; set: galbanum, cedarwood, moss, with sage and lavender in swapped layers). Only the six notes both pages name are used, unlayered.
- Luna Rossa Ocean: the house product page mixes "Eau de Toilette" (heading, URL, sizes) with one "Eau de Parfum" in its body copy. The heading is used. Five of its notes come from Prada's own story page for the EDT.
- When the Rain Stops: the launch year is disputed, 2021 (Now Smell This, Dec 2021) against 2022 (Hypebeast, Marie Claire). Perhaps it launched in the US first.
- Mancera Instant Crush: the house pyramid has only heart and base layers, so the passport has no top. The house home-page card also names saffron, which isn't in the product pyramid and is excluded.
- Many launch years and perfumers are not_verified because of the 6-lookup budget: Luna Rossa Ocean, Versace Pour Homme (NST 2008 credits Morillas), Eternity for Men (NST index: Carlos Benaim, 1989), Legend Red (NST 2022), Chrome (Bespoke Unit: Haury, 1996/1997), Mmmm... (Wallpaper* 2016), Instant Crush. Each file records the single source it has.
- Computed accords: L'Homme leads with spicy (ginger, cardamom) ahead of woody. Plausible, though the house calls it woody. When the Rain Stops leads with green (pine, moss) because the aquatic accord is excluded as generic, so it shows no aquatic. Luna Rossa Ocean shows leathery second (suede, saffron), which matches the house's "leathery heart". Instant Crush and Mmmm... lead with floral ahead of amber/sweet, because the house lists name two or three florals. The others look plausible.
