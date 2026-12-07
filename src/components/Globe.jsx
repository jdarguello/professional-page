import { useEffect, useMemo, useRef, useState } from "react";
import { between, gridPath, landPath, place, viewOf } from "../lib/geo.js";
import { prefersReducedMotion } from "../lib/prefs.js";

const SIZE = 400;
const CENTRE = SIZE / 2;
const RADIUS = 178;
const DEGREES_PER_UNIT = 180 / (Math.PI * RADIUS);
const TURN_MS = 900;

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const wrap = (lon) => ((((lon + 180) % 360) + 360) % 360) - 180;
const clamp = (value, limit) => Math.max(-limit, Math.min(limit, value));

/** A globe that turns to face the active place. Drag it to look around; pick
    a marker to choose that place. `places` is a list of
    { key, coords: [lat, lon], name, count }. The coastlines load on their
    own after the first paint, so the page never waits for them. */
export default function Globe({ places, activeKey, onPick, label, pickLabel }) {
  const active = places.find((entry) => entry.key === activeKey) ?? null;
  const [view, setView] = useState(() => viewOf((active ?? places[0])?.coords ?? [15, 0]));
  const [land, setLand] = useState(null);
  const [dragging, setDragging] = useState(false);

  const current = useRef(view);
  const frame = useRef(0);
  const drag = useRef(null);
  const faced = useRef(activeKey);

  const show = (next) => {
    current.current = next;
    setView(next);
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
    show([wrap(start.view[0] - dx * DEGREES_PER_UNIT), clamp(start.view[1] + dy * DEGREES_PER_UNIT, 75)]);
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
        const labelLeft = entry.x > CENTRE + 70;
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
            {isActive ? (
              <text
                className="marker-name"
                x={entry.x + (labelLeft ? -14 : 14)}
                y={entry.y + 4}
                textAnchor={labelLeft ? "end" : "start"}
              >
                {entry.name}
              </text>
            ) : (
              entry.count > 1 && (
                <text className="marker-count" x={entry.x + 8} y={entry.y - 7}>
                  ×{entry.count}
                </text>
              )
            )}
          </g>
        );
      })}
    </svg>
  );
}
