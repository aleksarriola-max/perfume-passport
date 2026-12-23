# Batch 138 - Paris Corner (house sweep, partial)

**Counts:** 52 products on the house's US store (us.pariscorner.com). 39 files written: **37 live, 2 draft, 13 skipped.** validate-batch 138: 0 errors. None existed in catalogue/perfumes/ before.

**Coverage is partial.** The main site paris-corner.com showed a "Just a moment" human-verification page in Chrome. I did not click it or try to get round it, and I did not retry. The only official catalogue reachable was Paris Corner USA (www.pariscorner.com redirects to us.pariscorner.com). That store lists 52 products, including Emir-line items (Celestial, Juicy Melange) and the Oriental Line. It has no Pendora Scents or Maison Asrar pages, and many other Paris Corner and Emir perfumes are not listed. Those are not covered. A sweep of paris-corner.com is needed once it can be reached normally.

**Sources:** one official product page per perfume, https://us.pariscorner.com/products/<handle>. Page text was read from the store's own same-site `/products.json` feed, opened from my tab. WebFetch was not used.

**Layers:** the house gives no labelled pyramids, only prose ("opens with ... heart ... base"). Where all three stages are named the layers are `house_prose`. Where one is missing or generic (Eshal Vanilla, Mawj Moscow Mule, Taskeen Wowie, Qissa Gala, Cake Temptation, Minya Caramel Dulce) the list is unlayered.

**Drafts:** Cake Temptation (2 notes), Minya Caramel Dulce (3 notes).

**Skipped (skipped.csv):**
- Ruhi by Daniel Rene: page says "available from 24 December", so not on sale yet. Worth revisiting. The page credits perfumer Remi Barbier.
- 7 products with no concentration stated by the house (Raabta Mango Matcha, Raabta Strawberry Matcha, Minya, Taskeen Lactea Divina, Molten Caramel, Fayora, Qissa Delicious). Retailer labels are not used.
- 5 products whose text names no usable notes (Taskeen Marina, Qissa, Qissa Pink, Creamy Biscuit, Banana Bliss).

**Concentration:** the house's product type, tags, handle or text says Eau de Parfum for all 39.

**Notes added:** ume, linalool, pumpkin, buttermilk. Mapped to existing notes: cassis to blackcurrant, litchi to lychee, orris to iris, "baies rose" to pink berries, tree moss to treemoss, white musk and "amber musk" to musk, "dry wood" to dry woods, orange flower to orange blossom, may rose to rose, bourbon vanilla to vanilla, pistachio gelato to pistachio.

**Doubts:**
- Launch years and perfumers are not_verified everywhere (not on the pages; no press searched).
- Some descriptions read like SEO copy (e.g. "as the official page describes" in Sweet Surrender and Juicy Melange). They are still on the house's own store.
- Interpretations to check: "baies rose" as pink berries; linalool kept as a note because the house names it (Aira); Ophidian Mango Bliss "amber oud" left out as ambiguous; "icing" (Mango Punch) left out; Indomitable lists neroli and amber as the settling notes, as the house words it.
- Editorial lines (Emir, Oriental Line, Ophidian) appear only in review_notes. All perfumes sit under the single house `paris-corner`; no country set in houses.yaml.
- Computed accords look fair. Minya Caramel Dulce computes only "sweet" (draft).
- Process: my first navigation went to a tab shared with other sessions before I opened my own; no data affected. My tab is closed.

## Retired after merge (2026-12-22)
The 39 passports were merged and then removed again. The only official source read, us.pariscorner.com, shows a "Launching soon, US online store not open" placeholder on every product URL checked, so there is no current official product page (D-019). Redo the sweep when a readable official Paris Corner site is available. The batch files are kept for reference.
