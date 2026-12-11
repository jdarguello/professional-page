/* The owner's content must be valid. If this fails after editing
   content/profile.js, the messages say which field to fix. */
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import profile from "../content/profile.js";
import { UI_LANGUAGES } from "../src/i18n/ui.js";
import { validateProfile } from "../src/lib/schema.js";
import { buildScreens } from "../src/lib/screens.js";
import { cvLibrary } from "../scripts/cv-files.mjs";
import { publicFileChecks } from "../scripts/public-files.mjs";
import { deckLibrary } from "../scripts/slide-decks.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const { assetExists, nearestAsset } = publicFileChecks(root);

const decks = deckLibrary(resolve(root, "content"));
const cv = cvLibrary(resolve(root, "content"));

describe("content/profile.js", () => {
  const { errors, warnings } = validateProfile(profile, {
    assetExists,
    nearestAsset,
    deckExists: decks.exists,
    nearestDeck: decks.nearest,
    cvExists: cv.exists,
    nearestCv: cv.nearest,
    uiLanguages: UI_LANGUAGES,
  });

  it("has no validation errors", () => {
    expect(errors.map(({ path, message }) => `${path} ${message}`)).toEqual([]);
  });

  it("has nothing that looks private (phone or ID numbers)", () => {
    const flagged = warnings.filter(({ message }) => message.includes("this page is public"));
    expect(flagged.map(({ path, message }) => `${path} ${message}`)).toEqual([]);
  });

  it("builds a screen list that starts with profile and ends with contact", () => {
    const ids = buildScreens(profile).map((screen) => screen.id);
    expect(ids[0]).toBe("profile");
    expect(ids[ids.length - 1]).toBe("contact");
    expect(new Set(ids).size).toBe(ids.length);
  });
});
