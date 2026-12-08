# LinkedIn — Istio Day, KubeCon + CloudNativeCon North America 2026 (announcement, draft v1)

> "Selected speaker" announcement post. The slot is confirmed (10 Oct 2026):
> Wed 11 Nov 2026, 4:19–4:24 PM, Cosmic Canyon stage, Cloud Native Theater.
> Placeholders in [brackets]. ⚠️ = verify before publishing.
> Facts come from `CLAUDE.md` §1, never from the `bocetos/` graphics.

---

## Post copy (English)

Your AI agent opened a GitHub Issue and then approved a PR 🤖. Who's responsible? It's clear you should be accountable. But are you really? 🥷🏻

I'll be speaking at Istio Day at KubeCon NA 2026 to answer that exact question! 🎤

**Translating Mesh Identity into MCP Impersonation: Governing AI Agent Identities with Istio**

The core idea, in three steps:

⚡️ Every agentic request carries two identities: the workload (SPIFFE, mTLS via ztunnel) and the human behind the chat message (a JWT token). Both are read by the mesh, neither by the model.

⚡️ Those two identities decide what the agent can reach: which agents, which MCP servers, which tools. Same agent, two humans: one provisions, the other gets a 403.

⚡️ Then the interesting part: the human's identity gets translated into the one the MCP uses on the third-party platform. The issue is authored by the person, not by a bot. Attribution, least privilege and revocation all follow the human.

The model is not the security boundary. The mesh is.

If you're planning to be at KubeCon North America this year, let's connect!

See you in Salt Lake City! 🚀

#IstioDay #KubeCon #AIAgents #MCP #CNCF

---

## Hook variants (first line)

- **A (above):** "Your AI agent just opened a GitHub issue. Who's the author? 🤖"
- **B:** "On stage at KubeCon to answer one question: when an AI agent acts, whose identity is it using?"
- **C:** "Selected for Istio Day at KubeCon North America 🎤 and the talk is about the one thing most agent demos skip: identity."

## Publishing notes

- **Istio Day is a theater program on the main conference days, not a
  co-located event.** Don't write "co-located" or "Day 0". "Istio Day at
  KubeCon + CloudNativeCon North America" is the correct wording.
- Exact slot: Wed 11 Nov 2026, 4:19–4:24 PM, Cosmic Canyon stage (Cloud
  Native Theater, Salt Palace Level 1). "Wednesday afternoon" is fine in the
  body; the exact time can go in a comment or the poster.
- Affiliation: "InnerSource Lead · Credicorp" is correct (confirmed 10 Oct
  2026). The KubeCon schedule page still shows Bancolombia; ask the chairs to
  update it, do not mirror it here.
- **Honesty:** the impersonation step is the design the talk presents, not a
  shipped feature. "Gets translated" is fine for a teaser; do not write "we
  ship", "in production" or "already works".
- Tag the chairs and @Istio / @KubeCon_ in the editor, not in plain text.
- Media: the poster below (4:5 portrait). First render: `bocetos/borrador1.jpeg`. Optionally a second 1200×627
  landscape crop for the link-preview card. Video/screenshots are for the
  post-event post, not this one.
- Spanish variant: if you want to reach the Lima crowd too, publish a short
  Spanish comment under the post rather than a bilingual body.

---

## Poster prompt (image generator, attach TWO reference images)

Attach both files from `assets/` before pasting the prompt:

1. `assets/headshot.jpg` → the speaker portrait.
2. `assets/event-logo.png` → the official **Istio Day North America** logo
   (sail + blue "Istio Day" wordmark + black "NORTH AMERICA"). The black text
   only reads on a light surface, so the prompt puts it on a white header panel.

Use a model that accepts reference images (GPT Image, Gemini/Nano Banana,
Midjourney `--cref`/`--sref`, Ideogram). Generators still tend to redraw logos;
if the rendered logo is off, mask that panel and paste the PNG over it. The
KubeCon + CloudNativeCon lockup is optional and not included here.
⚠️ Confirm the spelling/accent of your name before rendering.

```
Portrait poster, 4:5 aspect ratio (1080 × 1350 px), for a LinkedIn "selected
speaker" announcement. Clean, modern cloud-native conference aesthetic: deep
navy background (#0B1D3A) fading into Istio blue (#466BB0), with a subtle
dotted-network / light-grid texture and soft cyan and white glow accents. Flat
vector illustration style, crisp geometric sans-serif typography (Inter or
Manrope-like), generous whitespace, no clutter, no stock-photo look, no 3D
renders.

TWO REFERENCE IMAGES ARE ATTACHED
- Image 1 is the speaker's photo. Use it as the portrait, unchanged.
- Image 2 is the official event logo: a blue sailboat, the words "Istio Day"
  in blue, and "NORTH AMERICA" in black beneath. Reproduce it EXACTLY as
  provided (same shapes, colours, proportions and letterforms). Do not redraw,
  restyle, recolour, crop or add anything to it.

TOP BAND
- A white rounded header panel spanning the full width, about 18% of the
  poster height. Inside it, left-aligned, the event logo (image 2) at roughly
  60% of the panel width, with comfortable padding. To its right, inside the
  same white panel, a small rounded pill badge in Istio blue with white text
  reading "SELECTED SPEAKER" and a megaphone icon at its left.
- Directly under the white panel, a subline in light blue on the navy
  background: "Cloud Native Theater · KubeCon + CloudNativeCon North America 2026".

TITLE BLOCK (left-aligned, white, bold, maximum three lines)
"Translating Mesh Identity into MCP Impersonation"
and beneath it, smaller and in cyan (#4FD1FF):
"Governing AI Agent Identities with Istio"

CENTRAL ILLUSTRATION (the concept of the talk, must read at a glance)
Two glowing streams enter from the left and converge in the middle:
- Upper stream labelled "WORKLOAD": a hexagonal pod icon carrying a small
  lock-and-certificate badge (SPIFFE-style), rendered in blue.
- Lower stream labelled "HUMAN": an ID-card icon with a person silhouette and a
  small tag reading "JWT", rendered in cyan.
Both streams meet at a large sail icon, drawn in the same shape as the
sailboat in the event logo but filled in solid WHITE (not blue), with a soft
cyan glow around it so it stands out as the hero against the navy background.
It stands upright in the centre like a gate or checkpoint on a subtle circular
ring, with the label "waypoint" under it. Only this central sail is white; the
logo in the header keeps its original blue.
Inside the ring, a small shield icon signals that the check happens here.
From the sail, ONE stream exits to the right, now carrying only the human's ID
card. It reaches a friendly, minimal robot/agent icon holding a wrench labelled
"MCP", which hands a document to a repository icon (a folder with a branch
symbol, GitHub-style). The document shows a small avatar of the human as its
author, with a tiny "author" label. Next to the robot, a faint robot mask with a
red diagonal strike. Under the repository icon, a short caption in small
light-blue text reading exactly, word for word:
"The agent never acts as more than the person behind it."
Write that sentence once, with no repeated words and no line-break glitches.
Everything in this illustration is line-and-fill vector art in white, blue and
cyan, with thin glowing connection lines and small clear labels.

META ROW (two items with icons, light blue text)
"📅 Wednesday, Nov 11, 2026"      "📍 Salt Lake City, Utah"
Do not mention the talk format or its duration anywhere on the poster.

BOTTOM STRIP
A white rounded card with four evenly spaced icon tiles, each a simple blue line
icon over a short label:
"Ambient Mesh"   "Workload Identity"   "AI Agents"   "MCP"

SPEAKER BLOCK (bottom-left, over the dark background)
A circular portrait using the attached photo (image 1) EXACTLY as provided
(same face, same expression, same lighting; do not regenerate, restyle or age
the person), with a thin cyan ring. To its right, the name "Juan David
Argüello" in bold white, and under it the role line "InnerSource Lead · Credicorp"
in light blue.

BOTTOM-RIGHT CORNER
A dark-blue wave shape with a subtle, semi-transparent silhouette of the same
sailboat from the logo.

RULES
All text must be spelled exactly as written above; no extra words, no lorem
ipsum, no invented dates, no invented logos. The only logo on the poster is
image 2, reproduced faithfully. Every label must stay legible at phone size.
Overall balance: illustration is the hero, title is second, logo panel and
speaker block share third.
```

### Landscape variant (1200 × 627, for the link-preview card)

Same prompt with these changes: "Landscape banner, 1200 × 627 px. Keep the
white header panel with the logo and the SELECTED SPEAKER badge across the top.
Put the title block on the left half and the central illustration on the right
half. Move the speaker block to the bottom-left under the title. Drop the bottom
strip of four tiles. Keep the meta row and the caption."
