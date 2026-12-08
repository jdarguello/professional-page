/* The globe's geometry: places land where they should, the coastlines
   always produce a drawable path that fills the land and not the sea,
   whichever way the globe is turned, and the labels beside the markers keep
   clear of each other without changing sides as it turns. */
import { describe, expect, it } from "vitest";
import land from "../src/data/land.js";
import {
  between,
  clearWay,
  countAt,
  gridPath,
  labelPlan,
  landPath,
  nameShows,
  onScreen,
  place,
  project,
  sideAt,
  viewOf,
} from "../src/lib/geo.js";

const R = 100;
const C = 200;

/* Places that are plainly land or plainly sea, as [longitude, latitude]:
   deserts, plains and ice caps on one side, open ocean on the other. The
   last sea is a lake, which the coastlines carry as a ring of its own. */
const LAND = [[10, 22], [100, 62], [-62, -6], [-100, 40], [134, -25], [-40, 72], [90, -80]];
const SEA = [[-150, 5], [-125, -40], [-40, 30], [-15, -25], [80, -30], [0, 88], [51, 41]];

/* The points an SVG arc passes through, a few degrees apart, worked out the
   way a browser does it: from the two ends, the radius and the two flags. */
function arcPoints([x1, y1], [x2, y2], radius, large, sweep) {
  const hx = (x1 - x2) / 2;
  const hy = (y1 - y2) / 2;
  const half = Math.hypot(hx, hy);
  if (half === 0) return [];
  const r = Math.max(radius, half);
  const k = ((large !== sweep ? 1 : -1) * Math.sqrt(r * r - half * half)) / half;
  const cx = (x1 + x2) / 2 + k * hy;
  const cy = (y1 + y2) / 2 - k * hx;
  const start = Math.atan2(y1 - cy, x1 - cx);
  let turn = Math.atan2(y2 - cy, x2 - cx) - start;
  if (sweep && turn < 0) turn += 2 * Math.PI;
  if (!sweep && turn > 0) turn -= 2 * Math.PI;
  const steps = Math.max(1, Math.ceil(Math.abs(turn) / 0.05));
  const points = [];
  for (let i = 1; i < steps; i += 1) {
    const angle = start + (turn * i) / steps;
    points.push([cx + r * Math.cos(angle), cy + r * Math.sin(angle)]);
  }
  points.push([x2, y2]);
  return points;
}

/** What a browser paints for a path of M, L, A and Z commands under the
    default fill rule (nonzero): a function that says whether (x, y) is
    filled. This is how the tests see the colours without a browser. */
function fillOf(d) {
  const shapes = [];
  let points = null;
  for (const [, command, args] of d.matchAll(/([MLAZ])([^MLAZ]*)/g)) {
    const n = args.split(/[ ,]+/).filter(Boolean).map(Number);
    if (command === "M") {
      points = [[n[0], n[1]]];
      shapes.push(points);
    } else if (command === "L") {
      points.push([n[0], n[1]]);
    } else if (command === "A") {
      points.push(...arcPoints(points[points.length - 1], [n[5], n[6]], n[0], n[3], n[4]));
    }
  }
  const boxed = shapes.map((shape) => ({
    shape,
    left: Math.min(...shape.map((point) => point[0])),
    right: Math.max(...shape.map((point) => point[0])),
    top: Math.min(...shape.map((point) => point[1])),
    bottom: Math.max(...shape.map((point) => point[1])),
  }));
  return (x, y) => {
    let winding = 0;
    for (const { shape, left, right, top, bottom } of boxed) {
      if (x < left || x > right || y < top || y > bottom) continue;
      let a = shape[shape.length - 1];
      for (const b of shape) {
        if (a[1] <= y !== b[1] <= y) {
          const side = (b[0] - a[0]) * (y - a[1]) - (x - a[0]) * (b[1] - a[1]);
          if (b[1] > y && side > 0) winding += 1;
          else if (b[1] <= y && side < 0) winding -= 1;
        }
        a = b;
      }
    }
    return winding !== 0;
  };
}

/* A coarse grid of points inside the disc, clear of its edge. */
const CELLS = [];
for (let i = 0; i < 14; i += 1) {
  for (let j = 0; j < 14; j += 1) {
    const x = C - R + ((i + 0.5) / 14) * 2 * R;
    const y = C - R + ((j + 0.5) / 14) * 2 * R;
    if (Math.hypot(x - C, y - C) < R * 0.95) CELLS.push([x, y]);
  }
}

/* Which cells are filled for a view, and the share that differs between two. */
const pictureOf = (view) => {
  const filled = fillOf(landPath(land, view, R, C, C));
  return CELLS.map(([x, y]) => filled(x, y));
};
const changed = (a, b) => a.filter((cell, i) => cell !== b[i]).length / a.length;

describe("globe geometry", () => {
  it("puts the place being faced at the centre, and its antipode out of sight", () => {
    const lima = [-12.05, -77.04];
    const view = viewOf(lima);
    expect(place(lima[1], lima[0], view, R, C, C)).toEqual({ x: C, y: C, visible: true });
    expect(place(lima[1] + 180, -lima[0], view, R, C, C).visible).toBe(false);
  });

  it("keeps north up and east to the right", () => {
    const [x, y, z] = project(10, 10, [0, 0]);
    expect(x).toBeGreaterThan(0);
    expect(y).toBeGreaterThan(0);
    expect(z).toBeGreaterThan(0);
  });

  it("holds the view away from the poles", () => {
    expect(viewOf([78, 15])).toEqual([15, 50]);
    expect(viewOf([-80, 15])).toEqual([15, -50]);
  });

  it("turns the short way round the date line", () => {
    expect(between([170, 0], [-170, 0], 0.5)[0]).toBe(180);
    expect(between([-170, 0], [170, 0], 0.5)[0]).toBe(-180);
  });

  it("draws the coastlines from every side without a broken number", () => {
    expect(land.length).toBeGreaterThan(50);
    for (let lon = -180; lon < 180; lon += 20) {
      for (const lat of [-50, -20, 0, 20, 50]) {
        const d = landPath(land, [lon, lat], R, C, C);
        expect(d.length).toBeGreaterThan(1000);
        expect(d).not.toMatch(/NaN|Infinity|undefined/);
        expect(d).toMatch(/^M[-\d.]+,[-\d.]+/);
        /* Nothing is drawn outside the disc (half a unit of rounding slack). */
        for (const [, x, y] of d.matchAll(/[ML ]([-\d.]+),([-\d.]+)/g)) {
          expect(Math.hypot(Number(x) - C, Number(y) - C)).toBeLessThanOrEqual(R + 0.5);
        }
        expect(gridPath([lon, lat], R, C, C)).not.toMatch(/NaN|Infinity|undefined/);
      }
    }
  });

  /* The land used to be painted as sea, and the sea as land, whenever the
     point straight behind the view was on a continent that also showed at
     the front: facing the south-east Pacific, say, with Asia behind. */
  it("fills the land and leaves the sea, whichever way the globe is turned", () => {
    const wrong = [];
    let checked = 0;
    for (let lon = -180; lon < 180; lon += 15) {
      for (const lat of [-75, -50, -25, 0, 25, 50, 75]) {
        const view = [lon, lat];
        const filled = fillOf(landPath(land, view, R, C, C));
        for (const [places, expected] of [[LAND, true], [SEA, false]]) {
          for (const [placeLon, placeLat] of places) {
            const [x, y, z] = project(placeLon, placeLat, view);
            /* Skip what is behind the globe or too close to its edge to judge. */
            if (z < 0.3) continue;
            checked += 1;
            if (filled(C + x * R, C - y * R) !== expected) {
              wrong.push(`${placeLon},${placeLat} seen from ${view} is ${expected ? "land left empty" : "sea filled in"}`);
            }
          }
        }
      }
    }
    expect(checked).toBeGreaterThan(500);
    expect(wrong.slice(0, 5)).toEqual([]);
  });

  /* The globe turned in small steps, the way a drag or a turn to another
     place moves it. Between neighbouring views only a sliver of coast
     changes; a swap of land and sea changes most of the disc. */
  it("never swaps the colours between one view and the next", () => {
    const routes = [];
    /* Round the world along two latitudes. */
    for (const lat of [-30, 20]) routes.push(Array.from({ length: 121 }, (_, i) => [-180 + 3 * i, lat]));
    /* From one limit of the drag to the other along two meridians. */
    for (const lon of [-100, 110]) routes.push(Array.from({ length: 51 }, (_, i) => [lon, -75 + 3 * i]));
    /* Straight from one place to another, as when a talk is picked. */
    const from = viewOf([45, -100]);
    const to = viewOf([-35, -70]);
    routes.push(Array.from({ length: 31 }, (_, i) => between(from, to, i / 30)));

    for (const route of routes) {
      let previous = null;
      for (const view of route) {
        const picture = pictureOf(view);
        if (previous) expect(changed(previous, picture), `arriving at ${view}`).toBeLessThan(0.3);
        previous = picture;
      }
    }
  });

  /* A stretch of coast that runs due north is part of a great circle. With
     the point behind the view exactly on it, its two ends are pushed to
     opposite points of the rim, half a turn apart, and the arc between them
     used to be left out, which sent the outline across the disc. */
  it("draws the same picture when the point behind the view is exactly on a coast", () => {
    const longest = land.reduce((a, b) => (b.length > a.length ? b : a));
    let tried = 0;
    for (let i = 0; i + 3 < longest.length; i += 2) {
      if (longest[i] !== longest[i + 2] || longest[i + 1] === longest[i + 3]) continue;
      tried += 1;
      const view = [longest[i] / 10 + (longest[i] > 0 ? -180 : 180), -(longest[i + 1] + longest[i + 3]) / 20];
      const beside = [view[0] + 0.013, view[1] + 0.007];
      expect(changed(pictureOf(view), pictureOf(beside)), `at ${view}`).toBeLessThan(0.05);
    }
    expect(tried).toBeGreaterThan(20);
  });

  /* landPath tells a coast that goes round the place being faced from one
     that goes round the point behind it by which side of the globe the ring
     lies on. That is safe as long as every point of a ring is less than a
     quarter turn from the middle of the ring, which holds for every landmass
     on Earth. Coastlines from another source have to pass this too. */
  it("keeps every coastline within a quarter turn of its own middle", () => {
    for (const ring of land) {
      const points = [];
      for (let i = 0; i < ring.length; i += 2) points.push(project(ring[i] / 10, ring[i + 1] / 10, [0, 0]));
      const sum = points.reduce((total, point) => total.map((value, axis) => value + point[axis]), [0, 0, 0]);
      const length = Math.hypot(...sum);
      const nearest = Math.min(...points.map((point) => (point[0] * sum[0] + point[1] * sum[1] + point[2] * sum[2]) / length));
      /* The cosine of the widest angle: 0 would be a quarter turn. */
      expect(nearest).toBeGreaterThan(0.05);
    }
  });
});

/* ---------- labels ----------

   Made-up places on a globe the size of the one on the page, with labels
   the size of the ones drawn there. Seen face on, a degree is about three
   units, so places eight or nine degrees apart have their dots some 25
   units from each other: close enough for a count set at the usual corner
   of one dot to land on the other. */
const BIG = 178;
const LOOK = { reach: 40, corner: [8, -7], dot: 5.5, air: 3, gap: 14, over: 9.3, under: 7.9 };
const COUNT = [6.3, 3.85]; // half the box of a count of two characters
const NAME = 110; // the width of a name of a dozen letters
const USUAL = [8, 7]; // LOOK.corner as a compass direction: up and to the right

const LONE = [-33, 151];
const WEST = [10, 20];
const EAST = [13, 28];
const NORTH = [17, 22];
const ROW = [[0, -6], [0, 0], [0, 6]];

const facing = ([lat, lon]) => [lon, lat];
const degrees = (radians) => (radians * 180) / Math.PI;
const angle = (a, b) => degrees(Math.acos(Math.max(-1, Math.min(1, (a[0] * b[0] + a[1] * b[1]) / Math.hypot(...a) / Math.hypot(...b)))));

/** From one place to another as the screen shows it, [right, down], in units. */
function across(from, to, view) {
  const a = project(from[1], from[0], view);
  const b = project(to[1], to[0], view);
  return [(b[0] - a[0]) * BIG, -(b[1] - a[1]) * BIG];
}
const inView = (coords, view, depth = 0.02) => project(coords[1], coords[0], view)[2] > depth;

/** How near the box of a place's count comes to the middle of another dot. */
function countToDot(coords, way, other, view) {
  const [x, y] = countAt(way, coords, view, COUNT, LOOK.corner);
  const [px, py] = across(coords, other, view);
  return Math.hypot(Math.max(x - COUNT[0] - px, 0, px - x - COUNT[0]), Math.max(y - COUNT[1] - py, 0, py - y - COUNT[1]));
}

/** The plan for a list of coordinates: keys are the positions in the list. */
function planFor(list, active, counted = []) {
  const places = list.map((coords, i) => ({ key: String(i), coords, count: counted.includes(i) ? COUNT : null, name: NAME }));
  return labelPlan(places, active === null ? null : String(active), BIG, LOOK);
}

/* Every way of looking at the globe that a drag can reach, coarsely. */
const VIEWS = [];
for (let lon = -180; lon < 180; lon += 10) for (let lat = -75; lat <= 75; lat += 15) VIEWS.push([lon, lat]);

/* The globe turned in small steps: round the world, from one limit of the
   drag to the other, and straight from one place to another. */
const ROUTES = [
  ...[-30, 20].map((lat) => Array.from({ length: 121 }, (_, i) => [-180 + 3 * i, lat])),
  ...[-100, 25, 110].map((lon) => Array.from({ length: 51 }, (_, i) => [lon, -75 + 3 * i])),
  Array.from({ length: 31 }, (_, i) => between(viewOf(LONE), viewOf(WEST), i / 30)),
  Array.from({ length: 31 }, (_, i) => between(viewOf([45, -100]), viewOf(EAST), i / 30)),
];

describe("labels beside the markers", () => {
  it("leaves the labels of a lone place where they always were", () => {
    expect(clearWay(LONE, [LONE, WEST, EAST], BIG, LOOK.reach)).toBe(null);
    /* The count: its near corner at the usual corner of the dot, in every view. */
    for (const view of VIEWS) {
      const [x, y] = countAt(null, LONE, view, COUNT, LOOK.corner);
      expect(x - COUNT[0]).toBeCloseTo(8, 9);
      expect(y + COUNT[1]).toBeCloseTo(-7, 9);
    }
    expect(planFor([LONE, WEST], 0).get("0")).toEqual({ way: null, side: "right" });
  });

  it("hangs a count on the far side of its dot from a close neighbour", () => {
    for (const [here, there] of [[WEST, EAST], [EAST, WEST]]) {
      const way = clearWay(here, [here, there], BIG, LOOK.reach, USUAL);
      const view = facing(here);
      expect(Math.hypot(...across(here, there, view))).toBeLessThan(LOOK.reach);
      expect(angle(onScreen(way, here, view), across(here, there, view))).toBeGreaterThan(179);
      expect(countToDot(here, way, there, view)).toBeGreaterThan(30);
      /* Left at the usual corner, the count of the western place is on the other dot. */
      if (here === WEST) expect(countToDot(here, null, there, view)).toBeLessThan(LOOK.dot);
    }
  });

  it("rests a name on the left when a neighbour is in its way on the right", () => {
    expect(planFor([WEST, EAST], 0).get("0").side).toBe("left");
    expect(planFor([WEST, EAST], 1).get("1").side).toBe("right");
    /* A neighbour above the line of the name is in nobody's way. */
    expect(planFor([WEST, NORTH], 0).get("0").side).toBe("right");
    /* Only the active place has a name, and so a side. */
    expect(planFor([WEST, EAST], 0).get("1").side).toBe(null);
    expect(planFor([WEST, EAST], null).get("0").side).toBe(null);
  });

  it("counts a neighbour's count as in the way of a name", () => {
    /* Too far below the name for its dot to touch it, and 45 units along:
       not a neighbour, so its count is up at the usual corner, in the name. */
    const below = [4, 34];
    const [x, y] = across(WEST, below, viewOf(WEST));
    expect(x).toBeGreaterThan(LOOK.reach);
    expect(y - LOOK.dot).toBeGreaterThan(LOOK.under);
    expect(planFor([WEST, below], 0).get("0").side).toBe("right");
    expect(planFor([WEST, below], 0, [1]).get("0").side).toBe("left");
  });

  it("finds the open side of three places in a cluster", () => {
    const cluster = [WEST, EAST, NORTH];
    for (const here of cluster) {
      const way = clearWay(here, cluster, BIG, LOOK.reach, USUAL);
      for (const there of cluster) {
        if (there === here) continue;
        expect(angle(onScreen(way, here, facing(here)), across(here, there, facing(here)))).toBeGreaterThan(90);
        expect(countToDot(here, way, there, facing(here))).toBeGreaterThan(15);
      }
    }

    /* In a row the ends look outwards, and the one in the middle has two
       equal gaps: it takes the upper one, nearer the usual corner. */
    const ways = ROW.map((here) => clearWay(here, ROW, BIG, LOOK.reach, USUAL));
    expect(ways[0][0]).toBeCloseTo(-1, 6);
    expect(ways[1][0]).toBeCloseTo(0, 6);
    expect(ways[1][1]).toBeCloseTo(1, 6);
    expect(ways[2][0]).toBeCloseTo(1, 6);
    /* The names: the western end has a free side, the middle has none and
       stays where a name usually is. */
    expect(planFor(ROW, 0).get("0").side).toBe("left");
    expect(planFor(ROW, 1).get("1").side).toBe("right");
    expect(planFor(ROW, 2).get("2").side).toBe("right");
  });

  it("is not moved by a place on the hidden side", () => {
    /* With the globe facing HERE, BEHIND is at the back, and the spot it is
       behind is 25 units to the right of HERE: in the line of its name. */
    const here = [0, 0];
    const behind = [0, 172];
    const front = [0, 8];
    const spot = place(behind[1], behind[0], facing(here), BIG, 0, 0);
    expect(spot.visible).toBe(false);
    expect(Math.hypot(spot.x, spot.y)).toBeLessThan(LOOK.reach);
    expect(spot.x).toBeCloseTo(place(front[1], front[0], facing(here), BIG, 0, 0).x, 0);

    expect(clearWay(here, [here, behind], BIG, LOOK.reach)).toBe(null);
    expect(planFor([here, behind], 0, [1]).get("0")).toEqual({ way: null, side: "right" });
    /* The same spot on the near side is a neighbour, and is in the way. */
    expect(clearWay(here, [here, front], BIG, LOOK.reach)).not.toBe(null);
    expect(planFor([here, front], 0).get("0").side).toBe("left");
  });

  /* The plan is made without a view, so no view can change it. What a view
     does is turn the way a count hangs along with the map. However the
     globe is turned, that keeps the count on the far side of its dot. */
  it("keeps a count clear of its neighbours from every side", () => {
    let seen = 0;
    for (const group of [[WEST, EAST], [WEST, EAST, NORTH], [[57, -2], [60, 11]]]) {
      for (const here of group) {
        const way = clearWay(here, group, BIG, LOOK.reach, USUAL);
        for (const view of VIEWS) {
          if (!inView(here, view)) continue;
          for (const there of group) {
            if (there === here || !inView(there, view)) continue;
            seen += 1;
            /* A dot with its outline is 4.8 across the middle, so 8 leaves room. */
            expect(countToDot(here, way, there, view), `${here} beside ${there} from ${view}`).toBeGreaterThan(8);
            if (group.length === 2 && Math.hypot(...across(here, there, view)) > 1) {
              expect(angle(onScreen(way, here, view), across(here, there, view)), `${here} from ${view}`).toBeGreaterThan(110);
            }
          }
        }
      }
    }
    expect(seen).toBeGreaterThan(1000);

    /* The middle of a row has the least room: enough, as long as the row
       is within a sixth of a turn of the place being faced. */
    const way = clearWay(ROW[1], ROW, BIG, LOOK.reach, USUAL);
    for (const view of VIEWS) {
      if (!inView(ROW[1], view, 0.5)) continue;
      for (const there of [ROW[0], ROW[2]]) {
        if (inView(there, view)) expect(countToDot(ROW[1], way, there, view), `from ${view}`).toBeGreaterThan(6);
      }
    }
  });

  /* A count that changed sides would move some 30 units against its dot
     from one view to the next. Turning with the map, it moves about one,
     also while a neighbour goes behind the rim and comes back. */
  it("never jumps as the globe turns", () => {
    let steps = 0;
    let neighbourHidden = 0;
    for (const group of [[WEST, EAST], [WEST, EAST, NORTH], ROW, [LONE]]) {
      for (const here of group) {
        const way = clearWay(here, group, BIG, LOOK.reach, USUAL);
        for (const route of ROUTES) {
          let previous = null;
          for (const view of route) {
            if (!inView(here, view)) {
              previous = null;
              continue;
            }
            const now = countAt(way, here, view, COUNT, LOOK.corner);
            if (previous) {
              steps += 1;
              expect(Math.hypot(now[0] - previous[0], now[1] - previous[1]), `${here} arriving at ${view}`).toBeLessThan(2.5);
            }
            if (group.some((there) => there !== here && !inView(there, view))) neighbourHidden += 1;
            previous = now;
          }
        }
      }
    }
    expect(steps).toBeGreaterThan(1000);
    expect(neighbourHidden).toBeGreaterThan(5);
  });

  it("turns a way with the map, and only that", () => {
    /* Facing the place, east is to the right and north is up. */
    expect(onScreen([1, 0], WEST, facing(WEST))[0]).toBeCloseTo(1, 9);
    expect(onScreen([0, 1], WEST, facing(WEST))[1]).toBeCloseTo(-1, 9);
    for (const view of VIEWS) {
      const east = onScreen([1, 0], WEST, view);
      const north = onScreen([0, 1], WEST, view);
      expect(Math.hypot(...east)).toBeCloseTo(1, 9);
      /* North stays a quarter turn anticlockwise of east: no flip, no squeeze. */
      expect(north[0]).toBeCloseTo(east[1], 9);
      expect(north[1]).toBeCloseTo(-east[0], 9);
    }
  });

  it("moves a name off its resting side only where it would run off the drawing", () => {
    const [cx, edge] = [200, 70];
    expect(sideAt("right", 200, cx, edge)).toBe("right");
    expect(sideAt("right", 270, cx, edge)).toBe("right");
    expect(sideAt("right", 271, cx, edge)).toBe("left");
    expect(sideAt("right", 60, cx, edge)).toBe("right");
    expect(sideAt("left", 200, cx, edge)).toBe("left");
    expect(sideAt("left", 130, cx, edge)).toBe("left");
    expect(sideAt("left", 129, cx, edge)).toBe("right");
    expect(sideAt("left", 340, cx, edge)).toBe("left");
  });

  /* While the globe turns to a place, its name stays on its resting side,
     and is not shown cut off at the edge on the way in. */
  it("fades a name in as it gets room on the way to its resting place", () => {
    const [gap, size, fade] = [14, 400, 16];
    /* At rest, in the middle, a name always shows whole, however long. */
    for (const width of [36, 118, 170, 186, 260]) {
      expect(nameShows("right", 200, width, gap, size, fade)).toBe(1);
      expect(nameShows("left", 200, width, gap, size, fade)).toBe(1);
    }
    /* 118 wide, resting on the left: it would be cut off until the dot is
       132 in from the left edge, and shows whole from 148. */
    expect(nameShows("left", 100, 118, gap, size, fade)).toBe(0);
    expect(nameShows("left", 132, 118, gap, size, fade)).toBe(0);
    expect(nameShows("left", 140, 118, gap, size, fade)).toBeCloseTo(0.5, 9);
    expect(nameShows("left", 148, 118, gap, size, fade)).toBe(1);
    expect(nameShows("left", 330, 118, gap, size, fade)).toBe(1);
    /* The mirror image on the right. */
    expect(nameShows("right", 300, 118, gap, size, fade)).toBe(0);
    expect(nameShows("right", 260, 118, gap, size, fade)).toBeCloseTo(0.5, 9);
    expect(nameShows("right", 252, 118, gap, size, fade)).toBe(1);
    expect(nameShows("right", 70, 118, gap, size, fade)).toBe(1);
    /* It comes in steadily: no step on the way from the edge to the middle. */
    let previous = 0;
    for (let x = 400; x >= 200; x -= 1) {
      const now = nameShows("right", x, 150, gap, size, fade);
      expect(now).toBeGreaterThanOrEqual(previous);
      expect(now - previous).toBeLessThan(0.07);
      previous = now;
    }
    expect(previous).toBe(1);
  });
});
