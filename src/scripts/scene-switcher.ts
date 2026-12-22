/** Round buttons switch the photo behind the headline with a soft-edged wipe. */
const WIPE = 1200;
const HOLD = 6000;

export function sceneSwitcher(root: HTMLElement): () => void {
  const scenes = [...root.querySelectorAll<HTMLElement>('[data-scene]')];
  const picks = [...root.querySelectorAll<HTMLElement>('.pick')];
  const picker = root.querySelector<HTMLElement>('[data-picker]')!;
  const toggle = root.querySelector<HTMLButtonElement>('[data-toggle]')!;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const off = new AbortController();
  const on = (el: EventTarget, type: string, fn: (e: Event) => void) => el.addEventListener(type, fn, { signal: off.signal });

  let shown = 0;
  let wanted = 0;
  let busy = false;
  let paused = reduced;
  let visible = false;
  let held = false;
  let timer = 0;

  const ready = async (scene: HTMLElement) => {
    if (scene.hidden) { scene.style.visibility = 'hidden'; scene.hidden = false; }
    // A slow or failed photo must not block the buttons
    await Promise.race([scene.querySelector('img')!.decode().catch(() => {}), new Promise((r) => setTimeout(r, 1500))]);
  };

  /** Runs until the photo matches the last button pressed, so quick taps never get lost. */
  async function settle() {
    if (busy) return;
    busy = true;
    while (shown !== wanted && !off.signal.aborted) {
      const to = wanted;
      const [next, old] = [scenes[to]!, scenes[shown]!];
      await ready(next);
      if (off.signal.aborted) return;
      next.style.zIndex = '1';
      next.style.visibility = '';
      if (!reduced) {
        const back = to < shown;
        next.style.maskImage = `linear-gradient(to ${back ? 'left' : 'right'}, #000 38%, transparent 62%)`;
        next.style.maskSize = '300% 100%';
        const wipe = next.animate([{ maskPosition: back ? '0% 0' : '100% 0' }, { maskPosition: back ? '100% 0' : '0% 0' }], { duration: WIPE, easing: 'cubic-bezier(0.45, 0, 0.2, 1)', fill: 'both' });
        next.querySelector('img')!.animate([{ transform: 'scale(1.08)' }, { transform: 'none' }], { duration: WIPE + 500, easing: 'ease-out' });
        await wipe.finished.catch(() => {});
        next.style.maskImage = next.style.maskSize = '';
        wipe.cancel();
      }
      old.hidden = true;
      next.style.zIndex = '';
      shown = to;
    }
    busy = false;
    schedule();
  }

  function pick(i: number) {
    wanted = i;
    picks.forEach((p, k) => {
      p.toggleAttribute('data-on', k === i);
      p.querySelector('button')!.setAttribute('aria-pressed', String(k === i));
    });
    clearTimeout(timer);
    void settle();
  }

  function schedule() {
    clearTimeout(timer);
    if (!paused && visible && !held && !busy && !document.hidden) timer = window.setTimeout(() => pick((wanted + 1) % scenes.length), HOLD);
  }

  const setPaused = (v: boolean) => {
    paused = v;
    toggle.setAttribute('aria-label', v ? 'Play slideshow' : 'Pause slideshow');
    toggle.querySelector<HTMLElement>('[data-icon="pause"]')!.hidden = v;
    toggle.querySelector<HTMLElement>('[data-icon="play"]')!.hidden = !v;
    schedule();
  };

  // Choosing a photo by hand stops the slideshow, so it does not move on while being read
  picks.forEach((p, i) => on(p.querySelector('button')!, 'click', () => { setPaused(true); pick(i); }));
  on(toggle, 'click', () => setPaused(!paused));

  const hold = (v: boolean) => () => { held = v; schedule(); };
  if (matchMedia('(hover: hover)').matches) {
    on(picker, 'pointerenter', hold(true));
    on(picker, 'pointerleave', hold(false));
  }
  on(root, 'focusin', (e) => { if ((e.target as Element).matches(':focus-visible')) hold(true)(); });
  on(root, 'focusout', hold(false));
  on(document, 'visibilitychange', schedule);

  const watch = new IntersectionObserver(([entry]) => { visible = entry!.isIntersecting; schedule(); }, { threshold: 0.3 });
  watch.observe(root);
  setPaused(paused);
  root.setAttribute('data-ready', '');

  return () => { off.abort(); watch.disconnect(); clearTimeout(timer); };
}
