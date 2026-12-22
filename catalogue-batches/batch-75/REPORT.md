# Batch 75 - Cartier (house sweep)

**Counts:** 37 distinct fragrance products (name + concentration) found on cartier.com (US site; UK range checked and identical). 4 already in the catalogue (Baiser Volé EDP, Déclaration EDT, La Panthère EDP, Pasha de Cartier EDT). **33 new files written: 8 live, 25 draft, 0 skipped.** validate-batch 75: 0 errors.

**Sources:** one official US product page per perfume (cartier.com/en-us/fragrances/...). Listings read: Signatures (La Panthère, Pasha de Cartier, Baiser Volé, Déclaration, Must de Cartier), High Perfumery (Les Heures de Parfum, Les Heures Voyageuses, Les Épures de Parfum). robots.txt has no rule on fragrance pages; no bot check or popup blocked me. The fetch tool and shell cannot reach cartier.com, so pages were read from my own Chrome tab.

**Live (8):** La Panthère Élixir (EDP Intense), I L'Heure Promise, II L'Heure Convoitée, IV L'Heure Fougueuse, VI L'Heure Brillante, VIII L'Heure Diaphane, XII L'Heure Mystérieuse, XIII La Treizième Heure. All Les Heures notes come from the materials the house's poetic prose names, kept unlayered.

**Drafts (25), notes named:** La Panthère Perfume (3), La Panthère EDT (2), La Panthère Hair Mist (2), Pasha Perfume (2), Pasha Edition Noire EDT (1), Edition Noire Sport EDT (1), Edition Noire Limited Edition EDT (1), Baiser Volé Perfume (2), Déclaration Perfume (0), Déclaration EDP (2), Must de Cartier Perfume (2), Must EDT (3), Oud & Santal (2), Oud & Ambre (2), Oud Vanillé (2), Oud Absolu (0), Oud & Oud (1), Oud & Musc (1), Oud Radieux (2), V L'Heure Osée (1), XI L'Heure Perdue (1), Pur Rose (1), Pur Magnolia (1), Pur Lilas (1), Pur Kinkan (0).

**Skipped:** none by concentration (skipped.csv is empty, header only). Not assigned: refills (200 ml, 2x30 ml), gift sets, discovery sets, Déclaration perfumed shower gel. Les Heures Voyageuses/Heures numbers III, VII, IX, X and Pur Muguet are not on any current listing (the Épures page names Pur Muguet in text only). Santos de Cartier has no fragrance page on the US or UK site (the only "santos" link is the watch); the existing Santos EDT passport is untouched.

**Notes added to vocabulary:** fern (aromatic, aromatic/green), horsehair (animalic, leathery/musky), vanillin (gourmand, sweet/powdery; kept separate from vanilla as a different material). Everything else mapped to existing notes: cedarwood not used; yellow lily to lily; sweet lime to lime; crème de marron to chestnut; amber wood to amberwood; oak moss to oakmoss; maté to mate; coumarine to coumarin; cloves to clove.

**Concentrations:** the house US label is "Perfume" for the parfum versions (D-017), so those are Perfume. La Panthère Élixir is labelled "Eau de Parfum intense" -> Eau de Parfum Intense. Hair Mist is the house label for the La Panthère hair product.

**Years/perfumers:** only where the page states them. La Panthère 2014, Baiser Volé 2010, Déclaration 1998 (original years applied to flankers, rule 9). Mathilde Laurent credited only where the page ties her to the product: the Les Heures de Parfum and Les Heures Voyageuses pages. Flankers of La Panthère/Baiser Volé are not_verified because the page credits her for the original only. Épures pages credit no one.

**Doubts for a reviewer:**
- La Panthère Élixir exists on the US site only as "La Panthère Élixir Refill" (Eau de Parfum intense); added as the Élixir fragrance. Drop it if refills should not count.
- The Les Heures live passports rest on prose rather than labelled lists (I L'Heure Promise, II Convoitée, VI Brillante, VIII Diaphane at exactly 4 notes). Judgement calls: gin counted as a note (VI); strawberry and carnation not counted (imagery, II); crème de marron read as chestnut; ionones not counted (VIII).
- Existing catalogue passport cartier-baiser-vole-edp says launch 2011; Cartier's pages say "Launched in 2010". Not edited (outside batch).
- Pasha de Cartier "Perfume" and the three Edition Noire EDTs have 1 or 2 notes only because the house names a fern accord and generic woody/citrus words; Pasha EDT, Perfume, Édition Noire pages all repeat the same fougère text.
- Edition Noire Limited Edition (green cabochon) and other limited items may leave the site.
- Computed accords look fair; Pasha drafts compute aromatic/green (fern only), no concerns beyond the thin data. Oud & Santal etc. compute woody/leathery from the oud mapping.
