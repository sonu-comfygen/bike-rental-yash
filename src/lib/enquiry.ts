import * as z from 'zod/mini';
import { business } from '../data/business';
import { formatDate, formatTime, nowInRishikesh } from './dates';

const date = (message: string) => z.string().check(z.regex(/^\d{4}-\d{2}-\d{2}$/, message));
const time = (message: string) => z.string().check(z.regex(/^\d{2}:\d{2}$/, message));

const name = z.string().check(z.trim(), z.minLength(2, 'Enter your name'), z.maxLength(80, 'Use 80 characters or fewer'));
/** Accepts Indian mobiles and international numbers written with a country code. */
const phone = z.string().check(
  z.trim(),
  z.refine((v) => {
    const compact = v.replace(/[\s()-]/g, '');
    return /^(?:\+?91|0)?[6-9]\d{9}$/.test(compact) || /^\+(?!91)\d{8,15}$/.test(compact);
  }, 'Enter a 10-digit mobile number, or include your country code'),
);
const email = z.optional(z.union([z.literal(''), z.email('Enter a valid email, or leave it blank')], 'Enter a valid email, or leave it blank'));
const message = z.optional(z.string().check(z.trim(), z.maxLength(600, 'Use 600 characters or fewer')));

const rentalDates = {
  pickupDate: date('Choose a pickup date'),
  pickupTime: time('Choose a pickup time'),
  returnDate: date('Choose a return date'),
  returnTime: time('Choose a return time'),
};
type RentalDates = { pickupDate: string; pickupTime: string; returnDate: string; returnTime: string };

export type Errors = Record<string, string>;

/** Date rules that span fields. Runs on whatever is filled in, so errors show together. */
export function rentalDateErrors(v: Partial<RentalDates>, now = nowInRishikesh()): Errors {
  const errors: Errors = {};
  if (v.pickupDate) {
    if (v.pickupDate < now.date) errors.pickupDate = 'Pickup date has already passed';
    else if (v.pickupDate === now.date && v.pickupTime && v.pickupTime <= now.time)
      errors.pickupTime = 'Pickup time has already passed in Rishikesh';
  }
  if (v.pickupDate && v.returnDate) {
    if (v.returnDate < v.pickupDate) errors.returnDate = 'Return date must be on or after the pickup date';
    else if (v.returnDate === v.pickupDate && v.pickupTime && v.returnTime && v.returnTime <= v.pickupTime)
      errors.returnTime = 'Return time must be after the pickup time';
  }
  return errors;
}

const searchSchema = z.object({
  type: z.enum(['bike', 'scooty'], 'Choose a bike or a scooty'),
  location: z.string().check(z.minLength(1, 'Choose a pickup location')),
  ...rentalDates,
});
const bookingSchema = z.object({ name, phone, email, vehicle: z.string().check(z.minLength(1, 'Choose a vehicle')), location: z.optional(z.string()), place: z.optional(z.string()), ...rentalDates, message });
const adventureSchema = z.object({
  activity: z.string().check(z.minLength(1, 'Choose an activity')),
  date: date('Choose a date'),
  people: z.string().check(z.refine((v) => /^\d+$/.test(v) && +v >= 1 && +v <= 100, 'Enter a number from 1 to 100')),
  name, phone, message,
});

export type SearchInput = z.infer<typeof searchSchema>;
export type BookingInput = z.infer<typeof bookingSchema>;
export type AdventureInput = z.infer<typeof adventureSchema>;
type Result<T> = { ok: true; data: T } | { ok: false; errors: Errors };

function run<T>(schema: z.ZodMiniType<T>, raw: Record<string, unknown>, extra: Errors): Result<T> {
  const parsed = schema.safeParse(raw);
  const errors: Errors = { ...extra };
  if (!parsed.success)
    for (const issue of parsed.error.issues) errors[String(issue.path[0])] = issue.message;
  return parsed.success && !Object.keys(errors).length ? { ok: true, data: parsed.data } : { ok: false, errors };
}

export const validateSearch = (raw: Record<string, string>) => run(searchSchema, raw, rentalDateErrors(raw));
export const validateBooking = (raw: Record<string, string>) => run(bookingSchema, raw, rentalDateErrors(raw));
export const validateAdventure = (raw: Record<string, string>) =>
  run(adventureSchema, raw, raw.date && raw.date < nowInRishikesh().date ? { date: 'That date has already passed' } : {});

const lines = (...l: (string | false | undefined)[]) => l.filter(Boolean).join('\n');

export const pickupPlaces = [{ value: 'shop', label: 'Our shop, Mayakund' }, { value: 'other', label: 'Somewhere else, ask us' }];

const when = (date?: string, time?: string) => date && (time ? `${formatDate(date)}, ${formatTime(time)}` : formatDate(date));

/** From the form, or straight from the trip ticket with whatever is filled in. `vehicle` and `place` are display names, not keys. */
export const bookingMessage = (d: Partial<BookingInput>) =>
  lines(
    `Hello ${business.name}, I'd like to rent a vehicle in Rishikesh.`, ' ',
    d.vehicle && `Vehicle: ${d.vehicle}`,
    d.pickupDate && `Pickup: ${when(d.pickupDate, d.pickupTime)}`,
    d.returnDate && `Return: ${when(d.returnDate, d.returnTime)}`,
    d.location === 'shop' && 'Pickup place: your shop in Mayakund',
    d.location === 'other' && 'Pickup place: somewhere else, to agree with you',
    d.place && `Riding to: ${d.place}`,
    d.name && `Name: ${d.name}`, d.phone && `Phone: ${d.phone}`,
    d.email && `Email: ${d.email}`, d.message && `Note: ${d.message}`, ' ',
    'Is it available, and what are the rent and deposit?',
  );

export const adventureMessage = (d: AdventureInput) =>
  lines(
    `Hello ${business.name}, I'd like to ask about ${d.activity}.`, ' ',
    `Date: ${formatDate(d.date)}`, `People: ${d.people}`, `Name: ${d.name}`, `Phone: ${d.phone}`,
    d.message && `Note: ${d.message}`, ' ',
    'Is it running that day, and what does it cost?',
  );

export const whatsappUrl = (text: string) => `https://wa.me/${business.whatsapp.number}?text=${encodeURIComponent(text)}`;
export const smsUrl = (text: string) => `sms:${business.phone.e164}?body=${encodeURIComponent(text)}`;
