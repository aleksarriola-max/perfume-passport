# Batch 02 report

## Counts
- 25 assignments. 18 files written: 14 live, 4 draft. 7 skipped (6 can't be verified, plus the Cuir de Russie EDT, which became an EDP file).
- `npm run validate:batch -- 02`: **0 errors**.

## Drafts (live: false)
- **chanel-pour-monsieur-edt**: only 2 verified notes. Chanel names just Sicilian lemon and Tunisian neroli. NST's longer list has no second independent source.
- **azzaro-pour-homme-edt**: 0 notes. Azzaro's page describes the family but names no materials, and I found no press note list within budget. Perfumer not found.
- **azzaro-the-most-wanted-edp**: 0 notes. Azzaro's page (a stored copy, possibly stale) has only generic accords, and only NST names cardamom, toffee and amber wood. Year 2021 has one source only.
- **old-spice-original-cologne**: 0 notes. Old Spice names no notes. Wikipedia's pyramid rests on one book, and Bespoke Unit's list is for the aftershave, a different product. Perfumer (Bert Hauck) has one source.

## Skipped
- **creed-viking-edp**: concentration not verifiable. Creed's pages give 2017 but no concentration or notes, and only The Candy Perfume Boy says EDP. Creed's current "Viking Cologne" is a different perfume.
- **aramis-aramis-edt**: concentration has one press source (Bespoke Unit) and aramis.com is unreachable. The launch year also conflicts across press: 1963, 1964 or 1965.
- **armaf-club-de-nuit-intense-man-edt**: armaf.com pages error, and only Bespoke Unit gives EDT.
- **juliette-has-a-gun-not-a-perfume-edp**: house page errors, and only Marie Claire gives EDP. It is a single-note perfume (see O-001).
- **lanvin-arpege-edp**: lanvin.com has no fragrance section, and only NST mentions EDP. Year and perfumers are well supported if a Lanvin or Interparfums page turns up (D-010).
- **lanvin-eclat-d-arpege-edp**: no official page, and no source gives the concentration.
- **tommy-hilfiger-tommy-edt**: tommy.com unreachable, and the only press (Rose Sheet 1995) gives no concentration or notes.
- **chanel-cuir-de-russie-edt**: replaced by `chanel-cuir-de-russie-edp` (see below).

## Notes added to the vocabulary
galbanum, quince, tea, bourbon. I had drafted 20 more, but those had since been merged into `catalogue/notes.yaml`, so I removed them from this batch and used the main entries.

## Changed id / concentration / name
- **chanel-cuir-de-russie-edt → chanel-cuir-de-russie-edp**: Chanel sells it only as a Les Exclusifs EDP (and Extrait).
- **The Most Wanted**: Azzaro sells "Eau de Parfum Intense". I recorded it as Eau de Parfum because the list has no Intense.
- **Names, as each house writes them** (ids unchanged): "Platinum Égoïste" (chanel-egoiste-platinum-edt), "Classic Scent" (old-spice-original-cologne), "Azzaro Pour Homme".

## Doubts for a reviewer
- **GIT perfumer is disputed.** Shown as Pierre Bourdon (Perfume Shrine), with the other claim Olivier Creed (Gentleman's Journal).
- **GIT peppermint** is recorded as `mint` with display "Peppermint". Decide whether peppermint gets its own note.
- **Silver Mountain Water perfumer** is not verified. Creed credits only its "sixth-generation master perfumer" (presumably Olivier Creed), without a name.
- **Antaeus launch year** is not verified. 1981 has only Wikipedia (citing El Universal).
- **Platinum Égoïste perfumer** is not verified. Only NST names Polge. Both press sources also list cedar and vetiver, which I left unplaced because the notes are layered from the house's prose.
- **Allure Homme Sport:** cedar sits in the heart only because the text says mandarin "heralds" cedar. Unlayered may be fairer.
- **Spicebomb Extreme:** the two house pages conflict. The global page labels 3 notes, so per D-011 it is unlayered with all 11 house-named notes. "Pepper essence" is recorded as black pepper, from the US text.
- **Chance Eau Tendre and Flowerbomb** use the current house notes. Launch-era press lists differ (ruling 5).
- **Coco Noir perfumer:** FashionNetwork adds Christopher Sheldrake alongside Polge.
- **Narciso Rodriguez For Her:** year is 2003 (the original EDT). Wikipedia gives two EDP dates, 2004 and 2006.
- **Accords:**
  - **Cuir de Russie** computes floral first (jasmine and ylang outweigh birch and labdanum, whose leathery is only secondary). It's a leather perfume, so the leathery weighting deserves a look.
  - **Coco Mademoiselle** computes woody, floral, citrus with no amber, because the house names no ambery material.
  - **Silver Mountain Water** shows no aquatic, because "ozonic accord" names no material.
  - The rest look plausible.
- **D-012** will remap vetiver (Coco Mademoiselle, Wanted) when it is applied.
- **Process:** a WebFetch quota outage interrupted this batch midway. Every file and skip above was researched after the reset, with at most 6 lookups per perfume, so several skips are effort-limited rather than impossible.
