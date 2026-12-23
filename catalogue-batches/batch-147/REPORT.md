# Batch 147 - French Avenue part 2 (house sweep, first half of the unread list)

**Counts:** 47 new files written, 47 live, 0 draft, 3 skipped (50 product pages read). validate-batch 147: 0 errors, 0 warnings.

**Source:** the house's own shop, frenchavenue.com (product pages; footers say "Made by Fragrance World"), same as batch 142. Product URLs taken from the shop's product sitemap (linked from /sitemap.xml). I read 50 product pages one at a time in my own tab (no 429, block or CAPTCHA seen) and closed the tab at the end. Accessed 2026-12-22. Ids are `french-avenue-<url-slug>-<edp|extrait>`; concentration is the page's CONCENTRATION field (Eau de Parfum for 44, Extrait for 3: El Dorado, Irida, Opus Grande); layers published (the pages label top/heart/base); gender not stored; generic items dropped.

**Range covered (sitemap order after `soir`, up to Shmallow Fluff):** Equestrian Series Haydan, Olena; Lumiere Elle; the 12 Genesis zodiac scents; Nudo Green Iris, Irish Coffee, Kopi Luwak; Pinnace; Ambroise Pour Femme; Feroce Pour Homme; Tropical Kiss; Nudo Sweet Berries, Nudo Exotic Flowers; Inej Parfum; Nectar of Ecstasy; Miraj Exclusif; Arabian Incense; El Dorado; Brown Sugar; Fierte; Caramel Macchiato; Qahwa; Hibiscus Magic; Diwani Beirut, Cairo, Rabat; Irida; Mocha Coffee; Lumiere Garcon; Sultry Woods; Spectre Wraith; Sultan The Founder; Liquid Brun; Opus Grande; Nuit; Jour; B Rouge; Dusk Till Dawn; Shmallow Fluff. The four duo/combo sets in that stretch (Daily Harmony, Work Play, Floral Fantacy, Gourmand Indulgence) were not opened. **Batch 148 should start at sitemap position 87 (`royal-blend-sequoia`, already in batch 142, skip) and continue with `thunder`, `chaos-extrait`, `zenith-*` ... to `ripple`.** Liquid Brun Limited Edition (position 123) was not read.

**Skipped (3):**
- kopi-luwak: page CONCENTRATION field is "-" (only the page title says EDP) and no note list, only generic prose.
- b-rouge: CONCENTRATION field is "-" (only the title "B Rouge EDP" says EDP); notes only in prose. A reviewer could accept EDP from the product name; I kept to the page-field rule.
- dusk-till-dawn: duo gift set (Liquid Brun + Vulcan Feu), not a single perfume.

**Notes added to vocabulary (1):** `acai` (fruity, top, fruity + sweet), in notes.yaml. Everything else maps to existing notes. Mapped: orris to iris, cassis and black currant to blackcurrant, agarwood and Laotian oud to oud, muguet and lilly-of-the-valley to lily of the valley, ambrox to ambroxan, whiskey lactone to whisky, oakwood to oak, cappuccino, mocha coffee and roasted coffee to coffee, milky accord to milk, rhum and rum absolute to rum, red wine to wine, sugarcane to sugar cane, ylang ylang to ylang-ylang, date accord to dates, juniperberry to juniper, guaiacwood to guaiac wood, fir balsam to fir, ambre gris and "ambergris scented" to ambergris, dry/vegetal/mineral/marine amber to amber, "Cypriol Oil or Nagarmotha" to cypriol (nagarmotha also exists as a separate note; see doubts), "Pomegrenate" to pomegranate.

**Generic or non-material items dropped:** floral, wood(s), woody notes, sweet, smoke, smoky, citrus, spice blends, gourmand notes, oriental accord, dried fruits, Irish Coffee Accord (the perfume's own accord), "Four Leaf Clover", "Peruvian Blossom". Names the page gives that were kept as the house words: Margarita (Pisces) and Pink Berries (Feroce) are existing vocabulary notes.

**Changed ids:** none.

**Doubts for a reviewer:**
- Brown Sugar and Hibiscus Magic: each page's About-the-scent prose describes the other perfume (swapped). The labelled pyramids were used and the prose ignored.
- Hibiscus Magic base "Ambret" read as ambrette (Nudo Exotic Flowers lists Ambrette in the same slot). Sultry Woods "Cypriol Oil or Nagarmotha" stored as cypriol.
- Inej Parfum (pyramid 6 notes kept, 7 description-only materials excluded, D-011) and Sultry Woods (9 notes kept; bergamot, lavender, cedar, praline in the description are not in the pyramid) have prose that disagrees with the pyramid.
- Nudo Sweet Berries has exactly the same note list as An Equestrian Series Olena.
- Feroce's "Pink Berries" is not equated with pink pepper. Taurus lists "Dry Amber" and "Vegetal Amber", merged into one amber entry with both wordings in display. Fierte's top line repeats pepper (read as black pepper, pink pepper, elemi).
- Diwani Beirut has no top list on the page; only heart and base are published (5 notes).
- Sagittarius has only 4 notes (cherry blossom, heliotrope, iris, musk): live at the minimum.
- Concentration labels: several pages are titled "By Fragrance World" (Nudo set, Nuit, Jour, Ambroise, Feroce, Brown Sugar and others) but are sold on the French Avenue shop, so they are in this house sweep as in batch 142; the house key is a question for Aleks if Fragrance World should be its own house. Page titles sometimes differ from the CONCENTRATION field (El Dorado, Irida titled "Extrait De Parfum"; Opus Grande "Perfume extract"): the field is used.
- Launch years and perfumers are not_verified everywhere (not on pages; no press searched).
- Computed accords look plausible; none is obviously wrong. Weaker ones: Mocha Coffee computes sweet, floral, spicy with no coffee-driven accord (only 5 notes); Gemini computes woody first (oud and vetiver) with no sweet.
- robots.txt was not read beyond what batch 142 recorded. The shop's xml sitemap index and products sitemap were opened in the browser; an initial request to the products sitemap without its query string returned an HTTP error and was not retried by other means.
- Another browser session was reading the same shop (extra tabs in the shared group were not mine); I only used my own tab, which is closed.
