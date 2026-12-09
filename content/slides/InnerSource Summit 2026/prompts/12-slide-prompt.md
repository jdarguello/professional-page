Work in `InnerSource Summit 2026/`. Use the `deck-crew` and `presentation-motion` skills and the manager → planner → builder → artist → reviewer architecture defined under `.claude/agents/`.

Create ONE new slide immediately after the agentic marketplace: audience-visible slide 12. Preserve the creativity, visual storytelling, and interaction quality of the preceding slides.

## Scope and source of truth

- Work in the top-level `InnerSource Summit 2026/`, not its nested `innersource-summit-2026/` copy.
- Inspect the current presentation’s first 11 slides, their source fragments, and relevant speaker notes.
- Read `deck/design-brief.md`, relevant sections of `slides.md`, and the existing roadmap/status through the deck-crew protocol.
- “Slide 12” means presentation order, NOT the existing fragment `12-internal-repo.html`. The preceding slide currently comes from `08c-agentic-control-plane.html`. Verify ordering and choose a compatible insertion filename, such as `08d-company-overlays.html`.
- This request authorizes one addition despite older fixed-count/no-new-slides instructions. Preserve other slides; report later content overlap rather than deleting or rewriting it.
- Never hand-edit assembled `presentation.html`. Edit canonical sources, then assemble.
- Do not build a demo, provision infrastructure, change source projects, or redesign the player.

## Narrative objective

The first 11 slides establish:
shared artifacts → shared platforms → holding-wide governance → an agentic marketplace.

The next question is:
“How can companies share a platform without becoming identical?”

Suggested title:
"Shared platform with custom config - the GitOps way”

Single takeaway:
“Customize locally; contribute reusable improvements upstream.”

Introduce Kustomize in plain English: it combines shared Kubernetes configuration with a company’s specific changes. Keep the InnerSource collaboration model in the foreground; tooling explains how it works.

## Creative direction

Build an illustrated scene, not a generic architecture diagram, comparison table, or row of cards.

Study these references in context:
- `03-innersource-registry.html`: publish, consume pinned, contribute back.
- `05a-penthouse.html`: infrastructure as an inhabited building.
- `08a-hub-and-spoke.html` and `08a1-inside-an-app.html`: the shared foundation and application-level zoom.
- `08c-agentic-control-plane.html`: the marketplace, basket, approval receipt, and selective previews.

Preferred metaphor: ONE shared architectural blueprint, with TWO company-specific transparent tracing sheets placed over it, producing two recognizably related but differently configured buildings.

Make the metaphor technically legible:
- Shared blueprint = versioned InnerSource platform base.
- Tracing sheet = company-owned Kustomize overlay.
- Differences = selected configuration changes, not copied and independently maintained platforms.
- Finished buildings = company-specific desired configurations reconciled into their environments.
- Dashed return path = a reusable improvement proposed upstream by pull request.

The artist may refine this metaphor, but must preserve its meaning and the deck’s visual grammar. Do not invent an unrelated visual universe.

Retain 1280×720, existing typography, theme tokens, margins, real logos, and arrow semantics. Yellow identifies the shared artifact; green denotes accepted outcomes; red is reserved for problems. Essential labels must remain readable in compressed video.

## Content and technical boundaries

Show:
- One shared, pinned platform release.
- Company A and company B referencing that same release.
- Two or three understandable differences: domains, capacity, telemetry destinations, or approved agent/model configuration.
- Argo CD reconciling each company’s resulting desired state.
- A contribution returning upstream through Trusted Committer review.

Distinguish shared platform ownership from company configuration ownership. Mandatory controls are enforced separately by policy checks and access controls; an inherited Kustomize base cannot prevent an overlay from changing it.

Keep responsibilities correct:
- Helm packages components.
- Kustomize composes/customizes Kubernetes manifests.
- Argo CD reconciles desired state.
- Policy engines and authorization enforce constraints.

Use Argo CD only, consistent with the current neighboring slides. Do not introduce Flux or re-explain the agentic stack.

Include at most one small, readable configuration excerpt if it strengthens the scene. Use valid Kustomize syntax and a matching patch target; do not invent fields or imply it directly patches Terraform infrastructure. Clearly label illustrative names and versions in speaker notes.

Do not imply:
- A merged PR guarantees a successful deployment.
- “Synced” proves compliance or application health.
- Publishing a new shared release automatically upgrades pinned consumers.
- Secrets belong in plaintext Git.
- This illustrative holding model is already deployed in production.

If using EnterpriseClaw-specific resources or capabilities, consult its skill and authoritative sources first.

## Choreography

Use one dominant mechanism: layering reveals controlled variation.

Suggested progression:
0. Establish the shared blueprint and version.
1. Apply company-specific overlays; only the changed settings receive emphasis.
2. Follow each composed configuration through Argo CD to its company environment. Keep the common foundation visibly recognizable.
3. Trace a reusable improvement upstream as a PR; reveal the takeaway.

Use no more than four presenter advances. Movement must explain relationships, not decorate them. Avoid competing focal points, perpetual motion, and introducing every tiny object with a separate click.

An optional company preview may expose the relevant patch using existing hover/keyboard mechanisms. It must not hide essential information or require player changes.

The final state must work independently in reduced motion and print.

## Subagent execution

Use only the agents needed for this one slide; do not launch a whole-deck workflow.

1. MANAGER
   Coordinate scope, source ordering, handoffs, and integration. Do not author the slide or figure.

2. PLANNER
   Produce one slide fiche: exact copy, narrative relationship, ownership boundaries, reveal sequence, neighbors, and a 60–90-second English speaker script with honesty notes.
   Present the proposed concept and insertion point for human approval BEFORE construction. Do not treat this prompt as approval of the detailed design.

3. BUILDER
   After approval, implement only the new fragment using the existing shell and scoped styles. Delegate the main illustration to the ARTIST with exact labels, geometry, semantic groups, connectors, and reveal boundaries.

4. ARTIST
   Create an editable SVG scene within the existing visual contract. Prioritize recognizable shared structure and selective customization over decorative detail. Return the figure path and a concise report.

5. REVIEWER
   Independently inspect the rendered states and actual motion. Review technical fidelity, ten-second comprehension, visual continuity, readability, and choreography. Reject a technically correct but visually generic result.

Use the configured role models. Keep file ownership clear and handoffs bounded. Send revision feedback to the same builder/artist/reviewer, with at most two correction rounds.

## Verification and delivery

Use existing tools from the deck root:
- `node deck/tools/render.mjs --slide deck/slides/<new-fragment>.html --audit-only`
- Render every reveal state and relevant motion frames.
- Inspect navigation, rapid advance, back, replay, reduced motion, and print.
- Assemble through `node deck/tools/assemble.mjs`.
- Check the integrated deck and contact sheet for ordering and continuity.

The reviewer must score clarity, structural fit, fidelity, craft, and motion at least 4/5 each before approval. Report blocked checks honestly.

Synchronize the new slide’s canonical script, roadmap entry, and status. Preserve unrelated content.

Deliver the fragment/figure paths, rendered preview paths, audience-visible position, reviewer verdict, and any remaining limitations.

End the speaker notes with an optional demo bridge, not another slide:
“Now let’s change one company’s configuration without rebuilding the platform.”