# Slide 04 · image prompt · "the same tower, built N times"

Target: a new figure slot in `deck/slides/04-the-pace.html` (about 600 × 400 px,
left side of the `content dark` canvas: a teal gradient #0F4F4D → #094949 →
#073B3B with faint contour lines painted by the shell). The image replaces the
three flat `.rung` cards of the current ladder; the three stage labels, the
company markers A · B · C, the red incident tags and the callout stay as HTML
overlays, exactly like the logos on slide 03 and the labels planned for slide 05.
So the image carries **no text at all**, and it must ship **with alpha**: the
canvas behind it is a gradient with a pattern, a flat rectangle would show.

## What the picture has to say in ten seconds

| The abstract says                                   | The picture shows                                                                   |
|-----------------------------------------------------|-------------------------------------------------------------------------------------|
| every company races DevOps → Platform Eng → Agentic | three identical towers **under construction**, each at a different height           |
| maturity level of each platform                     | storeys stack in three colour bands, bottom to top: DevOps · Platform Eng · Agentic |
| "the same platform, rebuilt N times"                | the **same building** three times, each with **its own crane** lifting the same slab |
| "repeating the same mistakes over and over"         | the **same red cracked storey at the same height** on every tower                   |
| nobody is there yet with agents                     | the Agentic band is empty on all three: only a scaffold cage where it would start   |

Storey → band → colour (bottom to top; the storey height is identical on all
three towers so the seams line up and the overlay level lines can be drawn):

| Storey (from the ground) | Band                 | Hex      | Who has it built                          |
|--------------------------|----------------------|----------|-------------------------------------------|
| 1                        | DevOps               | #317775  | A, B, C                                   |
| 2 · **the broken one**   | DevOps               | #D32F2F  | A, B, C — red façade with dark cracks     |
| 3                        | Platform Engineering | #74A5A2  | B, C                                      |
| 4                        | Platform Engineering | #74A5A2  | C                                         |
| 5                        | Agentic Platforms    | #97BDBB  | nobody: C has only the scaffold cage here |
| 6                        | Agentic Platforms    | #97BDBB  | nobody                                    |

Tower A (left) = 2 storeys built + scaffold for the 3rd · Tower B (middle) = 3
built + scaffold for the 4th · Tower C (right) = 4 built + scaffold for the 5th.
Red is the deck's "what breaks" colour (brief §2), so the cracked storey is the
only red in the image; no yellow anywhere (the callout keeps the slide's one
yellow); scaffold and cranes in pale teal #BAD8D5.

---

## A · Main prompt (natural language; GPT Image, Imagen, Nano Banana, Firefly)

A clean, flat-shaded 3D render of three identical office towers under
construction, standing side by side in a row with equal spacing, like one
architectural model photographed three times at different stages of the build.
All three towers have exactly the same square footprint and the same storey
height, so the horizontal seams between storeys line up perfectly across the
three towers. The left tower has two finished storeys, the middle tower has
three, the right tower has four. On top of each tower's last finished storey
there is a thin, open scaffold cage, in pale teal #BAD8D5, the size of one more
storey, with nothing built inside it yet. A small, slim tower crane in the same
pale teal #BAD8D5 stands on top of every tower, identical on all three, each
crane lifting one flat floor slab on its cable.

Storey colours, counted from the ground, one flat matte colour per storey, with
a single row of small, slightly darker square windows per storey: the first
storey is teal #317775; the second storey is damaged: its façade is red #D32F2F
with two or three dark cracks running across it, and this red cracked storey
appears on all three towers, at exactly the same height; the third and fourth
storeys are soft teal #74A5A2. No other hue in the image: only these teals, the
pale teal of the scaffolds and cranes, and the one red storey per tower.

Camera at the height of the second storey, almost straight on, turned about
twenty degrees to the left so a narrow side face of each tower is visible, no
view from above, no tilt: every storey seam reads as a straight horizontal line.
Matte, flat-design finish, not glossy: soft, even studio lighting from the upper
left, gentle shading on the side faces, a faint soft contact shadow under each
tower only. Flat, pure background #094949, no gradient, no sky, no horizon line,
no ground texture, no reflections, no vignette. Minimal and precise, like an
exploded diagram in a product manual or an architect's massing model. Plenty of
empty margin around the row of towers.

No text, no letters, no numbers, no logos, no flags, no people, no workers, no
vehicles, no trees, no roads, no clouds, no city skyline, no extra buildings, no
loose materials on the ground.

Landscape format 3:2, the row of towers filling about 85 % of the width and the
tallest crane reaching about 90 % of the height.

## B · Variant: the same scene without the damage (for the step choreography)

Same scene, same camera, same colours and lighting, but the second storey of
every tower is plain teal #317775 like the first: no red, no cracks. Nothing
else changes. **Make this pair pixel-identical**: generate B first, then use
the tool's edit / inpaint mode on that image to paint the second storey red
with cracks (GPT Image edit, Nano Banana edit, Firefly Generative Fill); a
second free generation will not match. The slide can then show B from step 0
and crossfade to A when the holding's "same outage" line is spoken.

## C · Variant: the target nobody has reached

Same as A, plus a faint dashed outline, in pale teal #BAD8D5 at low opacity,
of the storeys not yet built above every tower, up to six storeys on all three,
so the three unfinished towers stand inside the same ghost silhouette of the
finished building. Use only if it stays legible at 600 px wide; the empty
scaffold cage already says "not there yet".

## D · Midjourney form

```
three identical office towers under construction side by side, same square footprint, same storey height, left tower two storeys, middle tower three storeys, right tower four storeys, an open pale teal scaffold cage on top of each, a small identical pale teal tower crane on every tower lifting one floor slab, storeys flat matte teal #317775 and #74A5A2 with one row of small darker windows, the second storey of every tower red #D32F2F with dark cracks at the same height, camera at second-storey height almost straight on turned twenty degrees, horizontal seams aligned, soft even studio light from upper left, faint contact shadows, flat background #094949, architectural massing model, minimal product-manual diagram style, no text, no people, no sky --ar 3:2 --style raw --no text, letters, numbers, logo, people, workers, vehicles, trees, clouds, sky, skyline, gradient, reflection, glossy, yellow, green
```

For variant B drop "the second storey of every tower red #D32F2F with dark
cracks at the same height" and add "all storeys teal".

## E · Negative prompt (Stable Diffusion / Flux style tools)

```
text, letters, numbers, watermark, logo, flag, banner, people, workers, hands,
vehicles, trucks, trees, roads, clouds, sky, horizon, city skyline, extra
buildings, loose materials, rubble, fire, smoke, glossy highlights, chrome,
reflection, lens flare, vignette, gradient background, bird's-eye view, tilted
camera, fisheye, towers of different widths, misaligned storeys, yellow, green,
orange, blue, purple, photorealistic concrete texture, blurry
```

## F · Alternate concept, if the towers feel too literal: the terraced climb

Keeps the ladder the user asked for on 27 Oct, but as a landscape. Prompt:

A clean, flat-shaded 3D render of a wide stepped landscape rising from left to
right in three broad terraces, like three giant steps, each terrace a flat
plateau: the lowest terrace teal #317775, the middle terrace soft teal #74A5A2,
the highest terrace pale teal #97BDBB. Three separate, identical narrow
staircases, in pale teal #BAD8D5, are carved into the terrace walls side by
side, each one built by itself with its own small scaffold; the first staircase
reaches only the first terrace, the second and third reach the middle terrace,
and no staircase reaches the top terrace. On every staircase one step at the
same height is broken, painted red #D32F2F with a crack. Camera at the height
of the middle terrace, almost straight on, turned about twenty degrees so the
terrace walls show, no view from above. Same lighting, finish, background
#094949, no text, no people, landscape 3:2, the terraces filling about 85 % of
the width.

Why the towers are the first choice: "rebuilt N times" is literally three
buildings and three cranes; the terraces say "climb" well but say "rebuilt"
only through the staircases, which are small at 600 px wide.

---

## Notes for dropping it into the slide

- Save as `assets/04-the-pace-towers.png` (and `assets/04-the-pace-towers-clean.png`
  for variant B). **Cut the #094949 background to alpha** (GPT Image can output
  `background: transparent` directly; Nano Banana and Imagen cannot, so remove
  the flat colour afterwards); a flat rectangle would show on the gradient +
  contour canvas. Generate at 1536 × 1024 or larger; the slot shows it at ≈ 600 px.
- Embed as `<img>` inside a `.p04 .fig` (brief §4: images come from `assets/`,
  never `url()` in CSS and never `<image>` inside an SVG). Mark it
  `data-optional` so a missing file degrades to the dotted marker.
- Suggested slot layout, in the 1184 × 464 body: **left** the image, about
  600 × 400 (3:2); **right** the three stage blocks, one per band, bottom-aligned
  to the storey bands of the image (DevOps at the bottom, Platform Engineering in
  the middle, Agentic Platforms at the top): hexagon badge + h3 + the two
  literal lines of §04 at 17 px, as the `.rung` cards have them today; a thin
  dashed level line in `--muted` from each block across the image at the top of
  its band. The storey height in the generated PNG is what sets those three
  lines: measure it once and keep the figure at that scale. Under the blocks,
  the holding line + the three red `.tag`s once; the callout full-width at the
  bottom, the only yellow. If the right column does not fit at 17 px, the
  planner decides which of the two lines per stage stays; do not shrink the type.
- Overlays on the image: the three company markers A · B · C (letter badge +
  `.mono` stack, as today) sit on the crane mast of their tower, left to right;
  the three red tags can instead sit next to the red storeys with a short
  `--red` leader, which makes "the same mistake" explicit.
- Step choreography: step 0 the image fades in (`data-step="0"`, variant B if
  the pair exists) · step 1 the three stage blocks and their level lines
  `stagger` bottom → top («DevOps gave each team its pipeline; Platform
  Engineering gave them golden paths; now agents want to use those paths too»)
  · step 2 the markers `pop` onto the cranes, the red storeys appear (crossfade
  B → A) and the holding line + red tags enter (`rows`) («From inside a holding
  you see the cost … the same outage and the same audit finding») · step 3 the
  callout («So: what if infrastructure could be an InnerSource project too?»).
  Three steps, one dominant mechanism, final state complete without motion.
- Honesty note stays and widens: the three towers, their heights and the storey
  that breaks are illustrative; the image is a drawing of the abstract's
  sentence, not a maturity assessment or a count of the group's companies.
  Never "we run this".
