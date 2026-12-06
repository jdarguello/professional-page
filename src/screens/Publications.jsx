import { ExternalLink, ScreenHead } from "../components/bits.jsx";
import { useSite } from "../lib/site.jsx";
import { formatDate } from "../lib/text.js";

/** Papers, articles, theses, book chapters: a dated reading list. */
export default function Publications({ section }) {
  const { t, ui, lang } = useSite();
  return (
    <>
      <ScreenHead kicker={ui.publications.count(section.items.length)} />
      <ol className="pubs">
        {section.items.map((item) => (
          <li className="pub" key={item.id}>
            <p className="pub-date">{formatDate(item.date, lang)}</p>
            <div className="pub-main">
              <h2 className="pub-title">{t(item.title)}</h2>
              {item.authors && <p className="pub-authors">{item.authors}</p>}
              {item.venue && <p className="pub-venue">{t(item.venue)}</p>}
            </div>
            <div className="pub-side">
              {item.kind && <span className="badge">{t(item.kind)}</span>}
              {item.url && <ExternalLink href={item.url}>{ui.common.read}</ExternalLink>}
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}
