/* Visitor preferences: language and theme.
   Language: ?lang= in the URL, then the visitor's stored choice, then the
   first language in site.languages. The browser's language is not consulted:
   the owner decides which language the page leads with, and a visitor who
   wants another one switches once and is remembered.
   Theme: ?theme=, then the stored choice, then the owner's mode or the system.
   Only an explicit toggle is stored. */

const KEYS = { lang: "profile:lang", theme: "profile:theme" };

export function initialLang(languages) {
  if (typeof window === "undefined") return languages[0];
  try {
    const fromUrl = new URLSearchParams(window.location.search).get("lang");
    if (languages.includes(fromUrl)) return fromUrl;
    const stored = window.localStorage.getItem(KEYS.lang);
    return languages.includes(stored) ? stored : languages[0];
  } catch {
    return languages[0];
  }
}

/** The theme is resolved before first paint by the inline script in index.html. */
export function initialTheme() {
  if (typeof document === "undefined") return "light";
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

export function remember(key, value) {
  try {
    window.localStorage.setItem(KEYS[key], value);
  } catch {
    /* private mode or storage disabled: the choice lasts for this visit */
  }
}

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true;
