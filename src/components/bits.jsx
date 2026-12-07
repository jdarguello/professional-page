import Icon from "./Icon.jsx";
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

/** Screen title block: position, title, a derived kicker and the optional intro.
    `compact` keeps only the position line, for screens with their own heading. */
export function ScreenHead({ kicker, compact = false }) {
  const { screens, current, labelOf, t } = useSite();
  const index = Math.max(0, screens.findIndex((screen) => screen.id === current));
  const screen = screens[index];
  const intro = screen.section?.intro;
  return (
    <header className={cx("head", compact && "head-compact")}>
      <span className="ghost" aria-hidden="true">{pad(index + 1)}</span>
      <p className="head-num">
        <b>{pad(index + 1)}</b>
        <span>/ {pad(screens.length)}</span>
        {compact && <span className="head-num-label">{labelOf(screen)}</span>}
      </p>
      {!compact && <h1>{labelOf(screen)}</h1>}
      {kicker && <p className="head-kicker">{kicker}</p>}
      {intro && <p className="head-intro">{t(intro)}</p>}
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
      href={asset(file)}
      download={extension ? `${saveAs}.${extension}` : saveAs}
    >
      <Icon id="download" />
      {ui.common.downloadCV}
      {extension && <span className="btn-tag">{extension.toUpperCase()}</span>}
    </a>
  );
}

/** Previous / next links at the foot of every screen. */
export function Pager() {
  const { screens, current, labelOf, ui } = useSite();
  const index = screens.findIndex((screen) => screen.id === current);
  const previous = screens[index - 1];
  const next = screens[index + 1];
  return (
    <nav className="pager" aria-label={`${ui.nav.previous} / ${ui.nav.next}`}>
      {previous ? (
        <a className="pager-link" href={`#/${previous.id}`}>
          <small><Icon id="arrow-left" size={12} /> {ui.nav.previous}</small>
          <span>{labelOf(previous)}</span>
        </a>
      ) : (
        <span />
      )}
      {next && (
        <a className="pager-link pager-next" href={`#/${next.id}`}>
          <small>{ui.nav.next} <Icon id="arrow-right" size={12} /></small>
          <span>{labelOf(next)}</span>
        </a>
      )}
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
