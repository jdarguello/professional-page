import { useRef, useState } from "react";
import Icon from "../components/Icon.jsx";
import Motif from "../components/Motif.jsx";
import { ExternalLink, ScreenHead } from "../components/bits.jsx";
import { prefersReducedMotion } from "../lib/prefs.js";
import { useSite } from "../lib/site.jsx";
import { asset, formatDate, regionName, yearOf } from "../lib/text.js";

/** A featured talk beside the full list, grouped by year. */
export default function Talks({ section }) {
  const { t, ui, lang } = useSite();
  const items = section.items;
  const [selectedId, setSelectedId] = useState(items[0].id);
  const selected = items.find((item) => item.id === selectedId) ?? items[0];
  const cardRef = useRef(null);

  const countries = new Set(items.map((item) => item.country).filter(Boolean));
  const kicker = [
    ui.talks.count(items.length),
    countries.size > 0 && ui.talks.countries(countries.size),
  ]
    .filter(Boolean)
    .join(" · ");

  const years = [];
  for (const item of items) {
    const year = yearOf(item.date);
    const last = years[years.length - 1];
    if (last?.year === year) last.items.push(item);
    else years.push({ year, items: [item] });
  }

  const where = (item) =>
    [t(item.city), item.country && regionName(item.country, lang)].filter(Boolean).join(", ") ||
    ui.common.online;

  const select = (id) => {
    setSelectedId(id);
    const card = cardRef.current;
    if (!card) return;
    const { top } = card.getBoundingClientRect();
    if (top < 0 || top > window.innerHeight * 0.6) {
      card.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
    }
  };

  const links = [
    selected.links?.event && [ui.talks.event, selected.links.event],
    selected.links?.slides && [ui.talks.slides, selected.links.slides],
    selected.links?.video && [ui.talks.video, selected.links.video],
  ].filter(Boolean);

  return (
    <>
      <ScreenHead kicker={kicker} />
      <div className="talks">
        <article className="talk-card" ref={cardRef} aria-live="polite">
          <div className="talk-media">
            {selected.image ? (
              <img key={selected.id} src={asset(selected.image)} alt="" />
            ) : (
              <Motif key={selected.id} seed={selected.id} />
            )}
            <span className="talk-stamp">{formatDate(selected.date, lang)}</span>
          </div>
          <div className="talk-body">
            <p className="talk-event">{t(selected.event)}</p>
            <h2 className="talk-title">{t(selected.title)}</h2>
            <p className="talk-where"><Icon id="pin" size={13} /> {where(selected)}</p>
            {selected.desc && <p className="talk-desc">{t(selected.desc)}</p>}
            {links.length > 0 && (
              <p className="talk-links">
                {links.map(([label, href]) => (
                  <ExternalLink key={label} href={href}>{label}</ExternalLink>
                ))}
              </p>
            )}
          </div>
        </article>

        <div className="roster" role="group" aria-label={ui.talks.list}>
          {years.map(({ year, items: list }) => (
            <section key={year}>
              <h2 className="sub">{year}</h2>
              <ul>
                {list.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      className="roster-item"
                      aria-pressed={item.id === selected.id}
                      onClick={() => select(item.id)}
                    >
                      <span className="roster-event">{t(item.event)}</span>
                      <span className="roster-title">{t(item.title)}</span>
                      <span className="roster-where">{where(item)}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
