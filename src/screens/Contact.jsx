import { useState } from "react";
import Icon from "../components/Icon.jsx";
import { ExternalLink, ScreenHead } from "../components/bits.jsx";
import { useSite } from "../lib/site.jsx";
import { asset, fullName } from "../lib/text.js";

/** The closing screen: one line, one address, the same links as the hero. */
export default function Contact() {
  const { profile, t, ui } = useSite();
  const contact = profile.contact ?? {};
  const links = profile.links ?? {};
  const cv = t(links.cv);
  const profiles = links.profiles ?? [];
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(links.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable: the address is still on screen and linked */
    }
  };

  return (
    <div className="contact">
      <ScreenHead compact />
      <h1 className="contact-heading">{t(contact.heading) || ui.contact.heading}</h1>
      {contact.sub && <p className="lede">{t(contact.sub)}</p>}

      {links.email && (
        <p className="contact-email">
          <a className="email" href={`mailto:${links.email}`}>
            <Icon id="mail" size={22} />
            {links.email}
          </a>
          <button type="button" className="btn small" onClick={copy}>
            <Icon id={copied ? "check" : "copy"} size={14} />
            <span aria-live="polite">{copied ? ui.contact.copied : ui.contact.copy}</span>
          </button>
        </p>
      )}

      {(cv || profiles.length > 0) && (
        <ul className="profiles">
          {cv && (
            <li>
              <a className="btn" href={asset(cv)} download>
                <Icon id="download" />
                {ui.common.downloadCV}
              </a>
            </li>
          )}
          {profiles.map((entry) => (
            <li key={entry.url}>
              <ExternalLink href={entry.url}>{entry.label}</ExternalLink>
            </li>
          ))}
        </ul>
      )}

      <footer className="contact-meta">
        {(contact.meta ?? []).map((line, i) => (
          <span key={i}>{t(line)}</span>
        ))}
        <span>© {new Date().getFullYear()} {fullName(profile.identity)}</span>
      </footer>
    </div>
  );
}
