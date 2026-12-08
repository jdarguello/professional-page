/* The validator itself: it accepts the smallest profile and names the exact
   field when something is wrong. */
import { describe, expect, it } from "vitest";
import { validateProfile } from "../src/lib/schema.js";
import everyType from "./fixtures/every-type.js";
import minimal from "./fixtures/minimal.js";

const clone = (value) => structuredClone(value);
const check = (profile, options) => validateProfile(profile, options);
const paths = (result) => result.errors.map((error) => error.path);

const timeline = (item = {}) => ({
  id: "career",
  type: "timeline",
  label: "Career",
  groups: [{ items: [{ id: "one", title: "Engineer", org: "Acme", start: "2020-01", end: null, ...item }] }],
});

describe("validateProfile", () => {
  it("accepts the minimal profile", () => {
    expect(check(minimal)).toEqual({ errors: [], warnings: [] });
  });

  it("accepts a profile that uses every section type and every optional field", () => {
    expect(check(everyType, { uiLanguages: ["en", "es"] })).toEqual({ errors: [], warnings: [] });
  });

  it("requires name, headline and summary", () => {
    const profile = clone(minimal);
    delete profile.identity.headline;
    delete profile.identity.name.family;
    expect(paths(check(profile))).toEqual(
      expect.arrayContaining(["identity.headline", "identity.name.family"]),
    );
  });

  it("asks for every configured language in a translated field", () => {
    const profile = clone(minimal);
    profile.site.languages = ["en", "es"];
    profile.identity.headline = { en: "Engineer" };
    expect(paths(check(profile))).toContain("identity.headline.es");
  });

  it("rejects a translation for a language the site does not list", () => {
    const profile = clone(minimal);
    profile.identity.headline = { en: "Engineer", fr: "Ingénieure" };
    expect(paths(check(profile))).toContain("identity.headline.fr");
  });

  it("rejects a language that has no interface strings", () => {
    const profile = clone(minimal);
    profile.site.languages = ["en", "pt"];
    profile.identity.headline = { en: "Engineer", pt: "Engenheira" };
    profile.identity.summary = { en: "Builds.", pt: "Constrói." };
    expect(paths(check(profile, { uiLanguages: ["en", "es"] }))).toContain("site.languages[1]");
  });

  it("catches misspelled fields instead of ignoring them", () => {
    const profile = clone(minimal);
    profile.identity.sumary = "typo";
    expect(paths(check(profile))).toContain("identity.sumary");
  });

  it("rejects unknown section types, duplicate ids and reserved ids", () => {
    const profile = clone(minimal);
    profile.sections = [
      timeline(),
      { ...timeline(), id: "career" },
      { ...timeline(), id: "contact" },
      { id: "gallery", type: "carousel", label: "Gallery" },
    ];
    expect(paths(check(profile))).toEqual(
      expect.arrayContaining(["sections[1].id", "sections[2].id", "sections[3].type"]),
    );
  });

  it("checks dates and their order", () => {
    const profile = clone(minimal);
    profile.sections = [timeline({ start: "March 2020" })];
    expect(paths(check(profile))).toContain("sections[0].groups[0].items[0].start");
    profile.sections = [timeline({ start: "2022-05", end: "2021-01" })];
    expect(paths(check(profile))).toContain("sections[0].groups[0].items[0].end");
    profile.sections = [timeline({ end: undefined })];
    expect(paths(check(profile))).toContain("sections[0].groups[0].items[0].end");
  });

  it("checks that referenced files exist under public/", () => {
    const profile = clone(minimal);
    profile.identity.photo = "assets/missing.jpg";
    expect(paths(check(profile, { assetExists: () => false }))).toContain("identity.photo");
    profile.identity.photo = "/assets/profile.jpg";
    expect(paths(check(profile))).toContain("identity.photo");
  });

  it("says so when a file exists under a different letter case", () => {
    const profile = structuredClone(minimal);
    profile.identity.photo = "assets/Profile.JPG";
    const { errors } = check(profile, {
      assetExists: () => false,
      nearestAsset: () => "assets/profile.jpg",
    });
    expect(errors.map(({ message }) => message).join(" ")).toContain("capital letters must match");
  });

  it("accepts one CV for all languages or one per language", () => {
    const profile = clone(minimal);
    profile.site.languages = ["en", "es"];
    profile.identity.headline = { en: "Engineer", es: "Ingeniera" };
    profile.identity.summary = { en: "Builds.", es: "Construye." };
    profile.links = { cv: "assets/cv.pdf" };
    expect(check(profile).errors).toEqual([]);
    profile.links = { cv: { en: "assets/cv-en.pdf" } };
    expect(paths(check(profile))).toContain("links.cv.es");
  });

  it("rejects links that are not full URLs and emails written as mailto:", () => {
    const profile = clone(minimal);
    profile.links = { email: "mailto:ada@example.com", profiles: [{ label: "Site", url: "example.com" }] };
    expect(paths(check(profile))).toEqual(
      expect.arrayContaining(["links.email", "links.profiles[0].url"]),
    );
  });

  it("warns about text that looks like a phone number, since the page is public", () => {
    const profile = clone(minimal);
    profile.identity.summary = "Call me on +57 300 123 4567.";
    const { errors, warnings } = check(profile);
    expect(errors).toEqual([]);
    expect(warnings.map((warning) => warning.path)).toContain("identity.summary");
  });

  it("does not mistake a range of years for a phone number", () => {
    const profile = clone(minimal);
    profile.identity.summary = "Engineer from 2015 - 2024, then 40+ models.";
    expect(check(profile).warnings).toEqual([]);
  });

  it("asks for a talk's category and checks its coordinates", () => {
    const profile = clone(minimal);
    const talk = (extra) => ({ id: "t", event: "Conf", title: "Talk", date: "2025", ...extra });
    const withTalk = (extra) => {
      profile.sections = [{ id: "talks", type: "talks", label: "Talks", items: [talk(extra)] }];
      return paths(check(profile));
    };
    expect(withTalk({})).toEqual(["sections[0].items[0].category"]);
    expect(withTalk({ category: "keynote" })).toEqual(["sections[0].items[0].category"]);
    expect(withTalk({ category: "interview" })).toEqual([]);
    expect(withTalk({ category: "local", coords: [4.71, -74.07] })).toEqual([]);
    // Longitude first is the usual slip: 106 is not a latitude.
    expect(withTalk({ category: "local", coords: [106.8, -6.2] })).toEqual(["sections[0].items[0].coords"]);
    expect(withTalk({ category: "local", coords: "4.71, -74.07" })).toEqual(["sections[0].items[0].coords"]);
    expect(withTalk({ category: "local", links: { talk: "https://example.com/t" } })).toEqual([]);
    expect(withTalk({ category: "local", links: { recording: "https://example.com/r" } })).toEqual([
      "sections[0].items[0].links.recording",
    ]);
  });

  it("takes a talk's slides as a link or as a deck beside the profile", () => {
    const profile = clone(minimal);
    const withSlides = (slides, options) => {
      profile.sections = [
        {
          id: "talks",
          type: "talks",
          label: "Talks",
          items: [{ id: "t", event: "Conf", title: "Talk", date: "2025", category: "local", links: { slides } }],
        },
      ];
      return check(profile, options).errors;
    };
    const field = ["sections[0].items[0].links.slides"];
    expect(withSlides("https://example.com/slides.pdf")).toEqual([]);
    expect(withSlides("slides/my-talk/index.html")).toEqual([]);
    // Anything else is neither: a bare file, a path outside slides/, a way out of it.
    for (const wrong of ["slides.pdf", "decks/my-talk/index.html", "slides/my-talk/notes.md", "slides/../index.html", "/slides/a.html"]) {
      expect(withSlides(wrong).map((error) => error.path), wrong).toEqual(field);
    }
    // The deck has to be there, in the letter case the profile gives it.
    const missing = withSlides("slides/my-talk/index.html", { deckExists: () => false });
    expect(missing.map((error) => error.path)).toEqual(field);
    expect(missing[0].message).toContain("does not exist");
    const miscased = withSlides("slides/My-Talk/index.html", {
      deckExists: () => false,
      nearestDeck: () => "slides/my-talk/index.html",
    });
    expect(miscased[0].message).toContain("capital letters must match");
  });

  it("warns when a dated list is not newest first", () => {
    const profile = clone(minimal);
    profile.sections = [
      {
        id: "talks",
        type: "talks",
        label: "Talks",
        items: [
          { id: "old", event: "A", title: "First", date: "2022-01", category: "local" },
          { id: "new", event: "B", title: "Second", date: "2024-01", category: "local" },
        ],
      },
    ];
    const { errors, warnings } = check(profile);
    expect(errors).toEqual([]);
    expect(warnings.map((warning) => warning.path)).toContain("sections[0].items[1]");
  });
});
