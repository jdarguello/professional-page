Work in `InnerSource Summit 2026/`. Use the `deck-crew` and `presentation-motion` skills and the manager -> planner -> builder -> artist -> reviewer architecture defined under the workspace-root `.claude/agents/`.

Develop ONE closing-takeaway slide for proposed audience-visible position 19: "Customize locally. Improve collectively." Plan first and obtain human approval before construction.

## Scope, ordering, and source of truth

- Work in the top-level event folder, not its nested `innersource-summit-2026/` copy. Preserve the first 13 slides.
- Audience-visible 19 is a target in the new continuation, NOT `deck/slides/19-heart-of-holding.html`. Inspect ordering before choosing a fragment.
- Proposed order: 14 decision rights; 15 demo; 16 community operating model; 17 metrics; 18 adoption roadmap; 19 closing takeaway; 20 Q&A. Only the closing takeaway is in scope here.
- Verify actual neighbors and identify pending slides. Propose reuse/replacement or insertion for approval. Do not build missing slides, delete unrelated content, or force a 20-slide total.
- Read `abstract.md`, relevant sections of `slides.md`, and `deck/design-brief.md`; use deck-crew for status, roadmap header, and individual fiches.
- Inspect `03-innersource-registry.html`, `04-the-pace.html`, and `08d-company-overlays.html` for the opening promise and recurring imagery. Inspect `19-heart-of-holding.html` and `22-takeaways.html` for material to reuse rather than creating competing conclusions.
- Read the new metrics and adoption-roadmap slides, or their prompts if they are not built. Do not describe proposed results as observed demo outcomes.
- This brief authorizes planning a new ending despite older fixed-count/no-new-content constraints. After design approval, put the exact copy and script into `slides.md` and the roadmap before building.
- Never hand-edit `presentation.html`. Do not modify the player, source projects, or Q&A/contact slide in this task.

## Narrative objective

Close the question raised near the beginning:

"What if infrastructure could be an InnerSource project too -- not isolated components, but a whole extensible platform?"

Answer it at the organizational level, not with another tool list.

Primary closing line, exact:
"Customize locally. Improve collectively."

Supporting thought for the spoken narrative:
"GitOps governs how the platform changes. InnerSource lets teams improve it together."

The audience should leave remembering that companies can retain their differences while sharing the benefit of improvements.

## Content priorities

The slide must land three ideas, preferably through the scene and voice rather than three paragraphs:
- One versioned foundation can support different company implementations.
- Governed contributions let improvements flow back into that foundation.
- Adoption by another company is where that contribution becomes shared value.

Return explicitly to the opening cost: repeated platform work and repeated mistakes. Frame reduced duplication as the intended benefit, not a measured result unless evidence has been provided.

The previous roadmap slide already gives the first action. Do not add a second roadmap, a new maturity model, another metrics table, or a long checklist here.

Optional final spoken invitation:
"Choose one repeated problem and one partner team. Make the next improvement something both can use."

Keep the invitation spoken if it competes with the closing line. Do not invent a quote attribution: this is the speakers' thesis, not a quotation from InnerSource Commons or another author.

## Creative direction

Create a memorable closing image that resolves the deck's own visual story.

Preferred composition:
- Two recognizable company buildings with different details, not identical clones.
- One shared blueprint/artifact between them.
- A reusable improvement returning from one company, then reaching the other through a shared release and deliberate adoption.
- The primary closing line is dominant, with generous negative space.

Reuse or adapt existing editable artwork through the ARTIST. Preserve the audience's recognition of the buildings and blueprint instead of introducing a handshake, globe, puzzle, rocket, or a new visual metaphor.

The planner may choose the existing `teal quote` vocabulary from `22-takeaways.html` with a restrained illustration, or a spacious scene-led composition. Choose the one that best preserves the closing line and continuity. Do not copy the dense holding architecture onto a quote canvas.

## Choreography and fidelity

Use a single visual resolution, with at most two presenter advances:
0. Establish the shared foundation and two visibly different company implementations.
1. Trace one improvement back through the shared artifact and into a second company's adoption; keep release and adoption distinguishable.
2. Settle on "Customize locally. Improve collectively." Stop the motion and leave a stable closing image.

One coordinated movement may replace states 1-2 if it improves pacing. Do not stage a second demo or require a click for every word. The scene must not imply instant, compulsory upgrades of all consumers.

The animation must finish and remain still while the speaker closes. No endless particles, heartbeat, spinning arrows, or confetti. Essential information cannot depend on hover.

Retain 1280x720, the event's type, tokens, margins, and arrow semantics. The primary line must be readable immediately at presentation scale; all meaningful labels must remain at least 17 effective px.

Do not introduce new products, logos, architectural mechanisms, performance claims, or production claims. Do not equate reconciliation with successful rollout, compliance, or application health.

Print and reduced motion must preserve the final conclusion. The neighboring Q&A slide should feel like a calm handoff, not another reveal.

## Subagent execution

Use the custom role agents and active deck-crew model configuration. Keep this to a one-slide crew.

1. MANAGER: Coordinate reuse/placement, human approval, handoffs, and integration. Do not author the slide or artwork.
2. PLANNER: Produce one fiche with the exact closing line, minimum supporting copy, source mapping to the opening promise, neighbors, a motion score, and a 30-45-second English closing script. Propose the voice. Present concept and ordering for approval before construction.
3. BUILDER: After approval and canonical-content synchronization, implement only the closing fragment. Delegate the adapted closing illustration to the ARTIST with precise labels, geometry, semantic groups, and reveal boundaries.
4. ARTIST: Reuse the deck's editable blueprint/building vocabulary to create one restrained closing SVG. Make local differences and shared improvement visible without adding explanatory paragraphs.
5. REVIEWER: Independently inspect approved content, rendered states, and actual motion. Judge whether the slide resolves the opening question, can be understood in ten seconds, and ends decisively. Reject another technical-summary slide or a visually busy ending.

Use clear ownership and concise reports. Same-slide corrections go to the same builder/artist/reviewer, at most two rounds. Use a fresh planner for closing canonical-source synchronization; the manager updates status.

## Verification and delivery

From the deck root:
- `node deck/tools/render.mjs --slide deck/slides/<fragment>.html --audit-only`
- `node deck/tools/render.mjs --slide deck/slides/<fragment>.html --scale 0.5`
- Inspect the closing transition and final resting state, rapid advance, back, jump, replay, reduced motion, and print.
- `node deck/tools/assemble.mjs --check`
- `node deck/tools/assemble.mjs`
- `node deck/tools/render.mjs --deck --scale 0.5 --contact`

Require fidelity and at least 4/5 in every deck-crew rubric criterion. Report blocked checks rather than claiming unobserved motion quality.

Deliver source/figure paths, preview paths, actual audience-visible position, reviewer verdict, synchronized script/roadmap/status, and any unresolved overlap with the existing takeaways or holding-summary slides.
