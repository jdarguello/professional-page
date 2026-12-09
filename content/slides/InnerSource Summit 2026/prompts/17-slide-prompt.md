Work in `InnerSource Summit 2026/`. Use the `deck-crew` and `presentation-motion` skills and the manager -> planner -> builder -> artist -> reviewer architecture defined under the workspace-root `.claude/agents/`.

Develop ONE slide for proposed audience-visible position 17: "Measure shared value, not repository activity." Plan first and obtain human approval before construction.

## Scope, ordering, and source of truth

- Work in the top-level event folder, not its nested `innersource-summit-2026/` copy. Preserve the first 13 slides.
- Audience-visible 17 is a target in the new continuation, NOT `deck/slides/17-agentic-platform.html`. Do not overwrite an unrelated fragment or force a position by deleting intervening slides.
- Proposed order: 14 decision rights; 15 demo; 16 community operating model; 17 metrics; 18 adoption roadmap; 19 closing takeaway; 20 Q&A. Only the metrics slide is in scope here. Some predecessors may still be proposals.
- Verify the current order and report the actual neighbors. The planner must propose insertion/reuse and any necessary ordering changes for approval; do not build missing slides or truncate the deck.
- Read `abstract.md`, relevant sections of `slides.md`, and `deck/design-brief.md`; use the deck-crew protocol for status, roadmap header, and individual fiches.
- For narrative context, inspect `03-innersource-registry.html`, `04-the-pace.html`, and `08d-company-overlays.html`. Read any implemented decision-rights/demo/community slides, or their approved briefs if they do not yet exist. Do not assume an unbuilt demo has succeeded.
- This brief is new, approved subject matter for planning, not evidence of actual organizational results. After design approval, record exact content and honesty notes in `slides.md` and the roadmap before building.
- Never hand-edit `presentation.html`. Do not build analytics integrations, query employee data, provision infrastructure, or modify the player.

## Narrative objective

The preceding section explains how collaboration could work. This slide answers:

"How would an InnerSource program lead know that the strategy is creating shared value?"

Suggested h2:
"Measure shared value, not repo activity"

Headline indicator:
"Improvements contributed by one company and reused by another."

Single takeaway:
"Measure whether improvements travel, not just whether repositories grow."

Separate successful platform distribution from reciprocal collaboration. Both matter; they are not the same outcome.

## Required content: four strategic questions

Use four short on-screen labels with one concise evidence line each. Keep detailed definitions in the speaker notes.

| Question | Suggested on-screen evidence |
|---|---|
| Is it reused? | Active consumers; improvements adopted across companies. |
| Do consumers contribute? | Contributing teams outside the owning team; teams that return. |
| Can collaboration last? | Meaningful response time; unanswered work and review concentration. |
| Does reuse help delivery? | Time to onboard or deliver a comparable capability versus a baseline. |

Retain the headline indicator as the visual center. Do not turn every metric above into its own chart or number.

## Measurement definitions and caveats for the notes

The planner must make the proposed measurements understandable and feasible:
- Define the observation window and organizational unit consistently. Choose teams or companies for each metric and explain the boundary; repository membership alone does not prove cross-team participation.
- "Active consumer" means confirmed use of a shared capability during the observation window, not a clone, star, download, or stale dependency reference.
- For cross-company reuse, connect a contribution to its release and a different company's adoption evidence. Examples include a consumer version-bump PR plus a deployment/use confirmation. Do not count the producer's own deployment as cross-company reuse or multiply the same improvement by its commit count.
- Track release age or time to adoption so recent improvements are not treated as failures simply because consumers have not had time to upgrade.
- "Contribution" includes useful code, policy, documentation, and review work. Measure those appropriately; not every documentation contribution needs a release or runtime-deployment event.
- "Return" means a team contributes again in a later, defined observation window. Do not present a single burst of activity as sustained participation.
- Response time starts when a contribution or help request is ready for attention and ends at the first meaningful human response, not a bot acknowledgement. Surface unanswered/open work rather than measuring only successful merges. Decision time and review load can be supporting diagnostics.
- Compare delivery time for similar capabilities, from a consistent request/readiness point to usable delivery. Pair a baseline with context and a concrete account of duplicated work avoided; do not claim experimental proof or fabricate hours saved.
- Use project-level review-load distribution and maintainer feedback to detect bottlenecks. Avoid individual rankings, contribution quotas, or employee productivity scores.
- Suggested evidence sources are repository/review history, releases, consumer configuration and operational evidence, and short contributor/maintainer interviews. State that these are proposed inputs, not an already implemented dashboard.

Distinguish leading signals (responsiveness and participation) from lagging outcomes (reuse and delivery benefit) in the spoken narrative. Establish a baseline, watch trends, and use qualitative feedback to interpret them.

Deployment frequency, sync status, health, and compliance remain useful operational signals, but none alone measures InnerSource success. "Synced" does not prove adoption value, health, or compliance.

This is the talk's proposed scorecard, not a named industry standard. Do not invent benchmark percentages, targets, adoption counts, financial returns, or a production success story. Verify any external framework attribution before using it.

## Creative direction and choreography

Use the existing neighborhood/blueprint metaphor as an evidence scene: an improvement originates with company B, returns to the shared blueprint, and is then adopted by company A. Put the four strategic questions around that specific story, not around a wall of synthetic gauges.

Use one clear shared artifact and two recognizable consumers. Labels such as "contribution," "release," and "adoption evidence" may identify what would be observed. They must not masquerade as measured results.

Avoid a generic KPI dashboard, animated counters, fabricated charts, corporate leaderboards, or tiny footnote formulas. A small four-row table is acceptable only if it supports rather than replaces the main cross-company relationship.

Suggested states, with no more than three presenter advances:
0. Establish the question and the two companies around the shared artifact.
1. Trace a contribution through a shared release into another company's use; reveal the headline indicator.
2. Reveal the participation and responsiveness questions around the contribution path.
3. Reveal delivery benefit and the sustainable-maintenance warning; leave all four questions readable.

Dominant mechanism: trace one improvement, then reveal the evidence attached to its journey. Keep release and adoption separate; a merge must not instantly produce a consumer-success marker.

Retain 1280x720, current tokens, typography, margins, and arrow semantics. Essential text must be at least 17 effective px. Print and reduced motion must retain the whole argument.

## Subagent execution

Use the custom role agents and active deck-crew model configuration. This is one slide, not a whole-deck workflow.

1. MANAGER: Coordinate scope, placement, human approval, and integration. Do not author the slide or illustration.
2. PLANNER: Produce one fiche with exact on-screen copy, operational definitions in notes, source mapping, neighbors, a motion score, and a 90-120-second English script. Propose the voice. Identify which statements are recommendations rather than measured findings. Present the concept and ordering for approval before construction.
3. BUILDER: After approval and canonical-content synchronization, implement the single fragment. Delegate its evidence scene to the ARTIST with exact labels, groups, connector meanings, and reveal boundaries; keep definitions in notes rather than shrinking text.
4. ARTIST: Produce an editable SVG that makes cross-company contribution and adoption visually distinct. Do not invent numbers, dashboards, proof stamps, or causal claims.
5. REVIEWER: Independently review sources, all meaningful rendered states, and actual motion. Check that the slide measures InnerSource strategy rather than deployment activity; reject vanity metrics, ambiguous denominators, invented results, and unsupported claims of causality.

Use bounded handoffs and clear file ownership. Reuse the same agents for same-slide corrections, at most two rounds. Use a fresh planner for closing source synchronization; the manager updates status.

## Verification and delivery

From the deck root:
- `node deck/tools/render.mjs --slide deck/slides/<fragment>.html --audit-only`
- `node deck/tools/render.mjs --slide deck/slides/<fragment>.html --scale 0.5`
- Inspect meaningful motion frames, rapid advance, back, jump, replay, reduced motion, and print.
- `node deck/tools/assemble.mjs --check`
- `node deck/tools/assemble.mjs`
- `node deck/tools/render.mjs --deck --scale 0.5 --contact`

Require fidelity and at least 4/5 for every deck-crew rubric criterion. Report blocked checks explicitly. Deliver source/figure paths, previews, actual slide position, reviewer verdict, synchronized content/status, and remaining limitations.

Suggested final spoken bridge:
"We do not need every company on the platform to start learning. We need one capability, two teams, and one complete contribution-and-reuse cycle."
