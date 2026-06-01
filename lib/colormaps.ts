// Colormap utilities — sample real EO product ramps at a normalized t ∈ [0,1].
// All return CSS hex/rgb strings. Demo/illustrative use only.

type Stop = [number, [number, number, number]];

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function sample(stops: Stop[], tRaw: number): string {
  const t = Math.max(0, Math.min(1, tRaw));
  for (let i = 0; i < stops.length - 1; i++) {
    const [p0, c0] = stops[i];
    const [p1, c1] = stops[i + 1];
    if (t >= p0 && t <= p1) {
      const k = (t - p0) / (p1 - p0 || 1);
      const r = Math.round(lerp(c0[0], c1[0], k));
      const g = Math.round(lerp(c0[1], c1[1], k));
      const b = Math.round(lerp(c0[2], c1[2], k));
      return `rgb(${r}, ${g}, ${b})`;
    }
  }
  const last = stops[stops.length - 1][1];
  return `rgb(${last[0]}, ${last[1]}, ${last[2]})`;
}

// Inferno-ish thermal ramp (deep purple -> magenta -> orange -> yellow)
const THERMAL: Stop[] = [
  [0.0, [11, 7, 38]],
  [0.18, [59, 15, 112]],
  [0.36, [126, 36, 130]],
  [0.52, [181, 54, 122]],
  [0.66, [229, 80, 100]],
  [0.8, [247, 127, 78]],
  [0.92, [254, 183, 46]],
  [1.0, [252, 253, 191]],
];

// NDVI muted greens
const NDVI: Stop[] = [
  [0.0, [19, 38, 26]],
  [0.3, [34, 69, 46]],
  [0.6, [60, 122, 78]],
  [0.82, [95, 168, 110]],
  [1.0, [134, 201, 142]],
];

// InSAR deformation diverging: blue (subsidence) <-> white <-> red (uplift)
const DEFO: Stop[] = [
  [0.0, [45, 111, 214]],
  [0.28, [90, 169, 240]],
  [0.5, [232, 237, 245]],
  [0.72, [242, 115, 138]],
  [1.0, [226, 59, 90]],
];

export function thermalColor(t: number) {
  return sample(THERMAL, t);
}
export function ndviColor(t: number) {
  return sample(NDVI, t);
}
// value in mm, range typically [-range, +range] -> diverging color
export function defoColor(valueMm: number, range = 30) {
  const t = (valueMm + range) / (2 * range);
  return sample(DEFO, t);
}

// Cyclic wrapped-phase (interferogram) — t wraps mod 1
const PHASE: [number, number, number][] = [
  [58, 12, 163],
  [67, 97, 238],
  [76, 201, 240],
  [128, 255, 219],
  [255, 209, 102],
  [239, 71, 111],
  [58, 12, 163],
];
export function phaseColor(tRaw: number): string {
  const t = ((tRaw % 1) + 1) % 1;
  const seg = t * (PHASE.length - 1);
  const i = Math.floor(seg);
  const k = seg - i;
  const c0 = PHASE[i];
  const c1 = PHASE[Math.min(i + 1, PHASE.length - 1)];
  const r = Math.round(lerp(c0[0], c1[0], k));
  const g = Math.round(lerp(c0[1], c1[1], k));
  const b = Math.round(lerp(c0[2], c1[2], k));
  return `rgb(${r}, ${g}, ${b})`;
}
