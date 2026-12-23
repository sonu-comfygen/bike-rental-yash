/**
 * Filters, search and sort for any [data-vehicle-list]. Controls are optional and found by attribute:
 * [data-filter="all | key=value"], [data-search], [data-sort], [data-max-price], [data-reset], [data-count], [data-empty].
 * Scroll reveals own the opacity of the card itself, so these animations only touch [data-card-body] inside it.
 * Native animations on purpose: they leave no inline styles, so a cancelled one cannot strand a card.
 */
import { matchNeed, type Facts } from './need-search';

const easing = 'cubic-bezier(0.22, 0.8, 0.24, 1)';
const collator = new Intl.Collator('en', { numeric: true });

function setup(list: HTMLElement) {
  const cards = [...list.querySelectorAll<HTMLElement>('[data-vehicle]')];
  const chips = [...list.querySelectorAll<HTMLButtonElement>('[data-filter]')];
  const search = list.querySelector<HTMLInputElement>('[data-search]');
  const sort = list.querySelector<HTMLSelectElement>('[data-sort]');
  const maxPrice = list.querySelector<HTMLSelectElement>('[data-max-price]');
  const count = list.querySelector<HTMLElement>('[data-count]');
  const empty = list.querySelector<HTMLElement>('[data-empty]');
  if (!cards.length || !(chips.length || search || sort)) return;

  let filter = chips.find((c) => c.getAttribute('aria-pressed') === 'true')?.dataset.filter ?? 'all';
  let running: Animation[] = [];
  // Cards may each sit in their own wrapper, so sort and hide the grid's direct children.
  const grid = cards[0]!.closest<HTMLElement>('[data-reveal-group]') ?? cards[0]!.parentElement!;
  const cell = (card: HTMLElement) => {
    let el = card;
    while (el.parentElement && el.parentElement !== grid && grid.contains(el.parentElement)) el = el.parentElement;
    return el;
  };
  const body = (card: HTMLElement) => card.querySelector<HTMLElement>('[data-card-body]') ?? card;

  const facts = new Map(search ? cards.map((c) => [c, JSON.parse(c.dataset.facts!) as Facts]) : []);
  const reasons = new Map<HTMLElement, string[]>();

  const matches = (card: HTMLElement) => {
    const d = card.dataset;
    if (filter !== 'all') {
      const [key = '', value] = filter.split('=');
      if (d[key] !== value) return false;
    }
    if (search?.value.trim()) {
      const { ok, why } = matchNeed(search.value, facts.get(card)!);
      if (!ok) return false;
      reasons.set(card, why);
    }
    if (maxPrice?.value && !(d.price && +d.price <= +maxPrice.value)) return false;
    return true;
  };

  /** Nothing here, but the other listing has something: say which, with a link that repeats the search there. */
  const offerOther = () => {
    const bar = list.querySelector<HTMLElement>('[data-other]');
    const line = empty?.querySelector<HTMLElement>('[data-elsewhere]');
    if (!bar || !line) return;
    const q = search?.value.trim() ?? '';
    const found = q ? (JSON.parse(bar.dataset.otherFacts!) as Facts[]).filter((f) => matchNeed(q, f).ok).map((f) => f.name) : [];
    line.hidden = !found.length;
    if (!found.length) return;
    line.querySelector('span')!.textContent = `${new Intl.ListFormat('en', { type: 'conjunction' }).format(found)} would fit.`;
    const a = line.querySelector('a')!;
    a.textContent = bar.dataset.other!.startsWith('/scooty') ? 'See the scooties' : 'See the bikes';
    a.href = `${bar.dataset.other}?need=${encodeURIComponent(q)}`;
  };

  const order = () => {
    const by = sort?.value ?? '';
    if (!by) return cards;
    const price = (c: HTMLElement, none: number) => (c.dataset.price ? +c.dataset.price : none);
    return [...cards].sort((a, b) => {
      if (by === 'name') return collator.compare(a.dataset.name!, b.dataset.name!);
      if (by === 'cc-asc') return +a.dataset.cc! - +b.dataset.cc!;
      if (by === 'cc-desc') return +b.dataset.cc! - +a.dataset.cc!;
      if (by === 'price-asc') return price(a, 1e9) - price(b, 1e9);
      if (by === 'price-desc') return price(b, -1) - price(a, -1);
      return 0;
    });
  };

  const update = () => {
    running.forEach((r) => r.cancel());
    running = [];

    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const before = new Map(cards.filter((c) => !cell(c).hidden).map((c) => [c, c.getBoundingClientRect()]));

    const sorted = order();
    // Moving a node drops its focus, so only touch the DOM when the order really changes.
    const cells = sorted.map(cell);
    const current = [...grid.children].filter((el) => cells.includes(el as HTMLElement));
    if (cells.some((el, i) => el !== current[i])) grid.append(...cells);
    reasons.clear();
    sorted.forEach((c) => {
      cell(c).hidden = !matches(c);
      const why = c.querySelector<HTMLElement>('[data-why]');
      if (!why) return;
      why.querySelector('span')!.textContent = (reasons.get(c) ?? []).join('. ');
      why.hidden = !reasons.get(c)?.length;
    });
    grid.scrollTo({ left: 0, behavior: 'instant' });
    const shown = sorted.filter((c) => !cell(c).hidden);

    if (count) {
      const { one = 'vehicle', many = 'vehicles' } = count.dataset;
      count.textContent = shown.length ? `${shown.length} ${shown.length === 1 ? one : many}` : `No ${many}`;
    }
    if (empty) empty.hidden = shown.length > 0;
    if (!shown.length) offerOther();
    list.dispatchEvent(new CustomEvent('vehicles:change', { detail: filter }));
    if (calm) return;

    for (const card of shown) {
      const el = body(card);
      const was = before.get(card);
      const now = card.getBoundingClientRect();
      if (was && Math.abs(was.width - now.width) < 2) {
        const x = was.left - now.left, y = was.top - now.top;
        if (x || y) running.push(el.animate({ transform: [`translate(${x}px, ${y}px)`, 'none'] }, { duration: 500, easing }));
      } else running.push(el.animate({ opacity: [0, 1], transform: ['translateY(16px)', 'none'] }, { duration: 400, easing }));
    }
  };

  const press = (value: string) => {
    filter = value;
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.filter === value)));
  };
  chips.forEach((c) => c.addEventListener('click', () => { press(c.dataset.filter!); update(); }));
  search?.addEventListener('input', update);
  sort?.addEventListener('change', update);
  maxPrice?.addEventListener('change', update);
  list.querySelector('[data-reset]')?.addEventListener('click', () => {
    press('all');
    if (search) search.value = '';
    if (maxPrice) maxPrice.value = '';
    update();
    (search ?? chips[0])?.focus();
  });
  // The Saved chip exists only while something in this list is saved.
  const savedChip = chips.find((c) => c.dataset.filter === 'saved=1');
  const syncSaved = () => {
    if (!list.isConnected) { document.removeEventListener('vehicles:saved', syncSaved); return; }
    if (!savedChip) return;
    const n = cards.filter((c) => c.dataset.saved).length;
    const hadFocus = cards.find((c) => c.contains(document.activeElement));
    savedChip.hidden = n === 0;
    savedChip.textContent = `Saved (${n})`;
    if (filter !== 'saved=1') return;
    if (!n) press('all');
    update();
    // The card under the keyboard may have just been filtered out.
    if (hadFocus && cell(hadFocus).hidden) chips.find((c) => c.dataset.filter === filter)?.focus();
  };
  document.addEventListener('vehicles:saved', syncSaved);
  syncSaved();
  // Arrived from the other listing with a search
  const need = new URLSearchParams(location.search).get('need');
  if (search && need && !search.value) search.value = need.slice(0, 80);
  // The browser can restore field values on reload or back.
  if (search?.value || sort?.value || maxPrice?.value) update();
}

document.addEventListener('astro:page-load', () => {
  document.querySelectorAll<HTMLElement>('[data-vehicle-list]:not([data-ready])').forEach((list) => { list.dataset.ready = ''; setup(list); });
});
