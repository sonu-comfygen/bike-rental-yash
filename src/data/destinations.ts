import type { PhotoKey } from './photos';

export interface Destination { name: string; summary: string; mapsQuery: string; photo: PhotoKey }

export const destinations: Destination[] = [
  { name: 'Triveni Ghat', photo: 'triveni-ghat', mapsQuery: 'Triveni Ghat, Rishikesh', summary: 'The main bathing ghat, a short way from our pickup point. Come at dusk for the Ganga aarti.' },
  { name: 'Ram Jhula', photo: 'ram-jhula', mapsQuery: 'Ram Jhula, Rishikesh', summary: 'A suspension footbridge between the ashrams on either bank. Park, then cross on foot.' },
  { name: 'Beatles Ashram', photo: 'beatles-ashram', mapsQuery: 'Beatles Ashram, Rishikesh', summary: 'The abandoned ashram where the Beatles stayed in 1968, now covered in murals. Entry is ticketed.' },
  { name: 'Lakshman Jhula', photo: 'lakshman-jhula', mapsQuery: 'Lakshman Jhula, Rishikesh', summary: 'The old bridge closed for safety in 2020. The cafés, temples and river views around it are still the draw.' },
  { name: 'Neer Garh Waterfall', photo: 'neer-garh', mapsQuery: 'Neer Garh Waterfall, Rishikesh', summary: 'Tiered pools in the forest above the Badrinath road. The last part is an uphill walk.' },
  { name: 'Shivpuri', photo: 'shivpuri', mapsQuery: 'Shivpuri, Tehri Garhwal, Uttarakhand', summary: 'Beaches, camps and raft put-ins, upstream along the river road.' },
  { name: 'The road to Devprayag', photo: 'ganga-road', mapsQuery: 'Devprayag, Uttarakhand', summary: 'NH 7 follows the gorge to the place where the Alaknanda and Bhagirathi become the Ganga. Give it a full day.' },
];
