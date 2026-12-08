import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Icon from "./components/Icon.jsx";
import { Pager } from "./components/bits.jsx";
import { UI } from "./i18n/ui.js";
import { initialLang, initialTheme, prefersReducedMotion, remember } from "./lib/prefs.js";
import { buildScreens, screenFromHash } from "./lib/screens.js";
import { SiteContext, makeSite } from "./lib/site.jsx";
import { asset, fullName, monogramOf } from "./lib/text.js";
import { SCREEN_COMPONENTS } from "./screens/index.js";

const pad = (number) => String(number).padStart(2, "0");

/* Changes what is on screen as one smooth move where the browser can do it
   (the View Transitions API): the outgoing screen slides away in the
   direction of travel, the title swaps, and the marker in the menu glides to
   its new place. `kind` is "forward", "back" or "fade"; the stylesheet reads
   it from <html data-dir>. Elsewhere, and under reduced motion, the change
   is immediate. */
function withTransition(kind, apply) {
  const root = document.documentElement;
  if (typeof document.startViewTransition !== "function" || prefersReducedMotion()) {
    apply();
    return;
  }
  root.dataset.dir = kind;
  const transition = document.startViewTransition(() => flushSync(apply));
  /* A second change before the first has finished skips the first; that is
     expected (fast arrow keys), not an error to report. */
  transition.ready.catch(() => {});
  transition.finished.catch(() => {});
}

/* The shell: a top bar with the owner and the screen's title, the stage that
   shows one screen at a time, and a bottom bar with the menu. Screens are
   addressed by hash (#/section-id), so the page works from any base path
   with no server rules. */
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
  /* Where the marker behind the menu's active item sits. Measured, so it can
     glide from one item to the next whatever their widths. */
  const [bar, setBar] = useState(null);
  const shownRef = useRef(current);
  /* Set by the arrow keys and the pager, so going from the last screen round
     to the first still moves forward. */
  const stepRef = useRef(0);

  const go = useCallback((id, step = 0) => {
    stepRef.current = step;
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
  /* Section screens are titled in the top bar; Profile and Contact open with
     a heading of their own. */
  const title = screen.section ? labelOf(screen) : null;

  useEffect(() => {
    const onHash = () => {
      const next = screenFromHash(window.location.hash, screens);
      const from = screens.findIndex((entry) => entry.id === shownRef.current);
      const to = screens.findIndex((entry) => entry.id === next);
      const step = stepRef.current || Math.sign(to - from);
      stepRef.current = 0;
      if (from === to) return;
      withTransition(step < 0 ? "back" : "forward", () => {
        shownRef.current = next;
        setCurrent(next);
      });
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [screens]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.target.closest?.("input, textarea, select, [contenteditable], dialog")) return;
      const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
      if (step === 0 || screens.length < 2) return;
      go(screens[(index + step + screens.length) % screens.length].id, step);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [screens, index, go]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    document.title =
      screen.type === "profile"
        ? `${name} — ${t(profile.identity.headline)}`
        : `${labelOf(screen)} · ${name}`;
  }, [screen, name, labelOf, t, profile]);

  /* A new screen starts at its top. Done before the browser paints, so the
     incoming screen is never caught at the old one's scroll position. */
  useLayoutEffect(() => {
    stageRef.current?.scrollTo({ top: 0 });
  }, [current]);

  useLayoutEffect(() => {
    const menu = navRef.current;
    if (!menu) return undefined;
    const measure = () => {
      const active = menu.querySelector('[aria-current="page"]');
      if (!active) return;
      setBar((previous) =>
        previous?.left === active.offsetLeft && previous?.width === active.offsetWidth
          ? previous
          : { left: active.offsetLeft, width: active.offsetWidth },
      );
    };
    measure();
    if (typeof ResizeObserver !== "function") return undefined;
    /* Fonts arriving and the window resizing both move the items. */
    const observer = new ResizeObserver(measure);
    observer.observe(menu);
    observer.observe(menu.firstElementChild);
    return () => observer.disconnect();
  }, [current, lang]);

  /* When the menu is wider than the bar, bring the active item into view. */
  useEffect(() => {
    const menu = navRef.current;
    const active = menu?.querySelector('[aria-current="page"]');
    if (!menu || !active || menu.scrollWidth <= menu.clientWidth) return;
    const centred = active.offsetLeft - (menu.clientWidth - active.offsetWidth) / 2;
    menu.scrollTo({ left: centred, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }, [current, lang]);

  /* Once the first screen is up, fetch what the others will ask for (their
     pictures, the globe's coastlines), so moving on never waits. */
  useEffect(() => {
    const items = (profile.sections ?? []).flatMap((section) => section.items ?? []);
    const warm = () => {
      for (const item of items) if (item.image) new Image().src = asset(item.image);
      if (items.some((item) => item.coords)) import("./data/land.js").catch(() => {});
    };
    if ("requestIdleCallback" in window) {
      const handle = window.requestIdleCallback(warm, { timeout: 1500 });
      return () => window.cancelIdleCallback(handle);
    }
    const timer = window.setTimeout(warm, 400);
    return () => window.clearTimeout(timer);
  }, [profile]);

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
    if (code === lang) return;
    remember("lang", code);
    withTransition("fade", () => setLang(code));
  };

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    remember("theme", next);
    withTransition("fade", () => setTheme(next));
  };

  return (
    <SiteContext.Provider value={site}>
      <div className="app" data-screen={screen.id} data-type={screen.type}>
        <a className="skip" href="#stage">{ui.skip}</a>

        <div className="backdrop" aria-hidden="true">
          <i className="bd-band" />
          <i className="bd-band bd-band-2" />
          <i className="bd-shape bd-shape-1" />
          <i className="bd-shape bd-shape-2" />
          <i className="bd-shape bd-shape-3" />
        </div>

        <header className="top">
          <div className="top-main">
            <a className="brand" href={`#/${screens[0].id}`}>
              <span className="brand-mark" aria-hidden="true">{monogramOf(profile.identity)}</span>
              <span className="brand-text">
                <span className="brand-name">{name}</span>
                <span className="brand-role">{t(profile.identity.headline)}</span>
              </span>
            </a>
            {title && (
              <h1
                className="top-title"
                key={`${screen.id}-${lang}`}
                data-text={title}
                style={{ "--title-len": Array.from(title).length }}
              >
                {title}
              </h1>
            )}
          </div>

          <div className="prefs">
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
        </header>

        <main className="stage" id="stage" ref={stageRef} tabIndex={-1}>
          <div className="screen" key={screen.id}>
            <Screen section={screen.section} />
          </div>
        </main>

        <footer className="dock">
          <p className="dock-index" aria-hidden="true">
            <b>{pad(index + 1)}</b> / {pad(screens.length)}
          </p>
          <nav className="nav" aria-label={ui.nav.label} ref={navRef}>
            <ol>
              {screens.map((item) => (
                <li key={item.id}>
                  <a href={`#/${item.id}`} aria-current={item.id === current ? "page" : undefined}>
                    {labelOf(item)}
                  </a>
                </li>
              ))}
            </ol>
            <span
              className="nav-bar"
              aria-hidden="true"
              hidden={!bar}
              style={bar ? { width: bar.width, transform: `translateX(${bar.left}px) skewX(-14deg)` } : undefined}
            />
          </nav>
          <Pager />
        </footer>
      </div>
    </SiteContext.Provider>
  );
}
