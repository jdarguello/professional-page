/* The CV download. `links.cv` names a file under public/, a full URL, or a
   file kept beside the profile, under cv/, next to whatever it was made
   from. This file is the one place that tells the last kind apart and knows
   where it is published. Copying it into the build, and nothing else from
   that folder, happens at build time (scripts/cv-files.mjs). */

import { asset, isLocalized } from "./text.js";

/** The folder a CV can live in, beside the profile file and again in the build. */
export const CV_ROOT = "cv";

/** "cv/my-cv.pdf": a path, never a URL, to a file under cv/. */
export const isCvFile = (value) => typeof value === "string" && value.startsWith(`${CV_ROOT}/`);

/** Where a CV is downloaded from. A file under cv/ is published at its own
    path, relative like every other file, whatever its name holds. */
export const cvUrl = (path) =>
  asset(isCvFile(path) ? path.split("/").map(encodeURIComponent).join("/") : path);

/** Every file under cv/ that `links.cv` names, in any language, once each. */
export function cvFilesOf(profile) {
  const cv = profile.links?.cv;
  return [...new Set((isLocalized(cv) ? Object.values(cv) : [cv]).filter(isCvFile))];
}
