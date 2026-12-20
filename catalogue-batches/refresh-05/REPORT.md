# Refresh 05 report (2026-12-16)

## 1. amouage-interlude-woman-edp: Needs Aleks (set to draft for now)
Evidence (6 lookups):
- A live fetch of the global page (https://amouage.com/products/interlude-woman-100ml) and the en-us page failed (client error, nothing retrieved). The en-ae Interlude collection page also failed.
- The fetch tool served only stored copies of the en-ae product page (https://amouage.com/en-ae/products/interlude-woman-100ml, stored 16 Dec 2026) and the en-kw page (https://amouage.com/en-kw/products/interlude-woman-100ml, stored 15 Dec 2026). Both still show the EDP, its pyramid and "Variant sold out or unavailable" for the only size, 100 ml. A stored copy can't show whether the live URL now redirects, which is what the check reports.
- The en-ae all-products listing (stored copy, 28 Nov 2026) doesn't name Interlude Woman in the 12 of 112 products it shows, so this proves nothing either way.
- A search for discontinuation found only a retailer (Venba Fragrance) that lists it as "DISCONTINUED". Retailers don't count, so this is context only.

Change made: `live: false`, with a review_notes line giving the reason (D-019). Notes, sources and other claims are unchanged. The sources already had accessed: 2026-12-16.

Recommendation: open https://amouage.com/en-ae/products/interlude-woman-100ml in a browser. If a product page loads, set `live: true` again, since nothing else needs to change. If it redirects to the homepage, keep the draft. One more point: D-019 itself says existing passports whose house page has gone "stay as they are". This check asks for live: false, so I followed the check, but you may want to reconcile the two.

## 2. viktor-and-rolf-good-fortune-edp: Resolved (no official store still sells it, so set to draft)
Evidence (6 lookups):
- US house store: both https://us.viktor-rolf.com/good-fortune/good-fortune-eau-de-parfum-VKR_264.html and the 100 ml page https://us.viktor-rolf.com/good-fortune/good-fortune-eau-de-parfum-3614273662598.html say the product has been discontinued and file it under Discontinued Fragrances. Neither has a buy option.
- Europe & UK house store: https://www.viktor-rolf.com/products/good-fortune-eau-de-parfum still shows the 50 ml (the only size) as out of stock, with a "register to be notified" prompt and no add-to-cart. Its women's fragrance collection (https://www.viktor-rolf.com/collections/fragrances-women) still lists Good Fortune, and so does https://viktor-rolf.com/collections/fragrances-women-good-fortune. The fetch tool served all three as stored copies with no retrieval date.
- A search for other country stores found no other official Viktor&Rolf store. The rest of the results were retailers, and John Lewis says "no longer available online" (context only).

Change made: `live: false`, with a review_notes line (D-019). The US 100 ml page is named in the review_notes line (not added as a source, since it backs no claim). Notes and other claims are unchanged.

Doubt: if the EU/UK page is live and restocks, the perfume would meet D-019 again (a current product page), and `live` can go back to true without other changes.

## 3. le-labo-gaiac-10-edp: Resolved (source fixed, stays live)
Evidence (4 lookups):
- https://www.lelabofragrances.com/gaiac-10-135.html (the old ll_g10 URL) is now titled "GAIAC 10 | Tokyo City Exclusive". It is an editorial availability page with no price, no add-to-cart and no concentration label. It still names gaiac wood, four musks, cedar and olibanum.
- Current product page: https://www.lelabofragrances.com/fr/refills/city-exclusive-collection/gaiac-10/50-ml.html, titled "GAIAC 10 | Eau De Parfum Refill | 50ml", has format and quantity selectors and labels the perfume Eau de Parfum. It names gaïac, cedar, olibanum and four musks. The page is mostly in French, and the source title says so. The INCI list on it is ignored (ruling 2).
- The EU page (https://www.lelabofragrances.eu/city-exclusive-collection/gaiac-10/eau-de-parfum) names the same four materials and shows the same Tokyo-exclusive availability (refills all year, full sizes online in September). Its URL ends in eau-de-parfum, but its body gives no label.

Change made: added source ll_g10_refill, which now carries the concentration and is the first source for the notes. ll_g10 is retitled as the editorial page and kept for the notes only. The concentration review_notes line is rewritten, and a refresh line is added. Concentration (Eau de Parfum) and the four notes are unchanged. `live` stays true.

Doubt: the refill is the only page that labels the concentration. A refill of the same juice is the same perfume, but if Aleks wants a full-size product page, the September online listing would be the place to recheck.

## 4. juliette-has-a-gun-mmmm-edp: Resolved (the recipe text counts as house-named notes; stays live, unlayered)
Id checked: `juliette-has-a-gun-mmmm-edp` (catalogue/perfumes/juliette-has-a-gun-mmmm-edp.yaml).
Evidence (1 lookup): the current house page (https://www.juliettehasagun.com/en/products/mmmm-parfum; Eau de Parfum; 100, 50 and 7.5 ml) labels a three-note pyramid: neroli essence, orange blossom absolute, patchouli essence. Under its own "Perfume notes" heading it adds a recipe paragraph naming jasmine sambac ("an ounce of"), iris butter ("a knob of"), raspberries, caramel and sandalwood ("a pinch of ground"), plus neroli, patchouli and icing sugar. The page's meta description says neroli and vanilla share the spotlight.
Decision: the house_prose rule (ruling 3) covers only whether a text gives a layer order. Whether a note counts is ruling 1: notes the house names in its own description are verified unless they are generic words. The recipe is the house's own text, under a heading that calls these perfume notes, and it names specific materials, so the six notes stay verified. Wallpaper* (2016) independently lists four of them for this perfume. The recipe gives cooking steps, not an opening-then-drydown sequence, so it gives no layers. The basis stays `unlayered` (D-011, with a pyramid of fewer than 4). Icing sugar isn't recorded.
Change made: added a review_notes line explaining the ruling. No claims changed, and the file stays live with 9 notes.
Doubt: this is a judgement on playful copy. If Aleks takes the stricter view that only the labelled pyramid and plain lists count, remove jasmine sambac, iris, raspberry, caramel and sandalwood (vanilla can stay on the meta description). That leaves 4 notes, neroli, orange blossom, patchouli and vanilla, and the file still ships. It drops to a 3-note draft only if the meta description is also excluded.
