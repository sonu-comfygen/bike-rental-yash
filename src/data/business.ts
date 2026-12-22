/**
 * Single source of truth for business facts.
 *
 * VERIFIED fields were read from the Google Business Profile on 22 Dec 2026:
 * https://share.google/33wQukwRLNyaPIMvC
 * Fields set to `null` are NOT published by the business. The site hides them
 * or says "ask us". Fill them in here once the owner confirms.
 */
export const business = {
  /** Brand shown on the site. */
  name: 'Mr. Yash',
  tagline: 'Bike Rental & Adventure',
  /** VERIFIED: exact name on Google. */
  googleName: "Yash Adventure's - Bike on rent | Rafting | Camping",
  shortGoogleName: "Yash Adventure's",

  /** VERIFIED */
  phone: { e164: '+917078954466', display: '+91 70789 54466' },

  /** TO CONFIRM: same as the verified phone; nobody has confirmed it is on WhatsApp. */
  whatsapp: { number: '917078954466', confirmed: false },

  /** VERIFIED */
  address: {
    street: 'Asha Mai Dharamshala, Choti Sabji Mandi, Haridwar Rd, Mayakund',
    locality: 'Rishikesh',
    region: 'Uttarakhand',
    postalCode: '249201',
    country: 'IN',
  },
  /** VERIFIED: pin on Google Maps. */
  geo: { lat: 30.1059046, lng: 78.2980349 },
  plusCode: '474X+96 Rishikesh',

  /** VERIFIED on the date below. Update both together. */
  google: {
    rating: 4.9,
    reviewCount: 19,
    checkedOn: '22 December 2026',
    url: 'https://www.google.com/maps?cid=12904819075029902570',
  },
  /** VERIFIED: the Google profile says "Appointment required". */
  appointmentRequired: true,

  /** TO CONFIRM: no opening hours are published on Google. */
  hours: null as null | { label: string; opens: string; closes: string },
  /** TO CONFIRM */
  email: null as null | string,
  /** TO CONFIRM */
  instagram: null as null | string,
  /** TO CONFIRM: deposit, documents, fuel, helmet and delivery policies. */
  policies: null as null | { deposit: string; documents: string; helmets: string; delivery: string },
};

export const fullAddress = `${business.address.street}, ${business.address.locality}, ${business.address.region} ${business.address.postalCode}`;

export const telHref = `tel:${business.phone.e164}`;

const mapsQuery = encodeURIComponent(`${business.googleName}, ${business.address.locality}`);
export const maps = {
  open: business.google.url,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${business.geo.lat},${business.geo.lng}`,
  embed: `https://www.google.com/maps?q=${mapsQuery}&ll=${business.geo.lat},${business.geo.lng}&z=17&output=embed`,
  /** Route from the shop to a named place. */
  routeTo: (place: string) =>
    `https://www.google.com/maps/dir/?api=1&origin=${business.geo.lat},${business.geo.lng}&destination=${encodeURIComponent(place)}&travelmode=two-wheeler`,
};

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/bike-rentals', label: 'Bikes' , long: 'Bike Rentals' },
  { href: '/scooty-rentals', label: 'Scooties', long: 'Scooty Rentals' },
  { href: '/adventure', label: 'Adventure', long: 'Adventure' },
  { href: '/destinations', label: 'Destinations' },
  { href: '/about', label: 'About', long: 'About Us' },
  { href: '/contact', label: 'Contact' },
];
