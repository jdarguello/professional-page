/* A small orthographic globe: just enough spherical geometry to draw land,
   a grid and a few markers as SVG, with no mapping library.

   A view is [lon0, lat0], the point of the globe that faces the viewer.
   Projected points are [x, y, z] on a unit sphere: x to the right, y up,
   z towards the viewer, so a point is on the visible side when z > 0. */

const RAD = Math.PI / 180;
const fixed = (value) => Math.round(value * 10) / 10;

export function project(lon, lat, [lon0, lat0]) {
  const l = (lon - lon0) * RAD;
  const p = lat * RAD;
  const p0 = lat0 * RAD;
  const cosP = Math.cos(p);
  return [
    cosP * Math.sin(l),
    Math.cos(p0) * Math.sin(p) - Math.sin(p0) * cosP * Math.cos(l),
    Math.sin(p0) * Math.sin(p) + Math.cos(p0) * cosP * Math.cos(l),
  ];
}

/** Where a marker falls on a globe of `radius` centred on (cx, cy). */
export function place(lon, lat, view, radius, cx, cy) {
  const [x, y, z] = project(lon, lat, view);
  return { x: fixed(cx + x * radius), y: fixed(cy - y * radius), visible: z > 0.02 };
}

/** The point on the rim in the direction of (x, y), or null at the far pole. */
function onRim(x, y) {
  const length = Math.hypot(x, y);
  return length < 1e-6 ? null : [x / length, y / length];
}

/** Where the segment a→b crosses the rim (one end visible, one hidden). */
function crossing(a, b) {
  const t = a[2] / (a[2] - b[2]);
  return onRim(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t);
}

/** SVG path for the land. `rings` is the format of src/data/land.js.

    A coastline that passes behind the globe has to be closed along the rim.
    Each hidden point is pushed out to the rim in its own direction, and
    consecutive rim points are joined by arcs of the rim, so the hidden
    stretch of a coast follows the edge of the disc the same way round as the
    real coast does on the far side.

    That closes the outline round the land only while the far pole, the
    point straight behind the view, is in the sea. When it is on a landmass
    that also shows at the front, the hidden coast circles the far pole, the
    outline goes once round the disc the wrong way, and what it encloses is
    everything in view except that land. One more turn of the rim, the other
    way, turns the outline back into the land.

    An outline that goes round the centre is either round the place being
    faced, which needs nothing, or round the far pole. The ring lies mostly
    in front in the first case and mostly behind in the second, because no
    ring reaches a quarter turn away from the middle of its own points
    (tests/geo.test.js checks the coastlines for that). */
export function landPath(rings, view, radius, cx, cy) {
  const out = [];
  for (const ring of rings) {
    const count = ring.length / 2;
    const points = new Array(count);
    let anyVisible = false;
    let depth = 0;
    for (let i = 0; i < count; i += 1) {
      const point = project(ring[2 * i] / 10, ring[2 * i + 1] / 10, view);
      if (point[2] > 0) anyVisible = true;
      depth += point[2];
      points[i] = point;
    }
    if (!anyVisible) continue;

    /* [x, y, rim?] in order, with a rim point wherever the coast crosses. */
    const outline = [];
    for (let i = 0; i < count; i += 1) {
      const a = points[i];
      const b = points[(i + 1) % count];
      if (a[2] > 0) outline.push([a[0], a[1], false]);
      else {
        const rim = onRim(a[0], a[1]);
        if (rim) outline.push([rim[0], rim[1], true]);
      }
      if (a[2] > 0 !== b[2] > 0) {
        const rim = crossing(a, b);
        if (rim) outline.push([rim[0], rim[1], true]);
      }
    }
    if (outline.length < 3) continue;

    let previous = outline[outline.length - 1];
    let fromX = fixed(cx + previous[0] * radius);
    let fromY = fixed(cy - previous[1] * radius);
    let d = `M${fromX},${fromY}`;
    let turned = 0;
    for (const point of outline) {
      const x = fixed(cx + point[0] * radius);
      const y = fixed(cy - point[1] * radius);
      /* The angle this step covers as seen from the centre, anticlockwise
         positive. The arc and the count of turns both come from it, so they
         agree even when two rim points are exactly opposite each other. */
      const angle = Math.atan2(
        previous[0] * point[1] - previous[1] * point[0],
        previous[0] * point[0] + previous[1] * point[1],
      );
      turned += angle;
      if (!previous[2] || !point[2]) {
        d += `L${x},${y}`;
      } else if (x !== fromX || y !== fromY) {
        /* Along the rim, the short way. On screen y points down, so a
           positive turn on the sphere is anticlockwise there: sweep 0. */
        d += `A${radius},${radius} 0 0 ${angle > 0 ? 0 : 1} ${x},${y}`;
      }
      previous = point;
      fromX = x;
      fromY = y;
    }
    out.push(`${d}Z`);

    /* Round the far pole: add the turn of the rim that undoes it. */
    const turns = depth < 0 ? Math.round(turned / (2 * Math.PI)) : 0;
    if (turns !== 0) {
      const half = `A${radius},${radius} 0 0 ${turns > 0 ? 1 : 0} `;
      const east = `${fixed(cx + radius)},${fixed(cy)}`;
      out.push(`M${east}${half}${fixed(cx - radius)},${fixed(cy)}${half}${east}Z`);
    }
  }
  return out.join("");
}

/** SVG path for meridians and parallels every `step` degrees. */
export function gridPath(view, radius, cx, cy, step = 30) {
  let d = "";
  const line = (pointAt, from, to) => {
    let drawing = false;
    for (let v = from; v <= to; v += 5) {
      const [lon, lat] = pointAt(v);
      const [x, y, z] = project(lon, lat, view);
      if (z <= 0) {
        drawing = false;
        continue;
      }
      d += `${drawing ? "L" : "M"}${fixed(cx + x * radius)},${fixed(cy - y * radius)}`;
      drawing = true;
    }
  };
  for (let lon = -180; lon < 180; lon += step) line((lat) => [lon, lat], -80, 80);
  for (let lat = -60; lat <= 60; lat += step) line((lon) => [lon, lat], -180, 180);
  return d;
}

/** The view that puts a place in front, kept off the poles so the globe
    stays upright enough to read. */
export const viewOf = ([lat, lon]) => [lon, Math.max(-50, Math.min(50, lat))];

/** A view part of the way from one to another, the short way round. */
export function between(from, to, t) {
  const turn = ((to[0] - from[0] + 540) % 360) - 180;
  return [from[0] + turn * t, from[1] + (to[1] - from[1]) * t];
}

/* ---------- labels ----------

   A marker carries a label: a count beside most dots, the name beside the
   active one. Set at a fixed offset, a label lands on the dot of a place
   that happens to be close by. So where a label goes is decided, and it is
   decided from the map alone: where the places are and which of them is
   active. The way the globe is turned is never asked. That is what keeps a
   label from changing sides in the middle of a drag or a turn: a view
   carries the labels along with their dots and chooses nothing. */

/** The way that is clear of a place's neighbours: a compass direction at
    that place, as a unit [east, north], or null when it has no neighbour.

    A neighbour is a place whose dot is less than `reach` from this one's
    when the globe faces this place, so a place on the far side that only
    looks close in some view is not one. (`others` may include the place
    itself.) The answer is the middle of the widest gap between the
    neighbours: straight away from a single one, out of the open side of a
    cluster. Between equal gaps, the one nearer `usual` wins, the way a
    label goes when nothing is near. */
export function clearWay([lat, lon], others, radius, reach, usual = [1, 1]) {
  const bearings = [];
  for (const other of others) {
    const [x, y, z] = project(other[1], other[0], [lon, lat]);
    const distance = Math.hypot(x, y) * radius;
    if (z > 0 && distance > 1e-6 && distance < reach) bearings.push(Math.atan2(y, x));
  }
  if (bearings.length === 0) return null;
  bearings.sort((a, b) => a - b);
  const home = Math.atan2(usual[1], usual[0]);
  let best = null;
  bearings.forEach((from, i) => {
    const gap = (i + 1 < bearings.length ? bearings[i + 1] : bearings[0] + 2 * Math.PI) - from;
    const middle = from + gap / 2;
    const astray = Math.abs(Math.atan2(Math.sin(middle - home), Math.cos(middle - home)));
    if (!best || gap > best.gap + 1e-9 || (gap > best.gap - 1e-9 && astray < best.astray)) {
      best = { gap, middle, astray };
    }
  });
  return [Math.cos(best.middle), Math.sin(best.middle)];
}

/** A compass direction at a place ([east, north]) as it is drawn under a
    view: a unit [right, down], in the SVG's terms.

    The direction is pinned to the map and turns by as much as the map is
    turned at that place: nothing at the place being faced, more towards
    the rim, where north leans over. It is a turn and nothing else. The
    globe also flattens the map near its rim, and following that would
    swing a label round its dot in the last few degrees before the place
    goes out of sight. As it is, the direction moves no faster than the
    map does, and stays on the far side of a neighbour in every view. */
export function onScreen([east, north], [lat, lon], [lon0, lat0]) {
  const l = (lon - lon0) * RAD;
  const p = lat * RAD;
  const p0 = lat0 * RAD;
  /* project() carries a step east to (cos l, sin p0 sin l) and a step north
     to (-sin p sin l, cos p0 cos p + sin p0 sin p cos l). This is the turn
     in that pair, with the flattening left out. */
  const turn = Math.atan2(
    Math.sin(l) * (Math.sin(p0) + Math.sin(p)),
    Math.cos(l) * (1 + Math.sin(p0) * Math.sin(p)) + Math.cos(p0) * Math.cos(p),
  );
  const cos = Math.cos(turn);
  const sin = Math.sin(turn);
  return [east * cos - north * sin, -(east * sin + north * cos)];
}

/** Where to centre a box of the given half-size beside a point, in a
    direction (a unit [right, down]). The box stays outside a frame round
    the point that reaches `corner` ([across, down], of either sign) from
    it. On a diagonal the box sits at a corner of that frame; straight to
    one side, at the middle of that side; in between it slides along, so a
    direction that turns a little moves the box a little. */
export function beside([right, down], halfWidth, halfHeight, [across, along]) {
  const slide = (part) => Math.max(-1, Math.min(1, part / 0.6));
  return [slide(right) * (Math.abs(across) + halfWidth), slide(down) * (Math.abs(along) + halfHeight)];
}

/** Where a marker's count is drawn under a view: the centre of its box,
    [right, down] from the centre of the dot. With nothing near (`way` is
    null) that is the usual spot, whatever the view: the near corner of the
    box at `corner`. Otherwise the box is as close to the dot, on the clear
    side (`way`, from clearWay). */
export function countAt(way, coords, view, [halfWidth, halfHeight], corner) {
  if (!way) return [corner[0] + Math.sign(corner[0]) * halfWidth, corner[1] + Math.sign(corner[1]) * halfHeight];
  return beside(onScreen(way, coords, view), halfWidth, halfHeight, corner);
}

/** Where the labels of a set of places go: a Map from the key of each
    place to { way, side }.

    `way` is the side its count hangs on (clearWay). `side` is for the
    active place only: "right" or "left" of its dot, where its name rests.
    A name rests on the right, unless something is in its way there and
    less is in its way on the left: the dots of the other places and their
    counts, as they lie once the globe has come to rest facing the active
    place. Places out of sight in that view are in nobody's way.

    places: { key, coords: [lat, lon], count: [halfWidth, halfHeight] or
              null, name: width of the name }
    look:   in the units of `radius`: { reach, corner } as in clearWay and
            countAt; `dot` and `air`, the room to leave round a dot and
            round a count; `gap` from a dot to its name; `over` and
            `under`, how far a name reaches above and below its dot */
export function labelPlan(places, activeKey, radius, look) {
  const everywhere = places.map((entry) => entry.coords);
  const usual = [look.corner[0], -look.corner[1]];
  const plan = new Map();
  for (const entry of places) {
    plan.set(entry.key, { way: clearWay(entry.coords, everywhere, radius, look.reach, usual), side: null });
  }
  const active = places.find((entry) => entry.key === activeKey);
  if (!active) return plan;

  const view = viewOf(active.coords);
  const spot = (entry) => place(entry.coords[1], entry.coords[0], view, radius, 0, 0);
  const at = spot(active);
  const sides = [
    ["right", at.x + look.gap, at.x + look.gap + active.name],
    ["left", at.x - look.gap - active.name, at.x - look.gap],
  ];
  const inTheWay = { right: 0, left: 0 };
  for (const entry of places) {
    if (entry === active) continue;
    const dot = spot(entry);
    if (!dot.visible) continue;
    /* [left, top, right, bottom] of the dot and of the count beside it. */
    const boxes = [[dot.x - look.dot, dot.y - look.dot, dot.x + look.dot, dot.y + look.dot]];
    if (entry.count) {
      const [x, y] = countAt(plan.get(entry.key).way, entry.coords, view, entry.count, look.corner);
      const [w, h] = [entry.count[0] + look.air, entry.count[1] + look.air];
      boxes.push([dot.x + x - w, dot.y + y - h, dot.x + x + w, dot.y + y + h]);
    }
    for (const [side, from, to] of sides) {
      const hit = ([left, top, right, bottom]) =>
        left < to && right > from && top < at.y + look.under && bottom > at.y - look.over;
      if (boxes.some(hit)) inTheWay[side] += 1;
    }
  }
  plan.get(activeKey).side = inTheWay.left < inTheWay.right ? "left" : "right";
  return plan;
}

/** The side a name is drawn on once the globe has been turned by hand, so
    that the active place may be anywhere: its resting side, until the dot
    is more than `edge` out from the middle on that side and the name would
    run off the drawing. */
export function sideAt(resting, x, cx, edge) {
  if (resting === "left") return x < cx - edge ? "right" : "left";
  return x > cx + edge ? "left" : "right";
}

/** How much of a name shows, from 0 to 1, while the globe turns to its
    place and the name keeps to its resting side: none of it while the edge
    of the drawing (`size` across) would cut it off, all of it once it has
    `fade` to spare, and in between it fades in. A name that will have less
    than `fade` to spare at rest fades in over what it will have, and one
    too long to fit even there always shows. */
export function nameShows(resting, x, width, gap, size, fade) {
  const room = (resting === "left" ? x : size - x) - gap - width;
  const most = Math.min(fade, size / 2 - gap - width);
  return most <= 0 ? 1 : Math.max(0, Math.min(1, room / most));
}
