/* Slide decks: which of a talk's slides are a deck, what a deck publishes
   (its HTML and the files that HTML names, never the rest of its folder),
   and what the check reports when a deck shows a file it does not have. */
import { existsSync, mkdtempSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { deckLibrary, publishDecks } from "../scripts/slide-decks.mjs";
import { decksOf, deckUrl, isDeck } from "../src/lib/decks.js";
import { validateProfile } from "../src/lib/schema.js";
import { asset } from "../src/lib/text.js";
import everyType from "./fixtures/every-type.js";
import minimal from "./fixtures/minimal.js";

const fixtures = resolve(dirname(fileURLToPath(import.meta.url)), "fixtures");
const library = deckLibrary(fixtures);
const SAMPLE = "slides/sample-deck/index.html";
const BROKEN = "slides/broken-deck/index.html";

const SAMPLE_FILES = [
  "slides/sample-deck/art/late.svg", // named only in the deck's script
  "slides/sample-deck/art/mark.svg",
  "slides/sample-deck/art/paper.svg", // named only in the stylesheet
  "slides/sample-deck/art/second slide.svg", // written as second%20slide.svg
  "slides/sample-deck/deck.css",
  "slides/sample-deck/index.html",
];

function filesUnder(dir, prefix = "") {
  return readdirSync(join(dir, prefix), { withFileTypes: true }).flatMap((entry) => {
    const path = prefix ? `${prefix}/${entry.name}` : entry.name;
    return entry.isDirectory() ? filesUnder(dir, path) : [path];
  });
}

describe("a talk's slides", () => {
  it("are a deck when they name an HTML file under slides/, and a link otherwise", () => {
    expect(isDeck("slides/my-talk/index.html")).toBe(true);
    expect(isDeck("slides/My Talk 2026/v2.HTM")).toBe(true);
    for (const link of ["https://example.com/slides/deck.html", "slides/my-talk/deck.pdf", "my-talk/index.html", undefined, null]) {
      expect(isDeck(link), String(link)).toBe(false);
    }
  });

  it("are addressed like every other file of the site, with spaces encoded", () => {
    expect(deckUrl("slides/My Talk 2026/v2.html")).toBe(asset("slides/My%20Talk%202026/v2.html"));
    expect(deckUrl("slides/my-talk/index.html")).toBe(asset("slides/my-talk/index.html"));
  });

  it("are listed once per deck, whatever the profile holds", () => {
    expect(decksOf(everyType)).toEqual([SAMPLE]);
    expect(decksOf(minimal)).toEqual([]);
    const twice = structuredClone(everyType);
    twice.sections.push({ ...twice.sections.find((section) => section.type === "talks"), id: "more-talks" });
    expect(decksOf(twice)).toEqual([SAMPLE]);
  });
});

describe("what a deck publishes", () => {
  it("is its HTML and the files that HTML names, not the rest of its folder", () => {
    const { files, missing } = library.files(SAMPLE);
    expect(files).toEqual(SAMPLE_FILES);
    expect(missing).toEqual([]);
    // Beside the deck, and left where they are.
    for (const kept of ["speaker-notes.md", "art/unused.svg"]) {
      expect(existsSync(join(fixtures, "slides/sample-deck", kept)), kept).toBe(true);
    }
  });

  it("can include a file of the deck next door, and nothing outside slides/", () => {
    const { files } = library.files(BROKEN);
    expect(files).toEqual([
      "slides/broken-deck/art/here.svg",
      "slides/broken-deck/index.html",
      "slides/sample-deck/art/mark.svg",
    ]);
    expect(existsSync(join(fixtures, "minimal.js"))).toBe(true); // the deck links to it, in vain
  });

  it("reports a picture that is not there, and one whose letter case differs", () => {
    const { missing } = library.files(BROKEN);
    expect(missing).toEqual([
      { from: BROKEN, name: "art/gone.png", near: null },
      { from: BROKEN, name: "Art/Here.svg", near: "slides/broken-deck/art/here.svg" },
    ]);
  });

  it("finds a deck only under the letter case it has on disk", () => {
    expect(library.exists(SAMPLE)).toBe(true);
    expect(library.exists("slides/Sample-Deck/index.html")).toBe(false);
    expect(library.nearest("slides/Sample-Deck/Index.html")).toBe(SAMPLE);
    expect(library.exists("slides/sample-deck")).toBe(false); // a folder is not a deck
    expect(library.files("slides/no-such-deck/index.html")).toEqual({ files: [], missing: [] });
  });

  it("agrees with the validator about the fixture's deck", () => {
    const { errors } = validateProfile(everyType, { deckExists: library.exists, nearestDeck: library.nearest });
    expect(errors).toEqual([]);
  });
});

describe("the build", () => {
  it("copies each deck's files to the same paths, and only those", () => {
    const out = mkdtempSync(join(tmpdir(), "decks-"));
    try {
      const copied = publishDecks(everyType, fixtures, out);
      expect(filesUnder(out).sort()).toEqual(SAMPLE_FILES);
      expect(copied).toMatchObject({ decks: 1, files: SAMPLE_FILES.length });
      expect(copied.bytes).toBeGreaterThan(0);
    } finally {
      rmSync(out, { recursive: true, force: true });
    }
  });

  it("stops when a talk opens a deck that is not there", () => {
    const out = mkdtempSync(join(tmpdir(), "decks-"));
    try {
      const profile = structuredClone(everyType);
      profile.sections.find((section) => section.type === "talks").items[0].links.slides = "slides/no-such-deck/index.html";
      expect(() => publishDecks(profile, fixtures, out)).toThrow(/Slide deck not found/);
    } finally {
      rmSync(out, { recursive: true, force: true });
    }
  });
});
