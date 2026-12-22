# Design direction

Target: the Mr. Yash reference UI supplied by the owner (desktop and phone mock-up). Match its layout, order, hierarchy, card and button styles. Process follows [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), CC BY 4.0. Where unslop's taste differs from the reference, the reference wins.

- **Colours:** forest `pine-900` #0F3D2E, orange `amber` #FF7A00, ivory `paper-2` #F5E9D9, sand `sand` #E9E2D4, charcoal `ink` #1E1E1E. Page is `paper`. Small orange text on light uses `rust`. Text on orange is charcoal, because white on #FF7A00 fails contrast.
- **Type:** Oswald bold for headings, Title Case (`.display .d2`). Banner headlines are uppercase italic (`.slant`) with one word in orange. Manrope for everything else.
- **Shapes:** white cards (`.card`) 12px radius, soft shadow; buttons 8px; filter chips are pills (`.chip`); panels 16px.
- **Density:** compact like the reference. Section heading left, "View all" link in orange with an arrow on the right, one short sub line below.
- **Icons:** Lucide line icons, stroke 1.75. Orange line icons in the stats strip, Why Choose and booking steps.
- **Photos:** real, openly licensed photos from `src/data/photos.ts`. The ZIP crops are low-resolution AI concepts and are not published.
- **Truth:** the reference contains sample figures (100+ vehicles, 4.8 from 500+, 5,000+ travellers, 24/7 support, prices, named reviews, email, phone, video). None are used. Only facts in `src/data` appear.
- **Motion:** `data-reveal`, `data-reveal-group`, `.drift`, `.arrow`, hero zoom and word reveal, card photo zoom, chips and lightbox transitions. Transform, opacity and clip-path only. Reduced motion respected.
- **Mobile:** own layout. Bottom tab bar (Home, Book, Chat, Call), 2-up compact vehicle cards, drawer menu. From 320px, touch targets 44px, no horizontal overflow.
- **Copy:** plain, no exclamation marks, no hype, no em dashes.
