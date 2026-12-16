# Batch 18 report

**Counts:** 14 files written (14 live, 0 draft). 4 lines in skipped.csv: 2 skipped (Byredo, Mancera) and 2 replaced by files with the house's own concentration label (Louis Vuitton, Initio). None of the 16 was already in the catalogue under another id. I checked by name across catalogue/perfumes and all batch folders; the only near match, Amouage Interlude Man, is a different perfume. `npx tsx scripts/validate-batch.ts 18` reports 0 errors and 0 warnings, and `npm run validate` reports 0 errors (309 perfumes).

**Assignments file:** batch 18's assignments.csv came without `id` and `house_key` columns. As in batches 13 to 17, I added both in front of the original columns (house,name,concentration) and changed nothing else. Ids use the existing house keys (`dior`, `kilian`, `le-labo`, `sol-de-janeiro` and so on) and the usual suffixes. `mancera` is the only key not in catalogue/houses.yaml. It was skipped, so houses.yaml adds none.

**Skipped**
- byredo-rose-of-no-mans-land-edp: byredo.com blocks the fetch tool (robots_disallowed on the us_en and eu_en pages), and only retailers turned up. Not written from retailers.
- mancera-instant-crush-edp: no official product page found in 6 lookups. Searches gave only retailers and banned databases, and www.mancera-parfums.com didn't answer. The house site appears to be manceraparfums.com, so a retry there may work. Mancera would also need a houses.yaml entry.

**Changed id/concentration (house label used)**
- louis-vuitton-ombre-nomade-edp became louis-vuitton-ombre-nomade-perfume. The house sells it as "Ombre Nomade Perfume" (D-017).
- initio-musk-therapy-edp became initio-musk-therapy-extrait-de-parfum. Both Initio pages label it "Extrait de Parfum"; only retailers say EDP.
- Both old ids are in skipped.csv as replaced.

**Notes added:** kulfi (gourmand, heart; sweet/musky), for Tom Ford Noir Extreme ("Indian Kulfi", a milky dessert accord).

**Synonyms used:** incense and frankincense recorded as olibanum (Ombre Nomade, Coromandel, Interlude Woman, Gaiac 10), as in existing passports. Tagete as marigold, helichrysum as immortelle, agarwood as oud, leite de coco as coconut.

**other_versions:** none. No batch-18 perfume has an original or other concentration in the catalogue.

**Doubts for a reviewer**
- Neroli Portofino: the house page lists only three "key notes" (neroli, bergamot, lemon). Eight more come from Bois de Jasmin (2011) and CaFleureBon (2014), which give the same list. That list contains the three house notes, so I read the house list as a selection and kept the press notes. This differs from refresh-03 item 3 (Blackberry & Bay), where the house gives a full labelled pyramid. Please confirm that line.
- Ambre Nuit: Now Smell This (2009) says it launched as an Eau de Cologne in the Dior Homme cologne series. It is sold now as an EDP. I kept 2009 under rule 9, but if the EDP is a recomposition (D-014), the year changes. Its bergamot, guaiac, cedar, ambergris and patchouli come from Kafkaesque (quoting Dior's list) and Temptalia.
- Gris Dior: the layers come from the house page's FAQ, which gives an explicit order (opens with bergamot, heart of rose and violet, base of oakmoss and patchouli), so they are recorded as house_prose. A second FAQ on chypres names other notes and seems generic. Jasmine, named on the Türkiye page, is left out.
- Santal Royal: the house now sells it as "Absolus Allegoria Santal Royal". The Guerlain Perfumes blog says the 2024 version was reformulated by Wasser, so the launch year (2014 or 2024 under D-014) is left not_verified for Aleks. Only the current house notes are used.
- Coromandel: the notes rest on the current EDP page plus frankincense (Temptalia 2022 and Bois de Jasmin 2011). The perfumer is disputed (Polge per Now Smell This, Sheldrake per Bois de Jasmin). The early reviews cover the original EDT.
- Gaiac 10: the concentration comes from the house page title ("GAIAC 10 Eau de Parfum"), as for the other Le Labo passports, though the page body names none. Now Smell This (2008) called the launch version an extract.
- Ombre Nomade: raspberry comes from the house story page, not the product page. The house also lists a second product line (nvprod7290021v) that I didn't check.
- Interlude Woman: the perfumer is Karine Vinchon Spehner (Now Smell This and CaFleureBon, 2012), not Pierre Negrin, who is credited for Interlude Man.
- Many launch years and perfumers are not_verified because of the 6-lookup budget. Each file records what it has.
- Computed accords: Noir Extreme leads with floral (rose plus neroli) over sweet and spicy, though it reads as an amber gourmand. Neroli Portofino leads with aromatic (lavender, myrtle, rosemary, angelica) ahead of citrus. Fleur de Peau shows fruity from the ambrette and pink pepper secondaries. Good Girl Gone Bad shows green (narcissus secondary). The others look plausible.
