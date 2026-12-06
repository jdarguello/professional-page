import { createContext, useContext } from "react";
import { UI } from "../i18n/ui.js";
import { tr } from "./text.js";

/* One object every screen reads from: the profile, the active language, the
   interface strings, and `t()` to resolve localized fields. Tests build the
   same object with makeSite(), so a screen never needs the browser to render. */

export const SiteContext = createContext(null);

export const useSite = () => useContext(SiteContext);

export function makeSite({ profile, lang, screens, current, go = () => {} }) {
  const defaultLang = profile.site.languages[0];
  const ui = UI[lang] ?? UI[defaultLang] ?? UI.en;
  return {
    profile,
    lang,
    ui,
    screens,
    current,
    go,
    t: (value) => tr(value, lang, defaultLang),
    labelOf: (screen) =>
      screen.section ? tr(screen.section.label, lang, defaultLang) : ui[screen.type].label,
  };
}
