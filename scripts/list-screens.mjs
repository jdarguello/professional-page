#!/usr/bin/env node
/* Prints the id of every screen, in order, one per line.
   Usage: npm run --silent screens
   The visual-qa skill uses this, so it never needs a hard-coded screen list. */

import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { buildScreens } from "../src/lib/screens.js";

/* content/profile.js, or the file named by PROFILE (relative to where you run this). */
const profilePath = resolve(process.env.PROFILE ?? "content/profile.js");
const { default: profile } = await import(pathToFileURL(profilePath).href);
if (process.argv.includes("--languages")) {
  console.log(profile.site.languages.join("\n"));
} else {
  console.log(buildScreens(profile).map((screen) => screen.id).join("\n"));
}
