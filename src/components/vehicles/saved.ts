/** Heart button on vehicle cards. Slugs are kept in this browser only. */
const KEY = 'saved-vehicles';

function read(): string[] {
  try {
    const list: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return Array.isArray(list) ? list.filter((s) => typeof s === 'string') : [];
  } catch { return []; }
}

/** Marks every card and heart on the page, then tells the lists. */
function paint() {
  const saved = read();
  document.querySelectorAll<HTMLElement>('[data-vehicle]').forEach((card) => {
    const on = saved.includes(card.dataset.slug!);
    if (on) card.dataset.saved = '1'; else delete card.dataset.saved;
    card.querySelector('[data-save]')?.setAttribute('aria-pressed', String(on));
  });
  document.dispatchEvent(new CustomEvent('vehicles:saved'));
}

document.addEventListener('click', (e) => {
  const heart = (e.target as Element).closest?.('[data-save]');
  const slug = heart?.closest<HTMLElement>('[data-vehicle]')?.dataset.slug;
  if (!heart || !slug) return;
  const saved = read();
  const next = saved.includes(slug) ? saved.filter((s) => s !== slug) : [...saved, slug];
  try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { return; }
  paint();
});
// Another tab changed the list
addEventListener('storage', (e) => { if (e.key === KEY) paint(); });
document.addEventListener('astro:page-load', paint);
