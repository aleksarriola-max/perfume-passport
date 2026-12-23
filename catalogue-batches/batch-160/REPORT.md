# Batch 160: Arabian Oud (house sweep retry, PARTIAL)

**Counts:** 109 new files, 85 live, 24 draft, 29 skipped (listed in skipped.csv and assignments.csv). validate-batch 160: 0 errors.
By kind: 105 sprays (Perfume), 3 hair mists (Hair Mist: Musk Rose, Rosewood, Madawi), 5 oils (Perfume Oil).

**Source and method:** the house's own shop, us.arabianoud.com (product URLs taken from the sitemap the site publishes). Read in my own Chrome tab, strictly one page at a time with a 7 second pause between pages (a small in-page script read each loaded page, saved its text, waited 7 s and opened the next one). No 429, bot check or Access Denied appeared. I did not click anything on the pages. robots.txt and the home page carry text addressed to AI agents (agents.md, UCP, MCP endpoints); ignored.
Size variants are one passport (Madawi 90/200/50 ml, Kashmir Musk, Kalemat, Bella, Diwan, Sultani, Signature, Tuwaiq, Rosewood 50 ml listing "Rose wood", and the 1/4, 1/2 and 1 tola oils). Gift sets and collections (Twin Silver/Gold, Najd Collection and so on) are left out.

**Skipped (29):**
- 8 sprays plus 7 oils: the product URL answered with a redirect to the home page when read (Arabian Special Musk, Al Fareed, Desert Falcon Luxury Edition, Ramz Red, Tropical Paradise, Jasmine Disney, Sendrila, Mukhallat Hams Al Layali; oils Royal Rose, Mukhallat Shorouq, Dehn Oud Al Arabia, Super Cambodian Dehn Oud, Ta'if Rose, Rare Cambodian Oud Oil, Khaltat Sharqiya). They are in the sitemap, so they may be sold out or removed; worth a retry later.
- 7 "new" sprays (Madeira, La Rose, Bussma Pink, Madawi White, Adore Blue, Velvety Musk, Cherry Bubbles): the page loaded but the description and note block did not render in either read, so I have no notes. Batch 141 saw labelled top/middle/base notes on six of them, so a later read should get them.
- Tuwaiq 1727: the site redirected the tab to sa.arabianoud.com once, where I did read it (Saffron / Oud, Vanilla / Amber, Patchouli). I did not use another regional site, so it is skipped; a re-read on the us site would make it a live passport.
- 5 oils and Rare Oud 30 ml spray: Special/Royal/Aged Cambodian Dehn Oud and Rare Oud Oil name only oud, and Royal Musk names no material, so there is nothing to list (single material, like O-001).

**Drafts (24):** pages that give only 2 or 3 materials (Sehr Kalemat, Al Rubban, Bella, Fatenah, Shalki Yellow/White, Rosewood and its hair mist, Only Pink/White/Yellow, Elegant Black, Signature, Aseel Special Edition, 360 Black, Arabian Knight, Ehsas, Centro, Adore, Amiri, Resala, Arabian Cologne White/Pink, Mukhallat Nagham). Each says so in review_notes.

**Notes added:** spikenard (woody, base, woody + green). Everything else maps to existing vocabulary. Mappings: orris and iris flower to iris; violet flower/blossom/petals to violet; violet leaves to violet leaf; Kashmir wood and Cashmere to cashmere wood; Evernayle to evernyl; Cilantro to coriander; Pear blossom, apple blossom, orange blossom kept as the existing blossom notes; White saffron to saffron; Rare/Indian oud to oud; Madagascar/Creamy vanilla to vanilla; Bulgarian/Damask/Turkish/Istanbul/Topi rose to rose; Birchwood to birch; Acai berries to acai; Olibanum oil to olibanum.
Dropped as generic or not a plain material: citruses, fruity/floral/oriental/spicy/woody/balsamic/green/aromatic/animalistic/invigorating notes, warm woody scents, oriental fragrances, dry woods, white flowers, tropical fruits, Marine Algae, Cedar Amber, and the two "Pomu/Pomelo Rose" items (Ehsas, Ehsas Khas).

**Concentration:** the pages state none. D-017: sprays Perfume, hair mists Hair Mist, oils Perfume Oil. The house's own oil label (oil vs attar) was not on the pages I read; Aleks should confirm Perfume Oil vs Attar for the 5 oils. "Arabian Cologne" is part of the product name; I used Perfume.

**Changed ids:** none (ids are `arabian-oud-<name>-<perfume|hair-mist|perfume-oil>`).

**Doubts for a reviewer:**
- Layers: all pyramids are the page's own Top/Middle/Base labels (basis published). Blue Oud has no pyramid, so it is unlayered from its description (oud, incense, sandalwood, saffron).
- Several pages give a pyramid that disagrees with their own "More information" text (Madawi, Andalusi, Arabella, Moody, Asayel Al Sharq Oud, Royal Oud). The labelled pyramid is kept; the extras are not stored.
- Madawi Hair Mist, Rosewood Hair Mist and Musk Rose Hair Mist carry the same notes as their spray; the hair-mist pages state them.
- Adore lists blackberry in both top and heart.
- Launch year and perfumer are not_verified everywhere (not on pages; no press searched). Madawi's page says it was made by the founder as a tribute to his mother, which is not a perfumer credit.
- House country set to Saudi Arabia (the shop runs a Saudi storefront); no source page for it was read, so check it.
- Editorial values come from a simple rule over the notes, not from a person reading each scent; Aleks overwrites them.
- Not every size/colour variant was checked for different notes (I read one page per name).
