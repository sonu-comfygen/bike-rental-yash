/** Slideshow where the chosen card grows into the full background. Only clip-path, transform and opacity move. */
const EASE = 'cubic-bezier(0.65, 0, 0.15, 1)';
const GROW = 950;
const HOLD = 5500;

export function placesSlider(root: HTMLElement): () => void {
  const all = <T extends HTMLElement>(s: string) => [...root.querySelectorAll<T>(s)];
  const one = <T extends HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const layers = all('[data-layer]');
  const panels = all('[data-panel]');
  const row = one('[data-cards]');
  const cards = all('[data-card]').sort((a, b) => +a.dataset.card! - +b.dataset.card!);
  const toggle = one<HTMLButtonElement>('[data-toggle]');
  const total = layers.length;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const off = new AbortController();
  const on = (el: EventTarget, type: string, fn: (e: Event) => void) => el.addEventListener(type, fn, { signal: off.signal });

  let current = 0;
  let busy = false;
  let paused = reduced;
  let visible = false;
  let held = false;
  let timer = 0;

  const ready = async (i: number) => {
    const layer = layers[i]!;
    if (layer.hidden) { layer.style.visibility = 'hidden'; layer.hidden = false; }
    // A slow or failed photo must not block the controls
    await Promise.race([layer.querySelector('img')!.decode().catch(() => {}), new Promise((r) => setTimeout(r, 1500))]);
  };

  /** Clip and transform that make a full-size layer look like the card at this spot. */
  const asCard = (card: HTMLElement) => {
    const s = root.getBoundingClientRect();
    const c = card.firstElementChild!.getBoundingClientRect();
    const [x, y] = [c.left - s.left, c.top - s.top];
    const scale = Math.max(c.width / s.width, c.height / s.height);
    return {
      clip: `inset(${y}px ${s.width - x - c.width}px ${s.height - y - c.height}px ${x}px round 12px)`,
      zoom: `translate(${x + (c.width - s.width * scale) / 2}px, ${y + (c.height - s.height * scale) / 2}px) scale(${scale})`,
    };
  };

  const swapText = (to: number, instant: boolean) => {
    const from = panels[current]!;
    const next = panels[to]!;
    const enter = () => {
      from.hidden = true;
      next.hidden = false;
      if (!instant) [...next.children].forEach((el, i) => el.animate([{ opacity: 0, translate: '0 28px' }, { opacity: 1, translate: '0 0' }], { duration: 600, delay: i * 80, easing: 'cubic-bezier(0.22, 0.8, 0.24, 1)', fill: 'backwards' }));
    };
    if (instant) enter();
    else from.animate([{ opacity: 1, translate: '0 0' }, { opacity: 0, translate: '0 -20px' }], { duration: 320, easing: 'ease-in' }).finished.then(enter, enter);
  };

  /** Puts the row in order after the current place. Cards slide to their new spots. */
  const arrange = (to: number, instant: boolean) => {
    const before = new Map(cards.filter((c) => !c.hidden).map((c) => [c, c.getBoundingClientRect().left]));
    const focused = row.contains(document.activeElement);
    for (let k = 1; k <= total; k++) row.append(cards[(to + k) % total]!);
    cards.forEach((c, i) => { c.hidden = i === to; });
    row.scrollLeft = 0;
    if (focused) cards[(to + 1) % total]!.querySelector('button')!.focus({ preventScroll: true });
    if (instant) return;
    cards.forEach((c) => {
      if (c.hidden) return;
      const now = c.getBoundingClientRect().left;
      const was = before.get(c);
      const wrapped = was === undefined || Math.abs(was - now) > innerWidth;
      c.animate(wrapped ? [{ opacity: 0, translate: '60px 0' }, { opacity: 1, translate: '0 0' }] : [{ translate: `${was - now}px 0` }, { translate: '0 0' }], { duration: GROW, easing: EASE, fill: 'backwards' });
    });
  };

  async function go(to: number, back = false) {
    if (busy || to === current) return;
    busy = true;
    clearTimeout(timer);
    await ready(to);
    if (off.signal.aborted) return;
    const from = current;
    const instant = reduced;
    const incoming = layers[to]!;
    const outgoing = layers[from]!;
    incoming.style.visibility = '';
    const start = back ? null : asCard(cards[to]!);
    swapText(to, instant);
    arrange(to, instant);
    one('[data-progress]').style.transform = `scaleX(${(to + 1) / total})`;
    one('[data-count]').textContent = String(to + 1);
    if (!instant) {
      // Forward: the card opens over the old photo. Back: the old photo folds down into its card.
      const moving = back ? outgoing : incoming;
      const still = back ? incoming : outgoing;
      const spot = start ?? asCard(cards[from]!);
      moving.style.zIndex = '1';
      still.style.zIndex = '0';
      const direction = back ? 'reverse' : 'normal';
      const opts: KeyframeAnimationOptions = { duration: GROW, easing: EASE, direction, fill: 'both' };
      const moves = [
        moving.animate([{ clipPath: spot.clip }, { clipPath: 'inset(0px 0px 0px 0px round 0px)' }], opts),
        moving.firstElementChild!.animate([{ transform: spot.zoom }, { transform: 'translate(0px, 0px) scale(1)' }], opts),
      ];
      await Promise.allSettled(moves.map((a) => a.finished));
      outgoing.hidden = true;
      moves.forEach((a) => a.cancel());
      moving.style.zIndex = still.style.zIndex = '';
    }
    outgoing.hidden = true;
    current = to;
    busy = false;
    if (visible) void ready((current + 1) % total);
    schedule();
  }

  function schedule() {
    clearTimeout(timer);
    if (!paused && visible && !held && !document.hidden) timer = window.setTimeout(() => void go((current + 1) % total), HOLD);
  }

  const showState = () => {
    toggle.setAttribute('aria-label', paused ? 'Play slideshow' : 'Pause slideshow');
    one('[data-icon="pause"]').hidden = paused;
    one('[data-icon="play"]').hidden = !paused;
  };
  showState();

  on(one('[data-next]'), 'click', () => void go((current + 1) % total));
  on(one('[data-prev]'), 'click', () => void go((current - 1 + total) % total, true));
  on(toggle, 'click', () => { paused = !paused; showState(); schedule(); });
  cards.forEach((c, i) => on(c.firstElementChild!, 'click', () => void go(i)));

  // Wait while someone is reading, pointing at or tabbing through the section
  const hold = (v: boolean) => () => { held = v; schedule(); };
  if (matchMedia('(hover: hover)').matches) {
    on(one('[data-panels]'), 'pointerenter', hold(true));
    on(one('[data-panels]'), 'pointerleave', hold(false));
  }
  on(root, 'focusin', (e) => { if ((e.target as Element).matches(':focus-visible')) hold(true)(); });
  on(root, 'focusout', hold(false));
  on(document, 'visibilitychange', schedule);

  // Swipe on the photo. The card row keeps its own sideways scrolling.
  let x0 = 0, y0 = 0;
  on(root, 'touchstart', (e) => { const t = (e as TouchEvent).changedTouches[0]!; x0 = row.contains(e.target as Node) ? NaN : t.clientX; y0 = t.clientY; });
  on(root, 'touchend', (e) => {
    const t = (e as TouchEvent).changedTouches[0]!;
    const dx = t.clientX - x0;
    if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(t.clientY - y0) * 1.5) return;
    void (dx < 0 ? go((current + 1) % total) : go((current - 1 + total) % total, true));
  });

  // Load the next photo only when the section is near
  const near = new IntersectionObserver(([entry]) => { if (entry!.isIntersecting) { near.disconnect(); void ready((current + 1) % total); } }, { rootMargin: '300px' });
  const watch = new IntersectionObserver(([entry]) => { visible = entry!.isIntersecting; schedule(); }, { threshold: 0.35 });
  near.observe(root);
  watch.observe(root);

  return () => { off.abort(); near.disconnect(); watch.disconnect(); clearTimeout(timer); };
}
