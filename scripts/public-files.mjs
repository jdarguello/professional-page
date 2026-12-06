/* Lists every file under public/ by its published path, such as
   "assets/orgs/kite.svg", with its exact letter case. GitHub Pages is
   case-sensitive even when your disk is not, so "Logo.PNG" and "logo.png"
   are different files once published. */

import { existsSync, readdirSync } from "node:fs";
import { resolve } from "node:path";

export function listPublicFiles(root) {
  const base = resolve(root, "public");
  const files = [];
  if (!existsSync(base)) return files;
  (function scan(dir) {
    for (const entry of readdirSync(resolve(base, dir), { withFileTypes: true })) {
      const path = dir ? `${dir}/${entry.name}` : entry.name;
      if (entry.isDirectory()) scan(path);
      else if (entry.name !== ".DS_Store") files.push(path);
    }
  })("");
  return files;
}

/** The two lookups validateProfile takes: exact match, and nearest by letter case. */
export function publicFileChecks(root) {
  const files = listPublicFiles(root);
  const exact = new Set(files);
  const anyCase = new Map(files.map((path) => [path.toLowerCase(), path]));
  return {
    files,
    assetExists: (path) => exact.has(path),
    nearestAsset: (path) => anyCase.get(path.toLowerCase()) ?? null,
  };
}
