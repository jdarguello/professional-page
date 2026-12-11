import Icon from "./Icon.jsx";
import { cvUrl } from "../lib/cv.js";
import { useSite } from "../lib/site.jsx";
import { asset, fileExtension, fullName, initials } from "../lib/text.js";

export const cx = (...names) => names.filter(Boolean).join(" ");

const pad = (number) => String(number).padStart(2, "0");

/** An organisation mark: the supplied image, or its initials until one exists. */
export function Logo({ src, name, size = 44 }) {
  return (
    <span className={cx("logo", src && "has-image")} style={{ "--logo": `${size}px` }}>
      {src ? (
        <img src={asset(src)} alt="" loading="lazy" decoding="async" />
      ) : (
        <span aria-hidden="true">{initials(name)}</span>
      )}
    </span>
  );
}

/** What opens every screen under the title in the top bar: its position, a
    derived kicker ("7 talks · 2 countries") and the optional intro. Children
    sit beside the text, for a screen's own controls. A screen with its own
    heading passes no kicker and gets its name on that line instead. */
export function ScreenHead({ kicker, children }) {
  const { screens, current, labelOf, t } = useSite();
  const index = Math.max(0, screens.findIndex((screen) => screen.id === current));
  const screen = screens[index];
  const intro = screen.section?.intro;
  return (
    <header className="head">
      <div className="head-text">
        <p className="head-kicker">
          <b>{pad(index + 1)}</b>
          <i aria-hidden="true">//</i>
          <span>{kicker ?? labelOf(screen)}</span>
        </p>
        {intro && <p className="head-intro">{t(intro)}</p>}
      </div>
      {children}
    </header>
  );
}

export function ExternalLink({ href, children, className = "xlink" }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <Icon id="arrow-up-right" size={14} />
    </a>
  );
}

/** The CV download, or nothing when the profile has no CV. Names the file type
    on the button, and saves the file under the owner's name instead of
    whatever it is called on the server. */
export function CvLink({ primary = false }) {
  const { profile, t, ui } = useSite();
  const file = t(profile.links?.cv);
  if (!file) return null;
  const extension = fileExtension(file);
  const saveAs = ui.common.cvFileName(fullName(profile.identity));
  return (
    <a
      className={cx("btn", primary && "primary")}
      href={cvUrl(file)}
      download={extension ? `${saveAs}.${extension}` : saveAs}
    >
      <Icon id="download" />
      {ui.common.downloadCV}
      {extension && <span className="btn-tag">{extension.toUpperCase()}</span>}
    </a>
  );
}

/** Previous / next, in the bottom bar. They wrap around, like the arrow keys. */
export function Pager() {
  const { screens, current, labelOf, ui, go } = useSite();
  if (screens.length < 2) return null;
  const index = Math.max(0, screens.findIndex((screen) => screen.id === current));
  const previous = screens[(index - 1 + screens.length) % screens.length];
  const next = screens[(index + 1) % screens.length];
  /* A plain click keeps its direction of travel (the last screen leads
     forward to the first); a modified click is left to the browser. */
  const step = (event, target, direction) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    go(target.id, direction);
  };
  return (
    <nav className="pager" aria-label={`${ui.nav.previous} / ${ui.nav.next}`}>
      <a
        className="pager-link pager-previous"
        href={`#/${previous.id}`}
        title={`${ui.nav.previous}: ${labelOf(previous)}`}
        onClick={(event) => step(event, previous, -1)}
      >
        <Icon id="arrow-left" size={14} />
        <span className="sr-only">{ui.nav.previous}: {labelOf(previous)}</span>
      </a>
      <a
        className="pager-link pager-next"
        href={`#/${next.id}`}
        title={`${ui.nav.next}: ${labelOf(next)}`}
        onClick={(event) => step(event, next, 1)}
      >
        <Icon id="arrow-right" size={14} />
        <span className="sr-only">{ui.nav.next}: {labelOf(next)}</span>
      </a>
      <span className="pager-hint" aria-hidden="true">{ui.nav.keys}</span>
    </nav>
  );
}

/** Dash-marked list of sentences. */
export function Notes({ items }) {
  const { t } = useSite();
  if (!items?.length) return null;
  return (
    <ul className="notes">
      {items.map((note, i) => (
        <li key={i}>{t(note)}</li>
      ))}
    </ul>
  );
}

export function Chips({ items, className }) {
  const { t } = useSite();
  if (!items?.length) return null;
  return (
    <ul className={cx("chips", className)}>
      {items.map((item, i) => (
        <li key={i} className="chip">{t(item)}</li>
      ))}
    </ul>
  );
}
