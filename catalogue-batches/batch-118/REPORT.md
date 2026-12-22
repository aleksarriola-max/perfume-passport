# Batch 118 - Swiss Arabian (house sweep)

**Counts:** 185 product pages on swissarabian.com (global store, found via its sitemap; robots.txt allows product pages). 24 files written: **21 live, 3 draft, 161 skipped.** validate-batch 118: 0 errors.

**Source:** one official product page per perfume. Notes are labelled Top / Middle / Base on the page, so layers are `published`. The Perfumer field is blank everywhere; launch year is absent; both are `not_verified` (no press searched). No prices recorded.

**Why so many skipped (161):** the validator needs a verified concentration, and most product pages name none (batch 29 skipped Shaghaf Oud for the same reason). A concentration was accepted only from the product title or the house's own description: Extrait de Parfum (3), Eau de Parfum (2: Shaghaf, Ishq), Perfume Oil (15, incl. 3 titled "CPO"), Hair Mist (4). The house's "Perfumes" collection was not accepted as a label, because it also holds extraits and EDPs. Skipped breakdown:
- about 75 sets, bundles, miniatures, gift sets, "collector's" boxes and collection pages (not single fragrances);
- about 85 single fragrances (e.g. Spirit of Valencia, Soul of Dubai, Oud 01, Rose 01, Edge, Layali) whose page gives notes but no concentration word;
- ambiguous or duplicate listings: Edge / Edge Intense (4 pages, 2 names, different notes), Layali (x2), Mango Oud (x2), Hawa/Gharaam/Essence of Casablanca "copy" pages, Gharaam (title says Eau de Parfum, text says Hair Mist), Musk 07 Hair Mist (x2);
- Dukhoon al Jazeera (incense) and Oud Muattar Mumtaz (sold by weight).
Each has a line in skipped.csv.

**Drafts (only 1-2 distinct notes):** Dehn El Oud Cambodi, Dehn El Oud Mubarak, Dehn El Oud Shaheen (the house lists oud in every layer, plus leather accord for Shaheen).

**Notes added:** vetyvalone (woody + green). Mapped to existing notes: agarwood/oud wood/oud accord to oud, cedarwood to cedar, litchi to lychee, white/powdery musk to musk, cassis to blackcurrant, orris to iris, nutgrass to cyperus, pelargonium to geranium, tonka to tonka bean, watery accord to aquatic, etc. (house wording kept in display). Generic items dropped (listed in each file's review_notes).

**Doubts:**
- CPO: Shaghaf Oud Ahmar, Shaghaf Oud and Shaghaf Oud Tonka say only "CPO" in the title; read as concentrated perfume oil (Azraq CPO page says "perfume oil"). Please confirm.
- Hair mists (Rose 01, Musk 07, Shaghaf Oud, Casablanca): concentration from title/description; they carry the same notes as the perfume pages. Rose 01 has three separate pages (perfume, hair mist, oil copy); only the hair mist one is described as such.
- Shaghaf (EDP, "for men") may overlap Batch 29's Shaghaf Oud (skipped there); different page.
- Stray text "Soft, Woody" in Musk 01 / Rose 01 middle notes treated as an artifact, not a note. Rasheeqa Rouge lists "Orange, Blossom" as two items; blossom dropped.
- Leather and Oud and Bergamot and Cedarwood have identical note lists on the house site (probably a copy-paste); both skipped for lack of concentration anyway.
- Vetyvalone mapping (Opulence of Dubai) is my reading of the material; reviewer may adjust. Clove Leaf, Petalia, Rosyfolia and Sympep (dropped, unknown material) were avoided.
- Opulence of Dubai: "Café Santos" mapped to coffee; many oud-heavy oils compute leathery/woody, which looks plausible.
- Many pages show "backordered"; treated as current as they remain listed (batch 77 precedent).
- House country set to United Arab Emirates (site branding "Swiss Arabian UAE"); houses.yaml entry is new in this batch.
- Process: I opened my own tab and closed it at the end; other tabs in the group belong to other sessions and were not touched.
