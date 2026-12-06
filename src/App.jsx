import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Icon from "./components/Icon.jsx";
import { Pager } from "./components/bits.jsx";
import { UI } from "./i18n/ui.js";
import { initialLang, initialTheme, prefersReducedMotion, remember } from "./lib/prefs.js";
import { buildScreens, screenFromHash } from "./lib/screens.js";
import { SiteContext, makeSite } from "./lib/site.jsx";
import { fullName, monogramOf } from "./lib/text.js";
import { SCREEN_COMPONENTS } from "./screens/index.js";

const pad = (number) => String(number).padStart(2, "0");

/* The shell: brand, section navigation, language and theme switches, and the
   stage that shows one screen at a time. Screens are addressed by hash
   (#/section-id), so the page works from any base path with no server rules. */
export default function App({ profile }) {
  const screens = useMemo(() => buildScreens(profile), [profile]);
  const languages = profile.site.languages;

  const [lang, setLang] = useState(() => initialLang(languages));
  const [theme, setTheme] = useState(initialTheme);
  const [current, setCurrent] = useState(() =>
    screenFromHash(typeof window === "undefined" ? "" : window.location.hash, screens),
  );

  const stageRef = useRef(null);
  const navRef = useRef(null);

  const go = useCallback((id) => {
    window.location.hash = `/${id}`;
  }, []);

  const site = useMemo(
    () => makeSite({ profile, lang, screens, current, go }),
    [profile, lang, screens, current, go],
  );
  const { ui, labelOf, t } = site;
  const index = screens.findIndex((screen) => screen.id === current);
  const screen = screens[index];
  const Screen = SCREEN_COMPONENTS[screen.type];
  const name = fullName(profile.identity);

  useEffect(() => {
    const onHash = () => setCurrent(screenFromHash(window.location.hash, screens));
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [screens]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.target.closest?.("input, textarea, select, [contenteditable]")) return;
      const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
      const target = screens[index + step];
      if (step !== 0 && target) go(target.id);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [screens, index, go]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    document.title =
      screen.type === "profile"
        ? `${name} — ${t(profile.identity.headline)}`
        : `${labelOf(screen)} · ${name}`;
  }, [screen, name, labelOf, t, profile]);

  /* A new screen starts at its top, and on narrow layouts the scrolling menu
     brings the active item into view. */
  useEffect(() => {
    stageRef.current?.scrollTo({ top: 0 });
    const menu = navRef.current;
    const active = menu?.querySelector('[aria-current="page"]');
    if (!menu || !active || menu.scrollWidth <= menu.clientWidth) return;
    const centred = active.offsetLeft - (menu.clientWidth - active.offsetWidth) / 2;
    menu.scrollTo({ left: centred, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }, [current]);

  /* ?qa adds a layout self-check used by the visual-qa skill. */
  useEffect(() => {
    if (!new URLSearchParams(window.location.search).has("qa")) return undefined;
    let cancelled = false;
    const timer = window.setTimeout(() => {
      import("./lib/qa.js").then(({ reportOverflow }) => !cancelled && reportOverflow());
    }, 600);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [current, lang]);

  const chooseLang = (code) => {
    setLang(code);
    remember("lang", code);
  };

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    remember("theme", next);
  };

  return (
    <SiteContext.Provider value={site}>
      <div className="app" data-screen={screen.id} data-type={screen.type}>
        <a className="skip" href="#stage">{ui.skip}</a>

        <a className="brand" href="#/profile">
          <span className="brand-mark" aria-hidden="true">{monogramOf(profile.identity)}</span>
          <span className="brand-text">
            <span className="brand-name">{name}</span>
            <span className="brand-role">{t(profile.identity.headline)}</span>
          </span>
        </a>

        <nav className="nav" aria-label={ui.nav.label} ref={navRef}>
          <ol>
            {screens.map((item, i) => (
              <li key={item.id}>
                <a href={`#/${item.id}`} aria-current={item.id === current ? "page" : undefined}>
                  <span className="nav-num">{pad(i + 1)}</span>
                  <span className="nav-label">{labelOf(item)}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="prefs">
          <div className="prefs-row">
            {languages.length > 1 && (
              <div className="seg" role="group" aria-label={ui.prefs.language}>
                {languages.map((code) => (
                  <button
                    key={code}
                    type="button"
                    lang={code}
                    aria-pressed={code === lang}
                    title={UI[code]?.languageName}
                    onClick={() => chooseLang(code)}
                  >
                    {code.toUpperCase()}
                  </button>
                ))}
              </div>
            )}
            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? ui.prefs.useLight : ui.prefs.useDark}
              title={theme === "dark" ? ui.prefs.useLight : ui.prefs.useDark}
            >
              <Icon id={theme === "dark" ? "sun" : "moon"} size={17} />
            </button>
          </div>
          <p className="prefs-hint" aria-hidden="true">
            <kbd>←</kbd><kbd>→</kbd> {ui.nav.keys}
          </p>
        </div>

        <div className="backdrop" aria-hidden="true" />

        <main className="stage" id="stage" ref={stageRef} tabIndex={-1}>
          <div className="screen" key={screen.id}>
            <Screen section={screen.section} />
            <Pager />
          </div>
        </main>
      </div>
    </SiteContext.Provider>
  );
}
