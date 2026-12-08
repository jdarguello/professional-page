/* Slide decks. A talk's `links.slides` is either a link, which opens in a new
   tab, or a deck: an HTML file kept beside the profile, under slides/, which
   the page shows in a viewer. This file is the one place that tells the two
   apart and knows where a deck is published. What gets published with it is
   worked out at build time (scripts/slide-decks.mjs). */

import { asset } from "./text.js";

/** The folder decks live in, beside the profile file and again in the build. */
export const DECK_ROOT = "slides";

/** "slides/my-talk/index.html": a path, never a URL, to an HTML file under slides/. */
export const isDeck = (value) =>
  typeof value === "string" && value.startsWith(`${DECK_ROOT}/`) && /\.html?$/i.test(value);

/** Where a deck is published: at its own path, relative like every other file. */
export const deckUrl = (path) => asset(path.split("/").map(encodeURIComponent).join("/"));

/** Every deck the profile's talks open, once each. */
export function decksOf(profile) {
  const paths = (Array.isArray(profile.sections) ? profile.sections : [])
    .filter((section) => section?.type === "talks")
    .flatMap((section) => (Array.isArray(section.items) ? section.items : []))
    .map((item) => item?.links?.slides)
    .filter(isDeck);
  return [...new Set(paths)];
}
