/* Interface strings: every language carries the same keys, of the same kind. */
import { describe, expect, it } from "vitest";
import profile from "../content/profile.js";
import { UI, UI_LANGUAGES } from "../src/i18n/ui.js";

function shape(value, prefix = "") {
  return Object.entries(value).flatMap(([key, entry]) =>
    entry !== null && typeof entry === "object"
      ? shape(entry, `${prefix}${key}.`)
      : [`${prefix}${key}:${typeof entry}`],
  );
}

describe("interface strings", () => {
  const reference = shape(UI.en).sort();

  it.each(UI_LANGUAGES)("%s has the same keys as en", (lang) => {
    expect(shape(UI[lang]).sort()).toEqual(reference);
  });

  it("covers every language the profile is published in", () => {
    for (const lang of profile.site.languages) expect(UI_LANGUAGES).toContain(lang);
  });

  it("has no empty strings, and count functions return text", () => {
    for (const lang of UI_LANGUAGES) {
      const walk = (value, path) => {
        for (const [key, entry] of Object.entries(value)) {
          if (typeof entry === "string") expect(entry.trim(), `${lang}.${path}${key}`).not.toBe("");
          else if (typeof entry === "function") expect(entry(2), `${lang}.${path}${key}`).toMatch(/\S/);
          else walk(entry, `${path}${key}.`);
        }
      };
      walk(UI[lang], "");
    }
  });
});
