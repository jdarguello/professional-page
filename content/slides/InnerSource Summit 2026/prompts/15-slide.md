Work in `InnerSource Summit 2026/`. Use the `deck-crew` and `presentation-motion` skills and the existing manager → planner → builder → artist → reviewer roles.

Redesign ONE slide: audience-visible slide 15. Replace its neighborhood illustration with a Grafana-style strategy-review experience.

Plan first. The dashboard direction below is approved in principle; present the concrete composition, metric definitions, illustrative dataset and choreography for approval before construction.

## 1. Scope and source of truth

- Work in the top-level event folder, NOT its nested `innersource-summit-2026/` copy.
- Replace `deck/slides/08f-shared-value.html` in place.
- Audience-visible slide 15 is NOT `15-guardrails.html`. Do not overwrite that fragment.
- Verify assembly order. Expected neighbors:
  - 14: `08e-decision-rights.html` — the companies’ management table.
  - 15: `08f-shared-value.html` — this redesign.
  - 16: `09-platform-concept.html` — what the platform contains.
- Preserve slide count, order and all other visual slides. Do not build missing demo, community or roadmap slides.
- Read `abstract.md`, the relevant sections of `slides.md`, `deck/design-brief.md`, and the 08f fiche using `node deck/tools/ficha.mjs 08f --vecinas`.
- Inspect the current 08e and 08f fragments and slide 13’s `08d-company-overlays.html` for continuity.
- This brief supersedes the neighborhood direction and prohibition on illustrative charts in `prompts/17-slide-prompt.md`. Its measurement definitions and honesty boundaries still apply.
- Never hand-edit assembled `presentation.html`, modify the player, provision Grafana, collect employee data or publish changes.

## 2. Narrative objective

Slide 14 establishes who decides, who contributes, who reviews and who takes responsibility.

Slide 15 must answer:
“What evidence tells those people whether their strategy is working—and what should they do next?”

Suggested h2:
“Is our InnerSource strategy working?”

Keep the kicker:
“Part 4 · The platform as a framework”

Single takeaway:
“Measure shared value, then act on the bottleneck.”

The previous version explained how reuse happens. This version must let the audience READ evidence, UNDERSTAND its collection and MAKE a management decision.

No neighborhood, buildings, moving crates or architectural drawing table.

## 3. Visual experience

Create a recognizable Grafana-style strategy dashboard, not four generic presentation cards with a Grafana logo attached.

- Preserve the Summit’s 1280×720 frame, typography, margins and identity.
- Use a contained dashboard surface with restrained chrome, a reporting-period label and company/capability scope.
- A darker dashboard interior is acceptable within the existing slide frame; do not redesign the whole deck.
- Use editable HTML/SVG, not a flattened screenshot or embedded external service.
- Keep four large, readable panels. Each has one primary measure, a meaningful visualization and at most one supporting diagnostic.
- Use trends, comparison bars or an adoption matrix where appropriate. Avoid decorative gauges, animated counters, tiny legends and dense product chrome.
- Show units, observation periods and baseline references.
- Keep essential labels at least 17 effective px at the slide’s native size.
- Display “Proposed dashboard · Illustrative data” persistently.
- Filters must either work locally or clearly read as displayed scope—not misleading live controls.

## 4. Four management questions

Panel 1 — Is shared work being reused?
Primary signal: improvements contributed by one company and confirmed in use by another.
Supporting diagnostic: time to adoption.
Evidence: contribution PR → release → consumer version pin + deployment/use confirmation.
Do not count the producer’s own deployment as cross-company reuse.

Panel 2 — Are consumers contributing back?
Primary signal: contributing consumer teams / active consumer teams, excluding the platform-owning team.
Supporting diagnostic: teams returning across reporting periods.
Evidence: useful code, policy, documentation and review contributions, mapped to teams.
Show the denominator; repository membership is not participation.

Panel 3 — Is collaboration sustainable?
Primary signal: time to first meaningful human response.
Supporting diagnostic: unanswered/open work and its age.
Evidence: PR/issue events; project-level review distribution can explain concentration.
Exclude bot acknowledgements. Do not hide unanswered work by showing only completed contributions.

Panel 4 — Is reuse improving delivery?
Primary signal: time to deliver a comparable capability against a stated baseline.
Evidence: a consistent request/readiness timestamp through usable delivery, with team feedback.
Retain a quality/reliability guardrail in the interpretation.
Do not label correlation as proven causation or fabricate financial savings.

The planner should choose the simplest chart for each question, not turn every supporting diagnostic into another graph.

## 5. Explain HOW measurement works

Include a compact, readable collection strip:

Git-host events + release/configuration records + operational evidence
→ scheduled aggregation
→ reporting database
→ Grafana

Present this as a proposed implementation, not infrastructure already running.

The notes must explain that aggregation correlates capability identifiers, team/company identities, release versions and timestamps. Grafana visualizes the resulting reporting model; it does not automatically infer adoption or shared value.

Use a deliberate drill-down on “gateway autoscaling” to expose concrete evidence records:
- Company B’s contribution.
- The shared release containing it.
- Another company’s pinned configuration with the capability enabled.
- Confirmation that the capability is actually in use.

Preserve continuity with slide 14: company A was off in that snapshot. If A becomes the adopter here, explicitly show a later reporting window.

A merge is not adoption. A version pin alone is not active use. “Synced” alone is not value, health or compliance.

## 6. Data and interpretation

Use a small, coherent synthetic dataset for the demonstration. The planner must document it; displayed values, charts and calculations must agree.

- Clearly label all example data on screen and in the notes.
- Do not imply organizational results, an implemented dashboard, industry benchmarks or universal targets.
- Assess optional capabilities against relevant/eligible consumers, not mandatory adoption by every company.
- Account for release age when interpreting adoption.
- Compare like-for-like delivery scopes and periods.
- Separate leading signals—participation and responsiveness—from lagging outcomes—reuse and delivery benefit.
- Do not create employee rankings, productivity scores or contribution quotas.
- Missing evidence must not appear as zero or a green result.

Use a mixed illustrative scenario:
Cross-company reuse is increasing, but unanswered contributions are accumulating.

The management response should be explicit:
“Broaden Trusted Committer review coverage before accelerating onboarding.”

Do not give the entire strategy an unsupported all-green success badge.

## 7. Choreography: no more than three advances

State 0 — Establish the review.
Show the question, dashboard, reporting scope and illustrative-data label. The composition must immediately read as a strategy dashboard.

Advance 1 — Read the evidence.
Reveal the four measures and their comparisons as one coordinated dashboard state. Emphasize useful reuse rather than repository activity. No counting-up animations or perpetual movement.

Advance 2 — Inspect the measurement.
Expand the reuse panel into a readable evidence drawer showing the autoscaling contribution → release → consumer configuration → confirmed-use records.
Keep enough dashboard context visible.
Connect this evidence to the collection strip.

Advance 3 — Make the decision.
Close the drawer and restore the complete dashboard.
Focus attention on growing unanswered work and reveal the management response.
Leave all four questions readable, with a concise evidence summary and collection strip.

Essential content must not depend on hover. Optional hover may expose definitions, but the presenter’s normal advance sequence must tell the complete story.

Reuse existing navigation, replay, cancellation and reduced-motion behavior. Rapid advance, back and jumps must settle into correct states rather than queue animations.

Print must retain the whole argument: measures, measurement method, illustrative-data warning and management decision.

## 8. Script and adjacent continuity

Write a 90–110-second English script, replacing the old crate/neighborhood narration.

Explain:
- What strategic success would look like.
- How one measure is assembled from evidence.
- Why mixed signals require a management response.

Retain the current proposed speaker unless the speakers confirm a change.

The only permitted adjacent edit is slide 14’s closing spoken bridge:
“That is the agreement between people. How would we know it is working?”

Do not change slide 14’s visuals. Bridge from the new slide into the actual slide 16 without reordering the deck.

## 9. Bounded execution

Use the existing custom roles and current model configuration. This is a one-slide crew, not a whole-deck workflow.

- MANAGER: coordinate scope, approval, integration and status.
- PLANNER: define exact copy, metric semantics, synthetic data, layout, motion score and script; synchronize approved content into `slides.md` and the 08f fiche.
- BUILDER: replace only the approved fragment using scoped styles and the existing player.
- ARTIST: create any required editable dashboard/chart SVG assets from the approved data and literal labels; invent no metrics or results.
- REVIEWER: inspect source, rendered states, actual motion, readability, numerical consistency, technical accuracy and whether the final state supports a decision.

Keep ownership explicit and use the same agents for same-slide corrections, with at most two correction rounds. Follow the deck-crew closing synchronization and status protocol.

## 10. Verification and delivery

From the event root:

```bash
node deck/tools/render.mjs --slide deck/slides/08f-shared-value.html --audit-only
node deck/tools/render.mjs --slide deck/slides/08f-shared-value.html --scale 0.5
node deck/tools/assemble.mjs --check
node deck/tools/assemble.mjs
node deck/tools/render.mjs --deck --scale 0.5 --contact
```

Inspect meaningful intermediate states, evidence-drawer readability, rapid advance, back, direct jump, replay, reduced motion and print.

Require reviewer fidelity conformity and at least 4/5 in clarity, structural fit, fidelity, craft and motion. Report blocked checks honestly.

Deliver:
- Updated fragment and figure paths.
- Rendered preview paths.
- Confirmation that this remains audience-visible slide 15.
- Reviewer verdict.
- Canonical-source/status updates.
- Any remaining limitations.

Success criterion:
Within ten seconds, the audience recognizes what is being measured. By the end, they understand where the evidence comes from and which management decision it informs.
