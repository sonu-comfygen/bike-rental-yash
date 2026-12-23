# Mr. Yash website

Folder and package name: `mr-yash-rishikesh`.

Bike and scooty rentals in Rishikesh, plus rafting and camping enquiries. Built with Astro 7, Tailwind CSS 4 and TypeScript. All pages are static. There is no server, database or login: the forms build a message and open it in the visitor's WhatsApp or SMS app.

The look follows the reference design supplied by the owner: forest green, orange and ivory, white cards, compact sections. Read `DESIGN.md` before changing it. The images in `src/assets/` outside `photos/` are low-resolution concept crops from that reference. The site does not use them, and they should not be published.

## Commands

Needs Node 22.23.4 or newer.

| Command | What it does |
| :-- | :-- |
| `npm install` | Install dependencies |
| `npm run dev` | Local site at http://localhost:4321 |
| `SITE_URL=https://your-domain.example npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the built site locally |
| `npm run check` | Type check |
| `npm run lint` | Lint |

**Always set `SITE_URL` for a production build.** Canonical links, social images, `robots.txt` and the sitemap use it. Without it they point at `http://localhost:4321`.

Upload `dist/` to any static host. Configure the host to serve `404.html` for missing pages.

## Where things live

| What | File |
| :-- | :-- |
| Name, phone, WhatsApp, address, map pin, hours, Google rating | `src/data/business.ts` |
| Bikes and scooties | `src/data/vehicles.ts` |
| Rafting, camping, bungee | `src/data/activities.ts` |
| Places to ride, and which vehicle we suggest for each (`ride`) | `src/data/destinations.ts` |
| Rental questions | `src/data/faqs.ts` |
| Photos, alt text and credits | `src/data/photos.ts` |
| Form checks and message wording | `src/lib/enquiry.ts` |
| The visitor's saved trip (dates, vehicle, pickup place, where to ride) | `src/components/vehicles/trip-params.ts` |
| Other words for the search, such as "uphill" for "hill" | `src/components/vehicles/need-search.ts` |
| Colours, type, buttons | `src/styles/global.css` |
| Privacy policy and terms | `src/pages/privacy-policy.astro`, `src/pages/terms.astro` |

In the data files, `null` means "not confirmed". The site then hides the value or says to ask. Never fill a gap with a guess.

## Common changes

### Confirm a vehicle or a price

In `src/data/vehicles.ts`, find the vehicle and:

1. Set `confirmed: true`.
2. Set `pricePerDay` and `deposit` in rupees, as plain numbers: `pricePerDay: 900`.
3. Replace its `photos` with photos of the real vehicle.

Delete any model that is not in the fleet. The price filter and price sorting appear once prices exist.

### Add a photo

1. Put the original in `src/assets/photos/`. Use a wide one, 1920px or more for full-width places. The build makes the smaller AVIF and WebP versions.
2. Add an entry to `src/data/photos.ts`, copying the shape of the others. Describe what is in the picture in `alt`.
3. Use its key in a data file or with `<Photo name="your-key" sizes="100vw" />`.

For a photo from someone else, fill in the author, licence and source. The photo credits page is generated from those fields, and the licences require it.

### Change the WhatsApp number

In `src/data/business.ts`, set `whatsapp.number`: country code first, digits only, no plus sign. Set `confirmed: true` after sending yourself a test enquiry. The phone number for calls and SMS is separate, under `phone`.

### Update the Google rating

In `src/data/business.ts`, change `rating`, `reviewCount` and `checkedOn` together.

## Awaiting confirmation from the owner

- [ ] Phone number. The reference design shows +91 73026 97024, Google shows +91 70789 54466. The site uses the Google number until the owner confirms
- [ ] Email. The reference design shows mryashrishikesh@gmail.com, Google shows none. The site shows none until the owner confirms. Then set `email` in `src/data/business.ts`
- [ ] Opening hours (`hours`). Google shows none, only "Appointment required"
- [ ] That 70789 54466 is on WhatsApp. Every form depends on it
- [ ] The fleet. All current models are examples
- [ ] Rent and deposit for each vehicle
- [ ] The vehicle suggested for each place (`ride` in `src/data/destinations.ts`). Beatles Ashram has none yet
- [ ] Documents, helmets, fuel and delivery (`policies`)
- [ ] Rafting and camping operators, their licences, prices and durations
- [ ] Whether bungee jumping is offered at all. It is not on the Google profile
- [ ] Logo. The current one is a vector redraw of the concept logo
- [ ] Social profiles
- [ ] Domain name, for `SITE_URL`
- [ ] Brand name. The site says "Mr. Yash", Google says "Yash Adventure's - Bike on rent | Rafting | Camping". Using one name in both places would be clearer
- [ ] Photos of the real desk and vehicles
- [ ] Privacy policy and terms. Both are drafts and need the owner's review, ideally with legal advice

## Credits

Photo authors are listed at `/photo-credits`. The design process is adapted from [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), CC BY 4.0.
