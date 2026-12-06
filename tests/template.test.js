/* What keeps this a template: the code knows nothing about the person.
   Swap content/profile.js for anyone else's and nothing under src/ should
   need to change. */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import profile from "../content/profile.js";
import { FIELDS } from "../src/lib/schema.js";
import { SECTION_TYPES } from "../src/lib/screens.js";
import withFiles from "./fixtures/with-files.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

function files(dir, pattern) {
  return readdirSync(join(root, dir)).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(join(root, path)).isDirectory()) return files(path, pattern);
    return pattern.test(name) ? [path] : [];
  });
}

const read = (path) => readFileSync(join(root, path), "utf8");
const code = [...files("src", /\.(?:jsx?|css)$/), "index.html", "vite.config.js"];

describe("template stays generic", () => {
  it("no source file names the owner", () => {
    const personal = [
      profile.identity.name.given,
      profile.identity.name.family,
      profile.links?.email,
    ].filter(Boolean);
    for (const path of code) {
      const text = read(path);
      for (const value of personal) {
        const escaped = value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const wholeWord = new RegExp(`(?<![\\p{L}\\p{N}])${escaped}(?![\\p{L}\\p{N}])`, "u");
        expect(wholeWord.test(text), `${path} contains "${value}"`).toBe(false);
      }
    }
  });

  it("no source file special-cases a section by its id", () => {
    // Ids that are also type names ("projects") legitimately appear as types.
    const ids = (profile.sections ?? [])
      .map((section) => section.id)
      .filter((id) => !SECTION_TYPES.includes(id));
    for (const path of files("src", /\.jsx?$/)) {
      const text = read(path);
      for (const id of ids) {
        expect(new RegExp(`["'\`]${id}["'\`]`).test(text), `${path} mentions section id "${id}"`).toBe(false);
      }
    }
  });

  it("components take colours from tokens, never literals", () => {
    const css = read("src/styles/app.css")
      .replace(/\.logo\.has-image \{[^}]*\}/, "") // white plate behind supplied logos
      .replace(/mask-image:[^;]*;/g, ""); // masks use black as "opaque"
    expect(css.match(/#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(|\boklch\(/g) ?? []).toEqual([]);
    for (const path of files("src", /\.jsx$/)) {
      expect(read(path).match(/#[0-9a-fA-F]{6}\b/g) ?? [], relative(root, join(root, path))).toEqual([]);
    }
  });

  it("asset URLs are relative, so the build works under any base path", () => {
    for (const path of files("src", /\.jsx?$/)) {
      expect(read(path)).not.toMatch(/["'`]\/assets\//);
    }
    expect(read("vite.config.js")).toMatch(/base:\s*"\.\/"/);
  });
});

describe("fields, documentation and fixtures agree", () => {
  const names = [...new Set(Object.values(FIELDS).flat())];

  it("content/README.md documents every field", () => {
    const doc = read("content/README.md");
    const missing = names.filter((name) => !new RegExp(`[\`.]${name}\``).test(doc));
    expect(missing).toEqual([]);
  });

  it("content/README.md documents every section type", () => {
    const doc = read("content/README.md");
    for (const type of SECTION_TYPES) expect(doc).toContain(`type: "${type}"`);
  });

  it("the fixtures use every field, so tests render each one", () => {
    const languages = withFiles.site.languages;
    const used = new Set();
    (function walk(value) {
      if (Array.isArray(value)) value.forEach(walk);
      else if (value !== null && typeof value === "object") {
        for (const [key, entry] of Object.entries(value)) {
          if (!languages.includes(key)) used.add(key);
          walk(entry);
        }
      }
    })(withFiles);
    expect(names.filter((name) => !used.has(name))).toEqual([]);
  });
});
