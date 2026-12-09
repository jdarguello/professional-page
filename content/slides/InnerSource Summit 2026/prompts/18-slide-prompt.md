Work in `InnerSource Summit 2026/`. Use the `deck-crew` and `presentation-motion` skills and the manager -> planner -> builder -> artist -> reviewer architecture defined under the workspace-root `.claude/agents/`.

Develop ONE slide for proposed audience-visible position 18: "Start with one capability and two teams." Plan first and obtain human approval before construction.

## Scope, ordering, and source of truth

- Work in the top-level event folder, not its nested `innersource-summit-2026/` copy. Preserve the first 13 slides.
- Audience-visible 18 is a target, NOT `deck/slides/18-agentic-marketplace.html`. Never overwrite a fragment based on a matching number.
- Proposed order: 14 decision rights; 15 demo; 16 community operating model; 17 metrics; 18 adoption roadmap; 19 closing takeaway; 20 Q&A. This prompt covers only the adoption roadmap.
- Verify the actual assembly order and any still-missing predecessors. Propose insertion or reuse and its ordering effects for approval. Do not build missing slides, silently remove later content, or force the deck to contain exactly 20 slides.
- Read `abstract.md`, relevant `slides.md` sections, `deck/design-brief.md`, and the status/roadmap context through deck-crew.
- Inspect `20-roadmap.html` and `21-pitfalls.html` as existing material, plus `08d-company-overlays.html`. Read the new metrics slide or `prompts/17-slide-prompt.md` if it is not built.
- The existing five-stage roadmap is prior art, not a reason to add a second competing roadmap. Prefer reworking its role when approved; identify the old-to-new mapping and any lost CFP commitments.
- This brief authorizes planning a revised roadmap despite older fixed-count/no-new-content constraints. After human approval, synchronize the approved copy and script into `slides.md` and its fiche before construction.
- Never edit `presentation.html` by hand. Do not implement a pilot, provision infrastructure, change source projects, or redesign the player.

## Narrative objective

The audience now understands the model and what to measure. Give program leads a first move that is smaller than "standardize the whole holding."

Suggested h2:
"Start with one capability and two teams"

Single takeaway:
"Scale a working contribution-and-reuse cycle, not just a repository."

This is a practical rollout proposal, not a universal maturity model or a claim that every company must follow a fixed timeline.

## Required content: five evidence-gated stages

| Stage | Action | Evidence before expanding |
|---|---|---|
| 1. Choose | Select one repeated need and two willing teams, ideally from different companies. | A shared problem, accountable owners, protected maintainer time, and a delivery baseline. |
| 2. Publish | Extract the smallest useful shared capability with an example, version, contribution guide, and review/policy contract. | The second team can discover it and understand how to consume it and propose a change. |
| 3. Adapt | Let each team configure its own implementation within that contract. | Both can use the capability with their local differences intact and the required controls checked. |
| 4. Contribute back | A consuming team proposes a reusable improvement; Trusted Committers review it, release it, and another team adopts it. | One complete cross-team improvement-and-reuse cycle, with feedback. |
| 5. Expand | Use the scorecard and team feedback to decide whether to add another consumer or capability. | Demonstrated value and enough maintenance/review capacity to support the next increment. |

The table specifies content, not the required visual layout. On screen, use a short stage name, action, and a compact evidence cue; keep detailed exit criteria in the notes.

The underlying learning cycle is:
"discover -> customize -> contribute -> review -> release -> adopt -> feedback"

Do not draw this as a second seven-step diagram competing with the five-stage roadmap. Explain it within stage 4 and the spoken narrative.

## Operating-model and honesty boundaries

- Start from a real repeated need; do not require rebuilding every existing platform or migrating every company at once.
- Treat onboarding and contribution documentation as part of the shared product. Name accountable maintainers and plan their capacity; volunteer heroics are not the scaling model.
- Review rights, required checks, and control ownership must be configured before relying on the contract. A CODEOWNERS file alone is not enforcement.
- A consumer is not obliged to contribute immediately to justify using the platform. Demonstrate an accessible contribution path without imposing quotas.
- A shared release and a consumer adoption are separate events. Consumers explicitly upgrade their pinned optional capabilities; mandatory control rollout follows its own agreed policy.
- Teams may revisit earlier stages. An overloaded review queue or lack of demonstrated value is a reason to pause and improve the model, not automatically add more users.
- Five stages are this talk's proposed roadmap, not an accredited maturity framework. No invented dates, guaranteed savings, mandatory 30/60/90-day plan, or claim that the pilot already exists.
- Carry forward the accepted abstract's mechanisms: pull requests, Trusted Committers, policy-as-code, and reconciliation. The roadmap turns them into operating practice rather than replacing them with generic change management.

## Creative direction and choreography

Continue the architectural neighborhood: start with one usable shared component and two buildings, then show a reviewed improvement returning to the blueprint and reaching the second building. Expansion should remain visually conditional until the learning cycle is complete.

Prefer a readable five-stop path with an illustrated pilot and a return connection, not five dense cards, five new buildings full of logos, or a staircase implying organizational superiority.

The metaphor must distinguish implementation from learning:
- Stages 1-3 make a capability usable.
- Stage 4 proves reciprocal collaboration.
- Stage 5 is a decision based on evidence and support capacity.

Suggested states, with no more than three presenter advances:
0. Establish the bounded pilot: one capability, two teams.
1. Reveal stages 1-3 as a coordinated progression from shared need to local use.
2. Trace stage 4's contribution, review, release, and separate adoption; emphasize the completed learning cycle.
3. Reveal stage 5 as a conditional expansion and the takeaway.

Dominant mechanism: progress along an evidence-gated path, with one meaningful return loop. Avoid a looping conveyor belt or automatic growth animation.

Use 1280x720, current tokens, type, margins, and canonical arrow meanings. Essential labels must be at least 17 effective px; do not shrink five exit-criteria paragraphs onto the slide. The final state must be complete in print and reduced motion.

## Subagent execution

Use the custom role agents and active deck-crew model configuration. Keep the crew bounded to one roadmap slide.

1. MANAGER: Coordinate reuse/insertion, review the plan, obtain human approval, and integrate. Do not write the fragment or figure.
2. PLANNER: Produce one fiche with exact short copy, full exit criteria in notes, source mapping, old-to-new roadmap mapping, neighbors, a motion score, and a 90-120-second English script. Propose the voice. Present the concept and ordering changes before construction.
3. BUILDER: After approval and canonical-content synchronization, implement only the approved fragment. Delegate the pilot/path illustration to the ARTIST with literal labels, geometry, groups, and reveal boundaries.
4. ARTIST: Create one editable SVG that distinguishes a local pilot, the contribution-return path, and conditional expansion. Keep stage labels readable; do not invent maturity rankings or progress percentages.
5. REVIEWER: Independently inspect the approved content, rendered states, and actual motion. Check that an InnerSource lead can name the first action, the evidence required to expand, and who sustains the work. Reject a roadmap that is only a tooling installation sequence.

Use bounded role handoffs and file ownership. Same-slide feedback goes to the same agents, with at most two correction rounds. A fresh closing planner synchronizes canonical sources; the manager maintains status.

## Verification and delivery

From the deck root:
- `node deck/tools/render.mjs --slide deck/slides/<fragment>.html --audit-only`
- `node deck/tools/render.mjs --slide deck/slides/<fragment>.html --scale 0.5`
- Inspect meaningful motion frames, rapid advance, back, jump, replay, reduced motion, and print.
- `node deck/tools/assemble.mjs --check`
- `node deck/tools/assemble.mjs`
- `node deck/tools/render.mjs --deck --scale 0.5 --contact`

Require fidelity and at least 4/5 in every deck-crew criterion. Report blocked checks honestly. Deliver source/figure paths, previews, actual position, reviewer verdict, canonical updates, and any unresolved duplication with the existing roadmap/pitfalls slides.

Suggested final spoken bridge:
"The goal is not identical companies. It is companies that can improve the same foundation together."
