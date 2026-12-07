/* The globe's geometry: places land where they should, and the coastlines
   always produce a drawable path, whichever way the globe is turned. */
import { describe, expect, it } from "vitest";
import land from "../src/data/land.js";
import { between, gridPath, landPath, place, project, viewOf } from "../src/lib/geo.js";

const R = 100;
const C = 200;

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
});
