# Batch 50: Giorgio Armani, Emporio Armani and Armani/Privé house sweep, 2026-12-21

## Counts
- Perfumes the house listings showed (distinct products, gift sets, refills and deodorants ignored): about 70. Armani Beauty UK lists 117 products with sets, the Canadian and UK Privé pages 20 to 23. The site tools only return the first 6 to 15 tiles of each page, so the count comes from line pages (UK, US, Canada), not one full list.
- Already in the catalogue (15, skipped from discovery): Acqua di Giò EDT, Elixir, Profondo EDP, Acqua di Gioia EDP, Armani Code Femme EDP, Armani Code Parfum, Armani Code EDT, My Way EDP, My Way Intense, Sì EDP, Sì Intense, SWY EDT, SWY Intensely, SWY Absolutely, Because It's You.
- Files written: 39 (28 live, 11 draft). Skipped: 15 (skipped.csv). Validator: 0 errors.
- Drafts (fewer than 4 notes): Armani Code EDP (3), Armani Code Elixir (0, house names no notes), I Will EDP (2), Sì Passione EDP Intense (3), Power of You EDP (3), SWY Parfum (0, house gives only an ingredient list), Privé Iris Bleu (3), Thé Yulong (3), Cyprès Pantelleria (3), Bois d'Encens (3), Noir Kogane (2).

## Skipped (reasons are in skipped.csv)
- No concentration on any house page: SWY Spices, SWY Amber, Sì Passione Red Bloom, Sì Nude Bloom, Privé Santal Dan Sha, Orange Méditerranée, Vétiver d'Hiver, Rouge Malachite, Bleu Turquoise.
- House page could not be read (fetch failed, tried twice): Sì Passione Red Musk (UK), Emporio Armani for Women EDP (UK), Privé Vert Malachite (CA).
- Not reached: Sì Eau de Toilette (mentioned on the Sì EDP page, no page found in any listing).
- No Armani Beauty product page found or opened: Armani Privé Jade and Lumières (only Now Smell This posts).
- Not reached at all (never opened a page): the second half of the UK men's (40 products) and women's (36 products) listings, which the tool truncates at 15 tiles; Blanc Kogane and any other Privé La Collection products; Armani Code Absolu or other Code flankers if they exist; Acqua di Giò Absolu; Privé candles and bath products were left out on purpose. A reviewer should open the full UK, US and Canadian listings to check for anything I missed.

## Sources and rules
- Every concentration is from the house's own page, in the title, a description heading or (Powerfully, Rose d'Arabie, Noir Kogane, Cyprès Pantelleria, Cuir Rubis/Doré/Nu) a labelled heading, subtitle or FAQ. The page copies were stored copies (no buy button text could be seen); a product counted as current when it appears in the house's current listing.
- Perfumers are verified from the house page where it names them (Iris Bleu, Thé Yulong, Pivoine Suzhou, Cuir Rubis, Cuir Doré, Oud Nacré, Oud Royal, Stronger With You Extremely) and from two press posts for I Will and Power of You EDP. All other launch years and perfumers are not_verified: I found at most one press source for each. Launch years verified: I Will 2026, Power of You EDP 2026.
- Launch years and perfumers seen in a single press post were not used: Cuir Nu (2025, Delphine Lebeau), My Way Parfum (2023), Cuir Doré/Rubis (2026), Oud Nacré (2025).

## New notes
buchu (green / fruity), copied from batch 46's notes.yaml for Orangerie Venise. Merge duplicates when both batches land.

## Doubts for the reviewer
- Armani/Privé is filed under house `giorgio-armani` with names prefixed "Armani Privé" (no separate house in houses.yaml). Musc Shamal's house title has no Privé prefix; I used "Armani Privé Musc Shamal".
- Les Eaux relabel: the house is changing Les Eaux from Eau de Toilette to Eau de Parfum, bottles ship with either. I used the label on each page's title (EDT for Iris Bleu, Thé Yulong, Pivoine Suzhou, Orangerie Venise, Figuier Eden, Cyprès Pantelleria; EDP for Soie de Nacre). When Aleks decides, these EDT passports may need the EDP concentration.
- Rose d'Arabie: concentration comes only from the FAQ phrase "high Eau de Parfum concentration". Noir Kogane: from the page subtitle.
- Power of You EDP year: Jing Daily gives no year in its text (only the URL date); Now Smell This has it explicitly.
- Powerfully: concentration comes from the US house product list; the UK page, where notes were read, gives none.
- Nectar and Sì Passione Intense notes are unlayered because the pages do not pair notes with Top/Heart/Base tabs. Sì Passione EDP uses the page's key notes plus three notes named in its description.
- Code Elixir (0 notes) and SWY Parfum (0 notes) are drafts with an empty note list; they validate. Elixir is the product's own name; no concentration word is on the page.
- Computed accords all look plausible. Cuir Nu computes smoky and floral (coffee and oud accord plus rose); Pivoine Suzhou computes musky first because musk is its only base note.
- Editorial values are curator drafts.
