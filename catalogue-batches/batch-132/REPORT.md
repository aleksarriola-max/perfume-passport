# Batch 132 - Ex Nihilo (house sweep)

**Counts:** 47 perfume products (EDP, extrait, oil, mist) on ex-nihilo-paris.com (collection page, "Load more" expanded). 2 already in the catalogue (Fleur Narcotique EDP, Blue Talisman EDP), not touched. **40 new files written: 40 live, 0 draft, 5 skipped.** validate-batch 132: 0 errors.
Written: 30 Eau de Parfum, 5 Extrait de Parfum (Outcast Blue, Gold Immortals, The Hedonist, Blue Talisman, Lust in Paradise), 5 Perfume Oil (Ambre, Rose, Musc, Oud, Supernatural Oud).
Not added: candles, body care, hand creams, travel sets/samples/flats, gift sets, cases, car freshener, gift card, discovery sets.

**Source:** one official product page per perfume (ex-nihilo-paris.com/products/...), read in Chrome in my own tab. The page labels TOP/HEART/BASE, so layers are `published`. No block, captcha or consent dialog met.

**Skipped (5):** Exalt, Magnetize, Emphasize, Fascinate, Galvanize. The house labels them "Perfumed Mist", which is not in lists.yaml (nearest: Perfume Mist). Exalt and Magnetize pages read; the other three labelled by the same product type on the listing (their pages not opened).

**Notes added:** nirvanolid only (petalia and cosmone were added to catalogue/notes.yaml by another batch while I worked; my duplicates were dropped and theirs used). Mapped to existing: agarwood/oud accord/oud palao to oud, cedarwood/white cedarwood to cedar, ambery woods to amber woods, milky accord to milk, rose absolute/neo absolute to rose, rose water to rosewater, violet leaves to violet leaf, suede accord to suede, leather accord/notes to leather, white/powdery musks to musk, serenolid musk to serenolide, mastic tree to mastic, lisylang to ylang-ylang (as in batch 77).

**Doubts:**
- Launch year not_verified on all (not on pages; no press searched).
- Ambre oil: page lists Pink Berries under both TOP and HEART; written unlayered with the 5 distinct notes.
- Generic accords left out (no material): "Powdery accord" (Viper Green), "Woody accord" (Atlas Fever), "Ambery woody accord" (Oud oil). "Ambery woods" kept as amber woods.
- Notes named only in prose, not in the labelled list, are not included (e.g. galbanum in Oud Vendome, guaiac wood in Cologne 352).
- Midnight Special heart lists "Rose Absolute" and "Rose": merged into one rose entry with both wordings in display.
- Petalia, Nirvanolid, Cosmone, Lisylang mappings are my interpretation of branded ingredients (no official smell description); please check.
- Perfumed oils are 15 ml "Perfumed oil", stored as Perfume Oil (D-017).
- Computed accords look plausible; Cologne 352 shows no citrus-first (one top note, lemon); Rose oil shows woody first (vetiver, cedar, musk base). Left as is.
- Process: my first navigate hit a tab shared with other sessions (failed DNS on a wrong host) before I opened my own tab; no data affected.
