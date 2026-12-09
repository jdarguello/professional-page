# Slide 05 · image prompt · "each layer is a Lego brick, the stack is the product"

Target: the figure slot of `deck/slides/05-iac-layers.html` (740 × 434 px, white
`content light` canvas). The image replaces the five flat slabs of
`05-iac-layers-stack.svg`; the labels (layer name, concern, `module x vN`) and the
outputs→inputs arrows stay as HTML/SVG overlays, like the logos on slide 03. So
the image carries **no text at all**.

v1 (five plain bricks in a column) rendered as a palette swatch: too simple. v2 below
makes every platform a brick-built miniature of its concern, and puts the product on
the roof, so the column reads as "these five layers, clicked together, are the
infrastructure of one product".

Layer → shade (bottom to top; dark = foundation):

| # | Platform | Layer               | Dominant motif (one per layer)                     | Hex     |
|---|----------|---------------------|----------------------------------------------------|---------|
| 1 | bottom   | Networking          | road/cable grid, fenced districts, router hubs     | #094949 |
| 2 |          | Identity            | vault door, turnstile gates, padlocks and keys     | #216160 |
| 3 |          | Compute             | rows of server racks with status lights            | #317775 |
| 4 |          | Kubernetes clusters | shipping containers in clusters + control tower    | #74A5A2 |
| 5 | top      | Edge                | radio mast, roundabout (LB), signpost, shield      | #97BDBB |
|   | roof     | the product         | small white storefront, one warm amber window light| #FFC561 |

Palette rule: the teal family is the voice; details in white #FFFFFF and pale mint
#EDF6F5; the amber light is the **only** warm pixel. The brief reserves yellow for
"the idea" and this slide's callout already uses it, so drop the amber light if you
want to stay strict (brief §2). No red, no green.

---

## A · Main prompt (natural language; GPT Image, Imagen, Nano Banana, Firefly)

An exploded isometric diorama built entirely from interlocking toy bricks, shot
like the box-art photo of a premium architecture building set. Five rectangular
brick-built platforms, all with the identical footprint of a long 8×16-stud plate,
float one above another in a perfectly aligned vertical column with a small,
equal gap between each pair, so the studs and the miniature structure on every
platform stay visible and the eye reads the column as one building about to
click together. Three-quarter isometric camera from about 30 degrees above, the
column centered with generous empty margin around it.

Each platform is one layer of a company's cloud infrastructure, bottom to top,
each in its own shade of teal, with every detail also built from bricks:

1. Bottom platform, deep teal #094949, the network: a wide base plate crossed by
   a grid of thin raised brick roads and pale cable lines, four low fenced
   districts, small router hubs at the crossings, one little bridge reaching out
   past the edge of the plate.
2. Second platform, dark teal #216160, identity: a round brick vault door at the
   center, a row of small turnstile gates in front of it, padlock and key shapes
   built from bricks, a few white 1×1 badge tiles.
3. Third platform, teal #317775, compute: tidy rows of server racks built from
   stacked bricks with tiny vent grilles and white 1×1 round tiles as status
   lights, one rack open showing chips.
4. Fourth platform, soft teal #74A5A2, the clusters: a dock deck with stacks of
   small brick shipping containers grouped into three clusters, a slim control
   tower standing in the middle.
5. Top platform, pale teal #97BDBB, the edge: a radio mast, a roundabout that
   splits one incoming lane into several outgoing lanes, a signpost with blank
   arrow boards, a brick shield with a padlock on it. Standing on top of it all,
   the product: a small white storefront with a striped awning and one warm
   amber light #FFC561 glowing in its window, the only warm colour in the image.

Four faint thin vertical guide lines at the corners run through the gaps to show
the platforms drop exactly onto each other. Realistic matte ABS plastic with soft
specular highlights, visible studs and seam lines, physically based rendering,
soft even studio lighting from the upper left, gentle ambient occlusion, a faint
contact shadow under the bottom platform only. Pure white background #FFFFFF, no
gradient, no horizon line, no reflection, no vignette. Clean, premium, precise:
highly detailed but uncluttered, each platform with one dominant motif that is
still readable at thumbnail size.

No text, letters, numbers, logos or brand marks anywhere (blank signs, blank
badges, plain studs). No people, hands or minifigures. No loose bricks outside
the column, no background objects. Portrait 3:4, the column filling about 85 %
of the height.

## B · Variant: the assembled product

Same scene, camera, palette and lighting, but the five platforms are pressed
together into one solid brick building: only the seam lines between layers stay
visible, each layer's structures now peek out at the sides like the floors of a
building, and the white storefront with the amber light sits on the roof. No
guide lines. (The "combined" state: exploded → assembled is the slide's
sentence, "the combination of the layers is the product's infrastructure".)

## C · Variant: both states in one landscape frame

Landscape 16:9. The exploded column from prompt A stands in the left half; the
assembled building from prompt B stands in the right half at the same scale and
camera; between them a single thin brick-built arrow lying on the ground points
from left to right. Everything else as in A.

## D · Midjourney form

```
exploded isometric diorama built from interlocking toy bricks, five identical 8x16 brick platforms floating in one aligned vertical column with small equal gaps, each platform a miniature cloud infrastructure layer in its own teal shade bottom to top: deep teal #094949 network of brick roads cable lines fenced districts router hubs, dark teal #216160 vault door turnstile gates padlocks keys, teal #317775 rows of server racks with white status lights, soft teal #74A5A2 dock of brick shipping containers in three clusters with a control tower, pale teal #97BDBB radio mast roundabout blank signpost shield; on the roof a small white brick storefront with striped awning and one warm amber #FFC561 window light; faint vertical guide lines at the corners, realistic matte ABS plastic, visible studs and seams, soft studio light from upper left, faint contact shadow, pure white background, premium architecture-set box art photography, highly detailed, uncluttered --ar 3:4 --style raw --no text, letters, numbers, logo, minifigure, people, hands, gradient, horizon, reflection, glossy
```

For B replace "five identical ... small equal gaps" with "five identical 8x16
brick platforms pressed together into one solid brick building, seam lines
between layers, each layer's structures peeking out at the sides" and drop the
guide lines.

## E · Negative prompt (Stable Diffusion / Flux style tools)

```
text, letters, numbers, watermark, logo, brand mark, minifigure, people, hands,
loose bricks, background objects, gradient background, horizon, floor
reflection, glossy chrome, vignette, red, green, orange, yellow (except the
single amber window), blurry, tilted column, uneven gaps, cluttered, low detail
```

---

## Notes for dropping it into the slide

- Save as `assets/05-lego-layers.png` (A), `assets/05-lego-layers-assembled.png`
  (B). Remove the white background to alpha if the tool allows; pure white
  already matches the canvas if not.
- Embed as `<img>` inside `.p05 .fig` (brief §4: images come from `assets/`,
  never `url()` in CSS, never `<image>` inside the SVG). Keep the five labels and
  the four arrows as HTML or SVG so they stay ≥ 17 px and use tokens.
- At slide size (≈ 280 px wide for the column, five layers over 434 px ≈ 80 px
  each) the small details become texture; what carries the read is the five
  colour strata, one big motif per layer, and the storefront on top. If a
  render is too busy, regenerate asking for "fewer, larger pieces per platform".
- Suggested slot layout, left to right in the 740 px figure: arrow labels (as
  today) · the column · the five labels + `module x vN` to the right of each
  platform, aligned to each layer's vertical centre.
- Choreography: step 1 fades A in (or slices A into five `<img>` layers and
  drops them with `stagger`); step 2 the arrows; step 3 bullets + callout. With
  B available, a crossfade A → B at the end of step 1 or 2 shows the
  "combination" literally.
- Honesty note stays: layer names and versions are illustrative; the motifs and
  colours only encode the order and the concern, not real module names.
