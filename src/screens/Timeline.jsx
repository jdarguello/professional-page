import { useId, useState } from "react";
import Icon from "../components/Icon.jsx";
import { Chips, ExternalLink, Logo, Notes, ScreenHead, cx } from "../components/bits.jsx";
import { useSite } from "../lib/site.jsx";
import { formatRange, yearOf } from "../lib/text.js";

function Entry({ item, open, onToggle }) {
  const { t, ui, lang } = useSite();
  const panelId = useId();
  const hasDetail = Boolean(item.notes?.length || item.tags?.length || item.url);
  const current = item.end === null;

  const summary = (
    <>
      <Logo src={item.logo} name={t(item.org)} />
      <span className="tl-meta">
        <span className="tl-title">{t(item.title)}</span>
        <span className="tl-org">
          {t(item.org)}
          {item.location && <> · {t(item.location)}</>}
        </span>
      </span>
      <span className="tl-badges">
        {item.kind && <span className="badge">{t(item.kind)}</span>}
        {current && <span className="badge live">{ui.common.current}</span>}
      </span>
    </>
  );

  return (
    <li className={cx("tl-item", open && hasDetail && "is-open", current && "is-current")}>
      <p className="tl-date">{formatRange(item.start, item.end, lang, ui.common.present)}</p>
      <span className="tl-rail" aria-hidden="true"><i className="tl-dot" /></span>
      <div className="tl-card">
        <h3 className="tl-h">
          {hasDetail ? (
            <button
              type="button"
              className="tl-head"
              aria-expanded={open}
              aria-controls={panelId}
              onClick={onToggle}
            >
              {summary}
              <Icon id="chevron" className="tl-chev" />
            </button>
          ) : (
            <span className="tl-head">{summary}</span>
          )}
        </h3>
        {hasDetail && (
          <div className="tl-detail" id={panelId} inert={!open}>
            <div className="tl-detail-in">
              <div className="tl-detail-body">
                <Notes items={item.notes} />
                <Chips items={item.tags} />
                {item.url && (
                  <ExternalLink href={item.url}>{item.url.replace(/^https?:\/\/|\/$/g, "")}</ExternalLink>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </li>
  );
}

/** Roles on a vertical line, optionally in named groups. Used for careers,
    community work, volunteering — anything with a title, a place and dates. */
export default function Timeline({ section }) {
  const { t, ui } = useSite();
  const items = section.groups.flatMap((group) => group.items);
  const [openId, setOpenId] = useState(items[0]?.id ?? null);
  const firstYear = items.map((item) => yearOf(item.start)).sort()[0];
  const kicker = [ui.timeline.count(items.length), firstYear && ui.timeline.since(firstYear)]
    .filter(Boolean)
    .join(" · ");

  return (
    <>
      <ScreenHead kicker={kicker} />
      <div className="tl-groups">
        {section.groups.map((group, g) => (
          <section className="tl-group" key={g}>
            {group.name && <h2 className="sub">{t(group.name)}</h2>}
            <ol className="tl">
              {group.items.map((item) => (
                <Entry
                  key={item.id}
                  item={item}
                  open={openId === item.id}
                  onToggle={() => setOpenId(openId === item.id ? null : item.id)}
                />
              ))}
            </ol>
          </section>
        ))}
      </div>
    </>
  );
}
