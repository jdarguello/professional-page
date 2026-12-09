# Slide 05 · image prompt · "the penthouse blueprint: every room is a Helm chart"

Target: the figure slot of `deck/slides/05-iac-layers.html` (740 × 434 px, white
`content light` canvas), as the beat **after** the building clip: the camera has just
pulled back from the five-floor building of `05-module-building-video.md`; now one sheet
of its drawings is laid flat: the **floor plan of the penthouse, the `K8s cluster` floor**.
Where the clip says *every floor is an OpenTofu module*, this sheet says *every room on
the Kubernetes floor is a Helm chart*: what runs **on** the cluster, drawn as the rooms of
the floor. The same file also fits the right column of 06 (≈ 574 × 323) if the beat moves
there (see the notes).

Like the folder's other image prompts (`04-the-pace.md`, `05-lego-layers.md`,
`06-helm-plugins.md`), the image carries **no text at all**: the seven names
(`Tekton` · `Crossplane` · `Microcks` · `Security` · `Istio` · `Kyverno` · `Prometheus`)
go on the slide as HTML labels over blank name plates, ≥ 17 px, from tokens, spelled by
us. §B is the self-contained variant with the names in the pixels, for a render that has
to stand on its own; §C says how to get them spelled right.

"Dynamic" is read as **runtime**: the sheet does not show charts as packages (the anatomy
card on 06 already does that); it shows them **installed and running**: the conveyor
carries work, the crane holds a load, the needles on the gauges point somewhere, the
cameras watch. §F is the clip version if the beat has to move.

## What the picture has to say in ten seconds

| The slide says                                        | The picture shows                                                                                                                                                                      |
|-------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| the K8s cluster is one floor of the building (05)     | a flat, strictly top-down floor plan on a teal blueprint sheet; in the title block a small elevation of the five-floor building with the **top floor filled in**: *this sheet is that floor* |
| what runs on the cluster comes as charts (06)         | the floor is divided into rooms, and **every room has the identical door with a small hexagon on its name plate**: the chart, the deck's artifact mark (brief §7.1)                   |
| every chart is a different project                    | every room is furnished differently: a pipeline workshop, a provisioning bay, a mock lab, a security control room                                                                     |
| security is checked constantly                        | the security room sits between the lobby and everything else, glazed onto the corridor; three stations inside; a camera in every room wired back to its screens; thin lines from its gate console to every door |
| charts are running, not just installed                | chevrons and boxes on the conveyor, a cube on the hook, needles on the dials, the camera cones open                                                                                      |
| things arrive from the floors below                   | the elevator core and the stair in the lobby are the only way in; everything that comes up passes the security turnstile                                                               |

## The plan (landscape sheet, 16:9; positions as seen on the sheet)

The penthouse is one rectangle that fills the sheet above the title block. Thick white
walls; **the identical door everywhere**: a quarter-circle door-swing arc, a small square
name plate beside the frame, one small hexagon (points up and down, like the Summit logo)
on the plate. Furniture and fittings in the thin, pale line weight, drawn the way an
architect draws desks, benches and machines from above.

| Space                | Where on the sheet                                                       | Label (HTML, on the slide) | Drawn as (plan symbols)                                                                                                                                                                                                      |
|----------------------|--------------------------------------------------------------------------|----------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **Lobby**            | bottom-left corner                                                       | (none)                     | the elevator core: two elevator cars (rectangles crossed with an X) and a stair run (parallel treads with a direction arrow); its one door into the corridor has a small turnstile symbol beside it                            |
| **Security room**    | top-left corner, directly above the lobby; its long wall onto the corridor glazed (a thin triple line) | `Security`                 | the three stations below; its door plate carries **three** hexagons side by side instead of one                                                                                                                              |
| **Corridor**         | from the turnstile along the middle of the plan to the right-hand wall   | (none)                     | empty floor; the gate lines and the camera lines cross it                                                                                                                                                                      |
| **Tekton workshop**  | the whole top band, right of the security room                           | `Tekton`                   | a conveyor (double line with chevrons marking its direction) running the length of the room through four square work stations in a row; a stack of boxes (nested rectangles) at its start; three finished boxes at its end     |
| **Crossplane bay**   | bottom-centre, on the outer wall                                         | `Crossplane`               | a loading bay with a wide roller door in the outer wall; a hoist (a circle with a long boom) swinging out past the wall with a cube on its hook; **outside the building outline**, on the sheet's margin, three objects in the thinnest line: a cylinder, a bucket, a short row of small boxes (the resources it orders) |
| **Microcks lab**     | bottom-right corner                                                      | `Microcks`                 | a long bench along one wall carrying a row of socket symbols; across the room three stand-in boxes on X marks, drawn in the thinnest line (the mocks); a checklist board with three tick marks on the wall                      |

### The security room: three stations

| Station              | Label (HTML) | Drawn as                                                                                                                                  | What it says on stage                                                   |
|----------------------|--------------|-------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------------------------|
| the gate console     | `Istio`      | a console with a key symbol by the glazed wall; **thin lines from it to every door on the plan**, the turnstile included                 | every door is controlled from here: who may pass into which room        |
| the inspection table | `Kyverno`    | a table at the turnstile with an open book and a stamp; a small tray of boxes waiting beside it                                           | everything that comes up is checked against the rules before it enters  |
| the gauge wall       | `Prometheus` | a row of round dials with needles under an alarm bell, beside a bank of nine small screens (three by three); the camera lines arrive here | the floor is watched all the time; something wrong rings                |

Cameras: one small camera symbol (a triangle with an open view cone) in a corner of each
of the three chart rooms, pointing into the room, with a thin line running back to the
bank of screens.

## Colour → element (brief §2: teal is the voice, yellow is the idea)

| Element                                                                              | Hex                                                                      |
|--------------------------------------------------------------------------------------|--------------------------------------------------------------------------|
| the sheet (the drafting paper; it fills the frame)                                   | #094949                                                                  |
| walls (poché), the sheet border, the title block lines                               | #FFFFFF                                                                  |
| doors, glazing lines, furniture, cameras, the gate and camera lines                  | #EDF6F5                                                                  |
| the drafting grid, the wall hatching, the objects outside the building, the key elevation's other four floors | #BAD8D5                                                 |
| the filled top floor in the key elevation; the glazing fill of the security room     | #74A5A2                                                                  |
| **the hexagon on every door plate**                                                  | **#FFC561, the only warm colour: the chart, the idea of the sheet**      |

No red, no green, no blue: a blueprint's blue is this deck's teal. The slide's callout is
yellow too (same idea, said twice, brief §2); to stay strict with "one yellow per slide",
render the hexagons in pale teal #BAD8D5 and let the identical *shape* make the point.

---

## A · Main prompt (natural language; GPT Image, Imagen, Nano Banana, Firefly)

A flat, strictly top-down architectural floor plan in the style of a classic blueprint:
orthographic, no perspective, no isometric view, no 3D, no shading. The whole frame is one
sheet of deep teal #094949 drafting paper; nothing lies outside the sheet. A thin
double-line white border runs around the sheet, and along the bottom edge a title block
strip is divided into a few empty rectangular fields. In the title block's right-hand field
sits a small side elevation of a five-storey office building: four floors in a thin pale
teal #BAD8D5 outline and the top floor filled solid in soft teal #74A5A2, the floor this
sheet draws. A small north arrow in the top right corner of the sheet and a plain scale bar
with no numbers in the title block.

The plan itself is one rectangular penthouse floor filling the sheet above the title
block. Its walls are thick solid white #FFFFFF lines like the poché of a real plan, the
interior partitions a little thinner, with thin pale teal hatching inside the wall
thickness. Every door on the plan is the identical door: a quarter-circle door-swing arc, a
small square name plate beside the door frame, and on each plate one small hexagon with its
points at the top and bottom in warm yellow #FFC561, the only warm colour on the sheet.
Every name plate is blank. Furniture and fittings are drawn as simple plan symbols in thin
pale mint #EDF6F5 lines, the way an architect draws desks, benches and machines from above.

Bottom left corner: the lobby, with the elevator core, two elevator cars drawn as
rectangles crossed with an X, and a stair run drawn as parallel treads with a direction
arrow; its one door into the corridor has a small turnstile symbol beside it. Top left
corner, directly above the lobby: the security room, its long wall onto the corridor glazed,
drawn as a thin triple line with a soft teal #74A5A2 fill between the lines; its door plate
carries three yellow hexagons side by side instead of one. Inside it, three stations: by the
glazed wall a console with a key symbol, from which thin pale mint lines run to every door
on the plan, the turnstile included; at the turnstile an inspection table with an open book
and a stamp, and a small tray of boxes waiting beside it; along the back wall a row of round
dials with needles under an alarm bell, next to a bank of nine small screens drawn as a
three-by-three grid of rectangles. A corridor runs from the turnstile along the middle of
the plan to the right-hand wall.

Along the whole top of the plan, right of the security room, a long workshop: a conveyor
drawn as a double line with chevrons marking its direction runs the length of the room
through four square work stations in a row, with a stack of boxes drawn as nested
rectangles at its start and three finished boxes at its end. Bottom centre, on the outer
wall: a loading bay with a wide roller door, a hoist drawn as a circle with a long boom
swinging out past the wall with a cube on its hook, and outside the building outline, on
the margin of the sheet, three objects in the thinnest pale teal #BAD8D5 line: a cylinder, a
bucket and a short row of small boxes. Bottom right corner: a lab with a long bench along one
wall carrying a row of socket symbols, three stand-in boxes drawn in the thinnest pale teal
line standing on X marks across the room, and a checklist board with three tick marks on the
wall. In a corner of the workshop, of the bay and of the lab stands a small camera symbol, a
triangle with an open view cone pointing into the room, with a thin line running back to the
bank of screens in the security room.

A faint pale teal #BAD8D5 drafting grid shows through the whole sheet. Crisp, even line work
in three weights only: thick walls, medium doors and glazing, thin furniture and lines, as if
drawn with a ruling pen and printed. Flat and matte: no paper texture, no creases, no
stains, no shadows, no vignette, no gradient. Minimal and uncluttered: one dominant symbol
per room, everything readable at a glance.

No text, no letters, no numbers, no dimension strings, no room names, no lettering in the
title block, no logos, no people, no cars, no plants, no colour other than the teal family,
white and the yellow hexagons. Landscape 16:9, 1920 × 1080.

## B · Variant: the names in the pixels (a render that stands on its own)

Same sheet, same plan, same palette, with exactly seven words printed on it, in clean white
#FFFFFF sans-serif letters, mixed case, spelled exactly like this and each exactly once:
"Tekton" centred in the workshop, "Crossplane" centred in the bay, "Microcks" centred in the
lab, "Security" centred in the security room, each about one-twentieth of the sheet height;
and inside the security room, smaller, about one twenty-fifth of the sheet height, "Istio"
beside the console, "Kyverno" beside the inspection table, "Prometheus" beside the dials.
The name plates stay blank, the title block fields stay empty, there are no dimension
numbers, and there is no other text anywhere on the sheet: seven words, no eighth.

At 740 px the sheet shows at 0.385 ×, so one-twentieth of 1080 (≈ 54 px) lands at ≈ 21 px
on the slide and one twenty-fifth (≈ 43 px) at ≈ 17 px: both at or above the brief's
17 px line. If a render prints them smaller than that, regenerate; do not scale the sheet.

## C · Spelling insurance for §B

Image models spell short labels well, video models do not (the lesson of the v3 building
clip, `05-module-building-video.md`). Even so: generate §A first, then add the seven words
with the tool's edit mode (GPT Image edit, Nano Banana edit, Firefly Generative Fill) so the
plan does not move under them, and **check the sheet letter by letter before it goes into
`assets/`**: `Tekton` · `Crossplane` · `Microcks` (not "Mickrocks", not "Microks") ·
`Security` · `Istio` · `Kyverno` · `Prometheus`. Reject any sheet with an eighth word, a
misspelling, a repeated name, or lettering in the title block.

## D · Variant: whiteprint (the plan on white paper)

For a slide that wants the plan to sit on the white canvas like the stack figure, not as a
dark sheet: the paper is pure white #FFFFFF, no border and no title block strip (the key
elevation stands alone at the bottom right), walls in dark teal #0B3B3A, doors, glazing and
furniture in teal #317775, the grid and the thinnest lines in pale teal #BAD8D5, the
security room glazing filled pale mint #EDF6F5, the hexagons still yellow #FFC561. Everything
else as in §A. Cut the white to alpha if the tool allows; pure white already matches the
canvas if not.

## E · Midjourney form

```
flat top-down architectural floor plan in classic blueprint style, orthographic, no perspective, one sheet of deep teal #094949 drafting paper filling the frame, thin double white border, empty title block strip along the bottom with a small five-storey building elevation whose top floor is filled soft teal #74A5A2, thick solid white #FFFFFF walls with pale teal hatching, every door identical with a door-swing arc and a small blank square name plate carrying one small yellow #FFC561 hexagon, furniture as thin pale mint #EDF6F5 plan symbols: bottom left a lobby with two elevator cars and a stair, top left a security room glazed onto the corridor with a console with a key symbol wired by thin lines to every door, an inspection table with an open book and a stamp, a row of round dials with needles under an alarm bell and a bank of nine small screens, a corridor along the middle, along the top a long workshop with a conveyor with chevrons through four square stations and stacks of boxes, bottom centre a loading bay with a roller door and a hoist swinging a cube out past the wall toward a cylinder, a bucket and a row of small boxes outside the building outline, bottom right a lab with a long bench of sockets, three stand-in boxes on X marks and a checklist board, a small camera symbol with a view cone in each room wired back to the screens, faint pale teal drafting grid, north arrow, scale bar without numbers, three line weights, flat matte print, no shading --ar 16:9 --style raw --no text, letters, numbers, dimensions, lettering, logo, people, cars, plants, perspective, isometric, 3d, shading, paper texture, creases, stains, shadow, vignette, gradient, blue, red, green
```

## F · Negative prompt (Stable Diffusion / Flux style tools)

```
text, letters, numbers, dimension strings, room names, lettering, annotations, logo,
watermark, people, hands, cars, plants, trees, perspective, isometric, 3d render, shading,
drop shadows, paper texture, creases, folds, coffee stains, torn edges, vignette, gradient,
photo, desk, pencils, ruler, hands holding the sheet, blue, navy, red, green, orange, purple,
cluttered, more than three line weights, rooms without doors, doors of different kinds,
blurry, low detail, sketchy pencil lines
```

## G · Variant: the clip (the dynamic version, if the beat has to move)

An 8-second silent clip, one fixed top-down camera, no cuts, that starts on the empty sheet
with walls and doors only (every name plate blank, every hexagon still pale teal #BAD8D5),
then furnishes the rooms one chart at a time, each room's furniture drawing itself in about
1.2 s in the thin pale line and its door hexagon turning yellow #FFC561 as it completes:
first the security room (the console, then its lines to every door, the inspection table,
the dials and the screens), then the workshop (the conveyor and its stations, the boxes),
then the bay (the roller door, the hoist, the cube, the three objects outside the wall),
then the lab (the bench, the stand-ins, the board), then the three cameras and their lines
to the screens; from 7 to 8 s everything is still, and the final frame is exactly §A. Same
palette, same style, same prohibitions. Files as in the notes, plus
`assets/05-penthouse-blueprint-last.png` (the final frame) for the held state and the PDF;
the shell plays it at a step with `data-play-at` (brief §7.2). With §B's words, the names
appear with their room, in that order, in the same still, crisp type.

---

## Notes for dropping it into the slide

- **Files.** `assets/05-penthouse-blueprint.png` (§A), `assets/05-penthouse-blueprint-labelled.png`
  (§B), `assets/05-penthouse-blueprint-white.png` (§D). Generate at 1920 × 1080 (or
  1536 × 864) and show it at 740 × 416 inside the 740 × 434 slot (16:9 at the slot's width
  leaves 18 px, no crop needed). Embed as `<img>` from `assets/` (brief §4: never `url()`
  in CSS, never `<image>` inside an SVG), marked `data-optional`.
- **Where it sits.** On 05 it is a **new step 4** after the clip (the clip's last frame
  fades to the sheet), and `slides.md §05` has no spoken line for it today: the beat needs
  one sentence, in the register of the script, that moves from the floor to its rooms (for
  the planner to write and declare as a deviation, e.g. *and inside the Kubernetes floor,
  every room is a Helm chart*). The alternative is **06's right column** (≈ 574 × 323, in
  place of the seven-item Controllers list), where the cue already exists («the controllers
  that make a cluster behave like a platform») and the Helm message lives; there it competes
  with `06-helm-install-video.md` for the same slot, so it is one or the other. Either way
  the slide markup is the builder's change, not this prompt's.
- **Legibility.** At 0.385 × the walls must be at least 6 px thick in the render to survive
  as ≈ 2.3 px lines, furniture lines at least 3 px, the door hexagons at least 30 px across
  (≈ 12 px on the slide). If a render is too fine, ask for "heavier line work, fewer, larger
  symbols per room"; the room names and the hexagons carry the read, the furniture is
  texture.
- **Labels as overlays (§A).** Seven HTML labels, `.ttl.lg`-sized (20 px) for the four
  rooms and 17 px for the three stations, positioned once from the render (the image is a
  fixed asset, so the positions do not move). Over the dark sheet the labels use
  `var(--white)` and `var(--teal-100)` (fixed light tokens; `--ink` is dark on this canvas),
  over §D they use `--ink` / `--body-c`. The sheet title, if wanted, is HTML too
  (*Penthouse · K8s cluster*, over the title block's long field). With §B the overlays are
  not needed; keep the sheet title as HTML even then (one less word in the pixels).
- **Penthouse vs. the floor order.** On the stack figure and in the clip the floors read
  Networking · Identity · VMs · K8s cluster · DNS, so `K8s cluster` is the fourth floor and
  `DNS` is above it. This sheet's key elevation fills the **top** floor, as asked
  ("the penthouse"). Two ways to keep the deck consistent: fill the fourth floor in the key
  elevation and say "the Kubernetes floor" instead of "the penthouse"; or treat the edge
  layer as the roof (a mast on the roof in the key elevation, four floors below it) and
  change the stack and the clip together, never one alone (the rule of
  `05-module-building-video.md`). Decide before generating; it is one word in §A.
- **Honesty note.** The six projects are illustrative examples of what a cluster runs:
  Tekton for pipelines, Crossplane for provisioning, Microcks for API mocks and contract
  tests, Istio for the mesh and its gates, Kyverno for policies, Prometheus for monitoring
  and alerts. Tekton, Microcks and Prometheus are named nowhere else in the deck; Istio and
  Kyverno appear only in `06-helm-install-video.md`; Crossplane is on 06's list and on 11.
  The ⚠ of 06 applies: confirm the set with the group before the talk, or swap a room's
  label for the category (*pipelines* · *provisioning* · *mocks* · *mesh* · *policies* ·
  *monitoring*) and keep the furniture. What each room stands for is said out loud, never
  printed. The sheet is a drawing of "every room is a chart", not an inventory. Say "the
  model" / "the design", never "we run this".
- **A line for the speaker, if the beat stays on 05.** The sheet is the floor as it is
  *meant* to be, the desired state that lives in git; the floor itself is the actual state;
  the GitOps engine of slide 08 is what keeps the two the same. If that line is used, an
  optional eighth symbol earns its place: a concierge desk in the lobby with a copy of this
  very sheet pinned to the wall (Argo CD / Flux, checking the floor against the plan). Not
  in §A today; add it only with the line.
