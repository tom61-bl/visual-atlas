/**
 * G2 Superellipse (Squircle) & Architectural Corner Geometry for Brand Anatomy.
 * Pure TypeScript, zero runtime dependencies.
 *
 * Standard CSS `border-radius` joins a straight line (κ = 0) directly to a circular arc
 * (κ = 1/R), producing a G1 curvature jump visible as an optical highlight break.
 * A Lamé superellipse corner (|u/R|^n + |v/R|^n = 1, n > 2) achieves κ(0) = 0 at both
 * straight-edge transitions — true G2 curvature continuity.
 */

export interface RoundedRectOptions {
  width: number;
  height: number;
  radius: number;
  x?: number;
  y?: number;
}

export interface SquircleOptions extends RoundedRectOptions {
  /**
   * Superellipse Lamé exponent n (>= 2).
   * n = 2 produces a standard G1 circular arc; n = 4..5 produces G2 continuous curvature.
   * @default 4
   */
  exponent?: number;
  /**
   * Number of line/curve segments sampled per 90-degree corner quadrant.
   * @default 24
   */
  samplesPerCorner?: number;
}

export interface CornerSamplePoint {
  /** Normalized quadrant X offset from corner inner center (0..radius) */
  u: number;
  /** Normalized quadrant Y offset from corner inner center (0..radius) */
  v: number;
  /** Exact analytical curvature κ (1/px) at this sample */
  curvature: number;
}

export interface CornerDeviationMetrics {
  /** Clamped effective radius (px) */
  radius: number;
  /** Clamped superellipse exponent n */
  exponent: number;
  /** Geometric continuity class at straight-edge join */
  continuity: "G1" | "G2";
  /** Curvature κ immediately inside the corner transition (1/px) */
  entryCurvature: number;
  /** Peak curvature κ at the 45-degree corner apex (1/px) */
  peakCurvature: number;
  /** Radial expansion at 45° diagonal compared to a standard circle of the same radius (px) */
  diagonalApexDeltaPx: number;
}

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
const fmt = (v: number) => Number(v.toFixed(3));

/**
 * Exact analytical curvature κ(t) of the Lamé curve u(t) = r·cos^(2/n)(t), v(t) = r·sin^(2/n)(t)
 * for t ∈ [0, π/2] and n >= 2.
 */
export function computeSuperellipseCurvature(radius: number, exponent: number, thetaRad: number): number {
  if (radius <= 0) return Infinity;
  const n = clamp(exponent, 2, 16);
  if (Math.abs(n - 2) < 1e-6) {
    return Number((1 / radius).toFixed(6));
  }
  const p = 2 / n;
  const t = clamp(thetaRad, 0, Math.PI / 2);
  const s = Math.sin(t);
  const c = Math.cos(t);
  const cs = c * s;
  if (cs <= 1e-9) return 0;

  const numerator = (2 - p) * Math.pow(cs, 2 - 2 * p);
  const denominator = radius * p * Math.pow(Math.pow(s, 4 - 2 * p) + Math.pow(c, 4 - 2 * p), 1.5);
  return Number((numerator / denominator).toFixed(6));
}

/**
 * Sample a single first-quadrant superellipse corner (theta: 0 -> π/2) with exact curvature values.
 */
export function sampleSquircleCorner(
  radius: number,
  exponent = 4,
  samples = 24
): CornerSamplePoint[] {
  const r = Math.max(0, radius);
  const n = clamp(exponent, 2, 16);
  const count = Math.round(clamp(samples, 4, 96));
  const p = 2 / n;
  const points: CornerSamplePoint[] = [];

  for (let i = 0; i <= count; i++) {
    const theta = (i / count) * (Math.PI / 2);
    const u = r === 0 ? 0 : r * Math.pow(Math.sin(theta), p);
    const v = r === 0 ? 0 : r * Math.pow(Math.cos(theta), p);
    points.push({
      u: fmt(u),
      v: fmt(v),
      curvature: r === 0 ? 0 : computeSuperellipseCurvature(r, n, theta),
    });
  }
  return points;
}

/**
 * Build a standard G1 circular-arc rounded rectangle SVG path (`d` attribute)
 * on the exact same coordinate frame as `buildSquirclePath`.
 */
export function buildRoundedRectPath({
  width,
  height,
  radius,
  x = 0,
  y = 0,
}: RoundedRectOptions): string {
  const w = Math.max(0, width);
  const h = Math.max(0, height);
  const r = clamp(radius, 0, Math.min(w, h) / 2);

  if (r === 0) {
    return `M ${fmt(x)} ${fmt(y)} L ${fmt(x + w)} ${fmt(y)} L ${fmt(x + w)} ${fmt(y + h)} L ${fmt(x)} ${fmt(y + h)} Z`;
  }

  return [
    `M ${fmt(x + r)} ${fmt(y)}`,
    `L ${fmt(x + w - r)} ${fmt(y)}`,
    `A ${fmt(r)} ${fmt(r)} 0 0 1 ${fmt(x + w)} ${fmt(y + r)}`,
    `L ${fmt(x + w)} ${fmt(y + h - r)}`,
    `A ${fmt(r)} ${fmt(r)} 0 0 1 ${fmt(x + w - r)} ${fmt(y + h)}`,
    `L ${fmt(x + r)} ${fmt(y + h)}`,
    `A ${fmt(r)} ${fmt(r)} 0 0 1 ${fmt(x)} ${fmt(y + h - r)}`,
    `L ${fmt(x)} ${fmt(y + r)}`,
    `A ${fmt(r)} ${fmt(r)} 0 0 1 ${fmt(x + r)} ${fmt(y)}`,
    "Z",
  ].join(" ");
}

/**
 * Build a closed G2 superellipse / squircle SVG `<path d="...">` string.
 * When `exponent > 2`, curvature κ smoothly tapers to 0 at every straight-edge tangent join.
 */
export function buildSquirclePath({
  width,
  height,
  radius,
  exponent = 4,
  samplesPerCorner = 24,
  x = 0,
  y = 0,
}: SquircleOptions): string {
  const w = Math.max(0, width);
  const h = Math.max(0, height);
  const r = clamp(radius, 0, Math.min(w, h) / 2);

  if (r === 0) {
    return buildRoundedRectPath({ width: w, height: h, radius: 0, x, y });
  }

  const quadrant = sampleSquircleCorner(r, exponent, samplesPerCorner);
  const cmds: string[] = [`M ${fmt(x + r)} ${fmt(y)}`];

  // Top straight edge -> Top-Right corner (cx = x + w - r, cy = y + r)
  cmds.push(`L ${fmt(x + w - r)} ${fmt(y)}`);
  for (let i = 1; i < quadrant.length; i++) {
    const pt = quadrant[i];
    cmds.push(`L ${fmt(x + w - r + pt.u)} ${fmt(y + r - pt.v)}`);
  }

  // Right straight edge -> Bottom-Right corner (cx = x + w - r, cy = y + h - r)
  cmds.push(`L ${fmt(x + w)} ${fmt(y + h - r)}`);
  for (let i = 1; i < quadrant.length; i++) {
    const pt = quadrant[i];
    cmds.push(`L ${fmt(x + w - r + pt.v)} ${fmt(y + h - r + pt.u)}`);
  }

  // Bottom straight edge -> Bottom-Left corner (cx = x + r, cy = y + h - r)
  cmds.push(`L ${fmt(x + r)} ${fmt(y + h)}`);
  for (let i = 1; i < quadrant.length; i++) {
    const pt = quadrant[i];
    cmds.push(`L ${fmt(x + r - pt.u)} ${fmt(y + h - r + pt.v)}`);
  }

  // Left straight edge -> Top-Left corner (cx = x + r, cy = y + r)
  cmds.push(`L ${fmt(x)} ${fmt(y + r)}`);
  for (let i = 1; i < quadrant.length; i++) {
    const pt = quadrant[i];
    cmds.push(`L ${fmt(x + r - pt.v)} ${fmt(y + r - pt.u)}`);
  }

  cmds.push("Z");
  return cmds.join(" ");
}

/**
 * Quantify geometric differences between a G2 superellipse corner and a G1 circular corner.
 */
export function measureCornerDeviation(radius: number, exponent = 4): CornerDeviationMetrics {
  const r = Math.max(0, radius);
  const n = clamp(exponent, 2, 16);
  const isCircle = Math.abs(n - 2) < 1e-6;
  const circleDiag = r; // radial distance from inner center to 45° arc point
  const squircleDiag = r * Math.SQRT2 * Math.pow(2, -1 / n);

  return {
    radius: fmt(r),
    exponent: fmt(n),
    continuity: isCircle ? "G1" : "G2",
    entryCurvature: r === 0 ? 0 : computeSuperellipseCurvature(r, n, 0),
    peakCurvature: r === 0 ? 0 : computeSuperellipseCurvature(r, n, Math.PI / 4),
    diagonalApexDeltaPx: fmt(squircleDiag - circleDiag),
  };
}
