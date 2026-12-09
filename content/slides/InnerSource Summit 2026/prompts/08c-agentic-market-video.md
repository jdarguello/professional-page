# Slide 08c · video prompt · v1 · "the agentic market at dusk: three stalls, a basket, a stamp, the building behind"

Target: a **15.0-second, silent clip** for `deck/slides/08c-agentic-control-plane.html` (on-screen
slide 11), played in the figure slot at **step 4**, the slide's **last beat**. The slot is
**1184 × 400 px on the white `content light` canvas**, and the slide shows the 16:9 frame with
`object-fit: cover`, so **≈ 20 % of the frame is trimmed at the top and ≈ 20 % at the bottom**:
everything that matters lives inside the **central 60 % band** of the frame (from 20 % to 80 % of
its height). The market scene (the market with its three stalls → the customer's basket and the
stamped receipt → Argo CD and the cluster building → the floor band) **stays** as the figure for
steps 0–3. The clip is the metaphor the notes already speak: *a market built by everyone, a
customer who pins what it buys, a receipt that gets its stamp, and the new building behind that
lights up with exactly that.* It is the moving version of the callout **Built with InnerSource,
used by the platform, governed by GitOps.** The clip is dusk on the same street as
`08a-building-code-video.md` (same door, same stone teals, same flat deep-teal background); on
the white slide it reads as a framed panel, which is intended (`border-radius` in the CSS below).

The clip **carries no text at all**: no words, no numbers, no logos. Every idea is a pictogram
(a striped awning, a hexagon token, a basket, a slip of paper, a stamp, a lit window). The two
figures (the three keepers and the customer) are flat matte **silhouettes without faces or
fingers**, like architectural scale figures: no expressions, no clothing detail, no skin tone.

## What the clip has to say in fifteen seconds

| The slide says (steps 0–3)                                         | The clip shows (step 4)                                                                                                                                                                    |
|--------------------------------------------------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| one more building on the street: a market, an InnerSource project  | a long, low **covered market** on the street at dusk, under a **striped awning**; above it a sign board with one **yellow hexagon**, the only yellow in the clip; three stalls, dark        |
| three stalls, filled by teams, kept by Trusted Committers          | the three stalls **light up one after another**, left to right; as each lights, pale-mint **hexagon tokens** appear on its two shelves and a **keeper silhouette** stands behind its counter |
| the platform shops here; every item pinned                         | one **customer silhouette with a basket** walks left to right past the three stalls; at each stall **one token leaves the shelf and settles in the basket**: three tokens in the basket      |
| the receipt is a pull request, approved by a Trusted Committer     | at a small **booth window** at the right end of the market a pale **slip of paper** is laid on the sill; a **hand stamp** comes down once and leaves a **green hexagon mark**                |
| GitOps behind it: Argo CD reconciles it onto the cluster           | behind the market a **glass building** with three floors, dark until now, **lights up floor by floor from the bottom**, each floor glowing pale mint, the top floor last                    |
| in sync: what runs is what was approved                            | final state: the lit market with three full stalls, the customer with three tokens in the basket, the stamped slip in the window, the building fully lit; nothing moves                     |

Three stalls, three tokens, three floors: the counts rhyme on purpose (agents · skills · MCP
servers → the basket → kagent · agentgateway · kmcp), but the clip never labels them. The three
floors are a **drawing count**, not a claim that the three projects are stacked that way.

## The street (one continuous elevation, seen almost straight on, at counter height)

A **dusk street** seen from the pavement opposite, like an architect's elevation drawing: the
camera is low, at the height of the market counters, almost straight on, turned no more than ten
degrees, so the façades stay flat and the street reads left to right (the deck's connectors are
orthogonal; the clip keeps that grammar: no diagonal streets, no orbiting camera). Two buildings:

| Position             | Building                 | Form (pale stone teals, no text)                                                                                                                                                              | Stands for (for the speaker, never on screen) |
|----------------------|--------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-----------------------------------------------|
| front, left two thirds | **the covered market** | one tall storey, a flat roof with a thin cornice; a **striped awning** (dark teal and pale mint stripes) along its whole front; under it **three identical open stalls** side by side, each a counter with two shelves behind; above the awning a flat **sign board** carrying one embossed **yellow hexagon** and nothing else; at the right end a small **booth window** with a sill | the agentic marketplace, its three stalls, the pull request window |
| behind, right third  | **the glass building**   | three storeys, taller than the market, a flat roof, each storey one long band of windows; dark at first, lit pale mint floor by floor; the same front door as every building of the street (three low steps, a plain dark-teal door, a small embossed hexagon above it) | the cluster: kagent · agentgateway · kmcp |

Walls **#BAD8D5** and **#EDF6F5**, shadowed faces **#97BDBB**, roof and cornice **#216160**, awning
stripes **#216160** and **#EDF6F5** alternating, counters and the sign board **#0B3B3A**. The
**tokens** (the goods) are small flat hexagons, points up and down like the Summit's, pale mint
**#EDF6F5**, each at least **3 % of the frame height** so they stay visible at slide size; two per
shelf when a stall is lit. The **basket** is a simple dark-teal **#0B3B3A** open box with a handle,
carried by the customer. The **keepers** and the **customer** are flat silhouettes in **#0B3B3A**,
the keepers a head and shoulders above each counter, the customer a full standing figure a little
taller than the counter. The **slip** is a pale-mint rectangle; the **stamp** a dark-teal handle
that leaves one **green #2E8B57 hexagon** on the slip. The street surface is a slightly darker teal
than the background, with one thin pale-mint kerb line along its whole length. No pavement texture,
no cars, no trees, no stars, no moon, no sky gradient: above the roofs there is only the flat
background colour, and that is where the slide's crop falls.

## Palette rule

Background **flat deep teal #094949**, no gradient, no vignette (dusk is told by the lit stalls
against it, not by a sky). Buildings in the pale stone teals above; counters, sign board, basket,
stamp handle and figures **#0B3B3A**; tokens, shelves' glow, window glow and the slip **#EDF6F5**.
**Yellow #FFC561 only on the hexagon of the sign board.** **Green #2E8B57 only as the stamp's mark
on the slip** (the deck's "approved"). No red anywhere in this clip. No other hue anywhere.

## Timeline (one continuous shot, no cuts; 24 fps; 15.0 s; final frame = the slide's static state)

| t (s)       | Camera                                                                                 | What happens                                                                                                                                                                                                                              |
|-------------|----------------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| 0.0 – 2.5   | wide, at counter height, almost straight on; market and building inside the central band; very slow push in | **keyframe K0**: the market under its striped awning, the sign board with its yellow hexagon lit from below, the three stalls **dark and empty**, no keepers, no customer; behind, the glass building **dark on every floor**; the booth window empty |
| 2.5 – 5.0   | holds                                                                                  | the three stalls **light up one after another**, left to right (3.0 · 3.7 · 4.4 s): as each lights, two pale-mint hexagon tokens appear on each of its two shelves and a keeper silhouette rises behind its counter (**K1** at 5.0 s)       |
| 5.0 – 8.0   | slides right slowly, following the customer                                            | a customer silhouette carrying an empty basket enters from the left and walks past the three stalls; at each stall **one token lifts from the top shelf and settles into the basket** (5.6 · 6.5 · 7.4 s); the shelf keeps its other tokens |
| 8.0 – 8.5   | hold, dead still                                                                       | the customer stands before the booth window with three tokens in the basket; nothing moves (**seam A**; **K2** is this frame)                                                                                                             |
| 8.5 – 10.5  | pushes in toward the booth window until the window fills about a third of the frame height | a pale slip of paper is laid on the sill (8.8 s); a dark-teal hand stamp comes down **once** and lifts (9.4 s), leaving one **green hexagon mark** on the slip; the slip brightens once and settles (10.0 s) (**K3** at 10.0 s)            |
| 10.5 – 11.0 | dead still                                                                             | nothing moves (**seam B**)                                                                                                                                                                                                                 |
| 11.0 – 14.0 | pulls back and slides right, settling with the market in the left half and the glass building in the right half | the glass building **lights up floor by floor from the bottom**: ground floor (11.6 s), middle floor (12.4 s), top floor (13.2 s), each a band of pale-mint windows; the market stays lit, the customer still at the window with the full basket |
| 14.0 – 15.0 | still                                                                                  | all motion stops; this is the frame the slide holds (**K4**)                                                                                                                                                                              |

Framing rule for every wide shot: the three stalls, their counters, the sign board's hexagon, the
customer, the booth window and all three floors of the building are inside the central 60 % band
of the frame; the market's roof and the building's top edge may rise into the top band (it is
trimmed on the slide) but no token, basket, slip, stamp or lit window may.

---

## A · Master prompt (one 15-second generation: Sora 2 at `seconds: "16"` where offered, trimmed to 15.0 from the end; or any tool that takes 15 s or more)

A clean, flat-shaded 3D architectural model animation, exactly fifteen seconds long, one
continuous camera move with no cuts, on a flat deep teal #094949 background with no sky, no
stars, no moon, no gradient and no ground texture. Soft, even studio lighting, matte surfaces,
gentle shading on the side faces, a faint soft contact shadow under each building only. Minimal
and precise, like an architect's dusk elevation in a product manual. The clip is silent and
carries no text of any kind: no letters, no numbers, no logos.

The subject is a street at dusk seen from the pavement opposite, the camera low at the height of
a market counter and almost straight on, turned no more than ten degrees, so the façades read as
one flat elevation from left to right. In front, filling the left two thirds of the frame and
all inside the central band, a long one-storey covered market with a flat roof and a thin
cornice, pale stone teal walls #BAD8D5 and #EDF6F5 with shadowed faces #97BDBB and roof #216160.
Along its whole front hangs a striped awning with alternating dark teal #216160 and pale mint
#EDF6F5 stripes. Under the awning stand three identical open stalls side by side, each a dark
teal #0B3B3A counter with two plain shelves on the back wall. Above the awning a flat dark teal
sign board carries one embossed yellow #FFC561 hexagon, points up and down, the only yellow in
the clip, and nothing else. At the right end of the market a small booth window with a sill.
Behind the market, in the right third of the frame and taller than it, a three-storey glass
building with a flat roof, each storey one long band of windows, with the same front door as
every building of this street: three low steps, a plain dark teal #0B3B3A door and a small
embossed hexagon above it. The street is a slightly darker teal than the background with one
thin pale mint kerb line along its whole length.

From 0 to 2.5 seconds: the camera holds the whole scene and pushes in very slowly. The three
stalls are dark and empty, with no keepers and no customer; the building is dark on every floor;
only the sign board's hexagon is lit from below. Nothing else moves.

From 2.5 to 5 seconds: the three stalls light up one after another from left to right. As each
stall lights, two small flat pale mint #EDF6F5 hexagon tokens appear on each of its two shelves,
and a flat dark teal silhouette of a keeper, head and shoulders without a face, rises behind its
counter. The three keepers are identical.

From 5 to 8 seconds: the camera slides slowly to the right. A flat dark teal silhouette of a
customer, a standing figure without a face, carrying an empty open dark teal basket with a
handle, enters from the left and walks past the three stalls. At each stall one token lifts from
the top shelf and settles into the basket, so that three tokens sit in the basket when the
customer reaches the right end of the market. Each shelf keeps its other tokens.

From 8 to 8.5 seconds: everything is perfectly still, the customer standing before the booth
window with three tokens in the basket.

From 8.5 to 10.5 seconds: the camera pushes in toward the booth window until the window fills
about a third of the frame height. A pale mint slip of paper is laid on the sill; a dark teal
hand stamp comes down once and lifts, leaving a single green #2E8B57 hexagon mark on the slip,
the only green in the clip; the slip brightens once and settles. No text appears on the slip.

From 10.5 to 11 seconds: everything is perfectly still.

From 11 to 14 seconds: the camera pulls back and slides to the right, settling with the lit
market in the left half of the frame and the glass building in the right half. The building
lights up floor by floor from the bottom: the ground floor, then the middle floor, then the top
floor, each a band of windows glowing pale mint #EDF6F5. The market stays lit; the customer stays
at the window with the full basket; the stamped slip stays on the sill.

From 14 to 15 seconds: everything is still: three lit stalls with their keepers, the customer
with three tokens in the basket, the slip with its green mark, the building lit on all three
floors. No drift, no flicker, no loop. The last frame is held.

No faces, no hands with fingers, no clothing detail, no cars, no trees, no stars, no moon, no
clouds, no sky, no horizon glow, no rain, no fog, no reflections, no glossy highlights, no lens
flare, no bloom haze, no vignette, no camera shake, no cuts, no morphing, no text of any kind,
no letters, no numbers, no price tags, no logos, no watermark, no flags, no signs other than the
hexagon board. Landscape 16:9, 1280 × 720, 24 fps, exactly 15 seconds, silent.

## B · Splits (tools capped below 15 s). The result is always 15.0 s; never ship a single short render

Two seams exist on purpose: **seam A** inside the dead-still hold at 8.0–8.5 s and **seam B**
inside the still at 10.5–11.0 s, so a join is invisible; the frame at seam A is K2 (the customer
at the window with three tokens) and at seam B it is K3 plus the pull-back's first frame (the
same scene, the slip stamped). Generate every shot with **first / last frame** control from the
keyframes of §C, join at the seam, trim the tail to land on 15.0 s.

| Tool and cap                                  | Recipe                                                                                                                                                                                   |
|-----------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| 16 s available (Sora 2 wrappers)              | one generation from the master prompt, trimmed from the end to 15.0 s (the last second is still, so nothing is lost)                                                                      |
| 8 s (Veo 3.1, 1080p only at 8 s; Sora 2 "8") | **shot 1** K0 → K2, 8 s (0–8 s of the timeline, ends at seam A) · **shot 2** K2 → K4, 8 s generated, **trimmed to 7 s** (8–15 s; ask for the last second still). Join at 8.0               |
| 10 + 5 (Kling 2.5 Turbo, Runway Gen-4)        | **shot 1** K0 → K3, 10 s (0–10 s: establish, stalls, basket, hold, stamp) with "perfectly still from 10 to 10.5 seconds" · **shot 2** K3 → K4, 5 s (10–15 s: the building). Join at 10.5 |
| 12 + 4 (Sora 2 "12" and "4")                  | **shot 1** K0 → K3 generated as 12 s with "perfectly still from 10.5 to 12 seconds", trimmed to 11 s · **shot 2** K3 → K4 generated as 4 s plus a 1 s freeze of its last frame. Join at 11.0 |

Shot prompts (prefix each with *Scene, buildings, figures, palette and style exactly as the master prompt*):

- **Shot 1 (K0 → K2, 8 s).** The camera holds the dusk street with the market's three stalls
  dark and empty and the building dark, and pushes in slowly; the three stalls light up one
  after another from left to right, two pale mint hexagon tokens appear on each shelf and a
  faceless keeper silhouette rises behind each counter; the camera slides right as a faceless
  customer silhouette with an empty basket walks past the three stalls and one token lifts
  from each top shelf into the basket; the customer stops before the booth window at the right
  end with three tokens in the basket, and the camera holds perfectly still for the last half
  second. No green, no text, no cuts.
- **Shot 1 long (K0 → K3, 10 s).** As above through the hold; then the camera pushes in toward
  the booth window until it fills a third of the frame; a pale mint slip is laid on the sill, a
  dark teal hand stamp comes down once and leaves a single green hexagon mark, the slip
  brightens once; perfectly still for the last half second.
- **Shot 2 (K2 → K4, 8 s trimmed to 7).** Starting perfectly still with the customer before the
  booth window and three tokens in the basket, the camera pushes in toward the window; a pale
  mint slip is laid on the sill, a dark teal hand stamp comes down once and leaves a single
  green hexagon mark, the slip brightens once; the camera then pulls back and slides right to
  settle with the lit market in the left half and the glass building in the right half, and the
  building lights up floor by floor from the bottom, three floors of pale mint windows; the
  last second is perfectly still. No text, no cuts.
- **Shot 2 short (K3 → K4, 5 s).** Starting still on the stamped slip in the booth window, the
  camera pulls back and slides right to the lit market in the left half and the glass building
  in the right half; the building's three floors light up from the bottom one after another;
  the final second still. No text, no cuts.

## C · Keyframes (image prompts; generate these before spending any video credits)

With no text in the clip the keyframes are **consistency insurance**: the same market, the same
three stalls, the same tokens, the same two silhouettes, the same building, the same camera, in
every shot. Generate **K2 first** (the fullest wide frame), derive the others from it with the
tool's edit mode, and feed them as first / last frames (Veo 3.1, Kling start/end frame, Runway
keyframes, Sora 2 image input). **Count the stalls (three), the keepers (three, identical), the
tokens in the basket (three) and the building's floors (three) in every keyframe before
generating video**, and reject any keyframe that shows a face, a letter, a number or a logo
anywhere.

**K2 · the full basket (t = 8.2 s).** *Style, palette and lighting as the master prompt, single
still, 16:9.* A dusk street elevation on a flat deep teal #094949 background, the camera low at
counter height and almost straight on. In the left two thirds a long one-storey covered market
in pale stone teals #BAD8D5 and #EDF6F5 with shadows #97BDBB and roof #216160, a striped awning
of dark teal #216160 and pale mint #EDF6F5 stripes along its front, and above the awning a flat
dark teal sign board with one embossed yellow #FFC561 hexagon. Under the awning three identical
lit stalls, each a dark teal #0B3B3A counter with two shelves holding small pale mint hexagon
tokens (two on the lower shelf, one on the upper), and behind each counter a flat dark teal
head-and-shoulders silhouette without a face. At the market's right end a small booth window
with an empty sill, and before it a flat dark teal standing silhouette without a face holding
an open dark teal basket with three pale mint hexagon tokens in it. Behind the market, in the
right third and taller, a three-storey glass building with a flat roof, all three bands of
windows dark, with a dark teal front door up three low steps and a small embossed hexagon above
it. A thin pale mint kerb line runs along the whole street. No text anywhere.

**K0 · the dark market (t = 0, the first frame of shot 1).** From K2, edit: the three stalls
dark and their shelves empty; no keepers behind the counters; no customer and no basket; the
booth window empty; the building dark; the sign board's hexagon lit from below. Same camera,
same framing. No text anywhere.

**K1 · the lit stalls (t = 5.0 s).** From K2, edit: remove the customer and the basket; each
stall's upper shelf holds two tokens (none taken yet); the keepers in place; the building dark;
the booth window empty. No text anywhere.

**K3 · the stamp (t = 10.0 s).** From K2, edit: the camera pushed toward the booth window so the
window fills a third of the frame height, the lit market continuing to the left out of focus;
on the sill a pale mint slip of paper carrying one green #2E8B57 hexagon mark and nothing else;
a dark teal hand stamp lifted just above it; the customer's basket with three tokens at the
edge of the frame; the building dark behind. No text anywhere.

**K4 · the lit building (t = 15 s, the last frame).** From K2, edit: the camera pulled back and
slid right so the lit market fills the left half and the glass building the right half; the
building's three bands of windows all glowing pale mint #EDF6F5; the customer still before the
booth window with three tokens in the basket; on the sill the slip with its green hexagon mark.
No text anywhere.

## D · Variant: three stall marks (only if wanted; the default clip has none)

The same clip with one pictogram per stall on the awning's valance above each counter: a small
**gear** over the first, a **book** over the second, a **plug** over the third (agents · skills ·
MCP servers for the speaker, never said on screen). Embossed in dark teal, no text. If any mark
comes out as a letter or a logo in any keyframe, drop the variant: the slide's stalls carry the
names, the clip only needs three stalls.

## E · Variant: the light canvas (if the deep-teal panel looks heavy on the white slide)

Same storyboard, same timings, with the background **flat white #FFFFFF** and the street surface
pale **#EDF6F5**; walls **#97BDBB** and **#BAD8D5** with shadows **#5E9896**, roof, counters,
figures and sign board **#0B3B3A**, tokens and window glow **#216160** instead of pale mint (lit
means a saturated teal, not a glow). The dusk version is preferred: a window lighting up is
readable at thumbnail size against deep teal; against white it is not.

## F · Negative prompt (Stable-Diffusion / Flux-style video tools)

```
faces, eyes, fingers, realistic people, clothing detail, skin, crowd, cars, vehicles, trees,
plants, fruit, vegetables, food, stars, moon, clouds, sky, sky gradient, horizon glow, rain,
fog, wet street, reflections, glossy, chrome, lens flare, bloom, haze, vignette, gradient
background, camera shake, handheld, orbit, cuts, scene change, morphing, text, letters,
numbers, price tags, words, signs, logos, watermark, subtitles, flags, extra stalls, missing
stalls, extra floors, red, yellow outside the sign board, green outside the stamp mark, orange,
blue, purple, photorealistic concrete, blurry, low detail, cluttered
```

---

## Notes for dropping it into the slide (the slide reserves step 4 only if the user approves the clip; the files and six lines of markup are what changes)

- **Files.** `assets/agentic-market.mp4` (H.264, 1280 × 720 or 1920 × 1080, 24 fps, **exactly
  15.0 s**, no audio track: export silent or strip it with `-an`) and
  `assets/agentic-market-last.png` (its final frame, which the shell shows whenever the clip is
  held and which the PDF shows). Re-extract the frame after every new render:

  ```sh
  ffmpeg -sseof -0.05 -i assets/agentic-market.mp4 -frames:v 1 -update 1 -y assets/agentic-market-last.png
  ```

- **Markup**, inside `.fig` of `deck/slides/08c-agentic-control-plane.html`, after the `<svg>` (the
  `.print-only` image must come immediately after the `<video>`; brief §7.2):

  ```html
  <video class="clip screen-only" src="assets/agentic-market.mp4" muted playsinline preload="auto" data-step="4" data-effect="fade" data-play-at="4"></video>
  <img class="clip print-only" src="assets/agentic-market-last.png" alt="A dusk street: a covered market under a striped awning with three lit stalls and a yellow hexagon on its sign, a customer with three hexagon tokens in a basket before a booth window where a slip carries a green stamp, and behind the market a three-storey glass building lit on every floor (AI-generated illustration).">
  ```

- **CSS**, in the slide's `<style>`: `.p08c .fig { overflow: hidden; }` and
  `.p08c .clip { position: absolute; left: 0; top: 0; width: 1184px; height: 400px; object-fit: cover; border-radius: 14px; background: var(--teal-900); }`
  (`cover` keeps the central 60 % band; if a render puts something that matters near the top or
  bottom, shift the window with `object-view-box` as slide 05 does instead of regenerating; the
  `border-radius` makes the deep-teal frame read as a panel on the white canvas).

- **Slide bookkeeping.** `data-time` 1:20 → **1:35**; the step-4 cue goes into the notes («A
  market lights up at dusk; a customer fills a basket; the receipt gets its stamp; behind the
  market the new building lights up floor by floor»); the callout stays on screen under the
  clip; the hover layer is gated by steps 1–3 and is unaffected. The slide does not depend on
  the clip: if it fails to load, the scene stays.

- **Honesty note for the warn.** The clip is an AI-generated illustration of the metaphor, not
  an image of the group's systems; three stalls, three tokens and three floors are a drawing
  count; the figures are scale silhouettes, not people of the group. Never "we run this".
