import { useEffect, useState } from "react";
import Icon from "../components/Icon.jsx";
import Motif from "../components/Motif.jsx";
import { Chips, CvLink, ExternalLink, cx } from "../components/bits.jsx";
import { prefersReducedMotion } from "../lib/prefs.js";
import { useSite } from "../lib/site.jsx";
import { asset, fullName, monogramOf } from "../lib/text.js";

/** Cycles through the roles; holds the first one under reduced motion. */
function Roles({ roles }) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (roles.length < 2 || prefersReducedMotion()) return undefined;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % roles.length), 2800);
    return () => window.clearInterval(timer);
  }, [roles.length]);
  const shown = roles[index % roles.length];
  return (
    <p className="roles">
      <span className="roles-mark" aria-hidden="true" />
      <span className="sr-only">{roles.join(", ")}</span>
      <span key={shown} className="roles-text" aria-hidden="true">{shown}</span>
    </p>
  );
}

export default function Profile() {
  const { profile, t, ui } = useSite();
  const { identity } = profile;
  const links = profile.links ?? {};
  const roles = (identity.roles ?? []).map(t);
  const hasCv = Boolean(t(links.cv));
  const profiles = links.profiles ?? [];
  const highlights = identity.highlights ?? [];
  const about = identity.about ?? [];
  const skills = identity.skills ?? [];
  const name = fullName(identity);
  /* Characters in the longer name line; the stylesheet sizes the name from it. */
  const nameLength = Math.max(
    Array.from(identity.name.given).length,
    Array.from(identity.name.family).length + 1,
  );

  return (
    <>
      <section className="hero">
        <div className="hero-main">
          <p className="eyebrow">
            {identity.location && (
              <span><Icon id="pin" size={13} /> {t(identity.location)}</span>
            )}
            <span>{t(identity.headline)}</span>
          </p>
          <h1 className="name" aria-label={name} style={{ "--name-len": nameLength }}>
            <span className="given">{identity.name.given}</span>
            <span className="family">
              {identity.name.family}
              <i className="name-dot" aria-hidden="true">.</i>
            </span>
          </h1>
          {roles.length > 0 && <Roles roles={roles} />}
          <p className="lede">{t(identity.summary)}</p>
          {/* One main action: the CV when there is one, with the way to Contact
              beside it; without a CV, the way to Contact is the main one. */}
          <div className="actions">
            <CvLink primary />
            <a className={cx("btn", !hasCv && "primary")} href="#/contact">
              {ui.common.getInTouch}
              <Icon id="arrow-right" />
            </a>
          </div>
          {profiles.length > 0 && (
            <ul className="profiles">
              {profiles.map((entry) => (
                <li key={entry.url}>
                  <ExternalLink href={entry.url}>{entry.label}</ExternalLink>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="hero-side">
          <figure className="portrait">
            <div className="portrait-frame">
              {identity.photo ? (
                <img src={asset(identity.photo)} alt={name} fetchPriority="high" />
              ) : (
                <>
                  <Motif seed={name} />
                  <span className="portrait-mono" aria-hidden="true">{monogramOf(identity)}</span>
                </>
              )}
            </div>
            {identity.availability && (
              <figcaption className="availability">
                <i aria-hidden="true" />
                {t(identity.availability)}
              </figcaption>
            )}
          </figure>
        </div>
      </section>

      {highlights.length > 0 && (
        <dl className="stats">
          {highlights.map((stat, i) => (
            <div className="stat" key={i}>
              <dt>{t(stat.label)}</dt>
              <dd>{stat.value}</dd>
            </div>
          ))}
        </dl>
      )}

      {(about.length > 0 || skills.length > 0) && (
        <section className="about">
          {about.length > 0 && (
            <div className="about-text">
              <h2 className="sub">{ui.profile.about}</h2>
              {about.map((paragraph, i) => (
                <p key={i}>{t(paragraph)}</p>
              ))}
            </div>
          )}
          {skills.length > 0 && (
            <div className="about-skills">
              <h2 className="sub">{ui.profile.skills}</h2>
              <dl className="skills">
                {skills.map((group, i) => (
                  <div key={i}>
                    <dt>{t(group.name)}</dt>
                    <dd><Chips items={group.items} /></dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </section>
      )}
    </>
  );
}
