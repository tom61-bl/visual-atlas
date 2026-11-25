/**
 * Typography & Variable Font calculation utilities for Type Atlas.
 */

export interface VariableAxisSpec {
  tag: string;
  min: number;
  max: number;
  defaultValue: number;
}

export const STANDARD_AXES: Record<"wght" | "wdth" | "opsz" | "slnt", VariableAxisSpec> = {
  wght: { tag: "wght", min: 100, max: 900, defaultValue: 400 },
  wdth: { tag: "wdth", min: 75, max: 125, defaultValue: 100 },
  opsz: { tag: "opsz", min: 8, max: 144, defaultValue: 16 },
  slnt: { tag: "slnt", min: -15, max: 0, defaultValue: 0 },
};

/** Build a sanitized CSS `font-variation-settings` string. */
export function buildFontVariationSettings(
  axes: Record<string, number>,
  bounds: Record<string, VariableAxisSpec> = STANDARD_AXES
): string {
  const parts: string[] = [];
  for (const [tag, raw] of Object.entries(axes)) {
    if (!/^[a-zA-Z]{4}$/.test(tag)) continue;
    const spec = bounds[tag];
    const value = spec ? Math.min(spec.max, Math.max(spec.min, raw)) : raw;
    parts.push(`"${tag}" ${Number(value.toFixed(2))}`);
  }
  return parts.join(", ");
}

/** Evaluate whether a line length (in characters / CJK glyphs) is comfortable for reading. */
export function evaluateReadingMeasure(
  charsPerLine: number,
  script: "cjk" | "latin" = "cjk"
): { status: "tight" | "optimal" | "wide"; range: [number, number] } {
  const range: [number, number] = script === "cjk" ? [24, 38] : [45, 75];
  if (charsPerLine < range[0]) return { status: "tight", range };
  if (charsPerLine > range[1]) return { status: "wide", range };
  return { status: "optimal", range };
}
