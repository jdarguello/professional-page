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

import { copyFileSync, createReadStream, mkdirSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, extname, join, posix } from "node:path";
import { pathToFileURL } from "node:url";
import { DECK_ROOT, decksOf } from "../src/lib/decks.js";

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
  const folders = new Map();

  /* A folder's entries, with the letter case they have on disk. A site is
     case-sensitive once published even where this computer is not. */
  const entries = (folder) => {
    if (!folders.has(folder)) {
      let found = null;
      try {
        found = new Map(
          readdirSync(join(contentDir, folder), { withFileTypes: true })
            .filter((entry) => entry.isFile() || entry.isDirectory())
            .map((entry) => [entry.name, entry.isFile() ? "file" : "folder"]),
        );
      } catch {
        /* not a folder, or not there */
      }
      folders.set(folder, found);
    }
    return folders.get(folder);
  };

  /** The path as it is on disk when `path` matches it under `same`, else null. */
  const find = (path, same) => {
    const parts = path.split("/");
    const actual = [];
    for (const [i, part] of parts.entries()) {
      const here = entries(actual.join("/"));
      const name = here && [...here.keys()].find((entry) => same(entry, part));
      if (!name || here.get(name) !== (i === parts.length - 1 ? "file" : "folder")) return null;
      actual.push(name);
    }
    return actual.join("/");
  };

  const exists = (path) => find(path, (a, b) => a === b) !== null;
  const nearest = (path) => find(path, (a, b) => a.toLowerCase() === b.toLowerCase());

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

const TYPES = {
  ".html": "text/html; charset=utf-8", ".htm": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8", ".json": "application/json",
  ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
  ".gif": "image/gif", ".webp": "image/webp", ".avif": "image/avif", ".ico": "image/x-icon",
  ".mp4": "video/mp4", ".webm": "video/webm", ".mov": "video/quicktime",
  ".mp3": "audio/mpeg", ".wav": "audio/wav", ".ogg": "audio/ogg", ".vtt": "text/vtt; charset=utf-8",
  ".woff": "font/woff", ".woff2": "font/woff2", ".ttf": "font/ttf", ".otf": "font/otf",
  ".pdf": "application/pdf", ".txt": "text/plain; charset=utf-8",
};

/** For `npm run dev`: serves the files a build would publish, and no others,
    so a deck that works here works once published. The profile and the decks
    are read again when they change. */
export function deckMiddleware(profilePath) {
  const contentDir = dirname(profilePath);
  let known = { at: 0, paths: new Set() };

  async function published() {
    if (Date.now() - known.at > 1000) {
      const stamp = statSync(profilePath).mtimeMs;
      const { default: profile } = await import(`${pathToFileURL(profilePath).href}?changed=${stamp}`);
      const library = deckLibrary(contentDir);
      known = { at: Date.now(), paths: new Set(decksOf(profile).flatMap((deck) => library.files(deck).files)) };
    }
    return known.paths;
  }

  return async function serveDecks(request, response, next) {
    try {
      const path = decodeURIComponent((request.url ?? "").split(/[?#]/)[0]).replace(/^\/+/, "");
      if (!path.startsWith(`${DECK_ROOT}/`) || !(await published()).has(path)) return next();
      const file = join(contentDir, path);
      const { size } = statSync(file);
      const headers = {
        "Content-Type": TYPES[extname(path).toLowerCase()] ?? "application/octet-stream",
        "Accept-Ranges": "bytes",
        "Cache-Control": "no-cache",
      };
      /* Video seeks by asking for a part of the file. */
      const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.range ?? "");
      let start = 0;
      let end = size - 1;
      let status = 200;
      if (range && (range[1] || range[2])) {
        if (range[1]) {
          start = Number(range[1]);
          if (range[2]) end = Math.min(Number(range[2]), end);
        } else {
          start = Math.max(0, size - Number(range[2]));
        }
        if (start > end) {
          response.writeHead(416, { "Content-Range": `bytes */${size}` });
          return response.end();
        }
        status = 206;
        headers["Content-Range"] = `bytes ${start}-${end}/${size}`;
      }
      response.writeHead(status, { ...headers, "Content-Length": end - start + 1 });
      if (request.method === "HEAD") return response.end();
      return createReadStream(file, { start, end }).pipe(response);
    } catch {
      return next();
    }
  };
}
