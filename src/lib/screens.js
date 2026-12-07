/* The screen list is derived from content: Profile first, one screen per
   entry in `sections`, Contact last. Nothing here names a specific section. */

export const SECTION_TYPES = [
  "timeline",
  "talks",
  "projects",
  "education",
  "credentials",
  "publications",
];

export const RESERVED_IDS = ["profile", "contact"];

/* How a talk is classified. The order here is the order of the filter on the
   talks screen; each value has a label in src/i18n/ui.js (talks.categories). */
export const TALK_CATEGORIES = ["international", "local", "interview"];

export function buildScreens(profile) {
  return [
    { id: "profile", type: "profile" },
    ...(profile.sections ?? []).map((section) => ({ id: section.id, type: section.type, section })),
    { id: "contact", type: "contact" },
  ];
}

/** "#/some-id" → "some-id", or the first screen when the hash names nothing. */
export function screenFromHash(hash, screens) {
  const id = String(hash ?? "").replace(/^#\/?/, "");
  return screens.some((screen) => screen.id === id) ? id : screens[0].id;
}
