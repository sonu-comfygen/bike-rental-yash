# Design direction

Target: the Mr. Yash reference UI supplied by the owner (desktop and phone mock-up). It sets the colours, tone and content order. The layout was reworked in December 2026 at the owner's request. Process follows [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), CC BY 4.0. Where unslop's taste differs from the reference, the reference wins.

- **Colours:** forest `pine-900` #0F3D2E, orange `amber` #FF7A00, ivory `paper-2` #F5E9D9, sand `sand` #E9E2D4, charcoal `ink` #1E1E1E. Page is `paper`. Small orange text on light uses `rust`. Text on orange is charcoal, because white on #FF7A00 fails contrast.
- **Type:** Oswald bold for headings, Title Case (`.display .d2`). Banner headlines are uppercase italic (`.slant`) with one word in orange. Manrope for everything else.
- **Shapes:** panels and large photos 24px, cards 16px, buttons and fields 10px, filter chips are pills (`.chip`). Primary buttons carry their arrow in a dark tile that turns on hover.
- **Boxes:** cards only for things you can pick or fill in (vehicles, forms). Reasons, checks and facts are ruled lists (`.ruled`).
- **Dark sections:** `.relief` is brand green with a soft light and hill contours from `scripts/make-contours.mjs`.
- **Rhythm:** sections breathe (56px phone, 104px desktop) and no two neighbours share a layout or background. Section heading left, "View all" link in orange with an arrow on the right, one short sub line below.
- **Icons:** Lucide line icons, stroke 1.75. Orange line icons in the stats strip, Why Choose and booking steps.
- **Photos:** real, openly licensed photos from `src/data/photos.ts`. The ZIP crops are low-resolution AI concepts and are not published.
- **Truth:** the reference contains sample figures (100+ vehicles, 4.8 from 500+, 5,000+ travellers, 24/7 support, prices, named reviews, email, phone, video). None are used. Only facts in `src/data` appear.
- **Scroll moments:** hero mist, the ride banner (RIDE LIKE A LOCAL cut out of a white sheet with the river road moving behind it; you scroll in through the letters until the photo fills the screen, never pinned), the bike on How It Works, the river road on /destinations. Keep it to these.
- **Scroll-linked CSS:** always write `--timeline: view(); animation-timeline: var(--timeline);`. With a plain value the production CSS minifier folds it into the `animation` shorthand, which browsers reject. Check these in `npm run preview`, not only in dev.
- **Motion:** `data-reveal`, `data-reveal-group`, `.drift`, `.arrow`, hero zoom and word reveal, card photo zoom, chips and lightbox transitions. Transform, opacity and clip-path only. Reduced motion respected.
- **Trip ticket:** ivory ticket with an orange stub and punched notches, in the header on every page once a date, vehicle or pickup place is chosen. Opened, its tear line is a dashed road and the bike moves along it as the trip fills in. It stays in the header so it never covers the page or the tab bar. It says "an enquiry, not a booking yet".
- **Bike check:** `BikeDrawing.astro` is our own line drawing of a plain roadster, left side, no maker's badge. Ivory lines on green, the touched part turns orange and does its job once (lamp, lever, wheels, chain). Each tick fills one dash of the road under it. On /bike-rentals only; there is no scooty drawing yet.
- **Where to go:** the suggestion stands on a green road sign in front of the photo. No distances or times on it.
- **Ride photo:** only the vehicle photo that was clicked grows into the main photo of its page, and shrinks back on return (`src/scripts/ride-photo.ts`).
- **Mobile:** own layout. Bottom tab bar (Home, Book, Chat, Call), 2-up compact vehicle cards, drawer menu. From 320px, touch targets 44px, no horizontal overflow.
- **Copy:** plain, no exclamation marks, no hype, no em dashes.
