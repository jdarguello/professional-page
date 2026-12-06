import { useState } from "react";
import Icon from "../components/Icon.jsx";
import { ExternalLink, ScreenHead, cx } from "../components/bits.jsx";
import { useSite } from "../lib/site.jsx";

/** Certifications and licences, grouped by category.
    The side panel is both the summary and the filter: one row per category
    with its count and a bar scaled to the largest category. The bars share
    the accent colour, so the panel works for any hue and any number of
    categories; names and counts carry the meaning, never colour alone. */
export default function Credentials({ section }) {
  const { t, ui } = useSite();
  const categories = section.categories;
  const total = categories.reduce((sum, category) => sum + category.items.length, 0);
  const largest = Math.max(...categories.map((category) => category.items.length));
  const [activeId, setActiveId] = useState(null);
  const active = categories.find((category) => category.id === activeId) ?? null;
  const shown = active ? [active] : categories;
  const toggle = (id) => setActiveId((previous) => (previous === id ? null : id));

  const kicker = `${ui.credentials.count(total)} · ${ui.credentials.categories(categories.length)}`;

  return (
    <>
      <ScreenHead kicker={kicker} />
      <div className="creds">
        <aside className="creds-side">
          <p className="creds-total">
            <b>{active ? active.items.length : total}</b>
            <span>{t(active ? active.name : section.label)}</span>
          </p>

          <ul className={cx("tally", active && "has-active")}>
            <li>
              <button type="button" aria-pressed={!active} onClick={() => setActiveId(null)}>
                <span className="tally-name">{ui.common.all}</span>
                <span className="tally-count">{total}</span>
              </button>
            </li>
            {categories.map((category) => (
              <li key={category.id}>
                <button
                  type="button"
                  aria-pressed={active?.id === category.id}
                  onClick={() => toggle(category.id)}
                >
                  <span className="tally-name">{t(category.name)}</span>
                  <span className="tally-count">{category.items.length}</span>
                  <span className="tally-bar" aria-hidden="true">
                    <i style={{ width: `${((category.items.length / largest) * 100).toFixed(1)}%` }} />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </aside>

        <div className="registry" aria-live="polite">
          {shown.map((category) => (
            <section key={category.id}>
              <h2 className="sub">{t(category.name)}</h2>
              <ul>
                {category.items.map((item, i) => (
                  <li className="cred" key={i}>
                    <div className="cred-main">
                      <p className="cred-name">
                        {t(item.name)}
                        {item.featured && (
                          <span className="cred-star" title={ui.common.featured}>
                            <Icon id="star" size={13} />
                            <span className="sr-only">{ui.common.featured}</span>
                          </span>
                        )}
                      </p>
                      <p className="cred-meta">{item.issuer} · {item.year}</p>
                    </div>
                    <div className="cred-side">
                      {item.level && <span className="badge">{t(item.level)}</span>}
                      {item.url && <ExternalLink href={item.url}>{ui.common.verify}</ExternalLink>}
                    </div>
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
