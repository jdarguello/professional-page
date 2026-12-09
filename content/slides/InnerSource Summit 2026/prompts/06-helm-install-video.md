# Slide 06 · video prompt · "a bare cluster; seven charts drop in from the registry; now it is a platform"

Target: a **12-second, silent clip** for `deck/slides/06-helm.html`, played in the
right column of the `cols2` (≈ 574 px wide, white `content light` canvas; at 16:9 the
clip shows at 574 × 323) in place of the seven-item Controllers list. The chart-anatomy
card on the left and the Applications shelf **stay**: the chart is explained there, in
SVG, where its labels are ≥ 17 px. The clip is the slide's **last beat**: it shows a
Kubernetes cluster that does nothing on its own, then one Helm chart after another
dropping in from the registry and unfolding into a controller, each one a different
project, until the cluster is an engineering platform. It is the moving version of the
callout *Applications are what the company ships; controllers are what make the cluster
a platform.*

Like `05-module-building-video.md`, this clip **carries text**: the seven project names
*are* the point ("every controller is a project"). Everything else stays blank. §C says
how to get them spelled right.

## What the clip has to say in twelve seconds

| The slide says                                        | The clip shows                                                                                                                     |
|-------------------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------|
| a cluster on its own is just a cluster                | a flat teal plinth with three identical node blocks and a small control-plane block; nothing else; it looks unfinished              |
| charts come from the same registry an image comes from| one yellow hexagon floating above the cluster: the registry of slides 03 and 07; every package comes down from it                   |
| Helm is one package format for very different things  | **the same white hexagonal package, the same drop, the same unfold, seven times**, and out of each one comes something different      |
| every controller is its own project                   | each package carries its project's name and leaves it behind as a sign at the foot of what it unfolded into                          |
| controllers are what make the cluster a platform      | each install adds a visible capability: a gateway, a seal, a signpost, a vault, a railing, a crane, a sync loop; the plinth fills up |
| final state                                           | the cluster alive and connected, seven signs legible, the registry still above it; nothing moves                                   |

Install order = the spoken order («ingress, certificates, DNS, secrets, policies, and the
GitOps engines themselves») plus Crossplane, which the list already names:

| # | t (s) | Package label (exact spelling) | Stands for (slide list)  | Unfolds into                                                                                                  | Where on the plinth                                   |
|---|-------|--------------------------------|--------------------------|---------------------------------------------------------------------------------------------------------------|-------------------------------------------------------|
| 1 | 1.5   | `Istio`                        | ingress controller       | an open gateway arch; thin lines link the arch to the three nodes and the nodes to each other (the mesh)      | front edge, centre                                    |
| 2 | 2.7   | `cert-manager`                 | cert-manager             | a padlock seal with a ribbon rosette hanging from the arch's keystone                                          | on the arch                                           |
| 3 | 3.9   | `external-dns`                 | external-dns             | a signpost with one blank arrow board pointing in through the arch                                             | beside the arch, left                                 |
| 4 | 5.1   | `External Secrets`             | secrets operator         | a small safe with a key in its door; a thin line from the safe to the nodes                                   | left front corner                                     |
| 5 | 6.3   | `Kyverno`                      | policy engine            | a low railing with a shield emblem rising along the front rim on both sides of the arch                        | front rim                                             |
| 6 | 7.5   | `Crossplane`                   | Crossplane               | a small crane that sets a cube down on the white ground **outside** the plinth; a thin line from cube to nodes | right front corner (cube lands off the plinth, right) |
| 7 | 8.7   | `Argo CD`                      | Argo CD / Flux themselves| a ring of two chasing arrows above the control-plane block; a thin line from a small plain box on the ground outside the plinth, left (the repo), to the ring | above the control plane                               |

The cluster itself (same in every frame; the keyframes depend on it): a flat
rounded-rectangle plinth in dark teal #216160, long side to the camera, standing on a
white void. Toward the back, three identical tall node blocks in teal #317775, each with
one row of small white status lights. In front of them, centred, a smaller
control-plane block in deep teal #094949. Front edge, left front corner and right front
corner empty until their package arrives. Above the plinth, top centre of the frame, a
large flat hexagon with points at the top and bottom, warm yellow #FFC561: the registry.

The package (identical for all seven): a small white #FFFFFF hexagonal box, points up
and down like the registry but much smaller, a pale mint #EDF6F5 band, the project name
printed once on its front face in dark teal #0B3B3A monospace type. It slides down a thin
pale teal #BAD8D5 line from the registry to its spot, lands, its lid opens, the box
flattens into a white sign that keeps the name, and the component rises out of the sign
while its lines draw. Seven white signs stand in the final frame, one at the foot of
each component, each with one name.

Palette rule: the teal family is the voice; background pure white #FFFFFF (it matches
the canvas); details in white and pale mint #EDF6F5; mesh and connection lines in soft
teal #74A5A2; the label ink #0B3B3A. **Yellow #FFC561 only on the registry hexagon.**
The callout under the clip is yellow too: same idea, said twice, on purpose (brief §2).
No red, no green (status lights are white), no other hue.

## Timeline (one continuous shot, no cuts; 24 fps; final frame = the slide's static state)

| t (s)       | Camera                                                                         | What happens                                                                                                                                    |
|-------------|--------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------|
| 0.0 – 1.5   | three-quarter view from ~30° above, the plinth filling ~70 % of the width; very slow dolly in | the plinth rises out of the white; the three node blocks and the control-plane block settle onto it; the yellow hexagon fades in above; the cluster is bare |
| 1.5 – 9.9   | hold, with a slow, barely visible drift                                        | seven installs, one every 1.2 s, in the order of the table: each one 0.4 s of drop, 0.4 s of unfold, 0.4 s of the component rising and its lines drawing; the next package starts its drop as the previous one unfolds, so the line from the registry is never idle |
| 9.9 – 11.0  | pulls back a touch to show the two things outside the plinth (the cube, the repo box) | the last line settles; the mesh lines, the vault line, the cube line and the repo line are all drawn; seven signs legible                      |
| 11.0 – 12.0 | still                                                                          | all motion stops; nothing drifts, pulses or loops; this is the frame the slide holds                                                           |

---

## A · Master prompt (one 12-second generation: Sora 2 at `seconds: "12"`, or any tool that takes 12 s)

A clean, flat-shaded 3D diorama animation, 12 seconds, one continuous camera move with
no cuts, on a pure white #FFFFFF background with no sky, no horizon line and no ground
texture. Soft, even studio lighting from the upper left, matte surfaces, gentle shading
on side faces, a faint soft contact shadow under the plinth only. Minimal and precise,
like an architect's model in a product manual. The clip is silent.

The scene is a small computer cluster drawn as a flat rounded-rectangle plinth in dark
teal #216160, its long side facing the camera. Toward the back of the plinth stand three
identical tall node blocks in teal #317775, each with one row of small white status
lights; in front of them, centred, stands a smaller control-plane block in deep teal
#094949. The front edge and the two front corners of the plinth are empty. Floating
above the plinth, at the top centre of the frame, is a large flat hexagon with its
points at the top and bottom, filled with warm yellow #FFC561, the only warm colour in
the clip. The camera looks down from a three-quarter view about thirty degrees above,
the plinth filling about seventy percent of the width.

From 0 to 1.5 seconds: the plinth rises out of the white ground, the four blocks settle
onto it with a soft, crisp motion, and the yellow hexagon fades in above. The cluster is
bare and looks unfinished. The camera dollies in very slowly.

From 1.5 to 9.9 seconds, seven packages arrive one after another, one every 1.2 seconds,
always in the same way: a small white #FFFFFF hexagonal box, points up and down, with a
pale mint #EDF6F5 band and one project name printed in dark teal #0B3B3A monospace type
on its front face, slides down a thin pale teal #BAD8D5 line from the yellow hexagon to
a spot on the plinth, lands, opens its lid, and flattens into a white sign that keeps
the name; out of the sign a component rises and its thin soft teal #74A5A2 lines draw.
The next box begins its drop while the previous one unfolds. In order: the box labelled
"Istio" lands at the centre of the front edge and becomes an open gateway arch, and thin
lines draw from the arch to the three nodes and between the nodes. The box labelled
"cert-manager" lands on the arch and becomes a padlock seal with a ribbon rosette
hanging from the keystone. The box labelled "external-dns" lands beside the arch on the
left and becomes a signpost with one blank arrow board pointing in through the arch. The
box labelled "External Secrets" lands at the left front corner and becomes a small safe
with a key in its door, and a thin line draws from the safe to the nodes. The box
labelled "Kyverno" lands on the front rim and becomes a low railing with a shield emblem
that extends along the rim on both sides of the arch. The box labelled "Crossplane" lands
at the right front corner and becomes a small crane, which swings and sets a plain cube
down on the white ground just outside the plinth on the right, and a thin line draws from
the cube to the nodes. The box labelled "Argo CD" lands beside the control-plane block
and becomes a ring of two chasing arrows floating above it, and a thin line draws from a
small plain box standing on the white ground outside the plinth on the left to the ring.
Every sign stays crisp, flat and perfectly legible once it is set down; the seven names
are the only text in the clip.

From 9.9 to 11 seconds: the camera pulls back a touch so the cube on the right and the
small box on the left are both in frame with the plinth; the last line settles; the
yellow hexagon stays where it is.

From 11 to 12 seconds: everything is still. No drift, no flicker, no pulse, no loop.

No people, no hands, no cables, no screws, no circuit traces, no clouds, no sky, no
reflections, no glossy highlights, no lens flare, no vignette, no camera shake, no cuts,
no morphing, no text other than the seven names, no logos, no watermark. Landscape 16:9,
1920 × 1080, 24 fps, silent.

## B · Two-shot split (tools capped at 8 s: Veo 3.1; or 5 / 10 s: Kling, Runway)

The seam is **t = 6.3 s**: "External Secrets" has unfolded, "Kyverno" has not started.
Give that beat a 0.3 s pause so the join is a still, and generate both shots with
**first / last frame** control from the keyframes of §C; join at the pause; trim to 12 s.

| Shot | Length | First frame → last frame | Prompt |
|------|--------|--------------------------|--------|
| 1    | 8 s → trim to 6.3 | K1 (bare cluster) → K2 (four installed) | *Scene and style as the master prompt.* Starting on the bare cluster with the yellow hexagon above it, four packages arrive one every 1.2 seconds, each sliding down a thin line from the hexagon, landing, opening and flattening into a white sign with its name while its component rises: "Istio" becomes the gateway arch with mesh lines to the nodes; "cert-manager" becomes the padlock seal on the arch; "external-dns" becomes the signpost beside the arch; "External Secrets" becomes the safe at the left front corner with a line to the nodes. The last half second is perfectly still, exactly as the last frame. No cuts. |
| 2    | 8 s → trim to 5.7 | K2 (four installed) → K3 (final) | *Scene and style as the master prompt.* Starting on the cluster with four components and four signs in place, three more packages arrive one every 1.2 seconds in the same way: "Kyverno" becomes the shield railing along the front rim; "Crossplane" becomes the crane at the right front corner that sets a cube down outside the plinth, with a line to the nodes; "Argo CD" becomes the ring of two arrows above the control-plane block, with a line from a small box outside the plinth on the left. The camera pulls back a touch; the last second is perfectly still, exactly as the last frame. No cuts. |
| 0 (optional) | 4 s → trim to 1.5 | K1 → (empty) | The "rise" beat without a blank first frame: generate from K1 as first frame *"the four blocks sink into the plinth and the plinth sinks into the white ground; the yellow hexagon fades out"*, then **play it reversed**. Reversed, it ends exactly on K1 and cuts cleanly into shot 1. |

Veo 3.1 gives 1080p only at 8 s: render every shot at 8 s and trim. Kling / Runway at
10 s: use the master prompt with the installs at 1.0 s each (rise 1 · installs 7 · pull
back 1 · still 1).

## C · Keyframes (image prompts; the spelling insurance)

Video models misspell; image models (GPT Image, Nano Banana) spell short labels
reliably. So the seven names are born in a **still**, and the video model only has to
keep them. Generate **K3 first** (it has every sign), then derive K2 and K1 from it with
the tool's edit mode by erasing components and signs, so the three frames share the same
plinth, camera and light; feed them as first / last frames (Veo 3.1, Kling start/end
frame, Runway keyframes). Check K3 letter by letter before spending video credits:
`Istio` · `cert-manager` · `external-dns` · `External Secrets` · `Kyverno` ·
`Crossplane` · `Argo CD`.

**K3 · the platform (t = 12 s).** *Style, palette and lighting as the master prompt,
single still, 16:9.* A flat rounded-rectangle plinth in dark teal #216160 seen from a
three-quarter view about thirty degrees above, three identical tall node blocks in teal
#317775 with white status lights toward the back, a smaller control-plane block in deep
teal #094949 in front of them, a large flat yellow #FFC561 hexagon with points up and
down floating above. On the plinth: an open gateway arch at the centre of the front edge
with thin soft teal lines to the three nodes and between the nodes; a padlock seal with a
ribbon rosette hanging from the arch's keystone; a signpost with one blank arrow board
beside the arch on the left; a small safe with a key in its door at the left front
corner with a thin line to the nodes; a low railing with a shield emblem along the front
rim on both sides of the arch; a small crane at the right front corner whose hook holds a
line down to a plain cube standing on the white ground outside the plinth on the right,
with a thin line from the cube to the nodes; a ring of two chasing arrows floating above
the control-plane block with a thin line from a small plain box standing on the white
ground outside the plinth on the left. At the foot of each of the seven components
stands one small white sign with one name in dark teal #0B3B3A monospace type, large and
crisp, spelled exactly: "Istio" at the arch, "cert-manager" at the arch's foot beside it,
"external-dns" at the signpost, "External Secrets" at the safe, "Kyverno" at the
railing, "Crossplane" at the crane, "Argo CD" at the control-plane block. Pure white
background, faint contact shadow under the plinth only. No other text.

**K2 · four installed (t = 6.3 s).** From K3, edit: remove the railing, the crane, the
cube and its line, the ring of arrows, the small box on the left and its line, and the
signs "Kyverno", "Crossplane" and "Argo CD". Everything else unchanged.

**K1 · the bare cluster (t = 1.5 s).** From K2, edit: remove the arch, the mesh lines,
the padlock seal, the signpost, the safe and its line, and all four signs. Only the
plinth, the three nodes, the control-plane block and the yellow hexagon remain.
No text.

## D · Variant: text-free clip (if the labels never hold)

Same clip with **blank** white signs. The seven names then go on the slide as HTML
(≥ 17 px, the wording of the list) at positions measured once from K3 (the clip is a
fixed asset, so the positions do not move). The shell can reveal them **once**, together,
with `data-reveal-at="9.9"` on the `<video>` and the labels in a step marked
`data-auto`; it cannot reveal them one by one at seven timestamps (it takes a single
`data-reveal-at`), so in this variant the names arrive when the platform is complete,
not as each package lands. Prefer §C: a name on the package is what makes the install
read as "a project arriving".

## E · Variant: the generic names (if the group does not confirm the projects)

The slide's honesty note keeps the list to tools the group runs or plans to run. If
Istio, Kyverno or External Secrets are not confirmed, the packages carry the list's
generic wording instead (`ingress controller` · `cert-manager` · `external-dns` ·
`secrets operator` · `policy engine` · `Crossplane` · `Argo CD`) and the components stay
the same; nothing else changes. Flux is said, not printed (one engine per sign).

## F · Negative prompt (Stable-Diffusion / Flux-style video tools)

```
people, hands, workers, cables, wires, screws, circuit traces, chips, fans, clouds,
sky, horizon, ground texture, desk, table, reflections, glossy, chrome, lens flare,
vignette, gradient background, camera shake, handheld, cuts, scene change, morphing,
flicker, warping text, misspelled text, extra text, subtitles, logo, brand mark,
watermark, red, green, orange, blue, purple, photorealistic, blurry, low detail,
cluttered, packages of different shapes, boxes without a name
```

---

## Notes for dropping it into the slide

- **Files.** `assets/06-helm-install.mp4` (H.264, 1920 × 1080, 24 fps, no audio track;
  ≤ 12.0 s) and `assets/06-helm-install-last.png` (K3): the shell hides every `video`
  in `?print=1` (`body.print-mode video { display: none }`), so the PNG is what the PDF
  shows. The first frame of the file is the bare cluster (K1), which is the state the
  right column shows the moment the clip fades in, so the fade-in is a non-event.
- **Where it sits.** Steps 0–1 unchanged (chart card, Applications shelf). At step 2 the
  clip fades in under the Controllers pill, in the space the `.bullets.two` list gives
  back (≈ 574 × 323), and plays once while Oscar reads the controller sentence (≈ 8 s
  spoken, 8.4 s of installs); it ends still as the callout enters. Markup sketch:

  ```html
  <div class="shelf">
    <div class="pill solid" data-step="2" data-effect="enter">Controllers</div>
    <div class="fig">
      <video class="clip screen-only" src="assets/06-helm-install.mp4" muted playsinline preload="auto"
             data-step="2" data-effect="fade" data-play-at="2" data-hold data-loop-end="12"></video>
      <img class="clip print-only" src="assets/06-helm-install-last.png" alt="…" data-optional>
    </div>
  </div>
  ```

  `.p06 .clip` 574 × 323, top-aligned. `deck/status.md` records 4 px of vertical margin
  on 06: the list rows the clip replaces (≈ 190 px with their gaps) are the whole budget,
  so the Applications shelf tightens to its pill + one line and the callout keeps its
  place; if 323 px does not fit, the planner trims layout, never type.
- **Legibility of the names.** At 574 px the clip is shown at 0.3 ×, so a sign label
  must be about **60 px of type at 1080p** to land at ≈ 18 px on the slide; ask for the
  names "large on their signs, about one-eighteenth of the frame height", two lines for
  "External Secrets" if a sign gets wide. If seven large signs crowd the diorama, the
  planner's alternative is the **hero layout**: at step 2 the clip takes the whole
  `.body` (824 × 464 at 16:9, 0.43 ×, 45 px type is enough), the chart card and the
  Applications shelf collapse to a one-line strip above it, and the callout rides over
  the clip's bottom edge. Otherwise variant D.
- **Two shell attributes do not exist yet.** The shell's clip mechanism (`shell.html`,
  "looping clips") starts every clip **on slide entry** from `data-loop-start`, **loops**
  at `data-loop-end`, and reveals one `data-auto` step at `data-reveal-at`; it cannot
  start a clip on a step or hold the last frame. `05-module-building-video.md` already
  asks the manager for `data-play-at="k"` (play when step k turns on; pause and rewind
  when the slide is left or stepped back) and `data-hold` (on `ended`, stay on the last
  frame); 06 rides on the same request. **Hold without a shell change:** pad the file
  with its final frame to ≥ 70 s (`ffmpeg -i in.mp4 -vf tpad=stop_mode=clone:stop_duration=60 …`)
  and set `data-loop-end` to the padded length: the restart then never happens inside
  Oscar's 1:00. Play-on-step has no such workaround: without `data-play-at` the clip runs
  from slide entry, hidden, and is already still by the time step 2 shows it.
- **Honesty note stays and grows.** The seven projects are illustrative examples of the
  list's categories (Istio for *ingress controller*, External Secrets Operator for
  *secrets operator*, Kyverno for *policy engine*); the ⚠ on the list still applies:
  confirm the seven with the group before the talk, or ship variant E. Istio is not
  named anywhere else in the deck, so if it stays it is introduced by this clip alone:
  say "an ingress controller, Istio here" out loud. The order of installs, what each
  component looks like, the cube and the repo box are a drawing of the sentence
  "controllers make the cluster a platform", not an inventory. Never "we run this".
- **Clip lengths to check before buying credits** (third-party docs, Oct 2026): Sora 2
  takes `"4" "8" "12"` as a string; Veo 3.1 takes 4, 6 or 8 s with first + last frame,
  1080p only at 8 s; Kling 2.5 Turbo 5 s (10 s in the app for some modes) with start +
  end frame; Runway Gen-4 5 or 10 s with keyframes. Veo 3.1 and Sora 2 generate audio by
  default: ask for silent, and strip the track anyway.
