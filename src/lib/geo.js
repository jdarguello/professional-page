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
    real coast does on the far side. */
export function landPath(rings, view, radius, cx, cy) {
  const out = [];
  for (const ring of rings) {
    const count = ring.length / 2;
    const points = new Array(count);
    let anyVisible = false;
    for (let i = 0; i < count; i += 1) {
      const point = project(ring[2 * i] / 10, ring[2 * i + 1] / 10, view);
      if (point[2] > 0) anyVisible = true;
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
    let d = `M${fixed(cx + previous[0] * radius)},${fixed(cy - previous[1] * radius)}`;
    for (const point of outline) {
      const x = fixed(cx + point[0] * radius);
      const y = fixed(cy - point[1] * radius);
      if (previous[2] && point[2]) {
        /* Along the rim, the short way. On screen y points down, so a
           positive turn on the sphere is anticlockwise there: sweep 0. */
        const turn = previous[0] * point[1] - previous[1] * point[0];
        if (Math.abs(turn) > 1e-9) d += `A${radius},${radius} 0 0 ${turn > 0 ? 0 : 1} ${x},${y}`;
      } else {
        d += `L${x},${y}`;
      }
      previous = point;
    }
    out.push(`${d}Z`);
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
