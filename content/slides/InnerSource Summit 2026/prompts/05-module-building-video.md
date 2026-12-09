# Slide 05 · video prompt · v4 · "one building, one named module per floor, standing on the civic square of InnerSource"

Target: a **15.0-second, silent clip** (not shorter: the rise and the square both need their
time; a 10-second render is not the deliverable) for `deck/slides/05-iac-layers.html`, played
in the figure slot at step 3 (740 × 434 px, white `content light` canvas; the slide shows the
16:9 frame with `object-fit: cover`, so ≈ 2 % is trimmed from each side and nothing from the
top or bottom). The stack figure with the outputs → inputs arrows (`05-iac-layers-stack.svg`)
**stays** as the figure for steps 1–2. The clip is the slide's **last beat**: the stack becomes a
building, every floor is one OpenTofu module **with its name on it**, the front opens and
every floor shows the same files inside (the module's anatomy, owners and contributing guide
included), and the camera pulls back to reveal that the building stands on the **civic square
of InnerSource**: a yellow hexagonal plaza (the registry) ringed by **government buildings**,
each a different civic form, all with the same front door. It is the moving version of the
callout *A layer is an InnerSource artifact: published, versioned, pinned, contributed to.*

v4 replaces v3 (the prompt that produced the 10-second clip now in `assets/IaC-building.mp4`).
The storyboard is the same; what changes is written to stop the defects that render had.

The clip **carries text**, of two kinds only: the **five floor names** (what each module is) and
the **seven file labels** plus `v3.0` (what every module contains), and each piece of text lives
on **exactly one surface**. Everything else is blank. §C says how to get the words spelled right.

## What went wrong in v3, and what this version does about it

| Defect in the v3 render                                                                                       | Why it happened                                                                                        | Fix in this prompt                                                                                                                                                             |
|---------------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| 10 s long; the square never happened; the rise was crammed into the first second                              | the tool's default length was accepted                                                                 | 15.0 s is a hard requirement, stated in the master prompt; §B gives splits that **sum to 15** with seams on dead-still holds; a shorter render is rejected                      |
| the building rose **top-down**: four floors hung in the air while the ground floor slid in underneath          | "rises floor by floor" was read loosely                                                                | the ground floor is **alone on the white ground in the first frame** (keyframe K0); each floor lands on the one below; the building never floats; never top-down                |
| floor names **duplicated** during the rise (two "Networking", two "Identity")                                 | the names were painted twice (façade and back wall) and the floors were not distinct enough to count   | **one text surface per floor**: the name is printed once, on the floor's solid band (§ The building); back walls are blank; five distinct colours; "exactly five" said everywhere |
| in the open building the back-wall names were **shuffled** (K8s cluster twice, DNS at the bottom), **Identity vanished**, and a sixth word **"Wiellagy"** appeared | the model had to repaint five names on a new surface after the wall came off                           | the band stays in place when the front opens, so no name is ever repainted; "no other text anywhere" repeated per shot; negative prompt lists invented and duplicated words        |
| the **final frame cut off the base** of the building and showed a second "Networking" slab at the bottom      | no framing rule for the wide shots                                                                     | framing rule: in every wide shot the whole building, its ground floor and a margin of white below it are inside the frame; the slide's temporary crop is removed once this holds   |
| a **dashed line ran outside the building** between floors                                                     | two line motifs (solid outputs → inputs, dashed pull request) were asked for in the same shot          | the solid line is the only line inside the building; the dashed line appears **only in the last beat**, from the post office door to our mail slot (dashed = contribution, brief §7.1) |
| the seven file signs were too small to read at slide size                                                     | no size given                                                                                          | floor 3 fills 70 % of the frame in the hold and each file label is at least 5 % of the frame height                                                                             |

## What the clip has to say in fifteen seconds

| The slide says                                          | The clip shows                                                                                                                                                                                      |
|---------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| infrastructure in layers, built bottom to top           | **one** building rises floor by floor on a white void, **ground floor first**: exactly five floors, one teal per layer, Networking on the ground, DNS on top                                        |
| one module per layer                                    | each **floor is one module**, and its **name is printed on the floor's band**: `Networking` · `Identity` · `VMs` · `K8s cluster` · `DNS`                                                            |
| each layer is a module with inputs, outputs, a version  | the window walls lift away; the bands with the names stay; inside **every floor has the same rooms**: `main.tf` `variables.tf` `outputs.tf` `versions.tf` `README.md` `CODEOWNERS` `CONTRIBUTING.md` |
| outputs become the next layer's inputs                  | one thin **solid** line enters a floor at `variables.tf`, crosses `main.tf`, leaves at `outputs.tf` and **rises to the `variables.tf` of the floor above**                                           |
| published · versioned · pinned · contributed to         | `versions.tf` is the plaque by the door; `CODEOWNERS` the nameplate; `CONTRIBUTING.md` a mail slot                                                                                                   |
| modules live in a module registry, like any artifact    | pull back: the building stands on a **civic square**: a yellow hexagonal plaza (the registry of slide 03) ringed by five **government buildings** of different civic forms, **the same front door on every one**; a **dashed** line comes from the post office door across the plaza to our mail slot: a pull request arriving |

## The building

A rectangular office building with a square footprint and **exactly five floors of equal
height**. Each floor is a tray: along its whole front edge runs a **solid band** (a spandrel),
**40 % of the floor's height**, in dark teal **#0B3B3A** on every floor; above the band, the
remaining 60 % is a **ribbon window** across the full width, its glass in the floor's own
colour with a row of slightly darker mullions. The floor's **name is printed once, on the
band**, in clean white **#FFFFFF** sans-serif letters that fill about three quarters of the
band's height, left-aligned, mixed case as written, two words at most. The band never moves:
when the front opens, only the ribbon windows lift away, so the names stay where they were and
are never repainted. Back walls, side walls and roof carry **no text**. A thin pale seam
between the bands and a faint soft contact shadow under the building. In every wide shot the
building fills about **three quarters of the frame height**, so a floor is ≈ 160 px of 1080
and a name ≈ 50 px tall: on the slide ≈ 20 px, legible.

| Floor (from the ground) | Layer on the stack figure | **Name on the band** | Window glass | What the `main.tf` table holds (that floor's resources) |
|-------------------------|---------------------------|----------------------|--------------|---------------------------------------------------------|
| 1                       | Networking                | `Networking`         | #094949      | a small grid of roads                                   |
| 2                       | Identity                  | `Identity`           | #216160      | a padlock and a key                                     |
| 3 · **the one we read** | VMs (module compute)      | `VMs`                | #317775      | three small server racks                                |
| 4                       | K8s cluster               | `K8s cluster`        | #74A5A2      | a few stacked shipping containers                       |
| 5                       | DNS (module edge)         | `DNS`                | #97BDBB      | a signpost with blank boards                            |

The five names are the words the stack figure says today (`05-iac-layers-stack.svg`, aligned
on 28 Oct 2026): **the clip must say exactly these five words**, spelled exactly like this, and
no sixth word anywhere. Five floors, five colours, five names: never four, never six, and no
floor shown twice.

Floor 3 is the one the camera reads because it has a floor below and a floor above: the solid
line that leaves its `outputs.tf` visibly climbs into `K8s cluster`, and the line that enters
its `variables.tf` visibly comes down from `Identity`. Every floor has the same plan; only
floor 3's file labels have to be legible. Its plaque reads `v3.0` (the stack figure's
`module compute v3.0`); the other plaques are blank.

## The floor plan (a dollhouse cut seen from the front over the band, ceiling in place)

Each item is a white room-sign card with one monospace label in dark teal **#0B3B3A**, upright,
tall enough that its label is at least **5 % of the frame height** in the hold.

| File              | What it is inside the floor                                                               | Where          |
|-------------------|-------------------------------------------------------------------------------------------|----------------|
| `variables.tf`    | the intake: a door in the left wall; the thin solid line comes down into it               | left wall      |
| `main.tf`         | the big room: a table holding that floor's resources (floor 3: three racks)               | centre         |
| `outputs.tf`      | the dock: a door in the right wall; the solid line leaves and climbs to floor + 1         | right wall     |
| `versions.tf`     | a plaque by the front entrance: a small hexagon and `v3.0`                                | front, left    |
| `README.md`       | a reception desk with a blank notice board                                                | front, centre  |
| `CODEOWNERS`      | the nameplate on the front door                                                           | front door     |
| `CONTRIBUTING.md` | a mail slot beside the door (the dashed line reaches it only in the last beat)            | front, right   |

## The civic square (last beat; no text on any neighbour; nothing else opens)

The block builds itself around our building as a **civic district**. In the middle a
**hexagonal plaza**, points up and down like the Summit hexagon, paved warm yellow **#FFC561**
with a thin pale-mint **#EDF6F5** kerb: the registry. Pale-mint streets with low kerbs run from
it like spokes to every front door (the hub-with-spokes of slide 03, laid on the ground). Around
it, five **government buildings**, each a recognisable civic form, built in pale stone teals
(walls #BAD8D5 and #EDF6F5, shadows #97BDBB, roofs and domes #216160) so our saturated,
open building stays the figure and they the ground. **Every one of them has the same front
door as ours**, at the top of a short flight of steps: nameplate, mail slot, a small reception
window, one small embossed hexagon above the door. That shared door is what makes six
buildings one street. No flags, no statues, no clock hands, no lettering.

| Position (seen from our building) | Building                 | Civic form                                                                                       | What it stands for (for the speaker, never on screen)       |
|-----------------------------------|--------------------------|--------------------------------------------------------------------------------------------------|-------------------------------------------------------------|
| across the plaza, at the back     | **the assembly hall**    | the tallest: a wide stone body, a high drum and a shallow **dome** with a small lantern, grand steps | the platform repo, the project of projects (slide 11)       |
| back left                         | **the library**          | long and low, a **colonnade** of slim columns along its whole front, a flat roof                 | templates and libraries in the registry (slide 03)          |
| back right                        | **the courthouse**       | a **pediment on six columns**, a rusticated base, wide steps                                     | policy-as-code guardrails: the rules (slide 15)             |
| left                              | **the city hall**        | a square body with arched windows and a **clock tower** with a blank clock face and a cupola     | Trusted Committers in `CODEOWNERS`: the council (slide 14)  |
| right                             | **the post office**      | a tall **arched entrance**, a row of small arched windows, a hipped roof                         | contributions: the pull request leaves from its door (13)   |
| front edge, nearest the camera    | **our module building**  | the five-floor building above, open, the only one with names                                     | one OpenTofu module per floor: the artifact (this slide)    |

A few small pale-teal **#BAD8D5** bollards along the plaza edge; a faint pale-mint outline of
the block's footprint on the white ground; beyond it, white. A **dashed** teal **#317775** line
runs from the post office door across the plaza to our mail slot: the pull request, seen from
where it came. Our building stands on the front edge of the plaza, nearest the camera, its
front open and its five names still readable.

Palette rule: the teal family is the voice; background pure white **#FFFFFF** (it matches the
canvas); bands #0B3B3A, names white, file-label ink #0B3B3A; the five glass colours above; the
civic buildings in the pale stone teals. **Yellow #FFC561 only on the plaza, only in the last
beat.** The callout under the clip is yellow too: the same idea said twice, on purpose (brief
§2: yellow = the idea). No red, no green, no other hue.

## Timeline (one continuous shot, no cuts; 24 fps; 15.0 s; final frame = the slide's static state)

| t (s)       | Camera                                                                                              | What happens                                                                                                                                                                                                                 |
|-------------|-----------------------------------------------------------------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| 0.0 – 3.0   | wide; eye level at third-floor height, almost straight on, turned ~15° to the left; very slow dolly in | **the ground floor stands alone on the white ground in the first frame**, its band reading `Networking`; then `Identity`, `VMs`, `K8s cluster`, `DNS` land one on top of the other, each with its name already on its band; the building never floats; it fills ¾ of the frame height when complete |
| 3.0 – 5.0   | pushes in toward floor 3 until that floor fills ~70 % of the frame                                  | the five ribbon windows lift away at once, upwards and out of view; the bands and their names stay; each floor is now a cutaway room over its band; the camera lands on `VMs`; the other floors stay in soft focus              |
| 5.0 – 6.5   | hold                                                                                                | floor 3 legible: `VMs` on its band; the seven signs behind it; a thin **solid** teal line comes down from `Identity` into `variables.tf`, crosses `main.tf` (three racks on the table), leaves at `outputs.tf` and climbs into `K8s cluster` |
| 6.5 – 8.5   | hold, dead still                                                                                    | nothing moves (**seam A** for the 8 + 7 split of §B)                                                                                                                                                                         |
| 8.5 – 10.0  | pulls back and up until the whole open building is in frame, ground floor and white margin included | all five floors show their name on their band and the same seven-sign plan behind it (file labels now too small to read, names still legible); one solid line climbs the building floor to floor, from each `outputs.tf` to the next `variables.tf` |
| 10.0 – 10.5 | dead still                                                                                          | nothing moves (**seam B** for the 10 + 5 split)                                                                                                                                                                              |
| 10.5 – 14.0 | keeps pulling back and rising to a gentle high three-quarter view of the whole square                | the civic district builds itself: the yellow hexagonal plaza, the pale streets like spokes, then the five government buildings rising out of the white ground **one after another** (assembly hall, library, courthouse, city hall, post office), each complete before the next begins, the same front door on each; bollards; then the dashed line draws itself from the post office door across the plaza to our mail slot |
| 14.0 – 15.0 | still                                                                                               | all motion stops; this is the frame the slide holds                                                                                                                                                                          |

---

## A · Master prompt (one 15-second generation: Sora 2 at `seconds: "16"` where offered, trimmed to 15.0 from the end; or any tool that takes 15 s or more)

A clean, flat-shaded 3D architectural model animation, exactly fifteen seconds long, one
continuous camera move with no cuts, on a pure white #FFFFFF background with no sky, no horizon
line and no ground texture. Soft, even studio lighting from the upper left, matte surfaces,
gentle shading on the side faces, a faint soft contact shadow under each building only.
Minimal and precise, like an architect's massing model in a product manual. The clip is silent.

The subject is a single rectangular office building with a square footprint and exactly five
floors of equal height, never four and never six. Along the whole front edge of every floor
runs a solid dark teal #0B3B3A band, forty percent of the floor's height; above each band is a
ribbon window across the full width, its glass in that floor's own colour with a row of
slightly darker mullions. From the ground up the glass colours are deep teal #094949, dark teal
#216160, teal #317775, soft teal #74A5A2 and pale teal #97BDBB. On each band, printed once in
large clean white #FFFFFF sans-serif letters that fill three quarters of the band's height,
left-aligned and spelled exactly like this, from the ground up: "Networking" on the first
floor, "Identity" on the second, "VMs" on the third, "K8s cluster" on the fourth, "DNS" on the
fifth. Five floors, five names, each name exactly once, and no other text anywhere on the
building. The back walls, side walls and roof are blank.

From 0 to 3 seconds: the camera is wide, at the height of the third floor, almost straight on
and turned about fifteen degrees to the left so a narrow side face shows and the bands stay
flat and readable. In the very first frame only the ground floor exists, standing alone on the
white ground, its band reading "Networking". Then the floors land one at a time on top of the
one below, from the bottom up and never from the top down: "Identity", then "VMs", then
"K8s cluster", then "DNS" last, each settling with a soft, crisp motion and its name already on
its band. The building never floats and no floor appears above a gap. When complete, the
building fills about three quarters of the frame height, with its ground floor and a margin of
white below it fully inside the frame. The camera dollies in very slowly.

From 3 to 5 seconds: the five ribbon windows lift straight up and out of view at the same
time, so all five floors open at once like a dollhouse, each floor a cutaway room seen from the
front over its band, with its ceiling in place and its front open. The bands and the names on
them do not move and are not repainted: "Networking", "Identity", "VMs", "K8s cluster", "DNS",
bottom to top, exactly as before. At the same time the camera pushes in toward the third
floor, the teal #317775 one named "VMs", until that floor fills about seventy percent of the
frame. The floors above and below fall into soft focus.

From 5 to 8.5 seconds: the camera holds on the open third floor. Its band reads "VMs". Behind
the band, seven white room-sign cards stand upright, each tall enough that its single label,
printed in dark teal #0B3B3A monospace type at least five percent of the frame height, reads
clearly, spelled exactly like this: "main.tf" on the large central room, which holds a table
with three small server racks; "variables.tf" on a door in the left wall; "outputs.tf" on a
door in the right wall; "versions.tf" on a plaque by the front entrance next to a small hexagon
and the text "v3.0"; "README.md" on a reception desk at the front with a blank notice board;
"CODEOWNERS" on the nameplate of the front door; "CONTRIBUTING.md" beside a mail slot next to
the door. During the first second and a half a single thin solid teal line comes down from the
blurred "Identity" room below into the "variables.tf" door, crosses the "main.tf" room, leaves
through the "outputs.tf" door and climbs up into the blurred "K8s cluster" room above; there is
no other line of any kind in this shot. Then everything is perfectly still for two seconds. All
text stays crisp, flat and legible; no other text anywhere.

From 8.5 to 10.5 seconds: the camera pulls back and rises until the whole open building is in
frame, ground floor and a margin of white below it included. Every one of the five floors shows
its name on its band, bottom to top "Networking", "Identity", "VMs", "K8s cluster", "DNS", and
the same seven-sign plan behind it, identical from floor to floor, the file labels now too small
to read while the five names stay readable; on each floor's table a different miniature: a grid
of roads, a padlock and key, three racks, stacked containers, a signpost. One thin solid teal
line climbs the building floor by floor, from the right-hand door of each floor to the
left-hand door of the floor above. The windows stay off. From 10 to 10.5 seconds everything is
still.

From 10.5 to 14 seconds: the camera keeps pulling back and rising to a gentle high
three-quarter view of a whole civic square, and the district builds itself around the open
building. At the centre a hexagonal plaza, points at the top and bottom, is paved in warm
yellow #FFC561, the only warm colour in the clip, and edged with a thin pale mint #EDF6F5
kerb. Pale mint streets with low kerbs run out from the plaza like spokes, one to every
building's front door. Around the plaza five government buildings rise out of the white
ground one after another, each complete before the next begins, each a different civic form,
all built in pale stone teals, walls #BAD8D5 and #EDF6F5 with shadows #97BDBB and roofs and
domes #216160, with no text on any of them: across the plaza at the back, the tallest, an
assembly hall with a wide stone body, a high drum and a shallow dome with a small lantern above
grand steps; at the back left a long, low library with a colonnade of slim columns along its
whole front; at the back right a courthouse with a pediment on six columns over a rusticated
base and wide steps; on the left a city hall with arched windows and a clock tower topped by a
cupola, its clock face blank; on the right a post office with a tall arched entrance, a row of
small arched windows and a hipped roof. Every one of them has the same front door as the open
building, at the top of a short flight of steps: a nameplate beside the door, a mail slot, a
small reception window, and one small embossed hexagon above the door, so the six buildings
read as six members of one street. A few small pale teal #BAD8D5 bollards stand along the edge
of the plaza; a faint pale mint outline marks the block's footprint on the white ground, and
beyond it there is only white. Last, a thin dashed teal #317775 line draws itself from the post
office door across the plaza to the mail slot of the open building. The open building with the
five names stands nearest the camera, on the front edge of the plaza, the only one with its
front open and the only one with names on it, its five names still readable and its ground
floor fully in frame.

From 14 to 15 seconds: everything is still: the square complete, the plaza yellow, the dashed
line in place. No drift, no flicker, no loop. The last frame is held.

No people, no cars, no trees, no clouds, no sky, no city skyline beyond the square, no flags,
no statues, no reflections, no glossy highlights, no lens flare, no vignette, no camera shake,
no cuts, no morphing, no text other than the five floor names, the seven file labels and
"v3.0", no invented words, no duplicated names, no logos, no watermark. Landscape 16:9,
1920 × 1080, 24 fps, exactly 15 seconds, silent.

## B · Splits (tools capped below 15 s). The result is always 15.0 s; never ship a single short render

Two seams exist on purpose: **seam A** inside the dead-still hold at 6.5–8.5 s and **seam B**
inside the still at 10.0–10.5 s, so a join is invisible. Generate every shot with **first / last
frame** control from the keyframes of §C, join at the seam, trim the tail to land on 15.0 s.

| Tool and cap                                  | Recipe                                                                                                                                                                      |
|-----------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| 16 s available (Sora 2 wrappers)              | one generation from the master prompt, trimmed from the end to 15.0 s (the last second is still, so nothing is lost)                                                         |
| 8 s (Veo 3.1, 1080p only at 8 s; Sora 2 "8") | **shot 1** K0 → K2, 8 s (0–8 s of the timeline, ends inside seam A) · **shot 2** K2 → K4, 8 s generated, **trimmed to 7 s** (8–15 s; ask for the last second still). Join at 8.0 |
| 10 + 5 (Kling 2.5 Turbo, Runway Gen-4)        | **shot 1** K0 → K3, 10 s (0–10 s, ends inside seam B) · **shot 2** K3 → K4, 5 s (10–15 s). Join at 10.0                                                                     |
| 12 + 4 (Sora 2 "12" and "4")                  | **shot 1** K0 → K3 generated as 12 s with "perfectly still from 10 to 12 seconds", trimmed to 10 s · **shot 2** K3 → K4 generated as 4 s plus a 1 s freeze of its last frame (or 8 s trimmed to 5). Join at 10.0 |

Shot prompts (prefix each with *Scene, building, palette and style exactly as the master prompt*):

- **Shot 1 (K0 → K2, 8 s).** The camera starts wide at third-floor height, turned fifteen
  degrees, on the ground floor alone, its band reading "Networking"; the floors "Identity",
  "VMs", "K8s cluster", "DNS" land one on top of the other from the bottom up, each with its
  name already on its band; when complete the building fills three quarters of the frame height
  with white below it; the camera dollies slowly toward the third floor while the five ribbon
  windows lift straight up and out of view, the bands and names staying in place; the camera
  lands on the open "VMs" floor filling seventy percent of the frame with the seven labelled
  signs exactly as in the last frame; a single thin solid teal line comes down into the
  "variables.tf" door, crosses "main.tf", leaves by "outputs.tf" and climbs to the floor above;
  then the camera holds perfectly still for the last two seconds. No dashed line, no other text,
  no cuts.
- **Shot 1 long (K0 → K3, 10 s).** As above through the hold, then the camera pulls back and
  rises until the whole open building is in frame, ground floor and white margin included, every
  floor showing its name on its band and the same tiny seven-sign plan behind it, one solid line
  climbing floor to floor; perfectly still for the last half second.
- **Shot 2 (K2 → K4, 8 s trimmed to 7).** Starting still on the open "VMs" floor, the camera
  pulls back and rises until the whole open building is in frame, every floor showing its name
  on its band, "Networking", "Identity", "VMs", "K8s cluster", "DNS" bottom to top, the same
  tiny seven-sign plan behind each, one solid line climbing floor to floor; it keeps rising to a
  high three-quarter view as the civic square builds itself around it exactly as in the master
  prompt: the yellow #FFC561 hexagonal plaza with its pale mint kerb, pale mint streets like
  spokes to every door, five government buildings in pale stone teals rising one after another
  with no text on them (domed assembly hall at the back, colonnaded library back left,
  pedimented courthouse back right, city hall with a blank clock tower on the left, post office
  with an arched entrance on the right), the same front door on each at the top of short steps,
  bollards along the plaza, and last a thin dashed teal line from the post office door across
  the plaza to the open building's mail slot; the open named building nearest the camera on the
  front edge of the plaza, ground floor in frame; the last second is perfectly still. No cuts.
- **Shot 2 short (K3 → K4, 5 s).** Starting still on the whole open building, the camera rises
  to the high three-quarter view while the civic square builds itself exactly as in the master
  prompt, the dashed line last; the final second still.

## C · Keyframes (image prompts; the spelling insurance; generate these before spending any video credits)

Video models misspell and miscount; image models (GPT Image, Nano Banana) spell short labels
reliably and can be checked. With thirteen pieces of text in the clip this is not optional: the
words are born in **stills**, and the video model only has to keep them. Generate **K2 first**
(the most text), then derive the others from it with the tool's edit mode so all frames share
the same building, camera and light; feed them as first / last frames (Veo 3.1, Kling start/end
frame, Runway keyframes, Sora 2 image input). **Check every keyframe letter by letter and count
the floors (five) and the names (five, each once) before generating video.** Reject any
keyframe with a sixth word, a repeated name or a floor out of order.

**K2 · the `VMs` floor open (t = 7 s).** *Style, palette and lighting as the master prompt,
single still, 16:9.* Close view of the third floor of a five-floor office building, the floor
filling seventy percent of the frame; along the front edge of the floor runs a solid dark teal
#0B3B3A band with the word "VMs" printed once in large white sans-serif letters, left-aligned;
above the band the floor is open, a cutaway room seen from the front with its ceiling in place,
teal #317775 walls; the bands of the floor below and the floor above are visible at the edges,
reading "Identity" and "K8s cluster", their rooms open and out of focus. Inside, seven upright
white room-sign cards, each with one label in dark teal monospace type, spelled exactly:
"main.tf" on a large central room with a table holding three small server racks;
"variables.tf" on a door in the left wall; "outputs.tf" on a door in the right wall;
"versions.tf" on a plaque by the front entrance with a small hexagon and the text "v3.0";
"README.md" on a reception desk with a blank notice board; "CODEOWNERS" on the front door's
nameplate; "CONTRIBUTING.md" beside a mail slot next to the door. A single thin solid teal line
comes down from above into the left door, runs across the central room, out through the right
door and up toward the floor above. No dashed line. No other text.

**K1 · the closed, named building (t = 3 s).** From K2, edit: pull the camera back to a wide
view at third-floor height, turned fifteen degrees to the left; the complete building with its
ribbon windows on, exactly five floors from the ground up; on every floor a solid dark teal
#0B3B3A band along the front edge, forty percent of the floor's height, and above it a ribbon
window in that floor's glass colour, deep teal #094949, dark teal #216160, teal #317775, soft
teal #74A5A2, pale teal #97BDBB from the ground up; on each band, once, in large white
sans-serif letters, left-aligned, bottom to top "Networking", "Identity", "VMs", "K8s cluster",
"DNS"; the building fills three quarters of the frame height with its ground floor and a margin
of white below it inside the frame; white background, faint contact shadow. No other text.

**K0 · the ground floor alone (t = 0, the first frame of shot 1).** From K1, edit: remove the
four upper floors; only the ground floor remains, standing on the white ground, its band
reading "Networking", its ribbon window deep teal #094949; the same camera and framing as K1,
so the ground floor sits exactly where it sits in K1; white above it. No other text.

**K3 · the open building (t = 10 s).** From K1, edit: the five ribbon windows removed; all
five floors open above their bands, each band still reading its name ("Networking",
"Identity", "VMs", "K8s cluster", "DNS", bottom to top) and each room showing the same tiny
seven-sign plan (file labels too small to read); on each table a different miniature (a grid of
roads, a padlock and key, three racks, stacked containers, a signpost); one thin solid teal line
climbing floor by floor from each right-hand door to the left-hand door above; ground floor and
white margin in frame. No dashed line. No other text.

**K4 · the civic square (t = 15 s).** From K3, edit: the camera higher, a gentle three-quarter
view of a whole civic square. In the middle a hexagonal plaza, points up and down, paved yellow
#FFC561 with a thin pale mint kerb; pale mint #EDF6F5 streets with low kerbs from the plaza
like spokes to every door. Around it five government buildings in pale stone teals (walls
#BAD8D5 and #EDF6F5, shadows #97BDBB, roofs and domes #216160), no text on any: across the
plaza at the back the tallest, an assembly hall with a high drum and a shallow dome with a
lantern above grand steps; back left a long, low library with a colonnade along its front; back
right a courthouse with a pediment on six columns over a rusticated base and wide steps; left a
city hall with arched windows and a clock tower with a blank clock face and a cupola; right a
post office with a tall arched entrance, a row of small arched windows and a hipped roof. Every
building has the same front door as the open one, at the top of short steps: nameplate, mail
slot, small reception window, one small embossed hexagon above the door. A few small pale teal
#BAD8D5 bollards along the plaza edge; a faint pale mint outline of the block's footprint on the
white ground, white beyond. A thin dashed teal #317775 line from the post office door across the
plaza to the open building's mail slot. The open building nearest the camera, on the front edge
of the plaza, its five names still readable on their bands, its ground floor fully in frame.
No other text.

## D · Variant: text-free clip (if the words never hold)

Same clip with **blank** bands and **blank** signs. The five floor names then go on the slide
as HTML over the bands at positions measured once from K1 (the clip is a fixed asset, so the
positions do not move), and the seven file labels over the floor-3 hold. The labels have to
appear at 5 s and vanish at 8.5 s, and the floor names have to follow the camera, which the
shell's clip hooks do not do (`data-play-at` plays and holds; it does not track); so with this
variant **end the clip on the open building** (drop the square) and keep the names visible only
in the final still. Prefer §C: the words in the pixels are what makes a floor read as a named
module.

## E · Variant: brick-built (only if the slide ever takes the look of `05-lego-layers.md`; it does not today)

Same storyboard, same palette, same text, same timings, but everything is built from
interlocking toy bricks, realistic matte ABS with visible studs and seam lines: each floor is a
brick tray whose front band is a row of dark tiles printed with the name, the ribbon windows are
transparent bricks that lift off as one strip, the room signs are printed 1×2 tiles, the lines
are thin brick-built rails, the plaza is a flat yellow hexagonal brick plate, the government
buildings are brick with printed-tile columns and domes. Premium architecture-set box-art
photography. Only one of the two looks goes on the slide: the stack figure and the clip must
speak the same language.

## F · Negative prompt (Stable-Diffusion / Flux-style video tools)

```
people, workers, hands, cars, vehicles, trees, roads beyond the square, clouds, sky, horizon,
ground texture, distant skyline, flags, statues, reflections, glossy, chrome, lens flare,
vignette, gradient background, camera shake, handheld, cuts, scene change, morphing, flicker,
warping text, misspelled text, invented words, extra text, duplicated words, duplicated floor
names, text on back walls, text on neighbouring buildings, four floors, six floors, floating
building, building cut off by the frame, subtitles, logo, watermark, red, green, orange,
blue, purple, photorealistic concrete, blurry, low detail, cluttered
```

---

## Notes for dropping it into the slide (the slide is already built; only the files change)

- **Files, same names as today.** `assets/IaC-building.mp4` (H.264, 1920 × 1080 or
  1280 × 720, 24 fps, **exactly 15.0 s**, no audio track: export silent or strip it with
  `-an`) and `assets/IaC-building-last.png` (its final frame, which the shell shows whenever
  the clip is held and which the PDF shows). Re-extract the frame after every new render:

  ```sh
  ffmpeg -sseof -0.05 -i assets/IaC-building.mp4 -frames:v 1 -update 1 -y assets/IaC-building-last.png
  ```

  To join two shots at a seam and land on 15.0 s (example for the 8 + 7 split):

  ```sh
  ffmpeg -i shot1.mp4 -i shot2.mp4 -filter_complex \
    "[0:v]trim=0:8,setpts=PTS-STARTPTS[a];[1:v]trim=0:7,setpts=PTS-STARTPTS[b];[a][b]concat=n=2:v=1:a=0" \
    -an -r 24 -pix_fmt yuv420p -y assets/IaC-building.mp4
  ```

- **Nothing in the markup changes.** The slide (`deck/slides/05-iac-layers.html`, built
  28 Oct 2026) already plays the clip at step 3 with `data-play-at="3"` and `data-effect="fade"`,
  holds the last frame through the sibling `<img class="clip print-only">`, enters the bullets
  with it and the callout at `data-delay="10000"`. With a 15 s clip, change that delay to
  **`15000`** so the callout lands as the clip stops. **Remove the temporary crop**: delete
  `object-view-box: inset(0 77.7px 60.4px 77.7px)` from `.p05 .clip` and set `object-fit: cover;
  object-position: top` (it only existed to hide the second "Networking" of the v3 base).
  Then `node deck/tools/render.mjs --slide deck/slides/05-iac-layers.html --scale 0.5 --step 3`,
  check the s3 PNG (the square, the names, nothing cut at the base), `assemble.mjs`, and update
  the `warn` in the notes (the "known defects" sentence goes away).
- **Same words as the stack figure.** The figure says `Networking` · `Identity` · `VMs` ·
  `K8s cluster` · `DNS` since 28 Oct 2026; the clip must say exactly those. If the words are
  ever revisited (the planner noted that `DNS` abbreviates a layer that is also load balancers
  and certificates; `Edge` would be the fuller word), change the figure's five `.ttl.nm` lines
  and this prompt together, never one alone.
- **Legibility check.** At 740 px the building is ≈ 330 px tall in the wide shots (¾ of the
  frame), so a floor is ≈ 65 px and a name on its band ≈ 20 px: fine. In the hold, floor 3 is
  ≈ 300 px tall and a file label at 5 % of the frame height is ≈ 22 px: fine. In the square the
  building shrinks to maybe a third of that; the names will be at the edge of legible, which is
  acceptable because by then they have been read twice. If a render puts the names smaller than
  three quarters of the band, or the building smaller than ¾ of the frame in the wide shots,
  regenerate; do not rely on the final shot to carry them.
- **Acceptance checklist before replacing the asset:** 15.0 s · five floors in every shot,
  never four or six · the five names each once, on the bands, spelled exactly · no other word
  anywhere (freeze-frame the open building and the square) · ground floor and white margin in
  frame in every wide shot · only a solid line inside the building, only one dashed line in the
  square, from the post office to the mail slot · yellow only on the plaza · no text on the
  government buildings.
- **Honesty note stays.** Floor names and `v3.0` are the stack figure's illustrative layers
  said short; the seven files are the conventional module layout (`main.tf` `variables.tf`
  `outputs.tf` `versions.tf` `README.md`) plus the two InnerSource files the deck already names
  (`CODEOWNERS`, `CONTRIBUTING.md`); `examples/` and `tests/` were left out for legibility, say
  them if asked. The government buildings are the talk's governance ideas drawn as civic
  architecture (platform repo, library, guardrails, Trusted Committers, contributions) and are
  never named on screen; if asked, say what each stands for and that it is an analogy. The clip
  is a drawing of the callout, not a picture of the group's registry. Never "we run this".
- **Clip lengths to check before buying credits** (third-party docs, Oct 2026): Sora 2 takes
  `"4" "8" "12"` as a string, and `"16" "20"` on newer wrappers; Veo 3.1 takes 4, 6 or 8 s with
  first + last frame, 1080p only at 8 s, and can extend a clip; Kling 2.5 Turbo 5 s (10 s in the
  app for some modes) with start + end frame; Runway Gen-4 5 or 10 s with keyframes. Veo 3.1 and
  Sora 2 generate audio by default: ask for silent, and strip the track anyway. Whatever the
  tool, the deliverable is 15.0 s: use §B, never a single short render.
