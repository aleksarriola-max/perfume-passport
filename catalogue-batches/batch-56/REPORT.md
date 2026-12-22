# Batch 56 - Valentino (house sweep)

**Counts:** the house site (valentino-beauty.com, international "int" pages, also read via .co.uk and /us) lists 43 fragrance-section products. Distinct perfumes (name + concentration) found: 29 sellable fragrances. Already in the catalogue: 6 (Born in Roma Donna EDP, Donna Eau de Parfum Intense, Donna Yellow Dream, Uomo EDT, Uomo Eau de Parfum Intense, Voce Viva EDP; not re-checked). New: 14 files written, **5 live, 9 draft**, 0 errors. Skipped: see below.

**Sources:** official Valentino Beauty pages only. The "Load more" URLs (?start=, ?sz=) are robots-disallowed, so I did not fetch them; I read the Born in Roma, Vendetta, Anatomy of Dreams, Les Cires and Voce Viva category pages instead. Several .com product pages returned client errors; I used the same page on valentino-beauty.co.uk (a regional host, as the brief allows). No bot checks were bypassed.

**Live (5):** Born in Roma Donna Coral Fantasy EDP; Born in Roma Donna Extradose EDP; Born in Roma Uomo Yellow Dream EDT; Musk Layer EDP; Sandalwood Layer EDP.

**Drafts (9, house names fewer than 4 notes):** Donna Purple Melancholia EDP (3), Uomo Purple Melancholia EDT (3), Donna Green Stravaganza EDP (3), Uomo Green Stravaganza EDT (3), Uomo Coral Fantasy EDT (3), Born in Roma Ruby Donna EDP (3), Ruby Uomo EDT (2), Vendetta Donna EDP (3), Vendetta Uomo EDP (3).

**Skipped (skipped.csv):**
- Born in Roma Uomo Extradose EDT: marked discontinued.
- Voce Viva Intensa: not in the current listings or the Voce Viva category (only a stored page copy, no concentration label). The existing Voce Viva EDP passport stays.
- Anatomy of Dreams collection (Sogno in Rosso, Amour Sans Detour, L'Innocence de l'Air, Notte d'Oro, Private Talk, Club Couture, Punk Romantic, Behind the Seen): current pages with full layered notes and perfumers, but none shows a concentration label (sizes only), so none can be verified. These are the biggest gap; see doubts.
- Hair/Body Mists and Body Shimmer (label "Hair and Body Mist" not in lists.yaml, no concentration label), Les Cires candles and Le Bougeoir, gift sets.

**Notes/houses added:** none (valentino already exists; every note was in the vocabulary). Cassis is stored as `blackcurrant`; "red orange nectar (Tarocco)" as `orange`; Lapsang Souchong tea accord as `tea`.

**Years/perfumers:** launch year recorded only for the Ruby pair (2026, "Created for Holiday 2026" on the house page). Perfumers only where the house page names them: Vendetta Donna (Dominique Ropion, Andrew Everett), Vendetta Uomo (Marie Salamagne), Musk Layer (Jordi Fernandez), Sandalwood Layer (Daniela Andrier). Ruby Uomo's page names perfumers under the parent fragrance, so none recorded.

**Doubts:**
- Anatomy of Dreams: if Aleks accepts a "Perfume" concentration for them (D-017 applies only when the house says "perfume"; Club Couture's text calls it a "perfume"), 8 more passports could be added. Their pages and notes are above.
- Born in Roma Uomo Green Stravaganza: tab says Eau de Toilette, metadata says Eau de Parfum. EDT used.
- Uomo Yellow Dream: cinnamon sits under top in the note cards but in the heart in the description; listed in the heart.
- Vendetta Donna/Uomo: "Eau de Parfum" comes from the description sentence, not a label field. Launch year not stated (2026 inferred only from image file names, not recorded).
- Musk Layer and Sandalwood Layer are listed only through the Anatomy of Dreams menu (30 ml, EDP); Musk Layer is the renamed Bianco 1968. Ambrofix is a molecule-brand name, kept as the existing note `ambrofix`.
- Many pages showed a server-error banner and no stock status; availability is judged by absence of a discontinued mark. Pages seen only as a stored copy (Coral Fantasy Uomo/Donna) may be dated.
- Computed accords: Uomo Coral Fantasy and Uomo Green Stravaganza lead with smoky (tobacco, coffee/vetiver); both are drafts and look plausible but are worth a glance. No mapping changed.
- Name choices: "Born in Roma Ruby Donna/Uomo" (the page calls them "Ruby Donna Eau de Parfum"/"Ruby Uomo Eau de Toilette"); Musk Layer / Sandalwood Layer ids have no "anatomy-of-dreams" part.
