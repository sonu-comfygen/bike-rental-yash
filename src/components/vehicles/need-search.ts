/**
 * Search by need. "two people uphill" or "no gears" is matched against what the site already says about a vehicle
 * (name, category, good for, summary, automatic or not), with a small list of other words people use for the same thing.
 */
export interface Facts { name: string; type: string; category: string; automatic: boolean; goodFor: string[]; summary: string }
export interface Match { ok: boolean; /** The words on the site that answered the search. Empty when the name did. */ why: string[] }

/** Words people type -> words to look for in our own text. */
const SAME: [string[], string[]][] = [
  [['two', '2', 'double', 'couple', 'pillion', 'passenger', 'wife', 'husband', 'girlfriend', 'boyfriend', 'friend', 'both'], ['two people', 'two-up', 'two of you']],
  [['uphill', 'hill', 'climb', 'steep', 'mountain', 'pahad', 'ghat road'], ['hill', 'uphill', 'climb', 'valley']],
  [['rough', 'broken', 'offroad', 'off-road', 'gravel', 'pothole', 'bad'], ['rough', 'broken']],
  [['town', 'city', 'traffic', 'market', 'bazaar', 'local', 'cafe'], ['town', 'markets', 'short trips', 'short hops', 'everyday trips']],
  [['beginner', 'new', 'learner', 'first', 'easy', 'simple'], ['newer riders', 'first time', 'easy', 'simple']],
  [['long', 'far', 'tour', 'touring', 'trip', 'fullday'], ['day rides', 'full days', 'tourer']],
  [['luggage', 'bag', 'storage', 'shopping'], ['bag', 'shopping']],
  [['light', 'lightweight', 'small'], ['light', 'lighter', 'without the weight']],
  [['mileage', 'fuel', 'petrol', 'average'], ['fuel']],
  [['solo', 'alone', 'single'], ['solo']],
];
const SKIP = new Set('a an and any are at be best can do for from go going good have i in is it me my need no of on one or our people person persons please rent rental ride rider riders riding road roads some something that the to up us want we which will with without you'.split(' '));
const TYPE: Record<string, string[]> = { bike: ['bike', 'motorcycle', 'motorbike'], scooty: ['scooty', 'scooter', 'scooties', 'scooti'] };
const NO_GEARS = /\b(?:(?:no|without|zero|bina)\s+(?:gears?|clutch)|gearless|non[\s-]?gear(?:ed)?|automatic|auto)\b/g;
const GEARS = /\b(?:gears?|geared|manual|clutch)\b/g;
/** We only know that a vehicle takes two. */
const CROWD = /\b(?:[3-9]|three|four|five|six)\s+(?:people|persons?|riders|of us|friends|adults)\b/;

const plain = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const stem = (w: string) => (w.length > 3 ? w.replace(/s$/, '') : w);
const has = (text: string, term: string) => new RegExp(`(?:^|[^a-z0-9])${term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`).test(plain(text));

export function matchNeed(query: string, v: Facts): Match {
  let q = plain(query).trim();
  const why: string[] = [];
  if (!q) return { ok: true, why };
  const name = plain(v.name);
  if (q.split(/\s+/).every((w) => name.includes(w))) return { ok: true, why };
  if (CROWD.test(q)) return { ok: false, why };

  const gears = (pattern: RegExp, automatic: boolean, text: string) => {
    const rest = q.replace(pattern, ' ');
    if (rest === q) return true;
    q = rest;
    if (v.automatic !== automatic) return false;
    why.push(text);
    return true;
  };
  if (!gears(NO_GEARS, true, 'No gears, no clutch') || !gears(GEARS, false, 'Geared, with a clutch')) return { ok: false, why: [] };

  // Short phrases first: they say it best on the card
  const texts = [...v.goodFor, v.summary, v.category];
  const hits = new Map<string, number>();
  const words = q.split(/[\s,.!?]+/).filter((w) => w && !SKIP.has(w));
  const found: string[][] = [];
  for (const w of words) {
    const root = stem(w);
    if (Object.values(TYPE).flat().some((t) => t === w || stem(t) === root)) {
      if (!TYPE[v.type]!.some((t) => t === w || stem(t) === root)) return { ok: false, why: [] };
      continue;
    }
    if (name.includes(w)) continue;
    const terms = w.length < 3 && w !== '2' ? [] : [
      ...(w === '2' ? [] : [root]),
      ...SAME.filter(([said]) => said.some((s) => s === root || s === w || (w.length > 3 && s.startsWith(w)))).flatMap(([, ours]) => ours),
    ];
    const inTexts = texts.filter((t) => terms.some((term) => has(t, term)));
    if (!inTexts.length) return { ok: false, why: [] };
    found.push(inTexts);
    inTexts.forEach((t) => hits.set(t, (hits.get(t) ?? 0) + 1));
  }
  // As few phrases as possible: the one that answers most words, then others only for words still open
  let open = found;
  while (open.length) {
    const best = texts.filter((t) => open.some((f) => f.includes(t))).sort((a, b) => hits.get(b)! - hits.get(a)! || texts.indexOf(a) - texts.indexOf(b))[0]!;
    why.push(best);
    open = open.filter((f) => !f.includes(best));
  }
  return { ok: true, why };
}
