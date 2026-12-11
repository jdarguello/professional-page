/* What a slide deck publishes.

   A talk's folder under slides/ (beside the profile file) is a working
   folder: next to the deck there are drafts, notes, recordings and exports.
   Only the deck's HTML file and the files that HTML names are published,
   at the same paths. This module works that list out. The build copies it
   and the dev server serves exactly it (vite.config.js), `npm run validate`
   checks it, and `npm run decks` prints it.

   A file the deck loads only from a script, under a name the script puts
   together, cannot be found this way: name it in the HTML
   (<link rel="preload" href="…">) and it is published too. */

import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, extname, join, posix } from "node:path";
import { DECK_ROOT, decksOf } from "../src/lib/decks.js";
import { filesBeside, serveBeside } from "./beside-profile.mjs";

/* Files that can name other files. These are read; the rest are only copied. */
const READABLE = new Set([".html", ".htm", ".css", ".js", ".mjs"]);
const LARGEST_READ = 8 * 1024 * 1024;

/* name="value": an attribute in HTML, an assignment in a script. */
const ASSIGNED = /[\w:.-]+\s*=\s*(?:"([^"]*)"|'([^']*)')/g;
/* Any other short quoted text on one line: file names inside scripts. */
const QUOTED = /"([^"\n]{1,300})"|'([^'\n]{1,300})'|`([^`\n]{1,300})`/g;
const CSS_URL = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s][^)\s]*))\s*\)/gi;
/* What a browser fetches as soon as it sees it; a miss here leaves a gap on a slide. */
const FETCHED = /\s(?:src|poster)\s*=\s*(?:"([^"]*)"|'([^']*)')/gi;

const FILE_NAME = /\.[a-z0-9]{1,8}(?:[?#].*)?$/i;
const ELSEWHERE = /^(?:[a-z][a-z0-9+.-]*:|\/|#)/i;
const captured = (match) => match.slice(1).find((group) => group !== undefined) ?? "";

/** Everything in `text` that could be the name of a file beside it, as
    [name, expected]: `expected` when the page will certainly ask for it. */
function references(text, type) {
  const body = type === ".css" ? text : text.replace(/<!--[\s\S]*?-->/g, "");
  const names = new Map();
  const offer = (value, expected) => {
    if (!value || value.length > 2000) return;
    /* The whole value (a name may hold spaces), then its parts (a srcset
       lists several files). Only the whole value is certain to be a name. */
    for (const name of new Set([value, ...value.split(/[\s,]+/)])) {
      if (!FILE_NAME.test(name) || ELSEWHERE.test(name)) continue;
      names.set(name, (expected && name === value) || names.get(name) === true);
    }
  };
  for (const match of body.matchAll(FETCHED)) offer(captured(match), true);
  for (const match of body.matchAll(CSS_URL)) offer(captured(match), true);
  for (const match of body.matchAll(ASSIGNED)) offer(captured(match), false);
  for (const match of body.matchAll(QUOTED)) offer(captured(match), false);
  return [...names];
}

/** Looks decks up under `contentDir`, the folder that holds the profile file.
    Paths are written as in the profile: "slides/my-talk/index.html". */
export function deckLibrary(contentDir) {
  const { exists, nearest } = filesBeside(contentDir);

  /** `name`, as written in a file in `folder`, as a path under slides/;
      null when it points anywhere else. */
  const resolve = (folder, name) => {
    let path;
    try {
      path = decodeURIComponent(name.replace(/[?#].*$/, ""));
    } catch {
      return null;
    }
    const resolved = posix.normalize(posix.join(folder, path));
    return resolved.startsWith(`${DECK_ROOT}/`) ? resolved : null;
  };

  /** What publishing `deck` publishes: `files`, and `missing`, the pictures
      and media it asks for that are not there (`near` when the file exists
      under another letter case). */
  function files(deck) {
    const found = new Set();
    const missing = new Map();
    if (!exists(deck)) return { files: [], missing: [] };
    const home = posix.dirname(deck);
    const unread = [deck];
    found.add(deck);
    while (unread.length > 0) {
      const from = unread.shift();
      const full = join(contentDir, from);
      if (statSync(full).size > LARGEST_READ) continue;
      /* A name is looked for beside the file that uses it, then beside the deck. */
      const folders = [...new Set([posix.dirname(from), home])];
      for (const [name, expected] of references(readFileSync(full, "utf8"), extname(from).toLowerCase())) {
        const candidates = folders.map((folder) => resolve(folder, name)).filter(Boolean);
        const path = candidates.find(exists);
        if (!path) {
          const near = candidates.map(nearest).find(Boolean) ?? null;
          if (expected && candidates.length > 0) missing.set(`${from}\n${name}`, { from, name, near });
        } else if (!found.has(path)) {
          found.add(path);
          if (READABLE.has(extname(path).toLowerCase())) unread.push(path);
        }
      }
    }
    return { files: [...found].sort(), missing: [...missing.values()] };
  }

  return { exists, nearest, files };
}

/** Copies every deck of `profile` into the build. Returns what it copied. */
export function publishDecks(profile, contentDir, outDir) {
  const library = deckLibrary(contentDir);
  const decks = decksOf(profile);
  const paths = new Set();
  for (const deck of decks) {
    const { files } = library.files(deck);
    if (files.length === 0) throw new Error(`Slide deck not found: ${join(contentDir, deck)}`);
    for (const path of files) paths.add(path);
  }
  let bytes = 0;
  for (const path of paths) {
    const to = join(outDir, path);
    mkdirSync(dirname(to), { recursive: true });
    copyFileSync(join(contentDir, path), to);
    bytes += statSync(to).size;
  }
  return { decks: decks.length, files: paths.size, bytes };
}

/** For `npm run dev`: serves the files a build would publish, and no others,
    so a deck that works here works once published. */
export function deckMiddleware(profilePath) {
  return serveBeside(profilePath, DECK_ROOT, (profile, contentDir) => {
    const library = deckLibrary(contentDir);
    return decksOf(profile).flatMap((deck) => library.files(deck).files);
  });
}
