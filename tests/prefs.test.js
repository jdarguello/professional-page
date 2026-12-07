/* Which language a visitor sees first. The owner's first language leads;
   only the visitor's own choice (the switch, or ?lang= in a link) changes it. */
import { afterEach, describe, expect, it, vi } from "vitest";
import { initialLang } from "../src/lib/prefs.js";

function browser({ search = "", stored = null, languages = ["es-CO", "es"] } = {}) {
  vi.stubGlobal("window", {
    location: { search },
    localStorage: { getItem: () => stored },
  });
  vi.stubGlobal("navigator", { languages, language: languages[0] });
}

afterEach(() => vi.unstubAllGlobals());

describe("initialLang", () => {
  it("opens in the first language, whatever the browser prefers", () => {
    browser({ languages: ["es-CO", "es"] });
    expect(initialLang(["en", "es"])).toBe("en");
    expect(initialLang(["es", "en"])).toBe("es");
  });

  it("keeps the language the visitor switched to", () => {
    browser({ stored: "es" });
    expect(initialLang(["en", "es"])).toBe("es");
  });

  it("lets ?lang= in a shared link win over the stored choice", () => {
    browser({ search: "?lang=en", stored: "es" });
    expect(initialLang(["en", "es"])).toBe("en");
  });

  it("ignores a language the site does not offer", () => {
    browser({ search: "?lang=fr", stored: "de" });
    expect(initialLang(["en", "es"])).toBe("en");
  });

  it("falls back to the first language when storage is unavailable", () => {
    vi.stubGlobal("window", {
      location: { search: "" },
      get localStorage() {
        throw new Error("blocked");
      },
    });
    expect(initialLang(["en", "es"])).toBe("en");
  });
});
