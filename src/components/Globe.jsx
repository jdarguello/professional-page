import { useEffect, useMemo, useRef, useState } from "react";
import { between, countAt, gridPath, labelPlan, landPath, nameShows, place, sideAt, viewOf } from "../lib/geo.js";
import { prefersReducedMotion } from "../lib/prefs.js";

const SIZE = 400;
const CENTRE = SIZE / 2;
const RADIUS = 178;
const DEGREES_PER_UNIT = 180 / (Math.PI * RADIUS);
const TURN_MS = 900;

/* What is drawn at a marker, in the globe's units, for src/lib/geo.js to
   place the labels by. */
const LOOK = {
  reach: 40, // dots closer than this, seen face on, are neighbours
  corner: [8, -7], // from a dot to the near corner of its count, when it has no neighbour
  dot: 5.5, // the room to leave round a dot
  air: 3, // and round a count
  gap: 14, // from a dot to its name
  over: 9.3, // how far a name reaches above its dot
  under: 7.9, // and below it
};
const EDGE = 70; // a name changes side when its dot is further than this from the middle
const FADE = 16; // a name arriving with its place fades in over this much room

/* Both labels are set in the monospaced face, at the sizes .marker-name and
   .marker-count have in app.css, so the width of a label is its length
   times one advance: 0.6 em a character, plus the letter-spacing of a name.
   The figures of a count are 0.73 em tall. */
const NAME_ADVANCE = 13 * 0.7;
const COUNT_ADVANCE = 10.5 * 0.6;
const COUNT_HEIGHT = 10.5 * 0.73;

const nameWidth = (name) => Array.from(name).length * NAME_ADVANCE;
/* Half the width and half the height of a count: the sign and its figures. */
const countBox = (count) => [((1 + String(count).length) * COUNT_ADVANCE) / 2, COUNT_HEIGHT / 2];
const tidy = (value) => Math.round(value * 10) / 10;

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const wrap = (lon) => ((((lon + 180) % 360) + 360) % 360) - 180;
const clamp = (value, limit) => Math.max(-limit, Math.min(limit, value));

/** A globe that turns to face the active place. Drag it to look around; pick
    a marker to choose that place. `places` is a list of
    { key, coords: [lat, lon], name, count }. The coastlines load on their
    own after the first paint, so the page never waits for them.

    Where the labels go depends on the places and on which one is active,
    not on the view, so nothing changes sides while the globe turns. */
export default function Globe({ places, activeKey, onPick, label, pickLabel }) {
  const active = places.find((entry) => entry.key === activeKey) ?? null;
  const [view, setView] = useState(() => viewOf((active ?? places[0])?.coords ?? [15, 0]));
  const [land, setLand] = useState(null);
  const [dragging, setDragging] = useState(false);
  /* The place that was active when the visitor last had a hand on the globe. */
  const [held, setHeld] = useState(null);

  const current = useRef(view);
  const frame = useRef(0);
  const drag = useRef(null);
  const faced = useRef(activeKey);

  const show = (next, hand = null) => {
    current.current = next;
    setView(next);
    setHeld(hand);
  };
  const stop = () => window.cancelAnimationFrame(frame.current);

  useEffect(() => {
    let alive = true;
    import("../data/land.js").then((module) => alive && setLand(module.default));
    return () => {
      alive = false;
      stop();
    };
  }, []);

  /* Turn to the active place when it changes (not on the first paint, which
     already faces it). */
  const target = active ? viewOf(active.coords) : null;
  const [targetLon, targetLat] = target ?? [null, null];
  useEffect(() => {
    if (faced.current === activeKey) return;
    faced.current = activeKey;
    if (targetLon === null) return;
    stop();
    const to = [targetLon, targetLat];
    if (prefersReducedMotion()) {
      show(to);
      return;
    }
    const from = current.current;
    const started = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - started) / TURN_MS);
      show(between(from, to, ease(t)));
      if (t < 1) frame.current = window.requestAnimationFrame(step);
    };
    frame.current = window.requestAnimationFrame(step);
  }, [activeKey, targetLon, targetLat]);

  const landD = useMemo(() => (land ? landPath(land, view, RADIUS, CENTRE, CENTRE) : ""), [land, view]);
  const gridD = useMemo(() => gridPath(view, RADIUS, CENTRE, CENTRE), [view]);
  const plan = useMemo(() => {
    const sized = places.map((entry) => ({
      key: entry.key,
      coords: entry.coords,
      count: entry.count > 1 && entry.key !== activeKey ? countBox(entry.count) : null,
      name: nameWidth(entry.name),
    }));
    return labelPlan(sized, activeKey, RADIUS, LOOK);
  }, [places, activeKey]);
  const markers = places
    .map((entry) => ({ ...entry, ...place(entry.coords[1], entry.coords[0], view, RADIUS, CENTRE, CENTRE) }))
    .filter((entry) => entry.visible)
    /* The active marker is drawn last, on top of its neighbours. */
    .sort((a, b) => Number(a.key === activeKey) - Number(b.key === activeKey));

  /* A press that does not move picks the marker under it; one that moves
     turns the globe. The pointer is captured, so both are decided here. */
  const onPointerDown = (event) => {
    if (event.button > 0) return;
    stop();
    setHeld(activeKey);
    const box = event.currentTarget.getBoundingClientRect();
    drag.current = {
      x: event.clientX,
      y: event.clientY,
      view: current.current,
      scale: SIZE / box.width,
      key: event.target.closest?.("[data-key]")?.dataset.key ?? null,
      moved: false,
    };
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const onPointerMove = (event) => {
    const start = drag.current;
    if (!start) return;
    const dx = (event.clientX - start.x) * start.scale;
    const dy = (event.clientY - start.y) * start.scale;
    if (!start.moved && Math.hypot(dx, dy) < 4) return;
    if (!start.moved) {
      start.moved = true;
      setDragging(true);
    }
    show([wrap(start.view[0] - dx * DEGREES_PER_UNIT), clamp(start.view[1] + dy * DEGREES_PER_UNIT, 75)], activeKey);
  };

  const onPointerEnd = (event) => {
    const start = drag.current;
    drag.current = null;
    setDragging(false);
    if (start && !start.moved && start.key && event.type === "pointerup") onPick(start.key);
  };

  const onKeyDown = (event, key) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    onPick(key);
  };

  return (
    <svg
      className={dragging ? "globe is-dragging" : "globe"}
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      role="group"
      aria-label={label}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerEnd}
      onPointerCancel={onPointerEnd}
    >
      <circle className="globe-halo" cx={CENTRE} cy={CENTRE} r={RADIUS + 14} />
      <circle className="globe-sea" cx={CENTRE} cy={CENTRE} r={RADIUS} />
      <path className="globe-grid" d={gridD} />
      {landD && <path className="globe-land" d={landD} />}
      <circle className="globe-rim" cx={CENTRE} cy={CENTRE} r={RADIUS} />
      {markers.map((entry) => {
        const isActive = entry.key === activeKey;
        const { way, side } = plan.get(entry.key);
        let text = null;
        if (isActive) {
          /* A name keeps to the side it rests on while the globe turns to
             its place, and fades in if it has no room there yet. Once the
             visitor has taken hold, the place can be left anywhere, and the
             name gives way where it would run off the edge. */
          const byHand = held === activeKey;
          const left = (byHand ? sideAt(side, entry.x, CENTRE, EDGE) : side) === "left";
          const shows = byHand ? 1 : nameShows(side, entry.x, nameWidth(entry.name), LOOK.gap, SIZE, FADE);
          text = (
            <text
              className="marker-name"
              x={entry.x + (left ? -LOOK.gap : LOOK.gap)}
              y={entry.y + 4}
              textAnchor={left ? "end" : "start"}
              opacity={shows < 1 ? Math.round(shows * 100) / 100 : undefined}
            >
              {entry.name}
            </text>
          );
        } else if (entry.count > 1) {
          const box = countBox(entry.count);
          const [x, y] = countAt(way, entry.coords, view, box, LOOK.corner);
          /* Drawn from the lower left corner of its box. */
          text = (
            <text className="marker-count" x={tidy(entry.x + x - box[0])} y={tidy(entry.y + y + box[1])}>
              ×{entry.count}
            </text>
          );
        }
        return (
          <g
            key={entry.key}
            className={isActive ? "globe-marker is-active" : "globe-marker"}
            data-key={entry.key}
            role="button"
            tabIndex={0}
            aria-pressed={isActive}
            aria-label={pickLabel(entry.name)}
            onKeyDown={(event) => onKeyDown(event, entry.key)}
          >
            <circle className="marker-hit" cx={entry.x} cy={entry.y} r="15" />
            {isActive && <circle className="marker-pulse" cx={entry.x} cy={entry.y} r="9" />}
            <circle className="marker-dot" cx={entry.x} cy={entry.y} r={isActive ? 5.5 : 4} />
            {text}
          </g>
        );
      })}
    </svg>
  );
}
