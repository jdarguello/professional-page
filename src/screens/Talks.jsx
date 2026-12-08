import { useEffect, useRef, useState } from "react";
import DeckViewer from "../components/DeckViewer.jsx";
import Globe from "../components/Globe.jsx";
import Icon from "../components/Icon.jsx";
import Motif from "../components/Motif.jsx";
import { ScreenHead } from "../components/bits.jsx";
import { deckUrl, isDeck } from "../lib/decks.js";
import { prefersReducedMotion } from "../lib/prefs.js";
import { TALK_CATEGORIES } from "../lib/screens.js";
import { useSite } from "../lib/site.jsx";
import { asset, flagOf, formatCoords, formatDate, regionName, yearOf } from "../lib/text.js";

/* The links a talk can carry, in the order they are offered, with their icon. */
const LINKS = [
  ["slides", "slides"],
  ["talk", "mic"],
  ["video", "play"],
  ["event", "ticket"],
];

const pad = (number) => String(number).padStart(2, "0");

/* Talks given in the same place share one marker on the globe. */
const placeKey = (coords) => coords.map((value) => value.toFixed(1)).join(",");

/** A console for talks: the selected one in full, the list by year beside
    it, and a globe that turns to wherever it was given. The filter narrows
    all three to one kind of talk. */
export default function Talks({ section }) {
  const { t, ui, lang } = useSite();
  const items = section.items;
  const [filter, setFilter] = useState(null);
  const [selectedId, setSelectedId] = useState(items[0].id);
  /* The slide deck open in the viewer, if any: its talk, and a number that is
     new at every opening. The viewer tells us it has closed a moment after it
     closes; a deck opened again in that moment gets a viewer of its own
     instead of the one on its way out. */
  const [deck, setDeck] = useState(null);
  const openings = useRef(0);
  const cardRef = useRef(null);
  const rosterRef = useRef(null);

  const categories = TALK_CATEGORIES.filter((category) => items.some((item) => item.category === category));
  const shown = filter ? items.filter((item) => item.category === filter) : items;
  const selected = shown.find((item) => item.id === selectedId) ?? shown[0];

  const countries = new Set(items.map((item) => item.country).filter(Boolean));
  const kicker = [
    ui.talks.count(items.length),
    countries.size > 0 && ui.talks.countries(countries.size),
  ]
    .filter(Boolean)
    .join(" · ");

  const years = [];
  for (const item of shown) {
    const year = yearOf(item.date);
    const last = years[years.length - 1];
    if (last?.year === year) last.items.push(item);
    else years.push({ year, items: [item] });
  }

  const placeOf = (item) =>
    [t(item.city), item.country && regionName(item.country, lang)].filter(Boolean).join(", ");
  const where = (item) => placeOf(item) || ui.common.online;

  const hasMap = items.some((item) => item.coords);
  const places = [];
  for (const item of shown) {
    if (!item.coords) continue;
    const key = placeKey(item.coords);
    const known = places.find((entry) => entry.key === key);
    if (known) known.ids.push(item.id);
    else places.push({ key, coords: item.coords, name: t(item.city) || placeOf(item) || key, ids: [item.id] });
  }
  for (const entry of places) entry.count = entry.ids.length;

  const select = (id) => {
    setSelectedId(id);
    const card = cardRef.current;
    if (!card) return;
    const { top } = card.getBoundingClientRect();
    if (top < 0 || top > window.innerHeight * 0.6) {
      card.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
    }
  };

  /* Picking a place on the globe opens its talk; picking it again steps
     through the others given there. */
  const pick = (key) => {
    const ids = places.find((entry) => entry.key === key)?.ids ?? [];
    if (ids.length === 0) return;
    setSelectedId(ids[(ids.indexOf(selected.id) + 1) % ids.length]);
  };

  /* Keep the selected row in view when the choice came from the globe. */
  useEffect(() => {
    const list = rosterRef.current;
    const row = list?.querySelector('[aria-pressed="true"]');
    if (!list || !row || list.scrollHeight <= list.clientHeight) return;
    const outer = list.getBoundingClientRect();
    const inner = row.getBoundingClientRect();
    if (inner.top < outer.top) list.scrollTop -= outer.top - inner.top + 8;
    else if (inner.bottom > outer.bottom) list.scrollTop += inner.bottom - outer.bottom + 8;
  }, [selected.id]);

  const links = LINKS.filter(([key]) => selected.links?.[key]);
  const flag = flagOf(selected.country);

  /* A deck's button is a real link to the deck, so it can be copied or
     opened in a tab; a plain click shows the deck here instead. */
  const openDeck = (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    openings.current += 1;
    setDeck({ id: selected.id, opening: openings.current });
  };
  const deckTalk = deck && items.find((item) => item.id === deck.id && isDeck(item.links?.slides));

  return (
    <>
      <ScreenHead kicker={kicker}>
        {categories.length > 1 && (
          <div className="talk-filter" role="group" aria-label={ui.talks.filter}>
            <button type="button" className="filter-chip" aria-pressed={!filter} onClick={() => setFilter(null)}>
              {ui.common.all}
              <b>{items.length}</b>
            </button>
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className="filter-chip"
                aria-pressed={filter === category}
                onClick={() => setFilter(filter === category ? null : category)}
              >
                {ui.talks.categories[category]}
                <b>{items.filter((item) => item.category === category).length}</b>
              </button>
            ))}
          </div>
        )}
      </ScreenHead>

      <div className={hasMap ? "talks has-map" : "talks"}>
        <article className="talk-card" ref={cardRef} aria-live="polite">
          <div className="talk-media" key={selected.id}>
            {selected.image ? <img src={asset(selected.image)} alt="" /> : <Motif seed={selected.id} />}
            <span className="talk-stamp">{formatDate(selected.date, lang)}</span>
            <span className="talk-cat">{ui.talks.categories[selected.category]}</span>
          </div>
          <div className="talk-body" key={`${selected.id}-${lang}`}>
            <p className="talk-event">{t(selected.event)}</p>
            <h2 className="talk-title">{t(selected.title)}</h2>
            <p className="talk-where">
              {flag ? <span className="flag" aria-hidden="true">{flag}</span> : <Icon id="pin" size={13} />}
              {where(selected)}
            </p>
            {selected.desc && <p className="talk-desc">{t(selected.desc)}</p>}
            {links.length > 0 && (
              <ul className="talk-links">
                {links.map(([key, icon]) => (
                  <li key={key}>
                    {isDeck(selected.links[key]) ? (
                      <a className="btn small" href={deckUrl(selected.links[key])} data-deck onClick={openDeck}>
                        <Icon id={icon} size={15} />
                        {ui.talks[key]}
                        <Icon id="expand" size={12} />
                      </a>
                    ) : (
                      <a className="btn small" href={selected.links[key]} target="_blank" rel="noopener noreferrer">
                        <Icon id={icon} size={15} />
                        {ui.talks[key]}
                        <Icon id="arrow-up-right" size={12} />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </article>

        <div className="roster" role="group" aria-label={ui.talks.list} ref={rosterRef}>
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
                      <span className="roster-meta">
                        <span className="roster-where">
                          {flagOf(item.country) && (
                            <span className="flag" aria-hidden="true">{flagOf(item.country)}</span>
                          )}
                          {t(item.city) || where(item)}
                        </span>
                        <span className="roster-cat">{ui.talks.categories[item.category]}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        {hasMap && (
          <section className="talk-map" aria-label={ui.talks.map}>
            <p className="map-head">
              <span>
                <b>{pad(shown.indexOf(selected) + 1)}</b> / {pad(shown.length)}
              </span>
              <span>{formatDate(selected.date, lang)}</span>
            </p>
            <Globe
              places={places}
              activeKey={selected.coords ? placeKey(selected.coords) : null}
              onPick={pick}
              label={ui.talks.map}
              pickLabel={ui.talks.talksIn}
            />
            <p className="map-foot">
              <span className="map-place">
                {selected.coords
                  ? [placeOf(selected), formatCoords(selected.coords, lang)].filter(Boolean).join(" · ")
                  : ui.common.online}
              </span>
              <span className="map-hint">{ui.talks.mapHint}</span>
            </p>
          </section>
        )}
      </div>

      {deckTalk && (
        <DeckViewer
          key={deck.opening}
          src={deckUrl(deckTalk.links.slides)}
          title={t(deckTalk.title)}
          onClose={() => setDeck((now) => (now === deck ? null : now))}
        />
      )}
    </>
  );
}
