/**
 * Draws the site's background paper. Run: node scripts/unit-distance-paper.mjs
 *
 * Erdős asked in 1946 how many pairs among n points in the plane can be exactly
 * one unit apart. Square grids were believed to be essentially optimal until a
 * disproof in May 2026 used point sets from richer number fields.
 *
 * The paper is a small illustration of that idea, not the record construction.
 * It starts as a square grid (the Gaussian integers) and turns into points of
 * Z[ζ], where ζ is a 12th root of unity. A line joins two points only if they
 * are exactly one unit apart.
 *
 * Nothing is random. Every point p has a conjugate p*, and p is drawn if p* lies
 * within a fixed distance of s·p. For s = 1 that gives exactly the square grid, for
 * s = 0 a pattern with twelvefold symmetry, and s slides from 1 to 0 down the page.
 *
 * A point is stored as integers [a, b, c, d], meaning a + bζ + cζ² + dζ³, so
 * distances are decided with whole numbers and never with rounding.
 */
import { writeFileSync } from 'node:fs';

const UNIT = 52; // pixels
const WIDTH = 2600;
const HEIGHT = 2600;
const CHANGE = [180, 1250]; // the grid turns into the new pattern between these heights
const WINDOW = 1.4; // larger means more points; must stay below √3 for a clean grid
const MIN_NEIGHBOURS = 3; // points with fewer are left out, so no line hangs loose

// The 12 unit steps 1, ζ, ζ², ... using ζ⁴ = ζ² - 1.
const steps = [[1, 0, 0, 0]];
for (let k = 1; k < 12; k++) {
  const [a, b, c, d] = steps[k - 1];
  steps.push([-d, a, b + d, c]);
}

const H = Math.sqrt(3) / 2;
const position = ([a, b, c, d]) => [a + b * H + c / 2, b / 2 + c * H + d];
const halfWidth = WIDTH / UNIT / 2;
const rows = HEIGHT / UNIT;
const [from, to] = CHANGE.map((y) => y / UNIT);
const points = new Map();

/** The slider s at a height: 1 is the square grid, 0 the new pattern. */
function slider(y) {
  const t = Math.min(1, Math.max(0, (y - from) / (to - from)));
  return 1 - t * t * (3 - 2 * t);
}

// p* - s·p works out to (1 - s)·p - √3·(b, c), so b and c stay small.
const margin = 2; // points just outside the edge, so the edge has no gaps
const reach = Math.ceil((Math.max(halfWidth, rows) + margin + WINDOW) / Math.sqrt(3));
for (let b = -reach; b <= reach; b++) {
  for (let c = -reach; c <= reach; c++) {
    const [u, v] = position([0, b, c, 0]);
    for (let d = Math.ceil(-margin - v); d + v <= rows + margin; d++) {
      const y = v + d;
      const rest = 1 - slider(y);
      const dy = rest * y - Math.sqrt(3) * c;
      if (Math.abs(dy) > WINDOW) continue;
      for (let a = Math.ceil(-halfWidth - margin - u); a + u <= halfWidth + margin; a++) {
        const dx = rest * (u + a) - Math.sqrt(3) * b;
        if (Math.hypot(dx, dy) < WINDOW) points.set([a, b, c, d].join(), [a, b, c, d]);
      }
    }
  }
}

// Points outside the drawing stay: they only lack neighbours because it ends there.
const visible = ([x, y]) => Math.abs(x) <= halfWidth && y >= 0 && y <= rows;
const countNear = (point) =>
  steps.filter((step) => points.has(point.map((n, i) => n + step[i]).join())).length;
for (let removed = true; removed; ) {
  removed = false;
  for (const [key, point] of points) {
    if (visible(position(point)) && countNear(point) < MIN_NEIGHBOURS) removed = points.delete(key);
  }
}

// Join points one unit apart, then walk along the lines without lifting the pen.
const neighbours = new Map();
let edges = 0;
for (const [key, point] of points) {
  const found = new Set();
  steps.forEach((step, k) => {
    if (points.has(point.map((n, i) => n + step[i]).join())) found.add(k);
  });
  neighbours.set(key, found);
  edges += found.size / 2;
}

// Whole-number coordinates with 1000 per unit: 866² + 500² is 1000² up to 0.005 %.
const whole = ([a, b, c, d]) => [1000 * a + 866 * b + 500 * c, 500 * b + 866 * c + 1000 * d];
const pair = (x, y) => `${x}${y < 0 ? '' : ' '}${y}`;

let lines = '';
let dots = '';
let pen = [0, 0];
let dot = [0, 0];
const order = [...points.keys()].sort((p, q) => neighbours.get(q).size % 2 - neighbours.get(p).size % 2);
for (const start of order) {
  while (neighbours.get(start).size) {
    let here = points.get(start);
    const [x, y] = whole(here);
    lines += `m${pair(x - pen[0], y - pen[1])}l`;
    let first = true;
    for (let options; (options = neighbours.get(here.join())).size; ) {
      const k = options.values().next().value;
      const next = here.map((n, i) => n + steps[k][i]);
      options.delete(k);
      neighbours.get(next.join()).delete((k + 6) % 12);
      const [dx, dy] = whole(steps[k]);
      lines += (first || dx < 0 ? '' : ' ') + pair(dx, dy);
      first = false;
      here = next;
    }
    pen = whole(here);
  }
}
for (const point of points.values()) {
  const [x, y] = whole(point);
  dots += `m${pair(x - dot[0], y - dot[1])}h0`;
  dot = [x, y];
}

const px = 1000 / UNIT;
const box = [-halfWidth * 1000, 0, halfWidth * 2000, rows * 1000].map(Math.round).join(' ');
writeFileSync(
  new URL('../src/assets/paper.svg', import.meta.url),
  `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="${box}" fill="none" stroke="#000" stroke-linecap="round">` +
    `<path stroke-width="${Math.round(px)}" opacity=".55" d="${lines}"/>` +
    `<path stroke-width="${Math.round(3.4 * px)}" d="${dots}"/></svg>\n`,
);
console.log(`${points.size} points, ${edges} pairs exactly one unit apart`);
