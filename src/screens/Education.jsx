import Icon from "../components/Icon.jsx";
import { ExternalLink, Logo, Notes, ScreenHead } from "../components/bits.jsx";
import { useSite } from "../lib/site.jsx";
import { formatRange } from "../lib/text.js";

/** Degrees and programs, one card each. */
export default function Education({ section }) {
  const { t, ui, lang } = useSite();
  return (
    <>
      <ScreenHead kicker={ui.education.count(section.items.length)} />
      <ul className="edu-list">
        {section.items.map((item) => (
          <li key={item.id}>
            <article className="edu">
              <Logo src={item.logo} name={t(item.org)} size={52} />
              <div className="edu-main">
                <h2 className="edu-title">{t(item.title)}</h2>
                <p className="edu-org">{t(item.org)}</p>
                {item.award && (
                  <p className="edu-award">
                    <Icon id="star" size={15} />
                    {t(item.award)}
                  </p>
                )}
                <Notes items={item.notes} />
                {item.url && (
                  <ExternalLink href={item.url}>{item.url.replace(/^https?:\/\/|\/$/g, "")}</ExternalLink>
                )}
              </div>
              <p className="edu-when">
                {formatRange(item.start, item.end, lang, ui.common.inProgress)}
              </p>
            </article>
          </li>
        ))}
      </ul>
    </>
  );
}
