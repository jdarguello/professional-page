Work in `InnerSource Summit 2026/`. Use the `deck-crew` and `presentation-motion` skills and the manager -> planner -> builder -> artist -> reviewer architecture defined under the workspace-root `.claude/agents/`.

Develop ONE final "Thank you / Q&A" slide for proposed audience-visible position 20. Plan first and obtain human approval before construction.

## Scope, ordering, and source of truth

- Work in the top-level event folder, not its nested `innersource-summit-2026/` copy. Preserve the first 13 slides.
- Audience-visible 20 is a narrative target, NOT `deck/slides/20-roadmap.html`. The existing Q&A fragment is `deck/slides/23-closing.html`; inspect it first and prefer updating/reusing it rather than adding a duplicate ending.
- Proposed continuation: 14 decision rights; 15 demo; 16 community operating model; 17 metrics; 18 adoption roadmap; 19 closing takeaway; 20 Q&A. Only Q&A is in scope here.
- Verify current order and actual neighbors. Propose how the existing closing fragment reaches the intended final position; do not delete intervening slides, build missing slides, or truncate the deck to force the number 20.
- Read `abstract.md`, the title/speaker/closing sections of `slides.md`, `deck/design-brief.md`, and status/roadmap context through deck-crew. Inspect `01-title.html`, `02-who-we-are.html`, and `23-closing.html`.
- Read the approved new takeaway slide, or `prompts/19-slide-prompt.md` if it is pending. Q&A must follow that conclusion without restating the whole argument.
- This brief authorizes planning an updated ending despite older fixed-count instructions. Synchronize approved copy into `slides.md` and the roadmap before building.
- Never hand-edit `presentation.html`. Do not publish slides or repositories, upload assets, modify external profiles, or redesign the player.

## Narrative objective

End the presentation clearly and leave a calm, useful screen while questions are discussed.

Primary copy:
"Thank you"

Secondary copy:
"Questions & discussion"

Retain the accepted talk title:
"GitOps in InnerSource: A Roadmap for Enterprise Infrastructure Governance"

Keep the two speakers visible:
- Oscar Lobaton
- Juan David Arguello Plata

Use only confirmed roles, affiliations, and contact information. Match verified speaker details already present in the canonical sources; do not guess missing details.

## Contact and resource integrity

The current closing fragment contains placeholders. Resolve them carefully:
- Oscar's role/company and social handles may still be missing. Juan David's GitHub handle may also be missing, and existing contact details may carry verification warnings.
- Do not fabricate affiliations, usernames, public repository URLs, or a recording link.
- Ask for missing details during the planning checkpoint when they materially affect the layout. If they remain unavailable, omit optional contact fields rather than rendering fake finished information. Record omissions in the delivery report.
- A resource block is optional. Show "Slides & resources" only with a verified, intended destination.
- `assets/qr-isc-2026.png` is documented as an event-registration QR placeholder, not a slides/repository link. Do not reuse it as a scannable resources QR, even dimmed.
- If a confirmed resource URL is supplied, generate the QR using available local tooling, verify that its decoded destination exactly matches the URL, and provide a readable link alongside it.
- If no resource destination is confirmed, omit the QR/resource block and balance the layout without it. Do not imply that resources are published.
- Public accessibility must be checked without relying on the presenter's logged-in session. If access cannot be verified, report that limitation instead of marking the destination ready.
- Do not expose private source-project paths, credentials, internal hostnames, or authenticated links in the deck.

## Creative direction and choreography

Use the existing event-branded `night closing duo` composition as the starting point. Maintain the Summit identity, established speaker hierarchy, typography, tokens, and safe areas.

The primary reading order is:
1. Thank you / invitation to questions.
2. Speakers and verified contact details.
3. Optional verified resource link and QR.

Do not introduce another diagram, a wall of logos, a second thesis, or a new call to action. The previous slide already delivered the argument and practical invitation.

Motion should be minimal:
0. Enter the complete closing screen with one short, coordinated transition.
No further presenter advances are required. The screen remains still during Q&A.

Do not move, fade repeatedly, or scale a QR code after it appears. Preserve adequate contrast and quiet space around it. Check scannability from a presentation-sized render if one is included.

Use 1280x720 and the existing shell. All meaningful contact/resource text must remain legible in compressed video, at least 17 effective px. The final screen must work in print and reduced motion without any interaction.

## Speaker notes

Prepare a 10-15-second English handoff to questions; confirm whether one or both speakers deliver it.

Keep a few concise Q&A cues in notes only, not on screen:
- Where to start when company platforms have already diverged: one repeated capability and two willing teams, not a holding-wide migration.
- Who pays for maintenance: explicit ownership and protected contribution/review capacity, agreed with participating teams.
- What remains local and what must be shared: company configuration within the contract; reusable improvements upstream; changes to mandatory controls through accountable control owners.
- How to know the strategy is working: cross-company reuse, participation, responsiveness, and delivery benefit, interpreted with context.

These are proposed operating practices, not claims about the holding's production deployment or funding arrangements. Do not cite named InnerSource patterns without checking their authoritative names and fit.

## Subagent execution

Use the custom role agents and active deck-crew model configuration. Keep this a bounded one-slide crew; do not launch a whole-deck workflow.

1. MANAGER: Coordinate placement, the contact/resource decisions, human approval, and integration. Do not author the fragment. Flag unavailable information explicitly.
2. PLANNER: Produce one fiche with exact copy, verified-versus-missing fields, source mapping, actual neighbors, a minimal motion score, and the short English handoff plus Q&A cues. Present the composition, omissions, and reuse/ordering plan for approval before construction.
3. BUILDER: After approval and canonical-content synchronization, implement only the approved closing fragment. Reuse the existing closing components and real brand assets; remove misleading placeholders only within this slide's approved scope.
4. ARTIST: Use this role only if the approved layout genuinely requires an adapted illustration or background asset. Give it a bounded brief; otherwise reuse existing assets and record "artist not needed." Do not commission decorative artwork merely to fill space, redraw logos, or draw a QR code by hand.
5. REVIEWER: Independently inspect the sources and final render, the transition into Q&A, links, and any QR destination/scannability. Confirm the screen remains stable and readable and that no placeholder looks like verified information.

Use clear file ownership and bounded handoffs. Same-slide corrections return to the same agents, at most two rounds. Use a fresh planner for final canonical-source synchronization; the manager updates status.

## Verification and delivery

From the deck root:
- `node deck/tools/render.mjs --slide deck/slides/<fragment>.html --audit-only`
- `node deck/tools/render.mjs --slide deck/slides/<fragment>.html --scale 0.5`
- Inspect entry, back/re-entry, direct jump, replay, reduced motion, print, and the final resting screen.
- Check every displayed link and any QR against its approved destination. Omit unverified resource links instead of presenting them as ready.
- `node deck/tools/assemble.mjs --check`
- `node deck/tools/assemble.mjs`
- `node deck/tools/render.mjs --deck --scale 0.5 --contact`

Require fidelity and at least 4/5 in every deck-crew rubric criterion; deliberate stillness is the correct motion design here. Report any blocked visual, link, or QR check honestly.

Deliver the fragment and optional asset paths, preview paths, actual audience-visible position, reviewer verdict, synchronized script/roadmap/status, and a concise list of missing or omitted contact/resource details.
