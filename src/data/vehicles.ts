import type { PhotoKey } from './photos';

/**
 * FLEET: AWAITING CONFIRMATION FROM THE OWNER.
 * Google confirms bikes and scooties are rented, but lists no models or prices.
 * The models below are examples so visitors can ask for something specific.
 * Specs are the manufacturer's published figures.
 *
 * When the owner confirms a vehicle: set `confirmed: true`, fill `pricePerDay`
 * (and `deposit`), and replace the photo keys with photos of the real vehicle.
 * Price filter and price sorting appear by themselves once prices exist.
 */
export type VehicleType = 'bike' | 'scooty';

export interface Vehicle {
  slug: string;
  name: string;
  type: VehicleType;
  category: string;
  /** Drives the "Budget friendly" and "Premium bikes" filters. */
  tier: 'budget' | 'premium';
  engineCc: number;
  transmission: string;
  automatic: boolean;
  fuel: 'Petrol';
  summary: string;
  description: string;
  goodFor: string[];
  photos: PhotoKey[];
  confirmed: boolean;
  /** Rupees. null = "Ask for today's rate". */
  pricePerDay: number | null;
  deposit: number | null;
}

const unconfirmed = { fuel: 'Petrol', confirmed: false, pricePerDay: null, deposit: null } as const;
const scooty = { ...unconfirmed, type: 'scooty', transmission: 'Automatic (CVT)', automatic: true, tier: 'budget' } as const;
const bike = { ...unconfirmed, type: 'bike', automatic: false } as const;

export const vehicles: Vehicle[] = [
  {
    ...bike, slug: 'royal-enfield-himalayan', name: 'Royal Enfield Himalayan', category: 'Adventure tourer', tier: 'premium',
    engineCc: 411, transmission: '5-speed manual', photos: ['himalayan', 'himalayan-2'],
    summary: 'Upright and long-legged, for broken tarmac and full days out',
    description: 'The Himalayan was designed around mountain roads. A 21-inch front wheel and long suspension travel deal with potholes and gravel, and the upright seat stays comfortable through a long day. It is a tall, heavy bike, so it suits riders who already have some experience.',
    goodFor: ['Day rides up the Ganga valley', 'Rough or broken roads', 'Experienced riders'],
  },
  {
    ...bike, slug: 'royal-enfield-classic-350', name: 'Royal Enfield Classic 350', category: 'Roadster', tier: 'premium',
    engineCc: 349, transmission: '5-speed manual', photos: ['classic-350', 'classic-350-2'],
    summary: 'A slow, steady thump for riding beside the river',
    description: 'The Classic 350 is happiest at an easy pace. It pulls from low revs, so hill roads need fewer gear changes, and the low seat helps you put both feet down in traffic. It is heavy to push around a parking spot, but settled once it is moving.',
    goodFor: ['Unhurried hill roads', 'Riding two-up', 'Riders used to a geared bike'],
  },
  {
    ...bike, slug: 'royal-enfield-hunter-350', name: 'Royal Enfield Hunter 350', category: 'Roadster', tier: 'premium',
    engineCc: 349, transmission: '5-speed manual', photos: ['hunter-350'],
    summary: 'The lighter Enfield, easier in town traffic',
    description: 'The Hunter uses the same 349 cc engine as the Classic in a shorter, lighter frame. It turns quickly, which helps in the lanes around the bazaar, and still has enough pull for the climbs outside town.',
    goodFor: ['Town and hills in one day', 'Solo riders', 'First time on an Enfield'],
  },
  {
    ...bike, slug: 'bajaj-pulsar-150', name: 'Bajaj Pulsar 150', category: 'Commuter', tier: 'budget',
    engineCc: 149, transmission: '5-speed manual', photos: ['pulsar'],
    summary: 'A geared bike that is light and simple to live with',
    description: 'The Pulsar 150 is one of the most familiar bikes on Indian roads. It is lighter than any Enfield, easy on fuel and simple to ride if you have used a geared motorcycle before.',
    goodFor: ['Riders who want gears without the weight', 'Everyday trips', 'Watching fuel costs'],
  },
  {
    ...scooty, slug: 'honda-activa', name: 'Honda Activa', category: 'Automatic scooter',
    engineCc: 109, photos: ['activa', 'activa-2'],
    summary: 'Twist and go, with room for a bag under the seat',
    description: 'There are no gears and no clutch on the Activa, so you can give all your attention to the road. It is a practical way to get between the station, the ghats and Tapovan, and there is storage under the seat for a small bag.',
    goodFor: ['Getting around town', 'Newer riders with a licence', 'Ghats, cafés and markets'],
  },
  {
    ...scooty, slug: 'suzuki-access-125', name: 'Suzuki Access 125', category: 'Automatic scooter',
    engineCc: 124, photos: ['access'],
    summary: 'A little more pull when two of you are heading uphill',
    description: 'The Access is as simple to ride as any automatic scooter, and its 124 cc engine gives it more in hand with a passenger on board. A long, flat seat keeps both people comfortable.',
    goodFor: ['Two people', 'The climb to Neer Garh or Tapovan', 'Riders who prefer an automatic'],
  },
  {
    ...scooty, slug: 'tvs-jupiter', name: 'TVS Jupiter', category: 'Automatic scooter',
    engineCc: 109, photos: ['jupiter', 'jupiter-2'],
    summary: 'An easy, comfortable scooter for short hops',
    description: 'The Jupiter is a relaxed automatic with a roomy footboard and a soft ride. It is a sensible pick when the day is mostly short trips with plenty of stops.',
    goodFor: ['Short trips with many stops', 'Carrying shopping', 'Newer riders with a licence'],
  },
];

export const bySlug = (slug: string) => vehicles.find((v) => v.slug === slug);
export const formatPrice = (rupees: number) => `₹${rupees.toLocaleString('en-IN')}`;
export const fleetConfirmed = vehicles.every((v) => v.confirmed);
/** Show this wherever unconfirmed vehicles are listed. */
export const fleetNotice = 'These are example models. Photos show the model, not our exact vehicle. Ask us what is on the stand for your dates and what it costs.';
