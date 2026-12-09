# Slide 05 · image prompt · v2 · "the penthouse, cut open: every room is a Helm chart, and every chart is a project"

Target: the figure slot of `deck/slides/05-iac-layers.html` (740 × 434 px, white
`content light` canvas), as the beat **after** the building clip of
`05-module-building-video.md`: the camera has pulled back from the five-floor building; now
it climbs to the top and **the roof comes off**. The top floor is the `K8s cluster`; what runs
on it comes as **Helm charts**, and each chart is a project. The picture has to say three
things at once: *this is the top of that building* · *every room is a chart that was
dropped in* · *every chart is a named project doing something*. The same file fits the
right column of 06 (≈ 574 × 323) if the beat moves there (notes).

**v2 replaces v1** (`05-penthouse-blueprint.md`, the flat 2-D plan, rendered on 29 Oct 2026
and rejected: a diagram, not a scene).

## What went wrong in v1, and what this version does about it

| Defect in the v1 render                                                     | Why                                                                     | Fix in this prompt                                                                                                                                   |
|-----------------------------------------------------------------------------|-------------------------------------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------|
| nothing moves; it reads as a wiring diagram                                 | a top-down plan has no action by nature: furniture symbols, no scene    | an **isometric cutaway**: rooms with walls, machines and light, **everything caught mid-action**; one thing in flight in every room                   |
| it is not visibly the penthouse of the building                             | the building was a 40-pixel elevation in the title block                | the penthouse **stands on the closed floors below**, the same bands and window colours as the clip, the building fading into the white at the frame's bottom edge |
| the rooms say nothing about which chart they are                            | an outline of a bench is not Tekton                                     | every room is a **set built around what its project does**, and **the project's official logo hangs in it**, the largest thing on its wall            |
| nothing says Helm; the yellow hexagon on a door plate was too small to read | the chart idea was a 10-pixel mark                                      | one room is **still arriving**: a white hexagonal crate with the **Helm wheel** on its face descends from the registry into an empty bay, lid open, the room unfolding out of it |
| the security room was a desk and a dial                                     | "checked constantly" needs visible checking                             | a glazed **control room** at the centre: a scanner arch that crates pass through, glowing gates across every doorway, a radar sweep on the floor, a lit beacon, cameras in every room |

## What the picture has to say in ten seconds

| The slide says                                        | The picture shows                                                                                                                                                   |
|-------------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| the K8s cluster is the top floor of the building (05) | the top of the clip's teal building, roof off, the closed floors beneath it; a small machine-room box on the corner still roofed, with the radio mast and dish (the edge) |
| what runs on the cluster comes as charts (06)         | every room stands on the **identical module base plate**; one room is still a **crate with the Helm wheel**, hanging from the registry, unfolding into place           |
| every chart is a project                              | the **official logo** of each project, large, in its room: Tekton, Crossplane, Microcks, and in the control room Istio, Kyverno, Prometheus                            |
| charts run, they are not just installed               | robot arms mid-swing, a package shooting up a tube, a printer mid-print, darts in flight, a crate in the scanner beam, needles on the gauges, a beacon sweeping          |
| security is checked constantly                        | the control room sees every room: cameras with open view cones wired to its screens; glowing gates on every door run from its desk; the scanner at the only way in      |
| publish once, consume many (03)                       | **one** yellow hexagon above the building: a line **up** to it from the Tekton tube (publish), a line **down** from it to the arriving crate (consume)                   |

## The building and the camera

Isometric: parallel projection, no perspective convergence, the building turned about 30°
so its front face is on the left and its right side face on the right, the camera about
35° above. The frame shows only the **top** of the building: the penthouse with its roof
removed and, under it, the closed floors of the clip's building, each with its solid dark
teal **#0B3B3A** band and ribbon window, the glass teal **#317775** on the floor just below
the penthouse, dark teal **#216160** on the next, deep teal **#094949** on the next, the
building **fading smoothly into the white** at the bottom edge of the frame. **No text on
any band** (the names, if wanted, are HTML on the slide). The penthouse's own outer walls
are cut down to a third of their height all round, so every room is seen from above and
inside at once, except the **two back outer walls**, which stand at full height: that is
where the big signs hang. Interior partitions are knee-high. On the front-left corner a
small rooftop machine-room box keeps its roof and carries a radio mast and a small dish.

Above the building, top centre of the frame, a large flat hexagon with its points at the
top and bottom, warm yellow **#FFC561**: the registry (06 clip, 03). Two thin pale teal
**#BAD8D5** lines touch it: one rising from the Tekton room's tube, one dropping to the
arriving crate.

## The rooms (two rows of three, a corridor between; every room on the identical base plate)

Every room stands on the **identical module base plate**: a pale mint **#EDF6F5** slab
with four corner lugs, the same plate that waits empty in the back-centre bay. Every door is
the identical door with a small white hexagon on its blank name plate. The six logos are
the only text-like marks in the picture; §Logos says how to get them right.

| Room                      | Where                                                     | Logo (official file)             | The set                                                                                                                                                                                          | What is mid-action                                                                                                  |
|---------------------------|-----------------------------------------------------------|----------------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------------------------------------------|
| **Lobby**                 | front-left corner                                         | (none)                           | the elevator core: two cabins, doors open, a short roller track out of them; a stair coming up from below; the roofed machine-room box on top with mast and dish                                 | crates sliding out of the cabins toward the scanner arch                                                             |
| **Security control room** | front-centre, glazed on all sides                         | Istio · Kyverno · Prometheus     | a curved bank of screens; a glowing radar sweep painted on the floor; three stations (table below); every other room has a small camera in a corner with an open view cone, wired back here      | the sweep, the beam, the gates, the beacon                                                                           |
| **Crossplane bay**        | front-right corner, open to a balcony past the side face  | Crossplane (the popsicle)        | a wide opening in the outer wall; a balcony cantilevered out past the right side face of the building; on it a gantry printer; inside, a drafting desk with one sheet pinned up                   | the printer **mid-print**, extruding a database cylinder layer by layer; a finished storage bucket and a short queue of small boxes beside it |
| **Tekton workshop**       | back-left, the long room along the back-left wall         | Tekton (the robot cat)           | a conveyor running the room's length under three robot arms; boxes that change stage by stage from plain crates into small white hexagonal packages; at the end a glass pneumatic tube rising out of the room | arms **mid-swing**; one package **shooting up the tube** toward the yellow hexagon                                    |
| **Empty bay**             | back-centre                                               | Helm (on the crate)              | a bare base plate with its four lugs and an empty door frame                                                                                                                                      | the **crate descending** on its line from the registry, lid open, the corner of a room unfolding out of it like a pop-up book |
| **Microcks studio**       | back-right, along the back-right wall                     | Microcks (the blue cloud standee)| a film set: a cardboard shop-front façade held up by struts from behind (the stand-in), studio lamps on stands aimed at it, a clapperboard on a stool, a test rig on a tripod                     | the rig **firing a stream of small glowing darts** at the façade, which bounce back                                   |

### The security control room: three stations

| Station              | Logo         | Drawn as                                                                                                                                                | What it says on stage                                                   |
|----------------------|--------------|---------------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------------------------|
| the harbour desk     | Istio        | a desk with a tall backlit panel carrying the sailboat; from the desk thin glowing lines run to **every doorway on the floor**, and every doorway is crossed by a glowing beam like a laser gate | every door is controlled from here: who may pass into which room        |
| the scanner arch     | Kyverno      | an arch at the lobby exit under the wheel-and-nuts panel; a crate passing through it inside a beam of light; a **rejected crate** to one side, lid open, a small red #D32F2F cross on it | everything that comes up is checked against the rules before it enters  |
| the gauge wall       | Prometheus   | a wall of round gauges with needles under the torch panel; a beacon on a pole, lit, mid-sweep; the camera lines arriving at the bank of screens          | the floor is watched all the time; something wrong lights up            |

## Logos: how to get them right

Image models cannot draw a logo from its name. The marks are born in **files**, and the
model only has to place them. The seven official icons are in **`assets/logos/`** (CNCF
artwork repo for Istio, Prometheus, Crossplane, Kyverno, Microcks, Helm; the Tekton website
for Tekton; downloaded 29 Oct 2026):

| Project    | File                                        | What the mark is (checked against the file; use to verify a render)                                                                      |
|------------|---------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------|
| Tekton     | `tekton-cat-color.png` (cropped from `tekton-horizontal-color.png`; `tekton-icon-color.png` is only 192 px) | a seated **robot cat**, line art, eyes closed and smiling, striped tail, in a **red-to-violet gradient**                 |
| Crossplane | `crossplane-icon-color.png` / `.svg`        | a **popsicle on a stick**: three diagonal bands, **coral, yellow, teal**, rounded top, pale wooden stick                                   |
| Microcks   | `microcks-icon-color.png` / `.svg`          | a **blue cloud-shaped standee** made of two interlocking cut-out panels with round holes, two blues                                       |
| Istio      | `istio-icon-color.png` / `.svg`             | a **sailboat**: a tall blue mainsail, a smaller jib, a flat hull below, one mid-blue                                                      |
| Kyverno    | `kyverno-icon-color.png` / `.svg`           | a **ship's wheel** with blue spokes and an orange hub, over a blue bracket that fans down to **three orange heptagonal nuts**              |
| Prometheus | `prometheus-icon-color.png` / `.svg`        | a **white torch flame** on an **orange disc**                                                                                            |
| Helm       | `helm-icon-color.png` / `.svg`              | a **dark-blue ship's wheel** with the word HELM across its middle (the only letters in the picture; they are part of the mark)           |

Two wheels are in the picture (Helm, Kyverno). They stay apart: the Helm wheel is **only**
on the arriving crate, large; the Kyverno wheel is the one with the nuts, on its panel.

**How to feed them.** Nano Banana (Gemini image) and GPT Image take several reference
images in one request; Firefly takes a reference per generation; Midjourney takes image
prompts and `--cref`/`--sref` (weaker). Attach the seven files and say, in the prompt,
*"reproduce the attached logos exactly, flat, unshaded, not recoloured, not redrawn, each at
least one-eighth of the frame height"*. Check every logo in the render against its file. If
a tool cannot take references, or redraws them, use **§B** (blank sign panels, the real PNGs
overlaid on the slide: slide 03's method, exact by construction).

**Trademarks.** These are the projects' own marks, used to name the projects in a talk about
them: within the CNCF / Linux Foundation trademark usage guidelines; do not alter colours or
proportions, which is also why they are fed as files.

## Colour → element (brief §2: teal is the voice, yellow is the idea)

| Element                                                                                   | Hex                                                        |
|-------------------------------------------------------------------------------------------|------------------------------------------------------------|
| floor bands of the closed floors; the penthouse floor slab edge                           | #0B3B3A                                                    |
| window glass of the three closed floors, top to bottom                                    | #317775 · #216160 · #094949 (fading to white)              |
| the penthouse's cut walls, the two full-height back walls                                 | #74A5A2 outside, #97BDBB inside                            |
| base plates, floors of the rooms, machines, furniture                                     | #EDF6F5 and #FFFFFF, details #BAD8D5                       |
| the registry hexagon above the building                                                   | **#FFC561, the only yellow**                               |
| glowing lines, gates, beams, the radar sweep, the darts, the beacon                       | #FFFFFF with a pale mint #EDF6F5 glow                      |
| the rejected crate's cross                                                                | #D32F2F (the deck's "what breaks")                         |
| the seven logos                                                                           | **their own official colours, untouched**                  |

No other hue. The logos bring blues, oranges and a red-violet: they are the only
non-teal objects, which is what makes them read as "the projects" against the teal building.

---

## A · Main prompt (natural language; Nano Banana, GPT Image, Firefly, with the seven logo files attached)

A clean, flat-shaded 3D isometric cutaway illustration in parallel projection with no
perspective convergence, in the style of a premium architectural model: matte surfaces, soft
even studio light from the upper left, gentle ambient occlusion, pure white #FFFFFF
background with no sky, no horizon and no ground. The building is turned about thirty
degrees so its front face is on the left and its right side face on the right, and the
camera looks down from about thirty-five degrees above.

The subject is the top of a tall rectangular office building: its penthouse floor with the
roof removed, standing on the closed floors below. Each closed floor has a solid dark teal
#0B3B3A band along its edge and a ribbon window above the band: teal #317775 glass on the
floor just below the penthouse, dark teal #216160 on the next, deep teal #094949 on the
next, and the building fades smoothly into the white at the bottom edge of the frame, so
only its top is shown. Nothing is written on the bands. The penthouse's outer walls are cut
down to a third of their height all the way round so that every room is seen from above and
inside at once, except the two back outer walls, which stand at full height in soft teal
#74A5A2 outside and pale teal #97BDBB inside, with large signs hanging on them. The interior
partitions are knee-high. On the front-left corner a small rooftop machine-room box keeps
its roof and carries a radio mast and a small dish.

The penthouse is two rows of three rooms with a corridor between the rows. Every room stands
on the identical module base plate, a pale mint #EDF6F5 slab with four corner lugs, and every
door is the identical door with a small white hexagon on its otherwise blank name plate.
Everything in every room is caught mid-action.

Front row, nearest the camera, left to right. The lobby at the front-left corner: an
elevator core with two cabins, their doors open, and crates sliding out along a short roller
track toward the next room, a stair coming up from below, the roofed machine-room box on
top. The security control room at the front-centre, glazed on every side, with a curved bank
of screens and a glowing radar sweep painted on its floor, and three stations, each with a
tall backlit panel carrying one of the attached logos: the Istio sailboat over a desk from
which thin glowing lines run to every doorway on the floor, every doorway crossed by a
glowing beam like a laser gate; the Kyverno wheel-and-nuts over a scanner arch at the lobby
exit, with one crate passing through the arch inside a beam of light and a rejected crate
set to one side, its lid open and a small red #D32F2F cross on it; the Prometheus torch over
a wall of round gauges with needles and a lit beacon on a pole, mid-sweep. In a corner of
every other room stands a small camera with an open view cone, wired by a thin line back to
the bank of screens. The Crossplane bay at the front-right corner: a wide opening in the
outer wall onto a balcony cantilevered out past the right side face of the building; on the
balcony a gantry printer is mid-print, extruding a database cylinder layer by layer, with a
finished storage bucket and a short queue of small boxes beside it; inside, a drafting desk
with one sheet pinned up; the Crossplane popsicle logo large on a free-standing sign by the
opening.

Back row, left to right. The Tekton workshop along the back-left wall: a conveyor runs the
length of the room under three robot arms, each mid-swing, working on boxes that change
stage by stage from plain crates into small white hexagonal packages; at the end of the line
a glass pneumatic tube rises out of the room, with one package shooting up it; the Tekton
robot cat logo large on the back-left wall. The empty bay at the back-centre: a bare base
plate with its four lugs and an empty door frame, and above it, descending on a thin pale
teal #BAD8D5 line, a white hexagonal crate with a pale mint band and the Helm wheel logo
large on its front face, its lid open and the corner of a furnished room unfolding out of it
like a pop-up book. The Microcks studio along the back-right wall: a film set with a
cardboard shop-front façade held up by struts from behind, studio lamps on stands aimed at
it, a clapperboard on a stool, and a test rig on a tripod firing a stream of small glowing
darts at the façade, which bounce back; the Microcks blue cloud logo large on the back-right
wall.

Above the building, at the top centre of the frame, floats a large flat hexagon with its
points at the top and bottom, filled warm yellow #FFC561, the only yellow in the picture.
Two thin pale teal lines touch it: the one from the Tekton tube rising into it, and the one
holding the descending crate.

Reproduce the seven attached logos exactly: flat, unshaded, not recoloured, not redrawn,
not mirrored, each at least one-eighth of the frame height and the largest thing in its
room. Apart from the logos, no text, no letters, no numbers, no labels, no signs with
writing, no other logos. No people, no workers, no hands, no cars, no trees, no clouds, no
sky, no reflections, no glossy highlights, no lens flare, no vignette, no gradient
background. One dominant machine per room; few, large pieces; readable at a glance.
Landscape 16:9, 1920 × 1080.

## B · Variant: blank sign panels, the logos overlaid on the slide (exact by construction)

Same scene with every logo surface left **blank and flat**: the two back-wall signs, the
Crossplane sign, the three control-room panels and the crate's face are plain white
rectangles (the crate face a plain white hexagon). The real PNGs from `assets/logos/` then
go on the slide as `<img>` overlays at positions measured once from the render (slide 03's
method for the company logos; memory: logos go as `<img>`, never SVG `<image>`). Prefer §A
when the tool keeps the marks faithful; prefer §B when it redraws them, and in any case for
the PDF, where the overlay is pixel-perfect.

## C · Midjourney form (with the seven files as image prompts, `--sref` on the deck's clip frame if wanted)

```
isometric cutaway illustration, parallel projection, top of a tall teal office building with the roof removed, closed floors below with dark teal #0B3B3A bands and ribbon windows #317775 #216160 #094949 fading to white at the bottom, penthouse walls cut to a third of their height except two full-height back walls carrying large logo signs, two rows of three rooms on identical pale mint base plates with corner lugs, identical doors with a small white hexagon on blank plates, front-left lobby with open elevator cabins and crates on a roller track and a roofed machine-room box with a radio mast, front-centre glazed security control room with a curved bank of screens, a glowing radar sweep on the floor, a desk under the Istio sailboat logo with glowing lines to every doorway and glowing beams across every door, a scanner arch under the Kyverno logo with a crate passing through a beam of light and a rejected crate with a small red cross, a wall of gauges under the Prometheus torch logo with a lit beacon mid-sweep, cameras with open view cones in every room wired to the screens, front-right Crossplane bay with a balcony past the side face where a gantry printer is mid-print extruding a database cylinder beside a finished bucket, Crossplane popsicle logo on a sign, back-left Tekton workshop with a conveyor under three robot arms mid-swing turning crates into small white hexagonal packages and a glass pneumatic tube shooting one package up toward a large flat yellow #FFC561 hexagon floating above the building, back-centre empty bay with a white hexagonal crate bearing the Helm wheel logo descending on a thin line from the yellow hexagon, lid open, a room unfolding out of it, back-right Microcks studio as a film set with a cardboard shop-front façade on struts, studio lamps, a clapperboard and a test rig firing glowing darts, the Microcks cloud logo on the back wall, flat-shaded matte architectural model, soft studio light from upper left, pure white background, everything caught mid-action, few large pieces --ar 16:9 --style raw --no text, letters, numbers, labels, people, workers, hands, cars, trees, clouds, sky, reflections, glossy, lens flare, vignette, gradient, perspective
```

## D · Negative prompt (Stable Diffusion / Flux style tools)

```
text, letters, numbers, labels, captions, dimension lines, watermark, people, workers,
hands, figures, cars, trees, plants, clouds, sky, horizon, ground, street, reflections,
glossy, chrome, lens flare, vignette, gradient background, perspective convergence,
fisheye, top-down plan, blueprint, wireframe, floating building, building cut off at the
top, redrawn logos, recoloured logos, mirrored logos, extra logos, brand marks other than
the seven, roof on the penthouse, empty rooms, static scene, nothing moving, cluttered,
tiny pieces, low detail, blurry, photorealistic concrete
```

## E · Variant: the clip (the beat in motion, 10 s, silent, one fixed isometric camera)

0–2 s: the top of the building rises into frame from below (the closed floors first), the
penthouse roof lifts straight up and out of the frame, the rooms stand empty on their base
plates with doors and plates in place, the yellow hexagon fades in above. 2–8 s: the charts
arrive one every 1.2 s, each the same way: a white hexagonal crate with the Helm wheel drops
on its line from the hexagon into its bay, lands, opens, unfolds into its furnished room and
its logo lights up on the wall; first the control room (sweep on, then gates and beams draw
to every door, scanner lit, beacon spinning), then Tekton (arms start swinging, the tube
fires its first package upward), then Crossplane (the printer starts its cylinder), then
Microcks (lamps on, darts fly). 8–9 s: the last crate drops to just above the empty bay and
stops there, lid opening, the room unfolding; the Tekton package reaches the hexagon.
9–10 s: perfectly still; the final frame is exactly §A. Same palette, same style, same
prohibitions; the logos born in stills (§Logos) and fed as first / last frames. Files as in
the notes, plus the last frame as PNG for the held state (brief §7.2, `data-play-at`).

---

## Notes for dropping it into the slide

- **Files.** `assets/05-penthouse-isometric.png` (§A) or `…-blank.png` (§B); the logo
  files stay in `assets/logos/`. Generate at 1920 × 1080 and show at 740 × 416 inside the
  740 × 434 slot (16:9 at the slot's width; no crop). Embed as `<img>` from `assets/`
  (brief §4), `data-optional`.
- **Where it sits.** On 05 as a **new step 4** after the clip, fading in over the clip's
  last frame; `slides.md §05` has no spoken line for it, so the planner adds one sentence
  in the script's register and declares the deviation (e.g. *and on the Kubernetes floor,
  the roof comes off: every room is a Helm chart, and every chart is a project*). The
  alternative is **06's right column** in place of the Controllers list, where the cue
  exists («the controllers that make a cluster behave like a platform»); there it competes
  with `06-helm-install-video.md` for the slot: one or the other. The markup is the
  builder's change, not this prompt's.
- **Names as HTML.** The audience is InnerSource, not Kubernetes (brief §0): a logo tells
  the people who know, a name tells everyone. Put the seven names (`Tekton` · `Crossplane`
  · `Microcks` · `Istio` · `Kyverno` · `Prometheus` · `Helm`) as HTML labels ≥ 17 px beside
  each room, positioned once from the render, in `var(--ink)` on the white canvas (the
  labels sit on the white around the building, not on the teal). The logos in the pixels
  stay; the labels are the deck's minimum, not a duplicate.
- **Legibility.** At 0.385 × a logo of one-eighth of the frame height (135 px) lands at
  ≈ 52 px on the slide; a room ≈ 150 px wide; the crate ≈ 60 px. If a render makes the
  logos smaller than that, or more than one machine per room, regenerate with "fewer,
  larger pieces"; the logos, the crate and the hexagon carry the read, the furniture is
  texture.
- **Penthouse vs. the floor order.** The clip's floors read Networking · Identity · VMs ·
  K8s cluster · DNS, with DNS above the K8s cluster. This picture avoids the conflict by
  design: the closed floors below carry **no names**, and the edge layer is drawn as the
  mast and dish on the machine-room box. If the speaker says "penthouse", the roof gear is
  the DNS floor said in one word; if the deck ever renames the stack, nothing here changes.
- **Acceptance checklist.** Seven logos, each the right mark (check against
  `assets/logos/`), each once, each ≥ one-eighth of the frame height · the Helm wheel only
  on the crate; the wheel with nuts is Kyverno · one yellow (the hexagon) · the closed floors
  visible under the penthouse and fading to white · roof off, back walls up · every room
  mid-action · no text other than the HELM letters inside the Helm mark · no people.
- **Honesty note.** The six projects are illustrative examples of what a cluster runs
  (Tekton: pipelines; Crossplane: provisioning; Microcks: API mocks and contract tests;
  Istio: the mesh and its gates; Kyverno: policies; Prometheus: monitoring and alerts).
  Tekton, Microcks and Prometheus are named nowhere else in the deck; Istio and Kyverno
  only in `06-helm-install-video.md`; Crossplane is on 06's list and on 11. The ⚠ of 06
  applies: confirm the set with the group before the talk, or swap a room for the
  category and keep the set. What each room stands for is said out loud. The picture is a
  drawing of "every room is a chart", not an inventory. Say "the model" / "the design",
  never "we run this".
- **A line for the speaker.** The crate on its line is the whole Helm sentence: a chart is
  a package that comes down from the registry and unfolds into something running; the
  control room is why a platform team wants every room to arrive that way.
