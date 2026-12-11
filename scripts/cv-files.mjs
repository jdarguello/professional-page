/* The CV kept beside the profile file.

   cv/ (beside the profile file) is a working folder: next to the CV there
   may be its sources, older versions and whatever builds it. Only the files
   `links.cv` names are published, at the same paths. The build copies them
   and the dev server serves exactly them (vite.config.js); `npm run validate`
   checks that each one is there. */

import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { CV_ROOT, cvFilesOf } from "../src/lib/cv.js";
import { filesBeside, serveBeside } from "./beside-profile.mjs";

/** Looks CV files up under `contentDir`, the folder that holds the profile
    file. Paths are written as in the profile: "cv/my-cv.pdf". */
export const cvLibrary = (contentDir) => filesBeside(contentDir);

/** Copies the CV files `profile` names into the build. Returns what it copied. */
export function publishCv(profile, contentDir, outDir) {
  const { exists } = cvLibrary(contentDir);
  let files = 0;
  let bytes = 0;
  for (const path of cvFilesOf(profile)) {
    const to = join(outDir, path);
    if (!exists(path)) {
      /* Not beside the profile: public/, already copied, may hold it. */
      if (existsSync(to)) continue;
      throw new Error(`CV not found: ${join(contentDir, path)}`);
    }
    mkdirSync(dirname(to), { recursive: true });
    copyFileSync(join(contentDir, path), to);
    files += 1;
    bytes += statSync(to).size;
  }
  return { files, bytes };
}

/** For `npm run dev`: serves the files a build would publish, and no others,
    so the rest of the folder cannot be fetched here either. */
export function cvMiddleware(profilePath) {
  return serveBeside(profilePath, CV_ROOT, (profile, contentDir) =>
    cvFilesOf(profile).filter(cvLibrary(contentDir).exists),
  );
}
