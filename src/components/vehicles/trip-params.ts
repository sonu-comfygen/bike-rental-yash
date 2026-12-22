/** Trip details that travel in the query string from the homepage search to cards, detail pages and the form. */
import { rentalDateErrors } from '../../lib/enquiry';

export interface Trip { pickupDate?: string; pickupTime?: string; returnDate?: string; returnTime?: string; location?: string }

const isDate = (v: string) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
  const d = new Date(`${v}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === v;
};
const isTime = (v: string) => /^([01]\d|2[0-3]):[0-5]\d$/.test(v);
const checks: Record<keyof Trip, (v: string) => boolean> = {
  pickupDate: isDate, pickupTime: isTime, returnDate: isDate, returnTime: isTime,
  location: (v) => /^[a-z][a-z-]{0,30}$/.test(v),
};

/** Only well-formed values survive; everything else in the URL is ignored. */
export function readTrip(search = location.search): Trip {
  const q = new URLSearchParams(search);
  const trip: Trip = {};
  for (const key of Object.keys(checks) as (keyof Trip)[]) {
    const v = q.get(key);
    if (v && checks[key](v)) trip[key] = v;
  }
  return trip;
}

/** First problem with the dates, such as a pickup date in the past. */
export const tripProblem = (trip: Trip) => Object.values(rentalDateErrors(trip))[0];

/** Adds the trip to a link and leaves its own params and #hash alone. */
export function withTrip(href: string, trip: Trip): string {
  const url = new URL(href, location.origin);
  for (const [k, v] of Object.entries(trip)) url.searchParams.set(k, v);
  return url.pathname + url.search + url.hash;
}

document.addEventListener('astro:page-load', () => {
  const trip = readTrip();
  if (!Object.keys(trip).length) return;
  document.querySelectorAll<HTMLAnchorElement>('a[data-carry]').forEach((a) => { a.href = withTrip(a.getAttribute('href')!, trip); });
});
