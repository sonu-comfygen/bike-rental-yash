import type { ImageMetadata } from 'astro';
import hero from '../assets/photos/hero.jpg';
import cta from '../assets/photos/cta.jpg';
import about from '../assets/photos/about.jpg';
import rafting from '../assets/photos/rafting.jpg';
import rafting2 from '../assets/photos/rafting-2.jpg';
import rafting3 from '../assets/photos/rafting-3.jpg';
import camping from '../assets/photos/camping.jpg';
import bungee from '../assets/photos/bungee.jpg';
import lakshmanJhula from '../assets/photos/lakshman-jhula.jpg';
import ramJhula from '../assets/photos/ram-jhula.jpg';
import triveniGhat from '../assets/photos/triveni-ghat.jpg';
import neerGarh from '../assets/photos/neer-garh.jpg';
import beatlesAshram from '../assets/photos/beatles-ashram.jpg';
import shivpuri from '../assets/photos/shivpuri.jpg';
import gangaRoad from '../assets/photos/ganga-road.jpg';
import activa from '../assets/photos/activa.jpg';
import activa2 from '../assets/photos/activa-2.jpg';
import access from '../assets/photos/access.jpg';
import jupiter from '../assets/photos/jupiter.jpg';
import jupiter2 from '../assets/photos/jupiter-2.jpg';
import classic350 from '../assets/photos/classic-350.jpg';
import classic3502 from '../assets/photos/classic-350-2.jpg';
import hunter350 from '../assets/photos/hunter-350.jpg';
import himalayan from '../assets/photos/himalayan.jpg';
import himalayan2 from '../assets/photos/himalayan-2.jpg';
import pulsar from '../assets/photos/pulsar.jpg';

/** Openly licensed Wikimedia Commons photos. Replace with the owner's own photos when supplied; keep credits until then. */
export interface Photo {
  src: ImageMetadata;
  alt: string;
  /** CSS object-position that keeps the subject in a tall phone crop. */
  position?: string;
  credit: { author: string; licence: string; licenceUrl: string; source: string; title: string };
}

export const photos = {
  "hero": {
    src: hero,
    alt: "Two riders on Royal Enfield Himalayan motorcycles on a gravel mountain road below bare cliffs and snowy peaks",
    position: '62% 50%',
    credit: { author: "lensnmatter", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0", source: "https://commons.wikimedia.org/wiki/File:A_tribute_to_the_%27Royal_Enfield_Himalayan%27.jpg", title: "A tribute to the 'Royal Enfield Himalayan'" },
  },
  "cta": {
    src: cta,
    alt: "Four motorcycles on an empty road through the desert valleys of Ladakh, seen from the air",
    position: '40% 50%',
    credit: { author: "Ville Hyvönen", licence: "CC BY-SA 2.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/2.0", source: "https://commons.wikimedia.org/wiki/File:Ladakh_motorcycling.jpg", title: "Ladakh motorcycling" },
  },
  "about": {
    src: about,
    alt: "The Ganga at Lakshman Jhula in Rishikesh, with a tiered orange and white temple and the footbridge on the far bank",
    position: '5% 50%',
    credit: { author: "Ssteaj", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Lakshman_temple,_Rishikesh.jpg", title: "Lakshman temple, Rishikesh" },
  },
  "rafting": {
    src: rafting,
    alt: "A raft of paddlers in helmets and life jackets on calm water in Rishikesh, with riverside buildings behind",
    position: '53% 50%',
    credit: { author: "Het.ambaliya", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:River_Ganga_Rushikesh.jpg", title: "River Ganga Rushikesh" },
  },
  "rafting-2": {
    src: rafting2,
    alt: "A group in blue helmets and red life jackets smiling from a raft on the green Ganga near Rishikesh",
    position: '50% 50%',
    credit: { author: "Shubhangi Parganiha", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Adventures_Abroad.jpg", title: "Adventures Abroad" },
  },
  "rafting-3": {
    src: rafting3,
    alt: "Three rafts on the green Ganga near Rishikesh, seen from a boulder beach below rock cliffs",
    position: '100% 50%',
    credit: { author: "Ritikamaheshwari58", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Rapid_ahead!.jpg", title: "Rapid ahead!" },
  },
  "camping": {
    src: camping,
    alt: "Rows of tents on a white sand beach beside the Ganga near Rishikesh, with a raft passing",
    position: '42% 50%',
    credit: { author: "Vvnataraj", licence: "CC BY-SA 3.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0", source: "https://commons.wikimedia.org/wiki/File:A_rafting_camp_on_the_banks_of_Ganga.JPG", title: "A rafting camp on the banks of Ganga" },
  },
  "bungee": {
    src: bungee,
    alt: "A man with arms outstretched on a bungee cord above a forested river gorge, the Gorges du Tarn in France",
    position: '45% 50%',
    credit: { author: "Lolo48150", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Le107.jpg", title: "Le107" },
  },
  "lakshman-jhula": {
    src: lakshmanJhula,
    alt: "A bull resting on the Lakshman Jhula footbridge in Rishikesh, with the tiered Trayambakeshwar temple behind",
    position: '47% 50%',
    credit: { author: "Dey.sandip", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Laxman_Jhula_Bridge.jpg", title: "Laxman Jhula Bridge" },
  },
  "ram-jhula": {
    src: ramJhula,
    alt: "Pilgrims in bright clothes crossing the Ram Jhula suspension bridge above the Ganga in Rishikesh",
    position: '58% 50%',
    credit: { author: "ビッグアップジャパン from EARTH, EARTH", licence: "CC BY-SA 2.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/2.0", source: "https://commons.wikimedia.org/wiki/File:Hindu_pilgrimage_site_Rishikesh_Ram_Jhula_bridge_2015.jpg", title: "Hindu pilgrimage site Rishikesh Ram Jhula bridge 2015" },
  },
  "triveni-ghat": {
    src: triveniGhat,
    alt: "A row of priests raising fire lamps at the evening Ganga aarti on Triveni Ghat, Rishikesh",
    position: '13% 50%',
    credit: { author: "Dey.sandip", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Ganga_Arati,_Rishikesh.jpg", title: "Ganga Arati, Rishikesh" },
  },
  "neer-garh": {
    src: neerGarh,
    alt: "Neer Garh waterfall pouring between mossy boulders into a pool",
    position: '50% 50%',
    credit: { author: "Wittystef", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Neer_Garh_Waterfall.jpg", title: "Neer Garh Waterfall" },
  },
  "beatles-ashram": {
    src: beatlesAshram,
    alt: "Stone egg-shaped meditation huts at the Beatles Ashram in Rishikesh",
    position: '0% 50%',
    credit: { author: "Sumita Roy Dutta", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Meditation_chambers_at_the_old_Maharishi_Mahesh_Yogi_Ashram,_now_in_ruins,_Muni_Ki_Reti_DSCN9893.jpg", title: "Meditation chambers at the old Maharishi Mahesh Yogi Ashram, now in ruins, Muni Ki Reti DSCN9893" },
  },
  "shivpuri": {
    src: shivpuri,
    alt: "Rafting groups on the stony bank of the Ganga at Shivpuri, with camps on the beach upstream",
    position: '59% 50%',
    credit: { author: "Vipulkgupta", licence: "CC BY-SA 3.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0", source: "https://commons.wikimedia.org/wiki/File:Sivpuri_Rishikesh.JPG", title: "Sivpuri Rishikesh" },
  },
  "ganga-road": {
    src: gangaRoad,
    alt: "A road bending above the river confluence at Devprayag, with the town stacked on the opposite bank",
    position: '50% 50%',
    credit: { author: "Ashishjalan8", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Devprayag_Confluence_Oct_2019.jpg", title: "Devprayag Confluence Oct 2019" },
  },
  "activa": {
    src: activa,
    alt: "Grey Honda Activa scooter parked at a roadside, right side view",
    position: '59% 50%',
    credit: { author: "Bssasidhar", licence: "CC0", licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en", source: "https://commons.wikimedia.org/wiki/File:Honda_Activa_Rental-_Goa_1.jpg", title: "Honda Activa Rental- Goa 1" },
  },
  "activa-2": {
    src: activa2,
    alt: "Gold Honda Activa scooter parked on grass, left side view",
    position: '42% 50%',
    credit: { author: "Aash Gates", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Golden_Colour_Active(2012).jpg", title: "Golden Colour Active(2012)" },
  },
  "access": {
    src: access,
    alt: "Blue Suzuki Access 125 scooter parked at a roadside, left side view",
    position: '54% 50%',
    credit: { author: "Faraz Sualeh", licence: "CC BY 4.0", licenceUrl: "https://creativecommons.org/licenses/by/4.0", source: "https://commons.wikimedia.org/wiki/File:Suzuki_Access_125,_2023.jpg", title: "Suzuki Access 125, 2023 (cropped)" },
  },
  "jupiter": {
    src: jupiter,
    alt: "Cream TVS Jupiter scooter parked on a street, right side view",
    position: '50% 50%',
    credit: { author: "Gausanchennai", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Scooter_3.jpg", title: "Scooter 3" },
  },
  "jupiter-2": {
    src: jupiter2,
    alt: "Cream TVS Jupiter scooter with a windscreen, front three-quarter view",
    position: '46% 50%',
    credit: { author: "Gausanchennai", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Scooter_1.jpg", title: "Scooter 1" },
  },
  "classic-350": {
    src: classic350,
    alt: "Red Royal Enfield Classic 350 with a tan seat parked beside a riverside lawn",
    position: '55% 50%',
    credit: { author: "Samihasib", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Royal_Enfield_Classic_350_(2017_Model_Year).jpg", title: "Royal Enfield Classic 350 (2017 Model Year)" },
  },
  "classic-350-2": {
    src: classic3502,
    alt: "Black Royal Enfield Classic 350 with chrome exhaust, right side view",
    position: '50% 50%',
    credit: { author: "Billyinthedarbies", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:2022Classic350.jpg", title: "2022Classic350" },
  },
  "hunter-350": {
    src: hunter350,
    alt: "Black Royal Enfield Hunter 350 with a backrest and small Indian flags on the handlebar, left side view",
    position: '47% 50%',
    credit: { author: "Pintu dasaundhi", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Hunter_350_side_view_India_Model.png", title: "Hunter 350 side view India Model (plain background added)" },
  },
  "himalayan": {
    src: himalayan,
    alt: "White and blue Royal Enfield Himalayan from 2020, the 411 cc model, on a country lane, right side view",
    position: '55% 50%',
    credit: { author: "Ashley Pomeroy", licence: "CC0", licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en", source: "https://commons.wikimedia.org/wiki/File:Royal_Enfield_Himalayan_DB2K5442.jpg", title: "Royal Enfield Himalayan DB2K5442" },
  },
  "himalayan-2": {
    src: himalayan2,
    alt: "White and blue Royal Enfield Himalayan from 2020, the 411 cc model, on a country lane, left side view",
    position: '50% 50%',
    credit: { author: "Ashley Pomeroy", licence: "CC0", licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en", source: "https://commons.wikimedia.org/wiki/File:Royal_Enfield_Himalyana_DB2K5445.jpg", title: "Royal Enfield Himalyana DB2K5445" },
  },
  "pulsar": {
    src: pulsar,
    alt: "Black and red Bajaj Pulsar 150 parked by a white wall with a kitten sitting on the seat",
    position: '48% 50%',
    credit: { author: "CAPTAIN RAJU", licence: "CC0", licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en", source: "https://commons.wikimedia.org/wiki/File:Bajaj_Pulsar_150_motorcycle_with_a_cat_sitting_on_the_seat_in_2025.02.jpg", title: "Bajaj Pulsar 150 motorcycle with a cat sitting on the seat in 2025.02 (brightened)" },
  },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;
