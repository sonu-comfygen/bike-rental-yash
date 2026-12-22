import { inView } from 'motion';

const easing = 'cubic-bezier(0.22, 0.8, 0.24, 1)';

/** Plays once and leaves nothing inline, so hover transforms in CSS keep working afterwards. */
const play = (el: Element, frames: Keyframe[], duration: number, delay = 0) =>
  el.animate(frames, { duration, delay, easing, fill: 'backwards' });

const single: Record<string, [Keyframe[], number]> = {
  rise: [[{ opacity: 0, translate: '0 32px' }, { opacity: 1, translate: '0 0' }], 700],
  clip: [[{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0 0)' }], 1000],
  wipe: [[{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], 850],
};
const group: Record<string, [Keyframe[], number, number]> = {
  up: [[{ opacity: 0, translate: '0 56px', scale: '.96' }, { opacity: 1, translate: '0 0', scale: '1' }], 750, 90],
  side: [[{ opacity: 0, translate: '80px 0' }, { opacity: 1, translate: '0 0' }], 800, 100],
  clip: [[{ clipPath: 'inset(100% 0 0 0 round 12px)' }, { clipPath: 'inset(0 0 0 0 round 12px)' }], 950, 140],
};

/** Splits a heading into words, keeping any inner elements such as an orange span. */
function splitWords(h: HTMLElement) {
  const walker = document.createTreeWalker(h, NodeFilter.SHOW_TEXT);
  const texts: Text[] = [];
  while (walker.nextNode()) texts.push(walker.currentNode as Text);
  for (const node of texts) {
    if (!node.data.trim() || node.parentElement?.closest('svg')) continue;
    const out = document.createDocumentFragment();
    for (const part of node.data.split(/(\s+)/)) {
      if (!part.trim()) { out.append(part); continue; }
      const mask = document.createElement('span');
      mask.className = 'word-mask';
      const word = document.createElement('span');
      word.textContent = part;
      mask.append(word);
      out.append(mask);
    }
    node.replaceWith(out);
  }
}

function setup() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  document.querySelectorAll<HTMLElement>('main h2.d2').forEach((h) => {
    if (h.closest('[data-reveal], [data-reveal-group], dialog') || h.querySelector('.word-mask')) return;
    splitWords(h);
    inView(h, () => {
      h.querySelectorAll('.word-mask').forEach((mask, i) => {
        mask.toggleAttribute('data-shown', true);
        play(mask.firstElementChild!, [{ transform: 'translateY(115%)' }, { transform: 'none' }], 800, i * 70);
      });
    }, { amount: 0.4 });
  });

  document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
    const [frames, duration] = single[el.dataset.reveal ?? 'rise'] ?? single.rise!;
    // A fully clipped element has no visible area to observe, so watch its parent.
    inView(el.dataset.reveal === 'rise' ? el : (el.parentElement ?? el), () => {
      if (el.hasAttribute('data-shown')) return;
      el.toggleAttribute('data-shown', true);
      play(el, frames, duration);
    }, { amount: 0.15 });
  });

  document.querySelectorAll<HTMLElement>('[data-reveal-group]').forEach((el) => {
    const [frames, duration, step] = group[el.dataset.revealGroup || 'up'] ?? group.up!;
    inView(el, () => {
      if (el.hasAttribute('data-shown')) return;
      el.toggleAttribute('data-shown', true);
      [...el.children].forEach((child, i) => {
        const delay = Math.min(i, 7) * step;
        play(child, frames, duration, delay);
        // The photo settles as its card lands
        const img = child.querySelector('img:not(.drift)');
        if (img) play(img, [{ scale: '1.18' }, { scale: '1' }], duration + 500, delay);
      });
    }, { amount: 0.12 });
  });
}

document.addEventListener('astro:page-load', setup);
