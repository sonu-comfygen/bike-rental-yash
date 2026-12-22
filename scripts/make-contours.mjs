/** Draws public/contours.svg: hill contour lines for the dark green sections. Run: node scripts/make-contours.mjs */
import { writeFileSync } from 'node:fs';
const [COLS, ROWS, CELL] = [72, 36, 20];
let seed = 31;
const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const hills = Array.from({ length: 11 }, () => [rand() * COLS, rand() * ROWS, 6 + rand() * 11, 0.45 + rand() * 0.75]);
const height = (x, y) => hills.reduce((s, [hx, hy, r, h]) => s + h * Math.exp(-(((x - hx) / 1.5) ** 2 + (y - hy) ** 2) / (2 * r * r)), 0);
const h = Array.from({ length: ROWS + 1 }, (_, y) => Array.from({ length: COLS + 1 }, (_, x) => height(x, y)));
let d = '';
for (let level = 0.4; level < 4; level += 0.17) {
  const links = new Map();
  const join = (a, b) => { for (const [p, q] of [[a, b], [b, a]]) links.set(p, [...(links.get(p) ?? []), q]); };
  const cut = (x1, y1, x2, y2) => {
    const t = (level - h[y1][x1]) / (h[y2][x2] - h[y1][x1]);
    return `${Math.round((x1 + (x2 - x1) * t) * CELL)} ${Math.round((y1 + (y2 - y1) * t) * CELL)}`;
  };
  for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
    const c = [[x, y], [x + 1, y], [x + 1, y + 1], [x, y + 1]];
    const pts = c.map((a, i) => [a, c[(i + 1) % 4]]).filter(([a, b]) => h[a[1]][a[0]] > level !== h[b[1]][b[0]] > level)
      // Same corner order on both sides of an edge, so neighbouring cells meet on the same point
      .map(([a, b]) => (a[0] + a[1] < b[0] + b[1] ? cut(...a, ...b) : cut(...b, ...a)));
    for (let i = 0; i + 1 < pts.length; i += 2) if (pts[i] !== pts[i + 1]) join(pts[i], pts[i + 1]);
  }
  const walk = (start) => {
    const line = [start];
    for (let at = start, next; (next = links.get(at)?.[0]); at = next) {
      links.set(at, links.get(at).filter((p) => p !== next));
      links.set(next, links.get(next).filter((p) => p !== at));
      line.push(next);
    }
    if (line.length < 4) return;
    const thin = line.filter((_, i) => i % 2 === 0 || i === line.length - 1).map((p) => p.split(' ').map(Number));
    d += `M${thin[0].join(' ')}`;
    for (let i = 1; i < thin.length - 1; i++) d += `Q${thin[i].join(' ')} ${thin[i].map((v, k) => Math.round((v + thin[i + 1][k]) / 2)).join(' ')}`;
    d += `L${thin.at(-1).join(' ')}`;
  };
  for (const [p, n] of links) if (n.length === 1) walk(p);
  for (const p of links.keys()) if (links.get(p).length) walk(p);
}
writeFileSync('public/contours.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${COLS * CELL} ${ROWS * CELL}" preserveAspectRatio="xMidYMid slice" fill="none" stroke="#fffaf2" stroke-width="1.2"><path d="${d}"/></svg>`);
console.log(d.length, 'characters');
