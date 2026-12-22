# Batch 42: Dior full-house sweep

## Counts
- Dior fragrances seen on the house's listings (US, UK, AU, IE, FR, international, 2026-12-21): about 90 single-fragrance products (sets, candles, diffusers, body products and limited editions of an existing scent not counted).
- Already in the catalogue (28 `dior-*` files before this batch): left alone.
- New assignments: 69. Files written: 57 (24 live, 33 draft). Skipped: 12. Validator: 0 errors.
- Files: `assignments.csv`, `skipped.csv`, `notes.yaml` (1 note: costus), `perfumes/*.yaml` (57).

## Skipped (house reason, in skipped.csv)
- Esprit de Parfum x7 (Jasmin des Anges, Rouge Trafalgar, Gris Dior, Ambre Nuit, Lucky, Bois d'Argent, Oud Ispahan): "Esprit de Parfum" is not in lists.yaml. Needs a list decision (D-020 style) to add them.
- Miss Dior Essence ("Essence de Parfum") and L'Or de J'adore ("Perfume Essence"): label not in lists.yaml.
- Cologne Royale, Grand Bal: no concentration label, no price or order button, not on current listings.
- Eau Sauvage Parfum: named in the UK menu, no product page found.

## Seen but NOT reached (not a house reason; no assignment, no file)
- Belle de Jour (Les Créations de Monsieur Dior; only turned up in search).
- Hair Perfume (La Collection Privée, 4 scents, label "Hair Perfume" not in lists.yaml; not opened).
- "Eau de Cologne Sauvage" / "Sauvage 10 years" on the French site, Miss Dior Bobby (Pièce d'Exception): not opened.
- Pages for Hypnotic Poison EDT, Poison EDT, Dior Homme line, Sauvage EDT/EDP/Parfum, J'adore EDP and the other existing 28 were not re-checked.
- Press lookups for year/perfumer were limited to Now Smell This (one search sweep plus a few articles); no second independent source was found for any LCP launch year, so those years are not_verified.

## Drafts (33), all because the house page names fewer than 4 usable notes
Cuir Saddle, Bois Talisman, Bois d'Argent, Dioriviera, Tobacolor, New Look, La Colle Noire, Lucky, Sakura, Thé Cachemire, Rose Kabuki, Eden-Roc, Oud Rosewood, Spice Blend, Dioramour, Santal Noir, Eau Noire, Cologne Blanche, Dior Bohème, the three Élixirs Précieux (Oud 1 note, Ambre and Musc none), Dune pour Homme, Jules, J'adore EDT, J'adore Parfum d'eau, J'adior L'Or de J'adore, Dior Addict Rosy/Peachy/Purple Glow, Sauvage Eau Forte, Eau Sauvage Cologne, Eau Sauvage Extrême.
Live (24): Jasmin des Anges, Rouge Trafalgar, Vanilla Diorama, Holy Peony, Purple Oud, 9 Dioriginals (Dolce Vita, Forever and Ever, Diorella, Dioressence, Diorama, Diorling, Eau Fraîche, Higher, Higher Energy), Miss Dior Rose N'Roses, J'adore Intense, J'adior J'adore EDP, Poison Girl EDT, Pure Poison, Hypnotic Poison EDP, Joy Intense, Sauvage Extrait, Fahrenheit Parfum, Escale à Portofino.

## New notes
- costus (animalic / musky + woody), for Diorling.

## Doubts for a reviewer
- Dior's pages were read through stored copies (WebFetch notes show Oct 2026 retrieval dates), not live. Many pages show "Add to bag" and "Join the Waitlist" together (all Dioriginals, Élixirs Précieux, Cologne Blanche, Dior Bohème "Coming Soon"). Treated as currently sold; D-019 may deserve a second look for Bohème, Ambre/Oud/Musc Élixir, Dioriginals.
- Dior Bohème: UK page shows both an Order button and "Coming Soon"; French site calls it upcoming.
- Concentrations by the house's own words: Sauvage Extrait recorded as "Extrait" (page says "extrait de parfum"; lists.yaml also has "Extrait de Parfum"); Sauvage Eau Forte = Parfum (page and NST); Eau Sauvage Cologne = Cologne (name only); Fahrenheit Parfum = Parfum (name only); Élixirs Précieux = Perfume Oil (international page; the US page says "Elixir précieux"); J'adior sticks = Solid Perfume; J'adore Parfum d'eau = Eau de Parfum ("Alcohol-Free Eau de Parfum"); Holy Peony's page has no label, the concentration comes from Dior's La Collection Privée listing.
- Poison Girl EDT: the UAE page (code Y0263210) says Eau de Toilette, the US page with the same code says Eau de Parfum; check the product code.
- Years: Dioriginals use the house's "Created in" year and creator (Forever and Ever 2002, Dolce Vita 1995, Diorella 1972, Dioressence 1979, Diorama 1949, Diorling 1963, Eau Fraîche 1955, Dune pour Homme 1997, Higher 2001, Higher Energy 2003, Jules 1980), single house source. Flankers use the original's year per rule 9 (J'adore 1999, Sauvage 2015, Eau Sauvage 1966, Fahrenheit 1988, Hypnotic Poison 1998, Poison Girl 2016). Joy, Pure Poison, Addict Glows, Rose N'Roses: not_verified. Bois d'Argent: the house puts 2004 beside the LCP "founding trio" without naming its creator, so left not_verified.
- Perfumers: Kurkdjian verified (house plus Now Smell This) for Cuir Saddle, Bois Talisman, New Look, Dioriviera, J'adore Intense, Sauvage Eau Forte; house only for Dior Bohème and Sauvage Extrait; Demachy for Oud and Ambre Élixir (house). La Colle Noire: NST says Demachy, one source, not_verified.
- Rouge Trafalgar and Vanilla Diorama use `published` layers from the house FAQ (Vanilla Diorama has a second FAQ answer with a different heart: cocoa, cardamom, rum; not used). Joy Intense `published` with top neroli, heart rose and jasmine, base sandalwood; vanilla left out (D-011).
- Computed accords: Sakura (sweet, powdery) and Cuir Saddle (leathery, woody, smoky) rest on 1 and 2 notes and are drafts anyway; Eden-Roc shows aquatic from sea salt, fine. Nothing else looked wrong.
- Editorial values (family, seasons, occasions, tags) are curator drafts.
