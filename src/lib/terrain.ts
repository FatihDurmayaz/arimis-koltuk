// The concept's physics, shared by every trace on the site.
// A ground profile h(x) (the input) and a seat response y(x) from a spring-damper (the output).
export type GroundKey = 'field' | 'floor' | 'turf' | 'soft' | 'gravel' | 'road';

const hash = (n: number) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const noise = (x: number) => {
  const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f);
  return (hash(i) * (1 - u) + hash(i + 1) * u) * 2 - 1;
};

export const ground: Record<GroundKey, (x: number) => number> = {
  // tractor: furrowed field, tall and regular
  field: (x) => Math.sin(x * 0.9) * 0.5 + Math.sin(x * 2.6 + 1) * 0.28 + noise(x * 3) * 0.18,
  // forklift: flat warehouse floor with expansion joints
  floor: (x) => { const j = ((x % 3.2) + 3.2) % 3.2; return (j < 0.12 ? -0.7 * Math.sin((j / 0.12) * Math.PI) : 0) + noise(x * 6) * 0.04; },
  // lawn & garden: turf, low and frequent
  turf: (x) => Math.sin(x * 3.1) * 0.2 + Math.sin(x * 5.3 + 2) * 0.12 + noise(x * 4) * 0.2,
  // cushion kits: a soft swell
  soft: (x) => Math.sin(x * 0.55) * 0.5 + Math.sin(x * 1.3) * 0.12,
  // spare parts: gravel, random and small
  gravel: (x) => noise(x * 5) * 0.32 + noise(x * 13) * 0.12,
  // cab interiors: road, long low waves
  road: (x) => Math.sin(x * 0.32) * 0.35 + Math.sin(x * 1.05 + 0.5) * 0.12 + noise(x * 9) * 0.04,
};

export const groundOrder: GroundKey[] = ['field', 'turf', 'floor', 'road', 'gravel', 'soft'];
const SEG = 24; // distance units per ground on the hero drive

/** The hero drive: grounds follow each other, cross-fading over 3 units. */
export function drive(x: number) {
  const i = Math.floor(x / SEG), f = x / SEG - i;
  const a = groundOrder[((i % 6) + 6) % 6], b = groundOrder[(((i + 1) % 6) + 6) % 6];
  const t = Math.min(1, Math.max(0, (f - 0.8) / 0.2));
  const k = t * t * (3 - 2 * t);
  return ground[a](x) * (1 - k) + ground[b](x) * k;
}
export const groundAt = (x: number): GroundKey => groundOrder[((Math.floor(x / SEG + 0.1) % 6) + 6) % 6];

/**
 * Sample the input h and the damped output y over a window.
 * The filter runs causally from `pre` samples before the window, so y lags h like a real seat.
 */
export function sample(fn: (x: number) => number, x0: number, span: number, n: number, out: { h: Float32Array; y: Float32Array }, opts = { k: 7, zeta: 0.75, pre: 80 }) {
  const dx = span / (n - 1);
  const c = 2 * opts.zeta * Math.sqrt(opts.k);
  let y = fn(x0 - opts.pre * dx), v = 0;
  for (let i = -opts.pre; i < n; i++) {
    const x = x0 + i * dx;
    const u = fn(x);
    // semi-implicit Euler, 4 substeps for stability
    for (let s = 0; s < 4; s++) { const a = opts.k * (u - y) - c * v; v += a * (dx / 4); y += v * (dx / 4); }
    if (i >= 0) { out.h[i] = u; out.y[i] = y; }
  }
}

/** Polyline points for an SVG viewBox of width w, centre line cy, amplitude scale a. */
export function points(arr: Float32Array, w: number, cy: number, a: number) {
  let s = '';
  const n = arr.length;
  for (let i = 0; i < n; i++) s += `${((i / (n - 1)) * w).toFixed(1)},${(cy - arr[i] * a).toFixed(1)} `;
  return s;
}

/** Build-time helper: a static path for a ground (for SSR and reduced motion). */
export function staticTrace(key: GroundKey | 'drive', w = 1000, cy = 50, a = 30, n = 160, x0 = 3, span = 18) {
  const fn = key === 'drive' ? drive : ground[key];
  const out = { h: new Float32Array(n), y: new Float32Array(n) };
  sample(fn, x0, span, n, out);
  return { h: points(out.h, w, cy, a), y: points(out.y, w, cy, a) };
}
