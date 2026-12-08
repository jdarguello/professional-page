#!/usr/bin/env node
/* Prints what each slide deck publishes: the deck and every file it shows.
   Usage: npm run decks              each deck, its files and their sizes
          npm run --silent decks -- --paths
                                     the paths alone, from where you run it,
                                     one per line (a list `git add` can take)
   Nothing else in a talk's folder is published, so this is also the list of
   files the repository needs for the deployed site to show the decks. */

import { readdirSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { DECK_ROOT, decksOf } from "../src/lib/decks.js";
import { deckLibrary } from "./slide-decks.mjs";

/* content/profile.js, or the file named by PROFILE (relative to where you run this). */
const profilePath = resolve(process.env.PROFILE ?? "content/profile.js");
const { default: profile } = await import(pathToFileURL(profilePath).href);
const contentDir = dirname(profilePath);
const library = deckLibrary(contentDir);
const here = (path) => relative(process.cwd(), join(contentDir, path));
const size = (bytes) => (bytes < 1048576 ? `${Math.ceil(bytes / 1024)} KB` : `${(bytes / 1048576).toFixed(1)} MB`);

const decks = decksOf(profile);
if (process.argv.includes("--paths")) {
  const paths = new Set(decks.flatMap((deck) => library.files(deck).files));
  for (const path of paths) console.log(here(path));
} else if (decks.length === 0) {
  console.log("No talk opens a deck. See content/README.md, “Slide decks”.");
} else {
  let total = 0;
  for (const deck of decks) {
    const { files, missing } = library.files(deck);
    if (files.length === 0) {
      console.log(`${here(deck)}\n  not found\n`);
      continue;
    }
    const sizes = files.map((path) => statSync(join(contentDir, path)).size);
    const sum = sizes.reduce((a, b) => a + b, 0);
    total += sum;
    console.log(`${here(deck)}  (${files.length} files, ${size(sum)})`);
    files.forEach((path, i) => console.log(`  ${size(sizes[i]).padStart(8)}  ${here(path)}`));
    for (const { name } of missing) console.log(`   missing  ${name}`);
    console.log();
  }
  console.log(`${decks.length} deck(s), ${size(total)} published in all.`);

  /* The rest of the folder stays off the site, but not out of the repository:
     whatever is committed there can be read by anyone who can read the code. */
  const published = new Set(decks.flatMap((deck) => library.files(deck).files));
  const kept = [];
  (function walk(folder) {
    for (const entry of readdirSync(join(contentDir, folder), { withFileTypes: true })) {
      const path = `${folder}/${entry.name}`;
      if (entry.isDirectory()) walk(path);
      else if (entry.isFile() && entry.name !== ".DS_Store" && !published.has(path)) {
        kept.push({ path, bytes: statSync(join(contentDir, path)).size });
      }
    }
  })(DECK_ROOT);
  if (kept.length > 0) {
    const largest = kept.reduce((a, b) => (b.bytes > a.bytes ? b : a));
    console.log(
      `\nNot published: ${kept.length} other file(s) under ${here(DECK_ROOT)}, ${size(kept.reduce((sum, file) => sum + file.bytes, 0))} ` +
        `(the largest is ${here(largest.path)}, ${size(largest.bytes)}).\n` +
        "They are left off the site. Committing them still puts them in the repository.",
    );
  }
}
