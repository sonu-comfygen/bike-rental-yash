import { business, maps } from '../data/business';
import type { Faq } from '../data/activities';

type Json = Record<string, unknown>;
const businessId = (site: URL) => new URL('/#business', site).href;

/** Verified facts only. Ratings are left out: Google does not allow self-serving review markup. */
export const businessSchema = (site: URL): Json => ({
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'TravelAgency'],
  '@id': businessId(site),
  name: business.name,
  alternateName: business.googleName,
  url: site.href,
  telephone: business.phone.e164,
  logo: new URL('/logo-square.png', site).href,
  image: new URL('/logo-square.png', site).href,
  address: {
    '@type': 'PostalAddress',
    streetAddress: business.address.street,
    addressLocality: business.address.locality,
    addressRegion: business.address.region,
    postalCode: business.address.postalCode,
    addressCountry: business.address.country,
  },
  geo: { '@type': 'GeoCoordinates', latitude: business.geo.lat, longitude: business.geo.lng },
  hasMap: maps.open,
  areaServed: 'Rishikesh',
  ...(business.email && { email: business.email }),
  ...(business.instagram && { sameAs: [business.instagram] }),
});

export const websiteSchema = (site: URL): Json => ({
  '@context': 'https://schema.org', '@type': 'WebSite', '@id': new URL('/#website', site).href,
  name: business.name, alternateName: `${business.name} ${business.tagline}`, url: site.href, inLanguage: 'en-IN',
  publisher: { '@id': businessId(site) },
});

export const serviceSchema = (site: URL, name: string, description: string, path: string): Json => ({
  '@context': 'https://schema.org', '@type': 'Service', name, description, serviceType: name,
  url: new URL(path, site).href, areaServed: 'Rishikesh, Uttarakhand', provider: { '@id': businessId(site) },
});

/** Only for FAQs that are visible on the same page. */
export const faqSchema = (items: Faq[]): Json => ({
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

export const breadcrumbSchema = (site: URL, crumbs: { label: string; href: string }[]): Json => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.label, item: new URL(c.href, site).href })),
});
