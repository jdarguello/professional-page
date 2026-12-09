# Slide 06 · image prompt · "same plug, any project: the cluster becomes a platform"

Target: a new figure slot in `deck/slides/06-helm.html`: the right column of the
`cols2` (about 574 × 350 px, white `content light` canvas, pure #FFFFFF with no
pattern). The image replaces the seven-item Controllers list (`.bullets.two`);
the seven controller names stay as HTML labels with thin leaders around the
image, exactly like the logos on slide 03 and the labels planned for 04 and 05.
The chart-anatomy card on the left and the Applications shelf stay as they are.
So the image carries **no text at all**. White background already matches the
canvas; alpha is a nice-to-have, not a must.

The current slide *lists* the controllers; the picture has to show what the
list means: **a cluster on its own is just a board; the controllers are the
cards that turn it into a machine; Helm is the one connector that lets any
project plug in.**

## What the picture has to say in ten seconds

| The slide says                                        | The picture shows                                                                                   |
|-------------------------------------------------------|-----------------------------------------------------------------------------------------------------|
| a cluster on its own is just a cluster                | one plain teal board with a row of identical empty slots and nothing else on it (variant B)         |
| controllers are what make the cluster a platform      | plug-in cards standing in the slots, status lights on: the bare board is now a working machine      |
| every controller is its own project                   | every card is different: its own outline, its own face, its own motif, like cards from seven makers |
| Helm is how they plug in                              | every card, whatever it does, has the **identical connector**; every slot is the identical socket   |
| "plug in new functionality" (the platform keeps growing) | three cards still hovering above their slots, on their way in; two slots empty, waiting for the next project |

Slot → controller → motif (left to right; the slide's list order, which is also
the spoken order "ingress, certificates, DNS, secrets, policies, and the GitOps
engines themselves"):

| Slot | Controller (the HTML label) | Motif in low relief on the card face                     | State in A      |
|------|-----------------------------|----------------------------------------------------------|-----------------|
| 1    | ingress controller          | an open archway with a lane running through it           | seated, light on |
| 2    | cert-manager                | a padlock with a ribbon rosette, like a certificate seal | seated, light on |
| 3    | external-dns                | a signpost with blank arrow boards                       | seated, light on |
| 4    | secrets operator            | a key standing in a keyhole                              | seated, light on |
| 5    | policy engine               | a plain shield with one raised band                      | hovering above its slot |
| 6    | Crossplane                  | a small crane lifting a cube                             | hovering above its slot |
| 7    | Argo CD / Flux themselves   | a ring of two chasing arrows (the loop of slide 08)      | hovering above its slot |
| 8, 9 | (no label)                  | empty sockets                                            | empty           |

Colour → element (brief §2: teal is the voice, yellow is the idea):

| Element                                              | Hex                                   |
|------------------------------------------------------|---------------------------------------|
| the board (the cluster)                              | #216160, slot wells #094949           |
| card faces · face panel · motif · card edges         | #FFFFFF · #EDF6F5 · #317775 · #97BDBB |
| status lights on seated cards                        | #FFFFFF (never green: the brief keeps green for "merged / allowed") |
| **the connectors and the contact strip in every slot** | **#FFC561, the only warm colour: the idea of the slide** |
| guide lines under the hovering cards                 | #BAD8D5                               |
| background                                           | #FFFFFF                               |

A small, empty, embossed hexagon sits near the top edge of every card: the
deck's artifact mark (brief §7.1, the shape of the Summit logo). It says "a
published package" without a word. No red anywhere (nothing breaks on this
slide). The slide's callout already carries its yellow; if you want to stay
strict with "one yellow per slide", render the connectors in pale teal #BAD8D5
and the slot strips in white, and let the identical *shape* make the point.

---

## A · Main prompt (natural language; GPT Image, Imagen, Nano Banana, Firefly)

A clean, flat-shaded 3D render of a single plain circuit board, seen from a
three-quarter view about thirty degrees above, drawn like the exploded diagram
of a modular computer in a product manual. The board is one flat rectangular
slab in dark teal #216160 with slightly rounded corners and no detail at all:
no traces, no chips, no capacitors, no screws. Its only feature is a straight
row of nine identical narrow expansion slots running along its length, evenly
spaced, each slot a recessed well in deeper teal #094949 with one thin strip of
yellow #FFC561 contacts along its bottom. On its own the board looks bare and
unfinished.

Standing upright in the slots, perpendicular to the board like expansion cards
in a computer, are seven plug-in cards. Every card has the identical narrow
edge connector in the same yellow #FFC561, so any card fits any slot, and
otherwise every card is different, as if made by seven different makers: a
different outline (some full height, some half height, one a little wider), a
white #FFFFFF face with a pale mint #EDF6F5 panel, pale teal #97BDBB edges, a
small empty embossed hexagon near the top edge, and one large simple motif in
teal #317775 built in low relief on the face. From left to right the motifs are:
an open archway with a lane running through it; a padlock with a ribbon rosette
like a certificate seal; a signpost with blank arrow boards; a key standing in a
keyhole; a plain shield with one raised band; a small crane lifting a cube; a
ring of two chasing arrows. The first four cards are fully seated in slots one
to four, each with one small white status light lit on its top edge. The next
three cards float a short distance above slots five, six and seven, tilted only
slightly, still on their way in, with faint thin vertical guide lines in pale
teal #BAD8D5 dropping from their connectors into their slots. Slots eight and
nine are empty.

Matte, flat-design finish, not glossy: soft, even studio lighting from the upper
left, gentle shading on the sides of the board and the cards, a faint soft
contact shadow under the board only and a small soft shadow under each hovering
card. Pure white background #FFFFFF, no gradient, no horizon line, no desk, no
reflections, no vignette. Minimal and precise, like a product-manual exploded
diagram or an architect's model. No hue other than these teals, white, the mint
panels and the yellow connectors. Plenty of empty margin around the board.

No text, no letters, no numbers, no logos, no brand marks, no screws, no cables,
no circuit traces, no chips, no fans, no heat sinks, no people, no hands, no
table, no background objects.

Landscape 3:2, the board filling about 85 % of the width and the tallest
hovering card reaching about 90 % of the height (the slot crops it to ≈ 16:10).

## B · Variant: the bare cluster (for step 0)

Same scene, same camera, same colours and lighting, but **no cards at all**:
the board with its nine empty slots and their yellow contact strips, no guide
lines, no lights, nothing else. This is the "a cluster on its own" frame.

## C · Variant: everything seated (the final state)

Same as A, but the three hovering cards are now seated in slots five, six and
seven with their status lights on, no guide lines; slots eight and nine stay
empty. Seven cards standing, lights on, two sockets waiting.

**Make the three pixel-identical**: generate A first, then use the tool's edit /
inpaint mode on that image (GPT Image edit, Nano Banana edit, Firefly Generative
Fill) to erase the three hovering cards and paint them seated (→ C), and again to
erase every card and light (→ B). Three free generations will not match, and the
slide crossfades between them.

## D · Midjourney form

```
single plain dark teal #216160 circuit board with slightly rounded corners and no components, a straight row of nine identical narrow expansion slots recessed in deeper teal #094949 each with a thin yellow #FFC561 contact strip, seven upright plug-in expansion cards each with the identical yellow #FFC561 edge connector but a different outline, white faces with pale mint #EDF6F5 panels and pale teal #97BDBB edges, a small empty embossed hexagon near each top edge, one large low-relief teal #317775 motif per card left to right: open archway with a lane, padlock with ribbon rosette, signpost with blank boards, key in a keyhole, plain shield with a raised band, small crane lifting a cube, ring of two chasing arrows, first four cards seated with one white status light each, next three cards floating just above their slots with faint pale teal guide lines, two slots empty, three-quarter view from thirty degrees above, flat-shaded matte finish, soft even studio light from upper left, faint contact shadows, pure white background, product-manual exploded diagram style, minimal, precise, no text, no people --ar 3:2 --style raw --no text, letters, numbers, logo, brand, screws, cables, circuit traces, chips, fans, heatsink, people, hands, table, gradient, reflection, glossy, red, green
```

For B drop everything from "seven upright plug-in expansion cards" to "two
slots empty" and add "nine empty slots, nothing on the board". For C replace
"next three cards floating just above their slots with faint pale teal guide
lines" with "all seven cards seated with one white status light each".

## E · Negative prompt (Stable Diffusion / Flux style tools)

```
text, letters, numbers, watermark, logo, brand mark, screws, cables, wires,
circuit traces, chips, capacitors, fans, heat sink, ports, people, hands, desk,
table, background objects, gradient background, horizon, floor reflection,
glossy, chrome, lens flare, vignette, red, green, orange, blue, purple, photoreal
PCB texture, cluttered, cards of identical faces, cards with different
connectors, blurry, tilted board, bird's-eye view, fisheye
```

## F · Alternate concept, for continuity with slide 05: the brick baseplate

If 05 ships as the toy-brick column, 06 can speak the same language: the cluster
is one plain teal baseplate, every controller is a brick-built kit from a
different maker, and the stud is the one connector any kit clicks onto. Prompt:

An isometric diorama built entirely from interlocking toy bricks, shot like the
box-art photo of a premium building set. One long, plain baseplate in dark teal
#216160, a flat 16×48-stud plate with nothing printed on it, its studs the only
detail. Clicked onto it in a single row are seven small brick-built modules,
each clearly a different kit with its own shape and its own single motif in low
relief, white #FFFFFF bricks with pale mint #EDF6F5 panels and teal #317775
details, left to right: an open archway, a padlock with a rosette, a signpost
with blank boards, a key in a keyhole, a shield, a small crane lifting a cube, a
ring of two arrows. The first four modules are pressed down onto the plate; the
next three hover just above their studs with faint guide lines dropping down;
the last third of the plate is empty studs. Soft even studio light from the
upper left, realistic matte ABS plastic, visible studs, faint contact shadow,
pure white background, no text, no minifigures, no loose bricks, landscape 3:2.

Why the expansion cards are the first choice: the card's edge connector *is* the
picture of a packaging format, "same connector, different card"; a stud reads as
"toy" before it reads as "interface", and two brick images in a row (05, 06)
would blur into one. A docking-port space station was also considered (modules
from different agencies, one standard port) but is too busy at 574 px on white.

---

## Notes for dropping it into the slide

- Save as `assets/06-helm-plugins.png` (A), `assets/06-helm-plugins-bare.png`
  (B), `assets/06-helm-plugins-seated.png` (C). White already matches the
  canvas; cut it to alpha anyway if the tool allows (GPT Image `background:
  transparent`) so the card shadows sit on the canvas, not on a pasted
  rectangle. Generate at 1536 × 1024 or larger, crop to ≈ 16:10; the slot shows
  it at ≈ 574 px wide.
- Embed as `<img>` inside a `.p06 .fig` (brief §4: images come from `assets/`,
  never `url()` in CSS, never `<image>` inside an SVG). Mark it `data-optional`
  so a missing file degrades to the dotted marker.
- **Budget.** `deck/status.md` records 4 px of vertical margin on 06, so the
  image lives on the space the controller list gives back: four list rows ≈
  160 px plus the gaps. Suggested right column, top to bottom: the Applications
  shelf as today (pill + its one line, ≈ 80 px) · the figure ≈ 574 × 350 with the
  Controllers pill as its heading. The chart card at left and the callout do not
  move. Nothing shrinks below 17 px; if it does not fit, the planner trims
  layout, never type.
- **Labels.** The seven controller names are the current `li` texts, verbatim,
  as HTML (≥ 17 px, `.ttl` weight) in a stepped column at the top right of the
  figure with thin `--muted` leaders, parts-diagram style. **Anchor each leader
  to its slot, not to its card**, so the labels stay put across the B → A → C
  crossfade. Fallback if the column does not fit: four labels above the board,
  three below, with vertical leaders to the slot columns.
- **The Helm line.** One short caption under the slot row, in `--muted`, is the
  sentence that ties the yellow connectors to the left card: *same connector: a
  Helm chart*. It is new on-screen wording, so the ficha declares it as a
  deviation from `slides.md §06` (as 04 did for its level lines); the spoken
  words do not change.
- **Choreography** (three steps, one dominant mechanism, as today):
  step 0 the chart card draws and **B** (the bare board) fades in beside it
  («…pushed to the same kind of registry a container image goes to») ·
  step 1 the Applications shelf `enter`s («the applications a company ships») ·
  step 2 crossfade **B → A → C** over ≈ 1.2 s while the seven labels `stagger`
  left → right in the spoken order («ingress, certificates, DNS, secrets,
  policies, and the GitOps engines themselves») and the callout enters with
  `data-delay` («controllers are what make the cluster a platform»). With only A
  generated: A fades in at step 2 and the hovering cards carry the motion by
  themselves. Final state (C, or A) complete and readable without movement.
- **Honesty note** stays and widens: the ⚠ on the controller list still applies
  (confirm the seven with the group before the talk); the cards, their order,
  which ones are seated and which still hover, and the two empty slots are
  illustrative, a drawing of the sentence "controllers make the cluster a
  platform", not an inventory or a roadmap; the motifs are not product logos.
  Say "the model" / "the design", never "we run this".
