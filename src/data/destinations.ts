import type { PhotoKey } from './photos';
import type { VehicleType } from './vehicles';

/**
 * Which kind of vehicle we suggest, why, and what to search for on that listing.
 * Only repeats advice the site already gives in vehicles.ts and on the two listing pages. null = nothing to go on yet,
 * and the site then says "ask us". TO CONFIRM: the owner should read these and correct them.
 */
export interface RideAdvice { type: VehicleType; why: string; need: string }
export interface Destination { name: string; summary: string; mapsQuery: string; photo: PhotoKey; ride: RideAdvice | null }

export const destinations: Destination[] = [
  { name: 'Triveni Ghat', photo: 'triveni-ghat', mapsQuery: 'Triveni Ghat, Rishikesh', summary: 'The main bathing ghat, a short way from our pickup point. Come at dusk for the Ganga aarti.',
    ride: { type: 'scooty', need: 'ghats', why: 'For the ghats in town a scooty is less work: no gears, no clutch, and easier to park.' } },
  { name: 'Ram Jhula', photo: 'ram-jhula', mapsQuery: 'Ram Jhula, Rishikesh', summary: 'A suspension footbridge between the ashrams on either bank. Park, then cross on foot.',
    ride: { type: 'scooty', need: 'no gears', why: 'You park and cross on foot, so take what is easiest to park. No gears and no clutch.' } },
  { name: 'Beatles Ashram', photo: 'beatles-ashram', mapsQuery: 'Beatles Ashram, Rishikesh', summary: 'The abandoned ashram where the Beatles stayed in 1968, now covered in murals. Entry is ticketed.',
    ride: null },
  { name: 'Lakshman Jhula', photo: 'lakshman-jhula', mapsQuery: 'Lakshman Jhula, Rishikesh', summary: 'The old bridge closed for safety in 2020. The cafés, temples and river views around it are still the draw.',
    ride: { type: 'scooty', need: 'cafés', why: 'For cafés and narrow lanes an automatic scooty is less work and easier to park.' } },
  { name: 'Neer Garh Waterfall', photo: 'neer-garh', mapsQuery: 'Neer Garh Waterfall, Rishikesh', summary: 'Tiered pools in the forest above the Badrinath road. The last part is an uphill walk.',
    ride: { type: 'scooty', need: 'neer garh climb', why: 'For the climb, a 125 cc scooty has a little more pull, most of all with two of you.' } },
  { name: 'Shivpuri', photo: 'shivpuri', mapsQuery: 'Shivpuri, Tehri Garhwal, Uttarakhand', summary: 'Beaches, camps and raft put-ins, upstream along the river road.',
    ride: { type: 'bike', need: 'ganga valley', why: 'Upstream on the river road. We suggest a geared bike for rides up the Ganga valley.' } },
  { name: 'The road to Devprayag', photo: 'ganga-road', mapsQuery: 'Devprayag, Uttarakhand', summary: 'NH 7 follows the gorge to the place where the Alaknanda and Bhagirathi become the Ganga. Give it a full day.',
    ride: { type: 'bike', need: 'full day', why: 'A full day up the gorge. Long hill roads ask for the brakes, wheels and pull of a geared bike.' } },
];
