/** Draws public/mist.webp: a soft white mist strip that tiles sideways. Run: node scripts/make-mist.mjs */
import sharp from 'sharp';
const [W, H] = [800, 240];
let seed = 7;
const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const smooth = (t) => t * t * t * (t * (t * 6 - 15) + 10);
/** Value noise whose columns wrap, so the left and right edges match. */
const layer = (cols, rows) => {
  const grid = Array.from({ length: (rows + 1) * cols }, rand);
  return (u, v) => {
    const [x, y] = [u * cols, v * rows];
    const [xi, yi] = [Math.floor(x), Math.min(Math.floor(y), rows - 1)];
    const [fx, fy] = [smooth(x - xi), smooth(y - yi)];
    const at = (c, r) => grid[r * cols + (c % cols)];
    return (at(xi, yi) * (1 - fx) + at(xi + 1, yi) * fx) * (1 - fy) + (at(xi, yi + 1) * (1 - fx) + at(xi + 1, yi + 1) * fx) * fy;
  };
};
const layers = [[4, 2, 0.5], [9, 5, 0.27], [19, 11, 0.15], [41, 23, 0.08]].map(([c, r, w]) => [layer(c, r), w]);
// Bends the noise so its grid does not show as boxes
const bend = [layer(5, 3), layer(5, 3)];
const wrap = (t) => t - Math.floor(t);
const px = Buffer.alloc(W * H * 4);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
  const [u, v] = [x / W, y / H];
  const [bu, bv] = [wrap(u + (bend[0](u, v) - 0.5) * 0.22), Math.min(1, Math.max(0, v + (bend[1](u, v) - 0.5) * 0.5))];
  const n = layers.reduce((s, [f, w]) => s + f(bu, bv) * w, 0);
  const body = Math.min(1, Math.max(0, (n - 0.25) / 0.5)) ** 1.4;
  const edge = smooth(Math.min(1, v / 0.5)) * smooth(Math.min(1, (1 - v) / 0.3));
  px.set([255, 250, 242, Math.round(body * edge * 255)], (y * W + x) * 4);
}
const out = await sharp(px, { raw: { width: W, height: H, channels: 4 } }).webp({ quality: 40, alphaQuality: 88, effort: 6 }).toFile('public/mist.webp');
console.log(out.size, 'bytes');
