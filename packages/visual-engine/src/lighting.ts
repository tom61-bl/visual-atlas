/**
 * Lighting & Shading math for Light & Shadow Atlas:
 * - Kelvin color temperature -> sRGB hex (Tanner Helland approximation)
 * - Key-to-Fill lighting ratio & contrast stop calculation
 * - Lambertian diffuse + Blinn-Phong specular intensity on a sphere
 */

import { rgbToHex } from "./color";

export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export function normalize(v: Vec3): Vec3 {
  const len = Math.hypot(v.x, v.y, v.z) || 1;
  return { x: v.x / len, y: v.y / len, z: v.z / len };
}

export function dot(a: Vec3, b: Vec3): number {
  return a.x * b.x + a.y * b.y + a.z * b.z;
}

/** Convert correlated color temperature (1000K..15000K) to approximate sRGB hex. */
export function kelvinToHex(kelvin: number): string {
  const temp = Math.min(15000, Math.max(1000, kelvin)) / 100;
  let r: number;
  let g: number;
  let b: number;

  if (temp <= 66) {
    r = 255;
    g = 99.4708025861 * Math.log(temp) - 161.1195681661;
    b = temp <= 19 ? 0 : 138.5177312231 * Math.log(temp - 10) - 305.0447927307;
  } else {
    r = 329.698727446 * Math.pow(temp - 60, -0.1332047592);
    g = 288.1221695283 * Math.pow(temp - 60, -0.0755148492);
    b = 255;
  }

  return rgbToHex({ r, g, b });
}

/**
 * Compute Key:Fill lighting ratio and photographic stops difference.
 * Example: key=100, fill=25 => ratio="5:1" (Key+Fill : Fill), stops=2.32
 */
export function computeLightingRatio(keyIntensity: number, fillIntensity: number): {
  ratioValue: number;
  label: string;
  stops: number;
  mood: "high-key" | "balanced" | "dramatic" | "chiaroscuro";
} {
  const fill = Math.max(0.01, fillIntensity);
  const key = Math.max(0, keyIntensity);
  const ratioValue = Number(((key + fill) / fill).toFixed(2));
  const stops = Number(Math.log2(ratioValue).toFixed(2));
  const mood =
    ratioValue < 2
      ? "high-key"
      : ratioValue < 4
        ? "balanced"
        : ratioValue < 8
          ? "dramatic"
          : "chiaroscuro";

  return {
    ratioValue,
    label: `${ratioValue.toFixed(1)}:1`,
    stops,
    mood,
  };
}

/** Compute Lambertian diffuse + Blinn-Phong specular shading (0..1) for a surface normal. */
export function computeSphereShading(
  normal: Vec3,
  lightDir: Vec3,
  viewDir: Vec3 = { x: 0, y: 0, z: 1 },
  shininess = 32
): { diffuse: number; specular: number; terminator: boolean } {
  const n = normalize(normal);
  const l = normalize(lightDir);
  const v = normalize(viewDir);

  const ndotl = dot(n, l);
  const diffuse = Math.max(0, ndotl);
  const halfVec = normalize({ x: l.x + v.x, y: l.y + v.y, z: l.z + v.z });
  const specular = diffuse > 0 ? Math.pow(Math.max(0, dot(n, halfVec)), shininess) : 0;

  return {
    diffuse: Number(diffuse.toFixed(4)),
    specular: Number(specular.toFixed(4)),
    terminator: Math.abs(ndotl) < 0.08,
  };
}

/**
 * Compute inverse-square law illuminance falloff (E ∝ 1 / d²) relative to a reference distance.
 */
export function computeInverseSquareFalloff(
  distanceMeters: number,
  referenceDistanceMeters = 1
): {
  relativeIntensity: number;
  percentOfReference: number;
  stopsDelta: number;
} {
  const d = Math.max(0.1, distanceMeters);
  const d0 = Math.max(0.1, referenceDistanceMeters);
  const raw = Math.pow(d0 / d, 2);
  return {
    relativeIntensity: Number(raw.toFixed(4)),
    percentOfReference: Number((raw * 100).toFixed(1)),
    stopsDelta: Number(Math.log2(raw).toFixed(2)),
  };
}
