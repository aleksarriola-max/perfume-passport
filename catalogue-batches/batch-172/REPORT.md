# Batch 172 - Jil Sander (house sweep, BLOCKED: nothing written)

**Counts:** 0 perfume files, 12 skipped (all in skipped.csv), 0 live, 0 draft. validate-batch 172: 0 errors.

**Official source found:** jilsander.com (Jil Sander Official Online Store, en-lu), the fashion house's own shop. Its fragrance pages (women/accessories/fragrances, 35 results) sell only **Olfactory Series 1**: 12 unisex fragrances at 100 ml (also as 200 ml refills, some as 10 ml travel pens, plus discovery sets, which are out of scope): Leaf, Miel, Black Tea, Earth, Coffea, Smoke (Chapter I) and Shiso, Lily, Salt, Sesame, Vanille, Mahogany (Chapter II).
The Coty brand page (coty.com/our-brands/prestige-brands/jil-sander) is only a brand blurb with no product list. The older licensed line (Sun, Sport, Man, No. 4, Simply, Ever Glow, Evergreen, Softly, Style and flankers) has no readable official product page anywhere I found, so none of it is added (D-019: no current official page).

**Why nothing was written:** no official page states a concentration (EDP, EDT, Parfum...). The collection page, the product pages and the "Details & fit" panel say only "100 ml" and "fragrance". The schema and validator require concentration `verified`, and retailer or press labels are never used (D-017), so every passport would fail validation. A throwaway test with `not_verified` gave 12 errors.

**What the official pages DO give (ready to use once a concentration is verified):**
- Perfumer per fragrance ("Created with"): Leaf Julie Massé; Miel Mathilde Bijaoui; Black Tea Nathalie Lorson; Earth Julie Massé; Coffea Paul Guerlain; Smoke Berenice Watteau; Shiso Julie Massé; Lily Mathilde Bijaoui; Salt Alexis Grugeon; Sesame Meabh Mc Curtin; Vanille Coralie Spicher; Mahogany Louise Turner.
- Key ingredients on the collection page; collection signature is aldehydes. The product "Details & fit" panel also lists top/heart/base per fragrance (read for Miel: top jasmine grandiflorum, heart cedarwood, base vetiver). The other 11 Details panels were not read.
- Bottle: non-symmetrical bell-shaped glass, pale yellow liquid, silver spray, white aluminium bell cap (Formafantasma design).
- Launch years are not stated.

**Needs a decision (Aleks):** either accept a concentration from another official Jil Sander/Coty source (none found), or allow a draft with unverified concentration. Then a follow-up batch can write the 12 files quickly (about 4 notes each; Earth only 3 from the collection page).

**Method:** own Chrome tab, 6 pages read one at a time, no CAPTCHA, block or 429 seen; the tab was left for the coordinator to close (tab 1959668264). No prices stored. No existing catalogue files edited.
