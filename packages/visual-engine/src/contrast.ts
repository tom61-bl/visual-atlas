/**
 * Accessibility contrast calculations:
 * - WCAG 2.2 relative luminance & contrast ratio (AA / AAA)
 * - APCA (Accessible Perceptual Contrast Algorithm) Lc approximation
 */

import { hexToRgb, srgbToLinear } from "./color";

export type WcagLevel = "AAA" | "AA" | "AA-Large" | "Fail";

export interface ContrastReport {
  ratio: number;
  level: WcagLevel;
  passesAA: boolean;
  passesAALarge: boolean;
  passesAAA: boolean;
  /** Signed APCA Lc value (approx -108..+106); magnitude >= 60 suits body text. */
  apcaLc: number;
}

/** W3C WCAG 2.2 relative luminance (0..1). */
export function relativeLuminance(hex: string): number {
  const { r, g, b } = hexToRgb(hex);
  return 0.2126 * srgbToLinear(r) + 0.7152 * srgbToLinear(g) + 0.0722 * srgbToLinear(b);
}

/** WCAG 2.2 contrast ratio (1..21). */
export function wcagContrastRatio(hexA: string, hexB: string): number {
  const [hi, lo] = [relativeLuminance(hexA), relativeLuminance(hexB)].sort((a, b) => b - a);
  return Number(((hi + 0.05) / (lo + 0.05)).toFixed(2));
}

/**
 * APCA 0.0.98G-4g perceptual lightness contrast (Lc).
 * Positive = dark text on light background; negative = light text on dark background.
 */
export function apcaContrast(textHex: string, bgHex: string): number {
  const toY = (hex: string) => {
    const { r, g, b } = hexToRgb(hex);
    const y =
      0.2126729 * Math.pow(r / 255, 2.4) +
      0.7151522 * Math.pow(g / 255, 2.4) +
      0.072175 * Math.pow(b / 255, 2.4);
    return y > 0.022 ? y : y + Math.pow(0.022 - y, 1.414);
  };

  const txtY = toY(textHex);
  const bgY = toY(bgHex);
  if (Math.abs(bgY - txtY) < 0.0005) return 0;

  let sapc = 0;
  if (bgY > txtY) {
    sapc = (Math.pow(bgY, 0.56) - Math.pow(txtY, 0.57)) * 1.14;
    return sapc < 0.1 ? 0 : Number(((sapc - 0.027) * 100).toFixed(1));
  } else {
    sapc = (Math.pow(bgY, 0.65) - Math.pow(txtY, 0.62)) * 1.14;
    return sapc > -0.1 ? 0 : Number(((sapc + 0.027) * 100).toFixed(1));
  }
}

export function evaluateContrast(foregroundHex: string, backgroundHex: string): ContrastReport {
  const ratio = wcagContrastRatio(foregroundHex, backgroundHex);
  const apcaLc = apcaContrast(foregroundHex, backgroundHex);
  const passesAAA = ratio >= 7;
  const passesAA = ratio >= 4.5;
  const passesAALarge = ratio >= 3;
  const level: WcagLevel = passesAAA ? "AAA" : passesAA ? "AA" : passesAALarge ? "AA-Large" : "Fail";

  return {
    ratio,
    level,
    passesAA,
    passesAALarge,
    passesAAA,
    apcaLc,
  };
}

/** Pick the higher-contrast ink color (dark or light) on a given background. */
export function pickReadableText(
  backgroundHex: string,
  darkInk = "#20211E",
  lightInk = "#F7F3E8"
): string {
  return wcagContrastRatio(darkInk, backgroundHex) >= wcagContrastRatio(lightInk, backgroundHex)
    ? darkInk
    : lightInk;
}
