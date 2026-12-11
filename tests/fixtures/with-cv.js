/* every-type.js plus a CV per language kept beside this file, in cv/ (one of
   them under a name with spaces in it). cv/ also holds a file nothing names,
   which must stay unpublished. with-files.js has its CVs as https URLs.

     PROFILE=tests/fixtures/with-cv.js npm run dev */
import everyType from "./every-type.js";

const profile = structuredClone(everyType);
profile.links.cv = { en: "cv/sample-cv.pdf", es: "cv/cv de muestra.pdf" };

export default profile;
