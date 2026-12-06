import Motif from "../components/Motif.jsx";
import { Chips, ExternalLink, ScreenHead } from "../components/bits.jsx";
import { useSite } from "../lib/site.jsx";
import { asset } from "../lib/text.js";

/** A grid of cards. Each card draws its own artwork unless an image is given. */
export default function Projects({ section }) {
  const { t, ui } = useSite();
  return (
    <>
      <ScreenHead kicker={ui.projects.count(section.items.length)} />
      <ul className="cards">
        {section.items.map((item) => (
          <li key={item.id}>
            <article className="project">
              <div className="project-art">
                {item.image ? <img src={asset(item.image)} alt="" loading="lazy" /> : <Motif seed={item.id} />}
                {item.tag && <span className="badge solid">{t(item.tag)}</span>}
              </div>
              <div className="project-body">
                <h2 className="project-name">{t(item.name)}</h2>
                <p className="project-desc">{t(item.desc)}</p>
                <Chips items={item.tech} className="project-tech" />
                {(item.url || item.repo) && (
                  <p className="project-links">
                    {item.url && <ExternalLink href={item.url}>{ui.common.website}</ExternalLink>}
                    {item.repo && <ExternalLink href={item.repo}>{ui.common.repository}</ExternalLink>}
                  </p>
                )}
              </div>
            </article>
          </li>
        ))}
      </ul>
    </>
  );
}
