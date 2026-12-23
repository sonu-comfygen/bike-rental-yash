/**
 * The photo on a vehicle card grows into the main photo of that vehicle's page, and shrinks back on return.
 * Rides on Astro's page transition: only the photo that was clicked gets the name, and only for that one navigation.
 */
const NAME = 'ride-photo';
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const slugOf = (url: URL) => /^\/vehicles\/([^/]+)\/?$/.exec(url.pathname)?.[1];
const cardPhoto = (card?: Element | null) => card?.querySelector<HTMLImageElement>('.shot-img');

let named: HTMLElement | null = null;
let src = '';
const give = (el: HTMLElement) => { el.style.viewTransitionName = NAME; named = el; };
const clear = () => { named?.style.removeProperty('view-transition-name'); named = null; src = ''; };

document.addEventListener('astro:before-preparation', (e) => {
  clear();
  if (still()) return;
  const slug = slugOf(e.to);
  if (slug) {
    const img = cardPhoto(e.sourceElement?.closest(`[data-vehicle][data-slug="${CSS.escape(slug)}"]`));
    // Not loaded yet: a plain page change beats a grey box flying across the screen
    if (!img?.complete || !img.naturalWidth) return;
    src = img.currentSrc;
    give(img);
  } else if (e.navigationType === 'traverse' && slugOf(e.from)) {
    const stage = document.querySelector<HTMLElement>('[data-stage]');
    const box = stage?.getBoundingClientRect();
    if (stage && box && box.bottom > 0 && box.top < innerHeight) give(stage);
  }
});

document.addEventListener('astro:before-swap', (e) => {
  if (!named) return;
  const doc = e.newDocument;
  const slug = slugOf(e.to);
  let next: HTMLElement | null | undefined;
  if (slug) {
    next = doc.querySelector<HTMLElement>('[data-stage]');
    // The small photo stands in until the large one has arrived
    if (next && src) next.style.background = `url("${src}") center / cover`;
  } else {
    const card = doc.querySelector(`[data-vehicle][data-slug="${CSS.escape(slugOf(e.from) ?? '')}"]`);
    // The cards were already seen, so they do not fade in a second time
    card?.closest('[data-reveal-group]')?.setAttribute('data-shown', '');
    next = cardPhoto(card);
  }
  if (!next) { clear(); return; }
  give(next);
  void e.viewTransition.finished.catch(() => {}).then(() => { if (named === next) clear(); });
});

export {};
