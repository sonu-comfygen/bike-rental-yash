import type { PhotoKey } from './photos';

export interface Faq { q: string; a: string }
export interface Activity {
  slug: string;
  name: string;
  /** Used mid-sentence: "ask about river rafting". */
  phrase: string;
  summary: string;
  overview: string[];
  highlights: { title: string; text: string }[];
  /** General advice only. Operator-specific limits must come from the operator. */
  goodToKnow: string[];
  askFirst: string[];
  location: string;
  /** false = the business does not list this on Google; the site says so. */
  confirmed: boolean;
  /** TO CONFIRM: null hides the figure and shows "Ask us". */
  duration: string | null;
  price: string | null;
  operator: string | null;
  photos: PhotoKey[];
  /** Shown beside the lead photo when it was not taken in Rishikesh. */
  photoNote?: string;
  faqs: Faq[];
}

const open = { duration: null, price: null, operator: null } as const;

export const activities: Activity[] = [
  {
    ...open, slug: 'river-rafting', name: 'River Rafting', phrase: 'river rafting', confirmed: true,
    location: 'The Ganga, upstream of Rishikesh',
    summary: 'Cold green water, a helmet, a paddle and a guide calling the strokes',
    overview: [
      'The Ganga comes out of the hills just above Rishikesh, and the last stretch before town is one of the best-known rafting rivers in India. You drive upstream, put in at a beach, and let the river bring you back.',
      'Trips are usually described by where they start. The further up you put in, the longer you are on the water and the more rapids you meet. Tell us who is coming and we will talk through which stretch makes sense.',
    ],
    highlights: [
      { title: 'Rapids, then quiet', text: 'White water comes in bursts, with long calm pools in between' },
      { title: 'Choose your stretch', text: 'Brahmpuri, Shivpuri, Marine Drive and Kaudiyala are the usual starting points' },
      { title: 'Finish near town', text: 'Most runs end within reach of the bridges at Rishikesh' },
    ],
    goodToKnow: [
      'Rafting normally stops for the monsoon, when the river is high. Dates change each year.',
      'Wear the life jacket and helmet for the whole trip, and do what the guide says.',
      'You will get wet. Bring dry clothes and leave valuables behind.',
      'Tell us before you book if anyone cannot swim, is pregnant, or has a heart, back or breathing condition.',
    ],
    askFirst: ['Which stretch, and how long on the water', 'Minimum age and any health limits', 'The operator’s licence and guide', 'What the price includes, such as transport', 'What happens if the river is closed'],
    photos: ['rafting', 'rafting-2', 'rafting-3'],
    faqs: [
      { q: 'Do I need to know how to swim?', a: 'Tell us if you cannot. Whether you can join depends on the stretch, the water level and the operator’s own rules, so we check before you pay.' },
      { q: 'When is the rafting season?', a: 'Rafting usually runs outside the monsoon months. The exact dates are set each year, so ask us about yours.' },
      { q: 'How much does it cost?', a: 'It depends on the stretch, the day and the size of your group. Send your date and number of people and we will reply with a price.' },
    ],
  },
  {
    ...open, slug: 'camping', name: 'Camping', phrase: 'camping', confirmed: true,
    location: 'Around Rishikesh',
    summary: 'A night outside town, where the river is the loudest thing you hear',
    overview: [
      'Upstream of Rishikesh the valley narrows and the traffic thins out. Camps sit in the hills and close to the river, and a night in one pairs naturally with a morning on the water.',
      'Camps differ a lot, from simple tents to rooms with a bathroom. Tell us your dates and what matters to you, and ask for photos of the exact camp before you decide.',
    ],
    highlights: [
      { title: 'Goes well with rafting', text: 'Camp the night before and start on the river early' },
      { title: 'Out of the traffic', text: 'Quieter than staying in the middle of town' },
      { title: 'Good for groups', text: 'Tell us your numbers and we will ask what fits' },
    ],
    goodToKnow: [
      'Nights by the river are cold in winter. Pack a warm layer.',
      'Do not swim in the Ganga from a camp beach. The current is stronger than it looks.',
      'Take your rubbish back to town with you.',
    ],
    askFirst: ['The camp’s name and exact location', 'Tent type and bathroom', 'Which meals are included', 'How you get there', 'The cancellation terms'],
    photos: ['camping', 'shivpuri', 'rafting-2'],
    faqs: [
      { q: 'Can I combine camping with rafting?', a: 'Ask for both in one message. We will check whether they fit together on your dates.' },
      { q: 'Are meals included?', a: 'That depends on the camp. Ask for the inclusions in writing before you pay.' },
    ],
  },
  {
    ...open, slug: 'bungee-jumping', name: 'Bungee Jumping', phrase: 'bungee jumping', confirmed: false,
    location: 'Near Rishikesh',
    summary: 'One step off a platform, then a long look at the valley floor',
    overview: [
      'The hills outside Rishikesh are among the best-known places in India for a bungee jump. Jumps are run by specialist operators at their own sites, with their own crews and equipment.',
      'We have not yet confirmed a bungee partner, so treat this page as a place to ask. Send your date and we will tell you honestly whether we can help arrange it or whether you should book with an operator directly.',
    ],
    highlights: [
      { title: 'Run by specialists', text: 'The jump operator’s crew handles the harness, checks and jump' },
      { title: 'A ride out of town', text: 'Jump sites are in the hills, not in the bazaar' },
      { title: 'Watching counts too', text: 'Ask whether friends can come along to spectate' },
    ],
    goodToKnow: [
      'Operators set strict age, weight and health limits and may turn you away on the day. Check before you travel.',
      'Do not jump if you are pregnant or have a heart, back, neck, eye or blood pressure condition without medical advice.',
      'Never jump after drinking.',
      'Weather can delay or cancel a jump.',
    ],
    askFirst: ['Who runs the jump and their safety record', 'Age and weight limits', 'What you need to sign and bring', 'Refund terms if you are not cleared to jump', 'Whether video costs extra'],
    photos: ['bungee', 'ganga-road', 'neer-garh'],
    photoNote: 'Photo shows a jump in France, not a Rishikesh site',
    faqs: [
      { q: 'Does Mr. Yash run the bungee jump?', a: 'No. Jumps are run by specialist operators. We are still confirming whether we can arrange one for you, so ask before you plan around it.' },
      { q: 'Is there an age or weight limit?', a: 'Yes, every operator sets its own. Ask for the current limits before you pay or travel.' },
    ],
  },
];

export const activityBySlug = (slug: string) => activities.find((a) => a.slug === slug);
