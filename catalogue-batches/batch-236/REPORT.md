# Batch 236 - Fueguia 1833 completion

**Counts:** 59 new passports; 54 live, 5 draft (Melodía names only 3 notes: Chamber, Conquista, Malabrigo, Pulpería, Rosa de la Patagonia). 16 new notes, 0 new houses. 9 pages skipped for a Melodía of fewer than 3 notes, plus Muskara/Oud pages with an Acorde only, one 404 slug, one duplicate page and non-perfume products (see skipped.csv).

**Method:** own Chrome tab, robots.txt first (Shopify defaults, product pages allowed, no AI/TDM reservation; the text addressed to AI shopping agents was ignored). Collection pages listed the products; each product page was read once, 4 s apart, from the same tab. No CAPTCHA, 429 or block.

**For review:**
- Concentration: every page labels the 100 ml and 30 ml sizes "Perfume" (D-017). Existing ids (Alma, Amalia, Amalia Gourmand, Ámbar de los Andes, Arábica, Azafrán, Ballena de la Pampa, Basilicum, Agua Magnoliana, Águila de Ámbar, Alba, Alhambra) were not touched.
- Notes: the house prints an Acorde and a Melodía, not layers, so notes are the unlayered Melodía (D-011); acorde-only materials are not stored. Launch year is printed on each page. No perfumer named.
- Mappings kept as `display` on each note: cedarwood, Virginia and red cedar to cedar; Palo Santo Chaco/Andes to palo santo (stored once where both appear, Jacarandá); cedrón to verbena; Dama de Noche to night-blooming jasmine; caoba to mahogany; cacao to cocoa; tonka to tonka bean; juniper berries to juniper; mate leaf to mate; Douglas fir to fir.
- 16 new notes (notes.yaml) are curator-draft mappings: astrocedrus, butia, coca leaf, cork, coronilla, espinillo, indigofera, jacaranda wood, laurel del rio, mate flower, pampa grass, pampa milk, paramela, timbo, maple resin, night orchid. Jataí (Flores Negras) is not stored: material not identified.
- Ronroco is dated 2026 and Durazno 2026 as printed.
- Editorial fields are a curator draft. No bottle blocks, no prices.
