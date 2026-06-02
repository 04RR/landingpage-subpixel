// All data here is fabricated and illustrative only. No real measurements.

// --- Product 1: sample property risk score card ---
export type SubScore = {
  key: string;
  label: string;
  caption: string;
  value: number; // 0-100, higher = higher risk
  ramp: "thermal" | "ndvi" | "defo" | "signal";
};

export const SAMPLE_PROPERTY = {
  id: "PRX-0481",
  label: "3-bed · Sample residential parcel",
  lat: 12.9698,
  lon: 77.7499,
  composite: 62, // 0-100 risk index
  band: "ELEVATED",
  revisit: "SENTINEL-1 · VV/VH · 12-day revisit",
};

export const SUB_SCORES: SubScore[] = [
  {
    key: "flood",
    label: "Flood / water-logging",
    caption: "SAR waterlogging freq · 4 monsoons",
    value: 74,
    ramp: "defo",
  },
  {
    key: "heat",
    label: "Urban heat",
    caption: "LST anomaly vs city mean",
    value: 68,
    ramp: "thermal",
  },
  {
    key: "green",
    label: "Green cover deficit",
    caption: "NDVI 500m catchment",
    value: 41,
    ramp: "ndvi",
  },
  {
    key: "infra",
    label: "Infrastructure quality",
    caption: "VLM street-level signals",
    value: 57,
    ramp: "signal",
  },
  {
    key: "construction",
    label: "Construction reliability",
    caption: "optical/SAR change history",
    value: 35,
    ramp: "signal",
  },
  {
    key: "stability",
    label: "Building stability",
    caption: "per-building InSAR · premium",
    value: 22,
    ramp: "defo",
  },
];

// --- Product 2: deformation time-series (mm displacement vs time) ---
export type DefoPoint = {
  t: string; // ISO-ish month label
  idx: number;
  disp: number; // cumulative mm (negative = subsidence)
  lo: number;
  hi: number;
};

// Deterministic pseudo-series so SSR/CSR match (no Math.random at render).
function seedSeries(): DefoPoint[] {
  const months = [
    "2024-01", "2024-02", "2024-03", "2024-04", "2024-05", "2024-06",
    "2024-07", "2024-08", "2024-09", "2024-10", "2024-11", "2024-12",
    "2025-01", "2025-02", "2025-03", "2025-04", "2025-05", "2025-06",
    "2025-07", "2025-08", "2025-09", "2025-10", "2025-11", "2025-12",
  ];
  const pts: DefoPoint[] = [];
  let disp = 0;
  for (let i = 0; i < months.length; i++) {
    // accelerating subsidence with seasonal wobble (deterministic)
    const trend = -0.18 * i - 0.011 * i * i;
    const seasonal = 1.6 * Math.sin((i / 12) * Math.PI * 2);
    const wobble = 0.9 * Math.sin(i * 1.7) * Math.cos(i * 0.6);
    disp = trend + seasonal + wobble;
    const ci = 1.2 + 0.05 * i;
    pts.push({
      t: months[i],
      idx: i,
      disp: +disp.toFixed(2),
      lo: +(disp - ci).toFixed(2),
      hi: +(disp + ci).toFixed(2),
    });
  }
  return pts;
}

export const DEFO_SERIES = seedSeries();

export const DEFO_META = {
  assetId: "TSF-07 · NE crest",
  lat: -23.198,
  lon: -46.541,
  velocity: -8.4, // mm/yr
  threshold: -18, // early-warning displacement threshold (mm)
  stack: "SENTINEL-1 · 247 PASSES · MM-SCALE",
  lastUpdate: "2025-12-30",
};

// --- Instrument cards ---
export type Instrument = {
  tier: string;
  name: string;
  sensor: string;
  specs: { k: string; v: string }[];
  detail: string;
  accent: "signal" | "thermal" | "ndvi" | "defo" | "phase";
};

export const PRODUCT1_INSTRUMENTS: Instrument[] = [
  {
    tier: "SATELLITE · SAR",
    name: "Waterlogging frequency",
    sensor: "Sentinel-1 C-band",
    specs: [
      { k: "POL", v: "VV / VH" },
      { k: "REVISIT", v: "12 d" },
      { k: "STACK", v: "multi-monsoon" },
    ],
    detail:
      "Coherence + backscatter change across monsoon cycles flags chronic standing-water footprints that optical misses under cloud.",
    accent: "defo",
  },
  {
    tier: "SATELLITE · THERMAL",
    name: "Urban heat & green cover",
    sensor: "Landsat / ECOSTRESS · LST + NDVI",
    specs: [
      { k: "BANDS", v: "TIR + NIR/RED" },
      { k: "LST", v: "70 m" },
      { k: "INDEX", v: "NDVI" },
    ],
    detail:
      "Land-surface temperature anomaly and canopy index per parcel — quantifies heat load and the green buffer around it.",
    accent: "thermal",
  },
  {
    tier: "SATELLITE · CHANGE",
    name: "Construction progress",
    sensor: "Optical / SAR change detection",
    specs: [
      { k: "MODE", v: "bi-temporal" },
      { k: "HISTORY", v: "5 yr" },
      { k: "OUT", v: "build timeline" },
    ],
    detail:
      "Reconstructs the build sequence and post-completion edits to score construction reliability and unpermitted change.",
    accent: "signal",
  },
  {
    tier: "STREET-LEVEL · VLM",
    name: "Ground-truth signals",
    sensor: "VLM over Maps / Street View",
    specs: [
      { k: "CUES", v: "drains · roads" },
      { k: "CUES", v: "garbage" },
      { k: "GEOM", v: "frontage" },
    ],
    detail:
      "A vision-language model reads open drains, garbage accumulation and road surface condition the satellite can't resolve.",
    accent: "ndvi",
  },
  {
    tier: "PREMIUM · INSAR",
    name: "Per-building settlement",
    sensor: "Differential InSAR",
    specs: [
      { k: "PREC", v: "mm-scale" },
      { k: "OUT", v: "tilt / settle" },
      { k: "GRADE", v: "premium" },
    ],
    detail:
      "Per-structure differential settlement and tilt rate — the defensible signal that separates a sound build from a sinking one.",
    accent: "phase",
  },
];

export const PRODUCT2_INSTRUMENTS: Instrument[] = [
  {
    tier: "ACQUISITION",
    name: "Dense radar time-series",
    sensor: "Radar satellite stack",
    specs: [
      { k: "PRECISION", v: "mm-scale" },
      { k: "REVISIT", v: "6–12 d" },
      { k: "HISTORY", v: "multi-year" },
    ],
    detail:
      "Hundreds of radar passes are fused into one dense, millimetre-precise map of how every point on the asset is moving over time.",
    accent: "signal",
  },
  {
    tier: "ANALYSIS",
    name: "Cumulative displacement",
    sensor: "Velocity & trend",
    specs: [
      { k: "OUTPUT", v: "velocity" },
      { k: "GRID", v: "per-point" },
      { k: "ERROR", v: "bounded" },
    ],
    detail:
      "Every point gets a movement history and a yearly velocity with a confidence band — so trend and acceleration are visible, not just a snapshot.",
    accent: "defo",
  },
  {
    tier: "CORRECTION",
    name: "Weather & noise removal",
    sensor: "Atmospheric correction",
    specs: [
      { k: "REMOVES", v: "weather" },
      { k: "ISOLATES", v: "ground" },
      { k: "OUTPUT", v: "clean signal" },
    ],
    detail:
      "Atmospheric and weather distortions are modelled out, so what remains is genuine ground movement — not water vapour mistaken for motion.",
    accent: "ndvi",
  },
  {
    tier: "DIAGNOSTICS",
    name: "Robustness checks",
    sensor: "Confidence & validation",
    specs: [
      { k: "REF-PT", v: "sensitivity" },
      { k: "SPATIAL", v: "consistency" },
      { k: "STATS", v: "robust" },
    ],
    detail:
      "Sensitivity and consistency tests certify each signal is real ground movement, not a processing artefact — so figures hold up under scrutiny.",
    accent: "phase",
  },
];
