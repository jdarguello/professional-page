/* OKLCH → sRGB conversion and WCAG contrast.
   Used by the theme tests (to prove the palette stays legible for the hue set
   in content/profile.js) and by the build (to paint the favicon). */

/** Accent hue when a profile does not set site.theme.hue (a green).
    `--hue` in tokens.css carries the same number; a test keeps them equal. */
export const DEFAULT_HUE = 155;

const clamp01 = (v) => Math.min(1, Math.max(0, v));

/** OKLCH → linear sRGB, unclamped. */
function oklchToLinear(l, c, h) {
  const hr = (h * Math.PI) / 180;
  const a = c * Math.cos(hr);
  const b = c * Math.sin(hr);
  const L = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const M = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const S = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * L - 3.3077115913 * M + 0.2309699292 * S,
    -1.2684380046 * L + 2.6097574011 * M - 0.3413193965 * S,
    -0.0041960863 * L - 0.7034186147 * M + 1.707614701 * S,
  ];
}

const inGamut = (rgb) => rgb.every((v) => v >= -1e-4 && v <= 1 + 1e-4);

/** Largest chroma (≤ c) that sRGB can show at this lightness and hue. */
export function fitChroma(l, c, h) {
  if (inGamut(oklchToLinear(l, c, h))) return c;
  let lo = 0;
  let hi = c;
  for (let i = 0; i < 24; i += 1) {
    const mid = (lo + hi) / 2;
    if (inGamut(oklchToLinear(l, mid, h))) lo = mid;
    else hi = mid;
  }
  return lo;
}

/** Linear sRGB for an OKLCH colour.
    mode "clip" clamps each channel; mode "fit" lowers chroma until it fits.
    Browsers differ on which they do, so the tests check both. */
export function oklchToLinearRgb(l, c, h, mode = "clip") {
  const chroma = mode === "fit" ? fitChroma(l, c, h) : c;
  return oklchToLinear(l, chroma, h).map(clamp01);
}

export function oklchToHex(l, c, h, mode = "fit") {
  const encode = (v) => (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055);
  return `#${oklchToLinearRgb(l, c, h, mode)
    .map((v) => Math.round(clamp01(encode(v)) * 255).toString(16).padStart(2, "0"))
    .join("")}`;
}

export const luminance = ([r, g, b]) => 0.2126 * r + 0.7152 * g + 0.0722 * b;

/** WCAG 2 contrast ratio between two linear-sRGB colours. */
export function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** Composite a translucent colour over an opaque one (all linear sRGB). */
export const mix = (top, bottom, alpha) => top.map((v, i) => v * alpha + bottom[i] * (1 - alpha));
