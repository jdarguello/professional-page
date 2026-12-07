/* The palette is derived from one hue. These tests read the tokens straight
   from tokens.css and prove text stays legible — for the hue the profile
   sets, and for every other hue, so changing site.theme.hue is always safe. */
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import profile from "../content/profile.js";
import { contrast, DEFAULT_HUE, oklchToLinearRgb } from "../src/lib/color.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const css = readFileSync(resolve(root, "src/styles/tokens.css"), "utf8");

function tokens(theme) {
  const block = css.slice(css.indexOf(`[data-theme="${theme}"]`)).split("}")[0];
  const found = {};
  for (const [, name, l, c] of block.matchAll(/--([\w-]+):\s*oklch\(([\d.]+) ([\d.]+) var\(--hue\)\);/g)) {
    found[name] = [Number(l), Number(c)];
  }
  return found;
}

/* [text, background, minimum WCAG contrast] */
const PAIRS = [
  ["ink", "bg", 12],
  ["ink-2", "bg", 7], ["ink-2", "bg-2", 7], ["ink-2", "surface", 7],
  ["ink-3", "bg", 4.5], ["ink-3", "bg-2", 4.5], ["ink-3", "surface", 4.5],
  ["accent", "bg", 4.5], ["accent", "bg-2", 4.5], ["accent", "surface", 4.5],
  ["accent-ink", "accent", 4.5],
];

function failures(theme, hue) {
  const t = tokens(theme);
  const failed = [];
  for (const [text, background, minimum] of PAIRS) {
    // Browsers differ on out-of-gamut colours (clip vs. reduce chroma): check both.
    for (const mode of ["clip", "fit"]) {
      const ratio = contrast(
        oklchToLinearRgb(...t[text], hue, mode),
        oklchToLinearRgb(...t[background], hue, mode),
      );
      if (ratio < minimum) failed.push(`${theme} hue ${hue}: --${text} on --${background} = ${ratio.toFixed(2)} (< ${minimum})`);
    }
  }
  return failed;
}

describe("theme tokens", () => {
  it.each(["light", "dark"])("%s theme defines every token the checks need", (theme) => {
    const names = Object.keys(tokens(theme));
    for (const name of new Set(PAIRS.flatMap(([text, background]) => [text, background]))) {
      expect(names).toContain(name);
    }
  });

  it("tokens.css and the build agree on the default hue", () => {
    expect(Number(/--hue:\s*([\d.]+);/.exec(css)?.[1])).toBe(DEFAULT_HUE);
  });

  it.each(["light", "dark"])("%s theme is legible with the profile's hue", (theme) => {
    expect(failures(theme, profile.site.theme?.hue ?? DEFAULT_HUE)).toEqual([]);
  });

  it.each(["light", "dark"])("%s theme is legible at every hue", (theme) => {
    const failed = [];
    for (let hue = 0; hue < 360; hue += 5) failed.push(...failures(theme, hue));
    expect(failed).toEqual([]);
  });

  it("keeps secondary text quieter than primary text", () => {
    for (const theme of ["light", "dark"]) {
      const t = tokens(theme);
      const on = (name) => contrast(oklchToLinearRgb(...t[name], DEFAULT_HUE), oklchToLinearRgb(...t.bg, DEFAULT_HUE));
      expect(on("ink")).toBeGreaterThan(on("ink-2"));
      expect(on("ink-2")).toBeGreaterThan(on("ink-3"));
    }
  });
});
