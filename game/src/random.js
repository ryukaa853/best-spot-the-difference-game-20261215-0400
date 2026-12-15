// random.js — deterministic seeded RNG. Decorative jitter (stars, fireflies, leaves)
// is seeded so a ?seed= URL always paints the same twins; the differences themselves
// are hand-placed per level for fairness.
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function seededPoints(seed, count, width, height) {
  const rng = mulberry32(seed);
  const pts = [];
  for (let i = 0; i < count; i++) pts.push({ x: rng() * width, y: rng() * height, r: rng() });
  return pts;
}

export function seedFromUrl() {
  const raw = new URLSearchParams(location.search).get('seed');
  const n = Number(raw);
  return Number.isFinite(n) && raw !== null ? (n >>> 0) : 20261215;
}
