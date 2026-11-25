import { describe, expect, it } from "vitest";
import {
  apcaContrast,
  buildFontVariationSettings,
  computeLightingRatio,
  computeSphereShading,
  deltaE76,
  evaluateContrast,
  evaluateReadingMeasure,
  hexToLab,
  hexToOklch,
  hexToRgb,
  hslToHex,
  kelvinToHex,
  pickReadableText,
  rgbToHex,
  rgbToHsl,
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

  it("computes Kelvin color temperature, lighting ratios, and sphere shading", () => {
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
  });
});
