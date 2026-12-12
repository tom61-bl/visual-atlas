import { describe, expect, it } from "vitest";
import {
  apcaContrast,
  buildFontVariationSettings,
  buildRoundedRectPath,
  buildSquirclePath,
  computeInverseSquareFalloff,
  computeLightingRatio,
  computeSphereShading,
  computeSuperellipseCurvature,
  deltaE76,
  evaluateContrast,
  evaluateReadingMeasure,
  hexToLab,
  hexToOklch,
  hexToRgb,
  hslToHex,
  kelvinToHex,
  measureCornerDeviation,
  oklchToHex,
  pickReadableText,
  rgbToHex,
  rgbToHsl,
  sampleSquircleCorner,
  wcagContrastRatio,
} from "../index";

describe("@visual-atlas/visual-engine", () => {
  it("converts between Hex, RGB, HSL, CIELAB, and OKLCH accurately", () => {
    expect(hexToRgb("#284B9B")).toEqual({ r: 40, g: 75, b: 155 });
    expect(rgbToHex({ r: 40, g: 75, b: 155 })).toBe("#284B9B");
    expect(hslToHex(0, 100, 50)).toBe("#FF0000");

    const hsl = rgbToHsl({ r: 40, g: 75, b: 155 });
    expect(hsl.h).toBeCloseTo(221.7, 0);

    const labWhite = hexToLab("#FFFFFF");
    expect(labWhite.L).toBeCloseTo(100, 1);

    const oklchWhite = hexToOklch("#FFFFFF");
    expect(oklchWhite.l).toBeCloseTo(1, 2);
    expect(oklchWhite.c).toBeCloseTo(0, 2);

    expect(deltaE76("#FFFFFF", "#000000")).toBeGreaterThan(99);
  });

  it("equalizes perceptual lightness across hues via oklchToHex", () => {
    const targetL = 0.64;
    const hues = [28, 85, 145, 220, 295];
    for (const h of hues) {
      const hex = oklchToHex(targetL, 0.14, h);
      const parsed = hexToOklch(hex);
      expect(parsed.l).toBeCloseTo(targetL, 1);
    }

    expect(oklchToHex(0, 0.1, 120)).toBe("#000000");
    expect(oklchToHex(1, 0.1, 120)).toBe("#FFFFFF");
  });

  it("evaluates WCAG 2.2 and APCA contrast correctly", () => {
    expect(wcagContrastRatio("#000000", "#FFFFFF")).toBe(21);
    const report = evaluateContrast("#20211E", "#F2EEE2");
    expect(report.passesAAA).toBe(true);
    expect(report.level).toBe("AAA");
    expect(Math.abs(report.apcaLc)).toBeGreaterThan(80);

    expect(apcaContrast("#FFFFFF", "#000000")).toBeLessThan(-90);
    expect(pickReadableText("#20211E")).toBe("#F7F3E8");
    expect(pickReadableText("#F2EEE2")).toBe("#20211E");
  });

  it("clamps variable font axes and evaluates reading measure", () => {
    const css = buildFontVariationSettings({ wght: 1200, opsz: 18, bad: 10 });
    expect(css).toBe('"wght" 900, "opsz" 18');

    expect(evaluateReadingMeasure(30, "cjk").status).toBe("optimal");
    expect(evaluateReadingMeasure(15, "cjk").status).toBe("tight");
    expect(evaluateReadingMeasure(85, "latin").status).toBe("wide");
  });

  it("computes Kelvin color temperature, lighting ratios, sphere shading, and inverse-square falloff", () => {
    const warm = hexToRgb(kelvinToHex(2700));
    const cool = hexToRgb(kelvinToHex(9000));
    expect(warm.r).toBeGreaterThan(warm.b);
    expect(cool.b).toBeGreaterThanOrEqual(cool.r);

    const ratio = computeLightingRatio(100, 25);
    expect(ratio.ratioValue).toBe(5);
    expect(ratio.mood).toBe("dramatic");

    const lit = computeSphereShading({ x: 0, y: 0, z: 1 }, { x: 0, y: 0, z: 1 });
    expect(lit.diffuse).toBe(1);
    expect(lit.specular).toBe(1);
    expect(lit.terminator).toBe(false);

    const at2m = computeInverseSquareFalloff(2, 1);
    expect(at2m.relativeIntensity).toBe(0.25);
    expect(at2m.percentOfReference).toBe(25);
    expect(at2m.stopsDelta).toBe(-2);
  });

  it("generates G2 continuous superellipse / squircle SVG paths and curvature metrics", () => {
    const squirclePath = buildSquirclePath({ width: 200, height: 120, radius: 36, exponent: 4, samplesPerCorner: 20 });
    expect(squirclePath.startsWith("M 36 0 L 164 0")).toBe(true);
    expect(squirclePath.endsWith("Z")).toBe(true);

    const roundedPath = buildRoundedRectPath({ width: 200, height: 120, radius: 36 });
    expect(roundedPath).toContain("A 36 36 0 0 1 200 36");
    expect(roundedPath.endsWith("Z")).toBe(true);

    // G1 circular arc has constant curvature 1/R immediately at tangent entry
    const circleMetrics = measureCornerDeviation(40, 2);
    expect(circleMetrics.continuity).toBe("G1");
    expect(circleMetrics.entryCurvature).toBeCloseTo(1 / 40, 5);
    expect(circleMetrics.diagonalApexDeltaPx).toBeCloseTo(0, 3);

    // G2 superellipse (n = 4) has zero curvature at straight-edge join and expands at 45° apex
    const g2Metrics = measureCornerDeviation(40, 4);
    expect(g2Metrics.continuity).toBe("G2");
    expect(g2Metrics.entryCurvature).toBe(0);
    expect(g2Metrics.peakCurvature).toBeCloseTo((3 * Math.pow(2, -0.25)) / 40, 4);
    expect(g2Metrics.diagonalApexDeltaPx).toBeGreaterThan(7.5);

    // Sampled quadrant joins straight edges cleanly at (0, R) and (R, 0) with κ = 0
    const samples = sampleSquircleCorner(40, 4.5, 16);
    expect(samples).toHaveLength(17);
    expect(samples[0]).toEqual({ u: 0, v: 40, curvature: 0 });
    expect(samples[16]).toEqual({ u: 40, v: 0, curvature: 0 });
    expect(computeSuperellipseCurvature(40, 4.5, Math.PI / 4)).toBeGreaterThan(1 / 40);

    // Radius oversized beyond half dimension clamps safely to pill/capsule bounds
    const clamped = buildSquirclePath({ width: 100, height: 60, radius: 999, exponent: 4 });
    expect(clamped.startsWith("M 30 0 L 70 0")).toBe(true);
  });
});
