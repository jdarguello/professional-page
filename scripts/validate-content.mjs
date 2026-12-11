#!/usr/bin/env node
/* Checks content/profile.js and prints anything that needs fixing.
   Usage: npm run validate
   Exits 1 when there are errors; warnings alone exit 0. */

import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { UI_LANGUAGES } from "../src/i18n/ui.js";
import { decksOf } from "../src/lib/decks.js";
import { validateProfile } from "../src/lib/schema.js";
import { cvLibrary } from "./cv-files.mjs";
import { publicFileChecks } from "./public-files.mjs";
import { deckLibrary } from "./slide-decks.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
/* content/profile.js, or the file named by PROFILE (relative to where you run this). */
const profilePath = resolve(process.env.PROFILE ?? "content/profile.js");
const { default: profile } = await import(pathToFileURL(profilePath).href);

const shown = process.env.PROFILE ?? "content/profile.js";

const { files, assetExists, nearestAsset } = publicFileChecks(root);
const decks = deckLibrary(dirname(profilePath));
const cv = cvLibrary(dirname(profilePath));
const { errors, warnings } = validateProfile(profile, {
  uiLanguages: UI_LANGUAGES,
  assetExists,
  nearestAsset,
  deckExists: decks.exists,
  nearestDeck: decks.nearest,
  cvExists: cv.exists,
  nearestCv: cv.nearest,
});

/* A deck is published with the files its HTML names. One that is not there
   leaves a gap on a slide. */
for (const deck of decksOf(profile)) {
  for (const { from, name, near } of decks.files(deck).missing) {
    warnings.push({
      path: from,
      message: near
        ? `shows ${name}, but the file is ${near}; capital letters must match once published`
        : `shows ${name}, which is not in the deck's folder`,
    });
  }
}

/* Everything under public/ is published, linked or not. Point out files the
   profile never mentions: a forgotten CV or scan would be public too.
   Skipped when PROFILE previews another file, which does not own public/. */
if (!process.env.PROFILE) {
  const mentioned = new Set();
  (function collect(value) {
    if (typeof value === "string") mentioned.add(value);
    else if (value !== null && typeof value === "object") Object.values(value).forEach(collect);
  })(profile);
  const hosting = new Set(["CNAME", ".nojekyll", "robots.txt"]);
  for (const path of files) {
    if (!hosting.has(path) && !mentioned.has(path)) {
      warnings.push({ path: `public/${path}`, message: "is published, but nothing in the profile links to it" });
    }
  }
}

for (const { path, message } of warnings) console.warn(`warning  ${path} ${message}`);
for (const { path, message } of errors) console.error(`error    ${path} ${message}`);

if (errors.length > 0) {
  console.error(`\n${shown} has ${errors.length} error(s). Field reference: content/README.md`);
  process.exit(1);
}
console.log(`${shown} is valid${warnings.length ? ` (${warnings.length} warning(s))` : ""}.`);
