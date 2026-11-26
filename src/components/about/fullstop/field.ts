/**
 * The dot field: one fixed set of dots and three ways of arranging it.
 * Pure functions, so the shapes can be tested and drawn without a canvas.
 * Positions are in units of the field's radius, centred on 0,0.
 */
export type Shape = "lattice" | "exposures" | "contours";
export type Dot = { x: number; y: number; r: number; a: number };
export type Frame = {
  /** Seconds. */
  time: number;
  /** Pointer in field units, or null when there isn't one. */
  pointer: { x: number; y: number } | null;
};

const SIDE = 9;
const RINGS = 27;
const PER_RING = 27;
const LEVELS = 15;
/** 9³ and 27 × 27 are the same number, which is why one set fits both. */
export const COUNT = SIDE ** 3;

const TAU = Math.PI * 2;
/** Repeatable pseudo-random value in 0–1, so server and client always agree. */
export const noise = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

/** Building: a cube of evenly spaced points, turned so its structure shows. */
function lattice(i: number, f: Frame): Dot {
  const step = 1.08 / (SIDE - 1);
  const x0 = (i % SIDE) * step - 0.54;
  const y0 = (Math.floor(i / SIDE) % SIDE) * step - 0.54;
  const z0 = Math.floor(i / (SIDE * SIDE)) * step - 0.54;
  const ry = 0.62 + f.time * 0.12 + (f.pointer ? f.pointer.x * 0.25 : 0);
  const rx = -0.5 + (f.pointer ? f.pointer.y * 0.15 : 0);
  const x1 = x0 * Math.cos(ry) + z0 * Math.sin(ry);
  const z1 = -x0 * Math.sin(ry) + z0 * Math.cos(ry);
  const y2 = y0 * Math.cos(rx) - z1 * Math.sin(rx);
  const z2 = y0 * Math.sin(rx) + z1 * Math.cos(rx);
  const p = 2.6 / (2.6 - z2);
  return { x: x1 * p, y: y2 * p, r: 0.0068 * p * p, a: 0.3 + 0.7 * ((z2 + 1) / 2) };
}

/**
 * Making: one ring photographed 27 times along a path. The spacing eases in
 * and out, which is how an animator makes a movement feel like one.
 */
function exposures(i: number, f: Frame): Dot {
  const ring = Math.floor(i / PER_RING);
  const spoke = i % PER_RING;
  const t = ring / (RINGS - 1);
  const eased = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
  const cx = -0.95 + eased * 1.9;
  const cy = 0.42 - Math.sin(eased * Math.PI) * 0.8;
  const size = 0.2 + 0.16 * Math.sin(eased * Math.PI);
  // The playhead: the pointer scrubs it, otherwise it travels on its own.
  const head = f.pointer ? Math.min(1, Math.max(0, (f.pointer.x + 1.05) / 2.1)) : (f.time * 0.16) % 1.25;
  const near = Math.max(0, 1 - Math.abs(t - head) * 9);
  const angle = (spoke / PER_RING) * TAU + eased * 1.4;
  const squash = 1 - 0.25 * Math.abs(Math.cos(eased * Math.PI));
  return {
    x: cx + Math.cos(angle) * size * (1 + near * 0.1),
    y: cy + Math.sin(angle) * size * squash * (1 + near * 0.1),
    r: 0.0055 + near * 0.0085,
    a: 0.22 + 0.2 * t + near * 0.6,
  };
}

/**
 * Exploring: contour lines of a place that isn't settled. The high point
 * wanders, or comes to wherever the visitor is, and the ground follows it.
 */
function contours(i: number, f: Frame): Dot {
  const ring = Math.floor(Math.sqrt(i / COUNT) * LEVELS);
  const first = Math.ceil((ring / LEVELS) ** 2 * COUNT);
  const next = Math.ceil(((ring + 1) / LEVELS) ** 2 * COUNT);
  const level = (ring + 0.35) / LEVELS;
  const angle = ((i - first) / Math.max(1, next - first)) * TAU + ring * 0.5;
  const peakX = f.pointer ? Math.max(-0.7, Math.min(0.7, f.pointer.x)) : Math.sin(f.time * 0.23) * 0.34;
  const peakY = f.pointer ? Math.max(-0.6, Math.min(0.6, f.pointer.y)) : Math.cos(f.time * 0.19) * 0.22;
  const wobble =
    1 +
    0.2 * Math.sin(angle * 2 + f.time * 0.3 + level * 2.2) +
    0.13 * Math.sin(angle * 3 - f.time * 0.22 + level * 4) +
    0.06 * Math.sin(angle * 5 + f.time * 0.4);
  const reach = level * 1.06 * wobble;
  // Inner lines move with the peak, outer ones barely do.
  const pull = (1 - level) ** 1.3;
  return {
    x: Math.cos(angle) * reach * 1.12 + peakX * pull,
    y: Math.sin(angle) * reach * 0.86 + peakY * pull,
    r: 0.0042 + 0.0095 * (1 - level) ** 2,
    a: 0.28 + 0.72 * (1 - level),
  };
}

const SHAPES = { lattice, exposures, contours };

export const dotAt = (shape: Shape, i: number, frame: Frame): Dot => SHAPES[shape](i, frame);
