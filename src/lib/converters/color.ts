export interface Rgb { r: number; g: number; b: number; a: number }
export interface Hsl { h: number; s: number; l: number; a: number }

export function parseColor(input: string): Rgb {
  const s = input.trim();
  if (s.startsWith("#")) return hexToRgb(s);
  const rgb = s.match(/^rgba?\(([^)]+)\)$/i);
  if (rgb) {
    const parts = rgb[1].split(/[,/\s]+/).filter(Boolean).map(Number);
    return { r: parts[0], g: parts[1], b: parts[2], a: parts[3] ?? 1 };
  }
  const hsl = s.match(/^hsla?\(([^)]+)\)$/i);
  if (hsl) {
    const parts = hsl[1].split(/[,/\s]+/).filter(Boolean);
    const h = parseFloat(parts[0]);
    const sat = parseFloat(parts[1]) / 100;
    const l = parseFloat(parts[2]) / 100;
    const a = parts[3] ? parseFloat(parts[3]) : 1;
    return hslToRgb({ h, s: sat, l, a });
  }
  throw new Error("Unrecognized color format. Try #hex, rgb(), or hsl().");
}

export function hexToRgb(hex: string): Rgb {
  let h = hex.replace("#", "");
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  if (h.length === 4) h = h.split("").map((c) => c + c).join("");
  if (h.length !== 6 && h.length !== 8) throw new Error("Invalid hex color");
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  const a = h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1;
  return { r, g, b, a };
}

export function rgbToHex({ r, g, b, a }: Rgb): string {
  const to = (n: number) => Math.round(Math.max(0, Math.min(255, n))).toString(16).padStart(2, "0");
  const base = `#${to(r)}${to(g)}${to(b)}`;
  return a < 1 ? base + Math.round(a * 255).toString(16).padStart(2, "0") : base;
}

export function rgbToHsl({ r, g, b, a }: Rgb): Hsl {
  const R = r / 255, G = g / 255, B = b / 255;
  const max = Math.max(R, G, B), min = Math.min(R, G, B);
  const l = (max + min) / 2;
  let h = 0, s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case R: h = ((G - B) / d + (G < B ? 6 : 0)); break;
      case G: h = ((B - R) / d + 2); break;
      case B: h = ((R - G) / d + 4); break;
    }
    h *= 60;
  }
  return { h, s, l, a };
}

export function hslToRgb({ h, s, l, a }: Hsl): Rgb {
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const hp = h / 60;
  const x = c * (1 - Math.abs((hp % 2) - 1));
  let r1 = 0, g1 = 0, b1 = 0;
  if (hp >= 0 && hp < 1) [r1, g1, b1] = [c, x, 0];
  else if (hp < 2) [r1, g1, b1] = [x, c, 0];
  else if (hp < 3) [r1, g1, b1] = [0, c, x];
  else if (hp < 4) [r1, g1, b1] = [0, x, c];
  else if (hp < 5) [r1, g1, b1] = [x, 0, c];
  else [r1, g1, b1] = [c, 0, x];
  const m = l - c / 2;
  return { r: (r1 + m) * 255, g: (g1 + m) * 255, b: (b1 + m) * 255, a };
}

// sRGB → linear
function srgbToLin(c: number) {
  const x = c / 255;
  return x <= 0.04045 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
}

// Linear sRGB → OKLab (Björn Ottosson)
export function rgbToOklab({ r, g, b }: Rgb): { L: number; a: number; b: number } {
  const R = srgbToLin(r), G = srgbToLin(g), B = srgbToLin(b);
  const l = 0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B;
  const m = 0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B;
  const s = 0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B;
  const l_ = Math.cbrt(l), m_ = Math.cbrt(m), s_ = Math.cbrt(s);
  return {
    L: 0.2104542553 * l_ + 0.793617785 * m_ - 0.0040720468 * s_,
    a: 1.9779984951 * l_ - 2.428592205 * m_ + 0.4505937099 * s_,
    b: 0.0259040371 * l_ + 0.7827717662 * m_ - 0.808675766 * s_,
  };
}

export function rgbToOklch(rgb: Rgb): { L: number; C: number; h: number } {
  const { L, a, b } = rgbToOklab(rgb);
  const C = Math.sqrt(a * a + b * b);
  let h = (Math.atan2(b, a) * 180) / Math.PI;
  if (h < 0) h += 360;
  return { L, C, h };
}

export function formatAll(rgb: Rgb) {
  const hsl = rgbToHsl(rgb);
  const oklab = rgbToOklab(rgb);
  const oklch = rgbToOklch(rgb);
  const r = Math.round(rgb.r), g = Math.round(rgb.g), b = Math.round(rgb.b);
  return {
    hex: rgbToHex(rgb),
    rgb: rgb.a < 1 ? `rgb(${r} ${g} ${b} / ${rgb.a.toFixed(2)})` : `rgb(${r} ${g} ${b})`,
    hsl: `hsl(${hsl.h.toFixed(1)} ${(hsl.s * 100).toFixed(1)}% ${(hsl.l * 100).toFixed(1)}%)`,
    oklch: `oklch(${(oklch.L * 100).toFixed(2)}% ${oklch.C.toFixed(4)} ${oklch.h.toFixed(2)})`,
    oklab: `oklab(${(oklab.L * 100).toFixed(2)}% ${oklab.a.toFixed(4)} ${oklab.b.toFixed(4)})`,
  };
}