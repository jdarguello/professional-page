/* Visitor preferences: language and theme.
   Order of precedence: ?lang= / ?theme= in the URL, then the stored choice,
   then the browser. Only an explicit toggle is stored. */

const KEYS = { lang: "profile:lang", theme: "profile:theme" };

export function initialLang(languages) {
  if (typeof window === "undefined") return languages[0];
  try {
    const fromUrl = new URLSearchParams(window.location.search).get("lang");
    if (languages.includes(fromUrl)) return fromUrl;
    const stored = window.localStorage.getItem(KEYS.lang);
    if (languages.includes(stored)) return stored;
    const preferred = (navigator.languages ?? [navigator.language ?? ""]).flatMap((tag) => [
      tag,
      tag.split("-")[0],
    ]);
    return preferred.find((tag) => languages.includes(tag)) ?? languages[0];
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
