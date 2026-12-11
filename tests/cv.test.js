/* The CV kept beside the profile file: which values of links.cv mean a file
   under cv/, what the build publishes from that folder (the files links.cv
   names, never the rest), and what the dev server hands out. */
import { existsSync, mkdirSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { cvLibrary, cvMiddleware, publishCv } from "../scripts/cv-files.mjs";
import { cvFilesOf, cvUrl, isCvFile } from "../src/lib/cv.js";
import { validateProfile } from "../src/lib/schema.js";
import { asset } from "../src/lib/text.js";
import everyType from "./fixtures/every-type.js";
import withCv from "./fixtures/with-cv.js";
import withFiles from "./fixtures/with-files.js";

const fixtures = resolve(dirname(fileURLToPath(import.meta.url)), "fixtures");
const library = cvLibrary(fixtures);
const ENGLISH = "cv/sample-cv.pdf";
const SPANISH = "cv/cv de muestra.pdf";
const UNNAMED = "cv/sample-cv.tex"; // beside the two, and named by nothing

function filesUnder(dir, prefix = "") {
  return readdirSync(join(dir, prefix), { withFileTypes: true }).flatMap((entry) => {
    const path = prefix ? `${prefix}/${entry.name}` : entry.name;
    return entry.isDirectory() ? filesUnder(dir, path) : [path];
  });
}

function inTemporaryFolder(run) {
  const out = mkdtempSync(join(tmpdir(), "cv-"));
  try {
    return run(out);
  } finally {
    rmSync(out, { recursive: true, force: true });
  }
}

describe("links.cv", () => {
  it("names a file beside the profile when its path starts at cv/", () => {
    expect(isCvFile("cv/my-cv.pdf")).toBe(true);
    expect(isCvFile("cv/2026/Currículum Vitae.PDF")).toBe(true);
    for (const other of ["assets/cv.pdf", "https://example.com/cv/my-cv.pdf", "cv.pdf", "/cv/my-cv.pdf", undefined, null]) {
      expect(isCvFile(other), String(other)).toBe(false);
    }
  });

  it("is addressed like every other file of the site, whatever its name holds", () => {
    expect(cvUrl("cv/my-cv.pdf")).toBe(asset("cv/my-cv.pdf"));
    expect(cvUrl("cv/Currículum 2026 #2.pdf")).toBe(asset("cv/Curr%C3%ADculum%202026%20%232.pdf"));
    expect(cvUrl(SPANISH)).toBe(asset("cv/cv%20de%20muestra.pdf"));
    // A file under public/ and a full URL are left exactly as they were.
    expect(cvUrl("assets/my cv.pdf")).toBe(asset("assets/my cv.pdf"));
    expect(cvUrl("https://example.com/my cv.pdf")).toBe("https://example.com/my cv.pdf");
  });

  it("is listed once per file, in every language, whatever the profile holds", () => {
    expect(cvFilesOf(withCv)).toEqual([ENGLISH, SPANISH]);
    expect(cvFilesOf(everyType)).toEqual([]); // no CV
    expect(cvFilesOf(withFiles)).toEqual([]); // CVs kept elsewhere
    expect(cvFilesOf({ links: { cv: ENGLISH } })).toEqual([ENGLISH]);
    expect(cvFilesOf({ links: { cv: { en: ENGLISH, es: ENGLISH } } })).toEqual([ENGLISH]);
    expect(cvFilesOf({ links: { cv: { en: ENGLISH, es: "assets/cv-es.pdf" } } })).toEqual([ENGLISH]);
    expect(cvFilesOf({})).toEqual([]);
  });
});

describe("a CV beside the profile", () => {
  it("is found only under the letter case it has on disk", () => {
    expect(library.exists(ENGLISH)).toBe(true);
    expect(library.exists(SPANISH)).toBe(true);
    expect(library.exists("cv/Sample-CV.pdf")).toBe(false);
    expect(library.nearest("cv/Sample-CV.pdf")).toBe(ENGLISH);
    expect(library.exists("cv")).toBe(false); // a folder is not a CV
    expect(library.exists("cv/../every-type.js")).toBe(false);
  });

  it("agrees with the validator about the fixture's CVs", () => {
    const options = { cvExists: library.exists, nearestCv: library.nearest, assetExists: () => false };
    expect(validateProfile(withCv, options).errors).toEqual([]);
    const miscased = structuredClone(withCv);
    miscased.links.cv.en = "cv/Sample-CV.pdf";
    expect(validateProfile(miscased, options).errors).toEqual([
      { path: "links.cv.en", message: expect.stringContaining(`the file is ${ENGLISH}`) },
    ]);
  });
});

describe("the build", () => {
  it("copies the CVs links.cv names to the same paths, and only those", () => {
    inTemporaryFolder((out) => {
      const copied = publishCv(withCv, fixtures, out);
      expect(filesUnder(out).sort()).toEqual([SPANISH, ENGLISH]);
      expect(copied.files).toBe(2);
      expect(copied.bytes).toBeGreaterThan(0);
    });
    // Beside them, and left where it is.
    expect(existsSync(join(fixtures, UNNAMED))).toBe(true);
  });

  it("copies nothing for a profile whose CV is elsewhere, or that has none", () => {
    inTemporaryFolder((out) => {
      expect(publishCv(withFiles, fixtures, out)).toEqual({ files: 0, bytes: 0 });
      expect(publishCv(everyType, fixtures, out)).toEqual({ files: 0, bytes: 0 });
      expect(filesUnder(out)).toEqual([]);
    });
  });

  it("stops when links.cv names a file that is not there, or a way out of cv/", () => {
    inTemporaryFolder((out) => {
      for (const wrong of ["cv/no-such-cv.pdf", "cv/Sample-CV.pdf", "cv/../every-type.js"]) {
        expect(() => publishCv({ links: { cv: wrong } }, fixtures, out), wrong).toThrow(/CV not found/);
      }
      expect(filesUnder(out)).toEqual([]);
    });
  });

  it("leaves a CV that public/ already put at that path, and replaces it when cv/ has one", () => {
    inTemporaryFolder((out) => {
      mkdirSync(join(out, "cv"));
      // What copying public/ leaves behind: the build does that first.
      writeFileSync(join(out, "cv/only-in-public.pdf"), "from public");
      writeFileSync(join(out, ENGLISH), "from public");
      const profile = { links: { cv: { en: ENGLISH, es: "cv/only-in-public.pdf" } } };
      expect(publishCv(profile, fixtures, out).files).toBe(1);
      expect(filesUnder(out).sort()).toEqual(["cv/only-in-public.pdf", ENGLISH]);
    });
  });
});

describe("the dev server", () => {
  /* The middleware, asked for `url` as Vite would ask it. Answers the status
     it sent, or "next" when it left the request to the rest of the server. */
  const profilePath = join(fixtures, "with-cv.js");
  const ask = (url, serve = cvMiddleware(profilePath)) =>
    new Promise((answer) => {
      const response = {
        writeHead: (status, headers) => answer({ status, type: headers["Content-Type"] }),
        end: () => {},
      };
      serve({ url, method: "HEAD", headers: {} }, response, () => answer("next"));
    });

  it("serves the CVs links.cv names, under the address the page gives them", async () => {
    expect(await ask("/cv/sample-cv.pdf")).toEqual({ status: 200, type: "application/pdf" });
    expect(await ask(cvUrl(SPANISH).replace(/^\./, ""))).toEqual({ status: 200, type: "application/pdf" });
  });

  it("serves nothing else from that folder, or from anywhere else", async () => {
    for (const url of [`/${UNNAMED}`, "/cv/", "/cv/Sample-CV.pdf", "/cv/../with-cv.js", "/cv/%2E%2E/with-cv.js", "/with-cv.js", "/slides/sample-deck/index.html"]) {
      expect(await ask(url), url).toBe("next");
    }
  });
});
