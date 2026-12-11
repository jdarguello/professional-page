/* Files kept beside the profile file instead of under public/: slide decks
   (slides/) and the CV (cv/). Each of those folders is a working folder, so
   only the files the profile leads to are published. This module holds what
   the two share: how such a file is looked up, and how the dev server serves
   the ones a build would publish. What that list is, slide-decks.mjs and
   cv-files.mjs each work out. */

import { createReadStream, readdirSync, statSync } from "node:fs";
import { dirname, extname, join } from "node:path";
import { pathToFileURL } from "node:url";

/** Looks files up under `contentDir`, the folder that holds the profile file.
    Paths are written as in the profile: "slides/my-talk/index.html". */
export function filesBeside(contentDir) {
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

  return {
    exists: (path) => find(path, (a, b) => a === b) !== null,
    nearest: (path) => find(path, (a, b) => a.toLowerCase() === b.toLowerCase()),
  };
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

/** For `npm run dev`: serves, from the folder `root` beside the profile file,
    the files `published(profile, contentDir)` lists and no others, so what
    works here works once published and nothing else can be fetched. The
    profile and the list are read again when they change. */
export function serveBeside(profilePath, root, published) {
  const contentDir = dirname(profilePath);
  let known = { at: 0, paths: new Set() };

  async function current() {
    if (Date.now() - known.at > 1000) {
      const stamp = statSync(profilePath).mtimeMs;
      const { default: profile } = await import(`${pathToFileURL(profilePath).href}?changed=${stamp}`);
      known = { at: Date.now(), paths: new Set(published(profile, contentDir)) };
    }
    return known.paths;
  }

  return async function serve(request, response, next) {
    try {
      const path = decodeURIComponent((request.url ?? "").split(/[?#]/)[0]).replace(/^\/+/, "");
      if (!path.startsWith(`${root}/`) || !(await current()).has(path)) return next();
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
