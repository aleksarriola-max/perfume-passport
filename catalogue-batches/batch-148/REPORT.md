# Batch 148 - French Avenue part 3 (second half of the sitemap list plus the items missing from the sitemap)

**Counts:** 51 new files written, 49 live, 2 draft, 3 skipped. validate-batch 148: 0 errors.

**Source:** the house's own shop, frenchavenue.com, one official product page per perfume, read one at a time in my own tab (no 429, block or CAPTCHA seen). I read the sitemap index and product sitemap, and the /collections/all listing pages 1-6 only to get product links. Tab closed at the end. robots.txt was not fetched.

**Covered:** Thunder, Chaos Extrait, Zenith x5 (Blue, Vanilla, Tobacco, Santal, Deep), Vulcan Baie, Veneno Scarlet, Atlantis Extrait, Amber Saffron, Amber Empire, Nectare Extradose, Aromatix x7 read (Teas Me, Sunkissed, Magnetiq, Forbidden Fruit, Naughty Dates, X Xandal, Frostbite; the sitemap has an eighth, Plantine Blanc, skipped), Iris Patchouli, Safari Breeze, Obsidian, Jade, Jade Giallo, Colloseum, Marmara, Cosmic Tonka, Hypnotic Gold, Western Shisha, 8th Wonder, Nomad, Ravine Ice, Ravine Ginger, Grow, Ripple. Off-sitemap items (the listing has 145 items; these 16 slugs are not in the sitemap): Noble Cedar, Les Extraits Absolus Shadow, Les Extraits Absolus Unknown, Nabatieh, Imperial Ocean, Spirito Mystic, Spirito Ignite, Eclipse, Eclipse Nova Extrait, Jasmere, Le Falcon, Le Falcon Dubai, Papa Yeah, Prune Hypnos, Vulcan Feu Extrait 200 ml (all written) and Eau de Brun (skipped). No Perfume Oil or other-concentration items besides the Extrait variants were found.

**Not read, left to batch 147 / out of scope:** Liquid Brun Limited Edition (sits after Nomad in sitemap order but is in batch 142's first-half list), duo/combo gift sets (Daily Harmony, Work Play, Floral Fantacy, Gourmand Indulgence, Light Dark, Fruity Flame, Summer Escape, Dusk Till Dawn), Royal Blend Sequoia (already in batch 142).

**Skipped (3):**
- Aromatix Plantine Blanc: the page's CONCENTRATION field is blank and nothing else names a concentration.
- Eau de Brun: a launch-style page with notes, year 2026, family and gender but no concentration anywhere; not guessed.
- Arsh Extrait: field blank, browser title says EDP, name says Extrait, so no reliable concentration. (Its description gives grapefruit, bergamot, almond, neroli, vetiver, musk in order if someone decides to accept it.)

**Drafts (2):** Amber Saffron and Amber Empire. The CONCENTRATION field is blank; only the browser title says Extrait De Parfum, so the concentration is read from the title and flagged. They have no labelled pyramid, only house description order, so layers are house_prose. Both have at least four notes; they are drafts only because of the concentration doubt.

**Notes added to vocabulary (3):** ambertonic (amber, base), amberxtrem (amber, base), walnut milk (gourmand, base; sweet + musky like milk). Everything else mapped to existing notes. Mappings: vanilla milk to vanilla; teakwood to teak; ebony wood to ebony; dry amber to amber; tonka/tonka beans/tonka absolute to tonka bean; orris and iris accord and iris concrete to iris; muguet to lily of the valley; agarwood to oud; white musk to musk; Bulgarian rose to rose; leathery accord to leather; aldehydic notes to aldehydes; marine notes/accord to marine; date accord, custard date accord, dried date accord to dates; cane sugar and cooked sugar to sugar; cedarwood (Atlas) to cedar; Timur pepper to timut pepper; milk cream to cream; orange flower to orange blossom; jasmine sambac to jasmine; ambergris accord/scented to ambergris; Ciste to cistus. Generic or non-material items dropped: red fruit, white flowers, powdery accord, spritz/soda accord, vodka accord, margarita, date liquor accord, boozy notes, salty notes, dry woods, smoky notes, shisha accord, bubblegum grape, watery notes, aromatic notes, spices, fruity sugar, oriental accords, liquorous sweetness, citrus/fruity/green notes, balsamic, woody notes. Dihydromyrcenol (Eclipse) and Mystikal (Le Falcon Dubai) are not in the vocabulary and were left out rather than mapped by guess. Vanilla wood (Amber Empire description) left out as unclear.

**Id and name conventions:** ids are `french-avenue-<url-slug>-<edp|extrait>`. Where the url slug already ends in "extrait" (Chaos, Atlantis, Eclipse Nova) the id ends `-extrait-extrait` and the name keeps the house wording ("Chaos Extrait"). Vulcan Feu Extrait uses the product name, not its slug (`french-avenue-vulcan-feu-extrait`; slug is vulcan-feu-extrait-200-ml). Shadow and Unknown keep the house name "Les Extraits Absolus ...". No id changed from an assignment (assignments are my own).

**Doubts for a reviewer:**
- Concentration source: followed the page's CONCENTRATION field and spec line. Nectare Extradose is titled "Extrait de Parfum" in the browser title but its field says EDP; written as EDP. Amber Saffron and Amber Empire (above) are the opposite case.
- Vulcan Feu Extrait (200 ml) lists the same notes as the existing Vulcan Feu EDP passport from batch 142; I kept both as separate concentrations. Batch 142 flagged that page's title as inconsistent, so someone may want to confirm that the 100 ml page really is EDP.
- Sold-out items with live pages: Zenith Santal, Jasmere.
- Spirito Ignite: the description text puts violet in the base, the labelled list puts it in the heart; list followed.
- Cashmere vs cashmere wood: Jade Giallo and Hypnotic Gold say only "Cashmere" and use the existing note cashmere; Ravine Ginger's description says "cashmere woods", so it uses cashmere wood.
- Thunder "Vanilla Milk" was read as vanilla (milk is a separate note and was not added).
- Nabatieh uses a different page layout (labelled TOP/HEART/BASE under Scent Notes); the concentration is "Extrait De Parfum" there.
- Launch years and perfumers not_verified everywhere (not on pages; no press searched). Eau de Brun's page says "Year 2026" but it was skipped.
- Computed accords look plausible. Eclipse computes smoky (guaiac wood) although the house calls it citrus-woody; Zenith Blue computes woody first although the house calls it aromatic-fougere. Not changed.
- A mention on the Eau de Brun page of an external ranking is not used.
