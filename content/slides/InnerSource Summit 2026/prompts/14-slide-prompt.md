Work in `InnerSource Summit 2026/`. Use the `deck-crew` and `presentation-motion` skills and the manager -> planner -> builder -> artist -> reviewer architecture defined under the workspace-root `.claude/agents/`.

Develop ONE slide for audience-visible position 14: "Shared foundations, explicit decision rights." Plan first and obtain human approval before construction.

## Scope, ordering, and source of truth

- Work in the top-level `InnerSource Summit 2026/`, not its nested `innersource-summit-2026/` copy.
- Preserve the first 13 slides. Slide 13 is "Share the platform, keep your differences," currently `deck/slides/08d-company-overlays.html`.
- Audience-visible numbers are NOT fragment prefixes. Do not overwrite `14-codeowners.html` because this prompt says slide 14.
- Verify the current assembly order. Propose an insertion filename and show the intended position, actual neighbors, and resulting shifts before editing slide sources.
- The proposed continuation is: 14 decision rights; 15 demo; 16 community operating model; 17 metrics; 18 adoption roadmap; 19 closing takeaway; 20 Q&A. This prompt covers ONLY 14. The remaining positions are narrative targets, not permission to truncate the existing deck or build missing slides.
- Read `abstract.md`, the relevant sections of `slides.md`, and `deck/design-brief.md`. Use the deck-crew protocol for `deck/status.md`, roadmap header, and individual fiches.
- Inspect the existing contribution, CODEOWNERS, and guardrails material in `13-contribution-flow.html`, `14-codeowners.html`, and `15-guardrails.html`. Reuse its ideas; report overlap and propose any consolidation for approval rather than silently deleting slides.
- This brief authorizes planning new content despite older fixed-count/no-new-content instructions. The planner must put approved content into `slides.md` and its roadmap fiche before the builder implements it.
- Never hand-edit assembled `presentation.html`. Do not provision infrastructure, implement the demo, modify source projects, or redesign the player.

## Narrative objective

Slide 13 establishes the shared blueprint and company-owned overlays. The audience's next question is not how to write more YAML:

"Who may change what, and how do we keep local autonomy without losing shared governance?"

Suggested h2:
"Shared foundations, explicit decision rights"

Single takeaway:
"Decide locally within the contract; improve the contract together."

Keep this an InnerSource operating agreement, not a Kubernetes permissions lecture or a new approval committee.

## Required content

Distinguish three change paths with one concrete example each:

| Change | Decision rights | Example |
|---|---|---|
| Company configuration | Company maintainers own their overlay and approve changes within the shared contract. | A hostname or gateway capacity setting. |
| Reusable platform capability | A consuming team proposes the improvement; the relevant platform Trusted Committers review it for shared use and maintainability. | Gateway autoscaling becomes an optional shared capability. |
| Mandatory control | Designated control owners review changes to the versioned policy; a local overlay cannot unilaterally waive it. | A required security policy, such as encryption in transit. |

The table is a content contract, not a prescribed on-screen layout.

Make these relationships clear:
- Ownership names who is accountable; a pull request makes the proposed change and its reasoning visible.
- Required reviews and policy checks govern the merge. They replace unnecessary routine approval-board handoffs, not accountable decision-making.
- Reusable improvements return upstream rather than becoming permanent company-only copies.
- Publishing an optional platform release does not upgrade pinned consumers automatically. Mandatory policy rollout may follow a separately governed process.
- Exceptions, when necessary, are explicit, approved, auditable, and time-bounded. Keep this in the notes unless the composition can support it without a fourth branch.

## Technical and honesty boundaries

- `CODEOWNERS` identifies owners and routes reviews; the file alone does not enforce approval. Required code-owner reviews need the corresponding branch protection/ruleset configuration.
- Kustomize composes configuration; it does not enforce an unchangeable base. Mandatory controls require protected policy sources, appropriate authorization, and enforcement/checks against the resulting configuration.
- A local setting can still violate a rule. Illustrate policy enforcement, not an assumption that all overlays are safe.
- Do not imply that GitOps removes regulatory approvals, makes every proposed change acceptable, or guarantees deployment success.
- If showing a security policy example, label its mechanism correctly. Do not imply GitOps or a review rule itself encrypts network traffic.
- Team names, versions, and examples are illustrative. Say "the model" or "the proposed agreement," never "we run this."
- Use Argo CD only if a controller is necessary. Do not introduce another engine or reopen the agentic architecture.

## Creative direction and choreography

Continue slide 13's architectural drawing table. Keep one recognizable blueprint and company tracing sheet as anchors, then direct three change requests to their accountable owners.

The scene should answer "where does this change go?" before the audience reads the notes. Prefer annotated drawing marks and review paths over a generic three-card grid, a RACI matrix, or another cluster diagram.

Use the deck's solid pinned-consumption arrows and dashed upstream-PR arrows only with their established meanings. A decision-routing connector is not automatically a contribution arrow; label it clearly.

Suggested states, with no more than three presenter advances:
0. Establish the shared blueprint, local sheet, and the ownership question.
1. Follow a company-specific change to its local review path.
2. Follow a reusable improvement upstream through Trusted Committer review.
3. Reveal the mandatory-control boundary and the takeaway; all three paths remain readable.

Dominant mechanism: route and emphasize one decision path at a time while retaining the full context. Do not animate every label independently or leave loops running.

Retain 1280x720, current typography, tokens, margins, and real assets. Meaning-bearing labels must be at least 17 effective px. The final state must work in print and reduced motion; essential content must not depend on hover.

## Subagent execution

Use the custom role agents and active deck-crew model configuration. Keep this a bounded one-slide crew, not a whole-deck workflow.

1. MANAGER: Read minimal deck context, coordinate the ordering decision, assign roles, and integrate. Do not author the fragment or illustration.
2. PLANNER: Read the relevant source sections and references. Produce one fiche with exact copy, decision rights, source mapping, neighbors, a state-by-state motion score, and a 60-90-second English script. Propose the voice rather than inventing a confirmed speaker assignment. Present the concept and placement for human approval; then finish the planning phase.
3. BUILDER: After approval and canonical-content synchronization, implement only the approved fragment using scoped styles and the existing player. Give the ARTIST a bounded figure brief with literal labels, geometry, semantic groups, connector meanings, and reveal boundaries.
4. ARTIST: Draw one editable SVG scene in the established blueprint/building vocabulary. Do not invent new policy claims or shorten approved labels without agreement.
5. REVIEWER: Independently inspect the fiche, source fragment, rendered states, and actual motion. Check decision-right clarity, technical accuracy, readable ownership labels, and continuity with slide 13. Return the deck-crew rubric and actionable feedback; do not edit files.

Keep file ownership explicit. Send same-slide corrections to the same builder/artist/reviewer, with at most two correction rounds. Use a fresh planner for the closing synchronization of `slides.md` and the roadmap; the manager maintains status.

## Verification and delivery

From the deck root, using the approved fragment path:
- `node deck/tools/render.mjs --slide deck/slides/<fragment>.html --audit-only`
- `node deck/tools/render.mjs --slide deck/slides/<fragment>.html --scale 0.5`
- Inspect meaningful intermediate motion frames, rapid advance, back, jump, replay, reduced motion, and print.
- `node deck/tools/assemble.mjs --check`
- `node deck/tools/assemble.mjs`
- `node deck/tools/render.mjs --deck --scale 0.5 --contact`

Require fidelity to the approved content and at least 4/5 in clarity, structural fit, fidelity, craft, and motion. Report missing browser or other blocked checks honestly; do not claim visual approval from source inspection alone.

Deliver fragment/figure paths, preview paths, actual audience-visible position, reviewer verdict, canonical-source updates, and unresolved overlap or limitations.

Suggested final spoken bridge:
"Now let's test that agreement: two companies, one platform, and one improvement they can share."
