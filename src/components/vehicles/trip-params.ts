/**
 * The visitor's trip: dates, vehicle, pickup place and where they want to ride. One trip per browser, kept in localStorage and also carried
 * in the query string, so a shared link works and nothing breaks where storage is blocked.
 * Names, phone numbers and messages never come here.
 */
import { rentalDateErrors } from '../../lib/enquiry';
import { nowInRishikesh } from '../../lib/dates';

export interface Trip { pickupDate?: string; pickupTime?: string; returnDate?: string; returnTime?: string; location?: string; vehicle?: string; /** Destination key from data/destinations.ts. */ place?: string }
/** Fired on document after the trip changes. `from` is the form it was typed into, which must not be written back to. */
export type TripChange = CustomEvent<{ trip: Trip; keys: (keyof Trip)[]; from?: HTMLElement }>;

const KEY = 'trip';
const isDate = (v: string) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
  const d = new Date(`${v}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === v;
};
const isTime = (v: string) => /^([01]\d|2[0-3]):[0-5]\d$/.test(v);
const checks: Record<keyof Trip, (v: string) => boolean> = {
  pickupDate: isDate, pickupTime: isTime, returnDate: isDate, returnTime: isTime,
  location: (v) => v === 'shop' || v === 'other',
  vehicle: (v) => /^[a-z0-9][a-z0-9-]{0,60}$/.test(v),
  place: (v) => /^[a-z][a-z-]{0,40}$/.test(v),
};
export const TRIP_KEYS = Object.keys(checks) as (keyof Trip)[];

/** Only well-formed values survive, and dates that have passed are dropped along with their times. */
function clean(raw: Record<string, unknown>): Trip {
  const trip: Trip = {};
  for (const key of TRIP_KEYS) {
    const v = raw[key];
    if (typeof v === 'string' && checks[key](v)) trip[key] = v;
  }
  const today = nowInRishikesh().date;
  if (trip.pickupDate && trip.pickupDate < today) delete trip.pickupDate;
  if (trip.returnDate && trip.returnDate < today) delete trip.returnDate;
  if (!trip.pickupDate) delete trip.pickupTime;
  if (!trip.returnDate) delete trip.returnTime;
  return trip;
}

/** null when nothing was ever saved, or storage is blocked. */
function load(): Trip | null {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(KEY) ?? 'null');
    return raw && typeof raw === 'object' ? clean(raw as Record<string, unknown>) : null;
  } catch { return null; }
}
function save(trip: Trip) {
  try { localStorage.setItem(KEY, JSON.stringify(trip)); } catch { /* The query string still carries it. */ }
}

let current: Trip | null = null;
// Going back or reloading shows an old address. The saved trip is newer, so it wins there; on a fresh visit the address wins.
let revisit = (performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined)?.type !== 'navigate';

export function getTrip(): Trip {
  if (current) return current;
  const url = clean(Object.fromEntries(new URLSearchParams(location.search)));
  const saved = load();
  if (saved && revisit) current = saved;
  else {
    const base: Trip = { ...saved };
    // A new pair of dates replaces the old pair whole
    if (url.pickupDate || url.returnDate) for (const k of ['pickupDate', 'pickupTime', 'returnDate', 'returnTime'] as const) delete base[k];
    current = { ...base, ...url };
    if (Object.keys(url).length || saved) save(current);
  }
  return current;
}

/** Merges a change into the trip. An empty string clears that part. */
export function setTrip(patch: { [K in keyof Trip]?: string }, from?: HTMLElement) {
  const old = getTrip();
  const next = clean({ ...old, ...patch });
  const keys = TRIP_KEYS.filter((k) => old[k] !== next[k]);
  if (!keys.length) return;
  current = next;
  save(next);
  announce(keys, from);
}
export const clearTrip = () => setTrip(Object.fromEntries(TRIP_KEYS.map((k) => [k, ''])));

function announce(keys: (keyof Trip)[], from?: HTMLElement) {
  carry();
  document.dispatchEvent(new CustomEvent('trip:change', { detail: { trip: getTrip(), keys, from } }));
}

/** First problem with the dates, such as a return before the pickup. */
export const tripProblem = (trip: Trip) => Object.values(rentalDateErrors(trip))[0];

/** The vehicle whose own page this is. */
export const pageVehicle = () => document.querySelector<HTMLElement>('[data-page-vehicle]')?.dataset.pageVehicle;

/** Adds the trip to a link and leaves its own params and #hash alone. */
export function withTrip(href: string, trip: Trip): string {
  const url = new URL(href, location.origin);
  for (const [k, v] of Object.entries(trip)) if (!url.searchParams.has(k)) url.searchParams.set(k, v);
  return url.pathname + url.search + url.hash;
}

const pathOf = (p: string) => p.replace(/\/$/, '') || '/';

/** Every link to the enquiry form, and every link marked data-carry, takes the trip along. */
function carry() {
  const { vehicle, ...rest } = getTrip();
  const onPage = pageVehicle() ?? vehicle;
  const here = pathOf(location.pathname);
  document.querySelectorAll<HTMLAnchorElement>('a[data-carry], a[href^="/contact"]').forEach((a) => {
    const base = (a.dataset.base ??= a.getAttribute('href')!);
    const to = new URL(base, location.origin);
    if (to.searchParams.has('activity')) return;
    if (pathOf(to.pathname) !== '/contact') a.setAttribute('href', withTrip(base, rest));
    // Already on the form: only jump to it, because loading the page again would lose a typed name and number
    else if (here === '/contact') { if (to.hash) a.setAttribute('href', location.pathname + location.search + to.hash); }
    else {
      // The ticket speaks for the trip, every other link for the vehicle on the page
      const chosen = a.closest('[data-ticket]') ? vehicle : onPage;
      a.setAttribute('href', withTrip(base, chosen ? { ...rest, vehicle: chosen } : rest));
    }
  });
}

const refresh = () => { current = null; revisit = true; announce(TRIP_KEYS); };

document.addEventListener('astro:before-preparation', (e) => { revisit = e.navigationType === 'traverse'; });
document.addEventListener('astro:after-swap', () => { current = null; carry(); });
document.addEventListener('astro:page-load', carry);
// Another tab changed the trip, or the browser brought back a frozen page
addEventListener('storage', (e) => { if (e.key === KEY) refresh(); });
addEventListener('pageshow', (e) => { if (e.persisted) refresh(); });
