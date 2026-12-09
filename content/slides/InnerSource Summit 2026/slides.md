# InnerSource Summit 2026 — talk roadmap and slide content (`slides.md`)

Source of truth for the deck to be built on [`template.html`](template.html).
One section per slide: **why this slide**, **on screen** (layout from the
template + the visual's model and pieces), **content** (the words that go on
the slide), **spoken** (talking points, not yet a verbatim script) and
**honesty / verify** (what is real, what is design, what to check before it
goes on screen). Contract with the audience: [`abstract.md`](abstract.md).
Decisions baked in here are dated **26 Oct 2026**.

**Talk.** *GitOps in InnerSource: A Roadmap for Enterprise Infrastructure
Governance* · InnerSource Summit 2026 (InnerSource Commons) · Thursday
**12 November 2026**, online · event theme *InnerSource in Motion: Navigating
the Shifting Tides*. Speakers: **Oscar Lobaton** and **Juan David Arguello
Plata**.

**Audience.** InnerSource practitioners: program leads, Trusted Committers,
engineering managers, some platform engineers. Assume they know InnerSource
vocabulary and *do not* assume they know Kubernetes, Helm, Kustomize, GitOps
or Crossplane. Hence the arc: **basics first, deepest concepts last** — every
new tool gets one plain-language slide before it is used in an argument.

**Arc in five lines.**
1. InnerSource already works for code: artifacts go into an internal registry
   and anyone can consume them, or contribute back.
2. Infrastructure never got that deal, and the pace keeps rising: DevOps →
   Platform Engineering → Agentic Platforms. In a holding group, every company
   repeats the same mistakes.
3. The building blocks already are artifacts: OpenTofu modules in layers, Helm
   charts for applications and controllers. What is missing is *the whole*.
4. GitOps makes the whole platform an InnerSource project: one generic
   platform repo, one Kustomize overlay per company, pull requests as the unit
   of contribution, Trusted Committers in `CODEOWNERS`, policy-as-code instead
   of approval boards, and "merged" meaning "deployed".
5. The same model absorbs the agentic era: agents, skills and tools are
   artifacts in the same registry, selected by the same overlay, governed by the
   same pull request. GitOps is the heart of the holding strategy.

**Hero slides** (the pictures the audience should remember): **03** the
internal registry, **08** GitOps as the heart of the platform (hero since
29 Oct: the product's doors → one desired state → the loop → what runs; 19
scales the same picture to the holding), **10** the two repos, **19** GitOps as
the heart of the holding. Each one gets a drawn figure; the rest are
typographic layouts from the template.

**Duration ⚠️.** The slot length is not in this folder; the running order
below is scripted for **≈ 31:20 of speaking** (≈ 29:40 after wave 9 on 29 Oct
and the 1 Nov rewrites of 07 and 08; +0:15 with 08a rebuilt from 1:00 to 1:15
and +0:50 with 08a1 added on 2 Nov; +0:05 with 08c's v3 at 1:20 on 2 Nov
afternoon; −0:45 with 08b removed on 2 Nov evening (≈ 30:00 with 26 slides);
**+1:20 with 08d added on 3 Nov 2026**: Part 3 now opens with five goal
slides, 08 · 08a · 08a1 · 08c · 08d, 5:45 in total; **≈ 31:35** once 08a's
15-second step-4 clip is wired, ≈ 31:50 if 08c's optional clip joins it;
**+1:15 with 08e added on 4 Nov 2026 (afternoon; rebuilt as r2 the same evening at the same 1:15): ≈ 33:20 with 29 slides**,
≈ 33:35 once 08a's clip is wired, ≈ 33:50 with 08c's optional clip too —
*Part 4 · The platform as a framework* was then two slides, 08d · 08e, 2:35; the
32:05 of 3 Nov afternoon already included 08c1); **+1:40 with 08f added on
4 Nov 2026 (night): ≈ 35:00 with 30 slides**, ≈ 35:15 once 08a's clip is
wired, ≈ 35:30 with 08c's optional clip too — *Part 4 · The platform as a
framework* is now three slides, 08d · 08e · 08f, 4:15.
**That leaves no room for Q&A in a 30-min slot — to decide:** either apply the
cut order — **16** (recap row; keep the row as the progress marker on 13–15),
then **21** (fold three pitfalls into 20's notes), which takes the deck to 27
slides and ≈ 31:40 (≈ 31:55 with 08a's clip; the earlier 25-slide / ≈ 29:40
figure belonged to the 27-slide deck of 3 Nov morning) — or trim spoken time elsewhere in
Part 3 (11, 12; after 08d, the lines on 10 and 12 that it already draws, see
§08d Honesty). 07 left the cut order on 29 Oct (it is the
bridge from Part 2 to Part 3); only as a last resort does it shrink to its
callout, spoken at the start of 08.

**Speaker split (proposal ⚠️, to agree with Oscar).** One voice per part, so
the hand-offs land on section changes: Juan David opens and frames (01–04),
Oscar takes the mechanics (05–12), Juan David takes governance (13–16), Oscar
takes the agentic part (17–19), Juan David closes with the roadmap (20–23).
Swap parts if Oscar's day job is closer to governance than to infrastructure;
the deck does not change.

## Running order (30 slides · ≈ 35:00, ≈ 35:15 with 08a's clip; 06 removed, 08 rewritten and 08a–08c added 29 Oct; 08a rebuilt and 08a1 added 2 Nov; 08c rebuilt twice 2 Nov, v3 at 1:20; 08b removed 2 Nov evening; 08d added 3 Nov; 08c1 added 3 Nov afternoon and 08d's kicker changed to *Part 4 · The platform as a framework*; 08c1 repainted 4 Nov, r5/K1; 08e added 4 Nov afternoon and rebuilt as r2 «oval office» 4 Nov evening; 08f added 4 Nov night, redesigned and rebuilt as r2 «strategy review» 5 Nov, rebuilt as r3 «by project / by quarter, Lead time and MTTR» 6 Nov)

| # | Part | Slide | Layout (template) | Time | Voice |
|---|---|---|---|---|---|
| 01 | — | Title | `teal title-slide` (two-speaker variant) | 0:30 | JD |
| 02 | — | Who we are, and why this talk | `content light`, two cards | 1:00 | both |
| 03 | 1 · The basics | InnerSource in one picture: the internal registry **(hero)** | `content light` + figure | 1:30 | JD |
| 04 | 1 · The basics | The pace: DevOps → Platform Engineering → Agentic Platforms | `content dark`, 3 steps | 1:30 | JD |
| 05 | 2 · Infrastructure as artifacts | OpenTofu / Terraform: infrastructure in layers | `content light` + layered figure | 1:15 | OL |
| 05a | 2 · Infrastructure as artifacts | The penthouse: a Kubernetes cluster extended by Helm charts (added 29 Oct) | `content light` + floor-plan figure | 1:00 | OL |
| ~~06~~ | 2 · Infrastructure as artifacts | *removed 29 Oct 2026* — Helm: packaging applications and controllers (kept in `deck/removed/`) | — | — | — |
| 07 | 2 · Infrastructure as artifacts | Parts are shared, the whole is not: no golden path for a product, no versioned strategy per company (rewritten 29 Oct and 1 Nov) | `content dark` + figure: registry → two red frames (product · strategy) | 1:00 | OL |
| 08 | 3 · GitOps | GitOps as the heart of platform engineering: every interface converges on one desired state **(hero)** (rewritten 29 Oct) | `content light` + heart figure (doors → loop → what runs) | 1:00 | OL |
| 08a | 3 · GitOps | Hub-and-spoke governance: one versioned compliance repo, enforced by the hub under every company's apps, audited by every cluster's sync state, improved by pull request (added 29 Oct; rebuilt 2 Nov) | `content dark` + inline hub-and-spoke figure (compliance repo → hub → three companies' apps on the governance band, audit column, PR back) | 1:15 | OL |
| 08a1 | 3 · GitOps | One app, up close: observability and security came from the compliance repo (added 2 Nov) | `content dark` + zoom-lens figure | 0:50 | OL |
| ~~08b~~ | 3 · GitOps | *removed 2 Nov 2026* — GitOps as a reusable compliance layer: declared once, reconciled onto platforms of any kind (added 29 Oct; kept in `deck/removed/`) | — | — | — |
| 08c | 3 · GitOps | An agentic marketplace, with GitOps behind it: teams publish agents, skills and MCP servers to stalls kept by Trusted Committers; the platform pins its picks through an approved pull request; Argo CD reconciles them onto the cluster, where kagent · agentgateway · kmcp run them (added 29 Oct; rebuilt 2 Nov, v3 in the afternoon) | `content light` + inline figure: the street scene — covered market with three stalls → receipt and shopping bag (the platform repo) → the cluster building, all on the *GitOps behind it* floor — + hover layer (keys 1–3) | **1:20** | OL |
| 08c1 | 3 · GitOps | The platform is governed; now make it yours: Part 3 in three lines (it's the heart of the platform · enforces compliance everywhere · it's behind your AI strategy) and the question it leaves open: how do you customize the platform's experience? From a product you take to a framework you shape (added 3 Nov afternoon; step 0 rebuilt the same afternoon, r2, then as a triptych of pictures, r4; repainted 4 Nov, r5/K1; transition) | `content dark` + inline figure: three pictures on the *GitOps behind it* floor band, one line under each (the platform building, painted in the P1 pastel palette with a flat mural on its ground floor, Argo CD beating at its heart in a yellow glow · a gated neighbourhood: three pastel buildings with glass windows and two trees behind a barbed fence, Kyverno on the gate, two cameras with Falco, on the teal floor pinned `v1.4.0` · the market stall: awning over three compartments, swan · paper plane · MCP) → the question, large → 08d's silhouette drawn twice, finished and painted, a photo mural over its whole façade (*product*) → *becomes* → open frame with blank plates (*framework*); no hover | **0:45** | OL |
| 08d | **4 · The platform as a framework** (this slide only, since 3 Nov afternoon; 09–12 stay in Part 3, 13–16 in *4 · Governance, written down*: the user's decision) | Share the platform, keep your differences: one pinned platform release (the blueprint), one Kustomize overlay per company (the tracing sheet), Argo CD per company reconciling each result; reusable improvements return upstream by pull request (added 3 Nov) | `content light` + figure `08d-company-overlays-table.svg`: the drawing table with the blueprint → two tracing sheets over two buildings of one silhouette, two Argo CD cranes → dashed PR rail back — + hover layer (keys 1–2; B shows its `kustomization.yaml`) | **1:20** | OL |
| 08e | 4 · The platform as a framework | One table, three companies, who decides what: the oval office — the holding's three companies at one table, each seat a person with company and platform role (maintainer · Trusted Committer · contributor), answering from the screen who changes it (R), who answers for it (A), who do I call after an incident (1 → 2 → 3), what goes first on the shared backlog, which switch is on for whom (added 4 Nov 2026 afternoon as r1 *Shared foundations, explicit decision rights*; rebuilt as r2 «oval office» the same evening) | `content light` + figure `08e-decision-rights-oval.svg`: a room in plan view with an oval table and five people (pastel per company: A sky · B rose · C lilac; the head seat marked `you`), RASCI letters and call numbers as place cards on the table's edge, the only red on `incident · bumped to 1.5.0`, a switchboard on the table (*on for whom?* A · B · C) and, on the right, the minutes *the proposed agreement* (legend, matrix, *what goes first?*) — + hover layer (keys 1–5 = the seats, a *decides / calls* card, from step 1) | **1:15** | OL ⚠ |
| 08f | 4 · The platform as a framework | Is our InnerSource strategy working? A proposed Grafana strategy review with illustrative data: one row per project (which teams use it, who works on it by role and company); by quarter, Lead time, consumer issues and MTTR; the evidence records behind one cell; one project read across (added 4 Nov 2026 night as «Measure shared value, not repo activity»; redesigned 5 Nov 2026, r2, on `prompts/15-slide.md`; rebuilt 6 Nov 2026, r3, on the user's request: panels that share a key, a bar graph of people by project, Lead time and MTTR instead of the management response; the deck's only measurement slide) | `content light` + a dark Grafana-style dashboard (`--night`): title row with the Grafana mark and the persistent label `Proposed dashboard · Illustrative data`, scope chips, rows `BY PROJECT` / `BY QUARTER` — top, one panel with two halves on the same three project rows: a matrix of projects × companies A · B · C with team chips (`4 teams` reuse work contributed by another company) and a horizontal bar graph of the people on each project by role (Maintainers · Trusted Committers · Contributors) and company, one lettered block per person (`people` 16 · 5 · 9); bottom, three panels on the same three quarters: Lead time (`17 days` against the 26-day Q1 baseline, guardrail open), stacked bars of consumer issues by outcome (`6 of 18` decided, 9 with no human reply), MTTR (`1 h 20 min` over 4 incidents against 4 h 10 min) — over a two-line collection strip (`Git-host events + release/configuration records + operational evidence → scheduled aggregation → reporting database → Grafana`); an evidence drawer of four records on `gateway autoscaling` × company A (step 2 only); one ring across the `gateway autoscaling` row (step 3); no management response — figures `08f-shared-value-issues.svg`, `-collect.svg`, Lead time's and MTTR's bars inline + hover on the three project rows (keys 1–3) | **1:40** | JD ⚠ |
| 09 | 3 · GitOps | What a "platform" is, and why every company rebuilds it | `content light`, compare | 1:00 | OL |
| 10 | 3 · GitOps | Two repos: the InnerSource platform and the company's overlay **(hero)** | `content light` + figure | 2:00 | OL |
| 11 | 3 · GitOps | Inside the InnerSource repo: a project of projects | `content dark` + hub figure | 1:30 | OL |
| 12 | 3 · GitOps | Inside the company's repo: the Kustomize overlay | `content dark`, code | 1:15 | OL |
| 13 | 4 · Governance, written down | The pull request as the unit of contribution | `content light`, 6 steps | 1:15 | JD |
| 14 | 4 · Governance, written down | Trusted Committers in `CODEOWNERS` | `content dark`, code | 1:00 | JD |
| 15 | 4 · Governance, written down | Policy-as-code guardrails, not approval boards | `content light`, compare + strip | 1:30 | JD |
| 16 | 4 · Governance, written down | The four mechanisms in one row (recap) | `content light`, 4-step stepper | 0:40 | JD |
| 17 | 5 · Agentic platforms | Agents as consumers and contributors: AI proposes, GitOps disposes | `content dark` + path figure | 1:30 | OL |
| 18 | 5 · Agentic platforms | The agentic marketplace: agents, skills and tools as artifacts | `content light`, card grid | 1:15 | OL |
| 19 | 5 · Agentic platforms | GitOps as the heart of the holding: not one platform, the whole **(hero)** | `content dark` + figure | 1:30 | OL |
| 20 | 6 · The roadmap | The roadmap: five stages | `content light`, 5 steps | 1:30 | JD |
| 21 | 6 · The roadmap | What breaks: pitfalls to design against | `content light`, cols2 | 1:00 | JD |
| 22 | 6 · The roadmap | Takeaways + the one line to remember | `teal quote` | 0:45 | JD |
| 23 | — | Thank you · Q&A | `night closing` | 0:15 | both |

On-screen positions (the player's counter, `#n` in the URL), as built on
4 Nov 2026 (night): 01–05 = 1–5, 05a = 6, 07 = 7, 08 = 8, 08a = 9,
08a1 = 10, 08c = 11, 08c1 = 12, 08d = 13, 08e = 14, **08f = 15**, 09 = 16,
10 = 17, 11 = 18, 12 = 19, 13 = 20, 14 = 21, 15 = 22, 16 = 23, 17 = 24,
18 = 25, 19 = 26, 20 = 27, 21 = 28, 22 = 29, 23 = 30 (4 Nov afternoon and
evening, before 08f: 08e = 14, 09–23 = 15–29; 3 Nov afternoon, before 08e:
08c1 = 12, 08d = 13, 09–23 = 14–28; 3 Nov morning, before 08c1: 08d = 12,
09–23 = 13–27; 2 Nov, before 08b left and 08d came: 08a = 9, 08a1 = 10,
08b = 11, 08c = 12, 09–23 = 13–27; until 2 Nov morning: 08a = 9, 08b = 10,
08c = 11, 09–23 = 12–26).

Part labels are **kickers** on the content slides (small caps line above the
title), not divider slides: the budget has no room for six dividers. The
template's `deep section` layout stays unused unless a slide is cut.

**Progress marker.** The template's four-step stepper (PR · `CODEOWNERS` ·
policy-as-code · merged = deployed) appears in full on 16 and as a dimmed
strip at the bottom of 13, 14 and 15, lighting up the mechanism each slide
covers. That makes the abstract's four promises visibly ticked off.

---

## Build status (26 Oct 2026 · updated 4 Nov)

**The deck exists: [`presentation.html`](presentation.html)**, 30 slides, 1280×720,
assembled by `node deck/tools/assemble.mjs` from `deck/shell.html` (the
committee template's canvases and components plus the step/motion player),
`deck/slides/NN-slug.html` (one fragment per slide, built and reviewed by the
deck-crew agents) and `deck/figures/*.svg`. It is regenerated, never edited by
hand; the per-slide state, rubrics and decisions live in
[`deck/status.md`](deck/status.md), the cards in `deck/roadmap.md`
(`node deck/tools/ficha.mjs NN`), the visual contract in
[`deck/design-brief.md`](deck/design-brief.md).

**Presenting.** → ← Space PgDn PgUp step, then slide · Shift+→/← slide, skipping
steps · Home End · **N** notes (this script's spoken words and ⚠ items, per
slide) · **R** replay the current step · **M** reduced motion on/off · **A** reveal
every step · **F** fullscreen · **B** black · **T** talk timer (set to 30:00 until
the slot is confirmed) · `#n` or `#n.k` in the URL · `?print=1` stacks every
slide for a PDF. Nunito Sans / Nunito load from Google Fonts: present with
network, or accept the Segoe/Helvetica fallback.

**All 30 slides approved** by a reviewer each (rubric Clarity / Form /
Fidelity / Craft / Motion, 1–5; approval = all ≥ 4): 01 5/4/5/4/4 · 02 4/4/5/4/4 ·
03 5/4/5/4/4 · 04 4/4/5/4/4 · 05 4/4/5/4/4 · 05a 5/4/5/4/5 (built 29 Oct; rebuilt 29 Oct rounds 1–2) · 06 4/4/4/4/4 (removed 29 Oct) · 07 — (rewritten 1 Nov, no reviewer round yet; the 29 Oct version was 5/4/5/5/4; see §07) ·
08 5/5/5/5/5 (whole slide with its hover layer, 2 Nov round 1; round 0 5/5/5/4/4; the figure rebuilt 1 Nov had no round of its own; the 29 Oct ring's 5/5/5/4/4 and the 26 Oct slide's 5/5/5/4/5 are in `deck/removed/`) · 08a 4/5/4/4/5 (rebuilt 2 Nov, round 0; the 29 Oct fan's 5/5/5/4/5 is in `deck/removed/`) · 08a1 5/5/5/4/4 (added 2 Nov, round 1; round 0 was 4/5/5/3/4) · 08b 5/4/4/4/4 (removed 2 Nov; fragment and figure in `deck/removed/`) · 08c 4/4/5/4/4 (rebuilt twice 2 Nov; v3 «the agentic marketplace», round 1, round 0 4/4/5/3/4; the morning's v2 chain 5/5/5/4/5 and the 29 Oct rooms' 5/4/5/4/4 are in `deck/removed/`) (08a–08c added 29 Oct) · **08d 4/4/5/4/4** (added 3 Nov, round 2; round 0 4/4/5/4/4 approved with three optional polishes, round 1 4/4/5/3/4 iterate; reservation: *overlay* at 13.5 px is legible but weak on video) · **08c1 4/4/5/4/4** (added 3 Nov afternoon: round 0 4/4/5/4/4 + polish r1 with the four-scene street; step 0 rebuilt the same afternoon as three lines on the band, reviewer r2 5/4/5/4/4 approved + polish r2.1, installed and then judged «boring» by the user; r3 triptych draft not installed; **step 0 rebuilt again as the corrected triptych, r4: reviewer r4 4/4/5/3/4 iterate → r4.2 4/4/5/4/4 approved** — glow at .7 with its own `fade`, cameras with visor, snout and lens, buildings 3 px up, Kyverno 30 px, rear wire shortened — installed on the user's «Better! Go»; **repainted 4 Nov, r5/K1: reviewer 5/5/5/5/5**, installed — P1 pastel palette on the step-0 buildings, glass in every window, the user's photo mural over the *product*; geometry, steps 1–2 and the spoken text unchanged) · **08e 5/4/5/4/4** (r2 «oval office», 4 Nov evening, round 2; round 0 3/4/5/4/4 and round 1 4/4/5/3/4 iterate, two figure rounds with the artist; fidelity conforme; hover validated on forced copies only; the r1 drawing-table version of 4 Nov afternoon was 5/5/5/5/4 — round 0 4/5/5/4/4 — and was rejected by the user the same afternoon, «a boring copy of slide 13»; its fragment and figure are in `deck/out/draft-08e-r2/before/`) · **08f 4/4/4/4/4** (r3 «by project / by quarter», rebuilt 6 Nov 2026, round 1, fidelity conforme; round 0 4/4/3/4/4 → iterate, fidelity «no conforme» in the notes only: the user's three points met, every on-screen figure agrees with T3–T7; six points applied by the manager before round 1, one craft polish after it; hover on the three project rows verified by forced copies only; voice JD ⚠ unconfirmed — r2 «strategy review», 5 Nov, scored 4/5/5/5/5 in round 1, round 0 4/5/5/4/4; the 4 Nov «delivery route» 4/4/5/4/4 in round 1, round 0 3/4/4/3/4) · 09 5/5/5/4/4 · 10 5/4/5/4/4 · 11 4/4/5/4/4 · 12 4/5/5/4/5 ·
13 4/4/5/4/4 · 14 5/5/5/4/5 · 15 4/4/5/4/4 · 16 5/4/5/4/3 (the step-2 cue was
fixed afterwards) · 17 4/4/5/4/4 · 18 4/4/4/4/4 · 19 5/4/5/4/4 · 20 4/4/5/4/4 ·
21 4/4/5/4/4 · 22 5/4/5/4/5 · 23 5/4/4/4/4. Final audit: every slide inside the
safe box, no text under 12.5 px, states correct (re-run 29 Oct after wave 9:
AUDIT OK on all 26; re-run 2 Nov after 08a and 08a1: AUDIT OK on all 27; re-run 2 Nov evening after 08's hover layer: AUDIT OK on all 27, 27 slides / 69 steps / 14 figures unchanged; **re-run 3 Nov after 08d: AUDIT OK on all 27 (max-bottom 650 / 654 on slide 12), 27 slides / 70 steps / 14 figures**; **re-run 3 Nov afternoon after 08c1 and 08d's kicker: AUDIT OK on all 28 (max-bottom 650 on slides 11–14), 28 slides / 72 steps / 15 figures (10 SVG files + 5 inline)** — 08b's 2 steps and figure left on 2 Nov, 08d's 3 steps and figure came on 3 Nov; `presentation.html` 358 518 bytes); **re-run 3 Nov afternoon after 08c1's step 0 rebuilt (r2): AUDIT OK on all 28 (slide 12: max-bottom 650, steps 2), 28 slides / 72 steps / 15 figures unchanged, `presentation.html` 380 103 bytes**; **re-run 3 Nov afternoon after 08c1's step 0 rebuilt as a triptych (r4): AUDIT OK on all 28 (slide 12: max-bottom 650, steps 2), `--check` valid, 28 slides / 72 steps / 15 figures unchanged, `presentation.html` 390 596 bytes**; **re-run 4 Nov after 08c1 repainted (r5/K1): AUDIT OK on all 28, 28 slides / 72 steps / 15 figures unchanged, `presentation.html` 401 657 bytes**; **re-run 4 Nov afternoon after 08e: AUDIT OK on all 29 (max-bottom 650 / 654 on slide 14), 29 slides / 75 steps / 16 figures (11 SVG files + 5 inline) — 08e's 3 steps and figure came on 4 Nov; `presentation.html` 424 307 bytes**; **re-run 4 Nov evening after 08e rebuilt (r2 «oval office»): AUDIT OK on all 29 (max-bottom 650 / 654 on slide 14, 4 steps), 29 slides / 76 steps / 16 figures (11 SVG files + 5 inline; `08e-decision-rights-oval.svg` replaces `08e-decision-rights-table.svg`), `presentation.html` 435 682 bytes**; **re-run 4 Nov night after 08f: AUDIT OK on all 30 (max-bottom 652 / 654 on slide 15, 3 steps; `animations-after-cancel=0`), `--check` valid, 30 slides / 79 steps / 17 figures (12 SVG files + 5 inline) — 08f's 3 steps and figure came on 4 Nov night; `presentation.html` 477 595 bytes**; **re-run 5 Nov after 08f r2: AUDIT OK on all 30 (max-bottom 651 / 654 on slide 15, 3 steps), 30 slides, 08f still 3 steps (79 in the deck), 19 figures (14 SVG files + 5 inline: `08f-shared-value-issues.svg`, `-delivery.svg` and `-collect.svg` replace `08f-shared-value-route.svg`, now in `deck/removed/`), `presentation.html` 476 196 bytes; against the previous assembly only three things differ: three token lines in the shell (`--p1-sky-deep` · `--p1-rose-deep` · `--p1-lilac-deep`), the bridge line in 08e's notes, the 08f section**; **re-run 6 Nov after 08f r3: AUDIT OK on all 30 (max-bottom 651 / 654 on slide 15, 3 steps), `--check` valid, 30 slides / 79 steps, 13 SVG files in `deck/figures/` (`08f-shared-value-delivery.svg` moved to `deck/removed/`; Lead time's and MTTR's bars are inline in the 08f fragment), `presentation.html` 486 542 bytes after the round-1 polish (486 504 before it); against the deck before r3 only the 08f section differs (shell identical)**.

**The visual grammar, as built.** The hexagon (the Summit logo's shape) is an
artifact; large and yellow it is the registry (03, 07) or the platform repo
(10, 11, 19), the only yellow element of its slide. Three arrows carry the
thesis: *publish* (solid, into the registry), *consume · pinned* (solid, out of
it, with the version chip), *contribute back (PR)* (dashed, back). On 19 the
same two directions are *releases* (down) and *contributions* (up). The four
mechanisms of the abstract run as a dimmed strip under 13, 14 and 15, lighting
the one each slide covers, and at full size on 16. Yellow is one element per
slide; red marks only what breaks (09 drift, 21 pitfalls); green only
*merged = deployed*. Text that carries meaning is 17 px or larger (the
audience watches a compressed video stream).

**Decisions that change what the script describes** (the spoken words are
untouched):
- Every h2 is a one-line affirmation of ≤ 46 characters with the part as a
  kicker; the longer title of each section survives as the slide's
  `data-title` (shown in the presenter notes header).
- 02: Oscar first, Juan David second, as on 01 and 23; no kicker.
- 03: *publish* · *consume · pinned* · *contribute back (PR)* are the canonical
  arrow labels; each company tile carries a small hexagon with a version pin.
- 08: the desired state is the only yellow box; the PR enters it as the only
  dashed teal arrow; Argo CD alone; the loop is two vertical arrows (green
  *merged = deployed*, dashed red *drift*); boxes read *desired state* /
  *actual state* at 17–20 px (since 1 Nov 2026; before: the ring).
- 08 (since 2 Nov 2026): the first slide with a **hover preview layer**
  (`data-pick` on the four doors; hover, click to pin, keys 1–4; brief §7.2):
  each actor's request → its PR → *+1 commit* → Argo CD *out of sync → in
  sync* → the tile it produces, only as far as the current step has
  revealed; no new step, the spoken words do not change.
- 08a (since 2 Nov 2026): Argo CD alone in the hub; the rule
  `encrypt-traffic.yaml` hangs from the *security* shelf with an elbow; Kyverno
  is drawn on the shelf but not spoken (08a1 names it); step 4 is reserved for
  the clip and empty until it exists.
- 08a1 (2 Nov 2026): no "eye" glyph for Falco — a red *alert* dot on its
  arrow; *company B's app · written by the team* inside the large window; the
  lens border carries the ring's stroke instead of diagonal guides.
- 10: the consume arrow runs **from the platform repo to the company repo**
  (release direction), with the version pin as a chip; the dashed PR arrow
  returns over the top.
- 11: Crossplane reads "ask for a database or a bucket / with a short YAML
  request"; "Claim" stays in the notes.
- 12: a file tab outside the code block keeps the reference on line three; the
  bullets enter in the spoken order Pin → Add → Patch.
- 15: a third step adds the spoken line *It no longer reviews every change; it
  reviews the rules.* under the three tiles, so "the board's job changes" has
  a visual; the two "Approval board" bullets are literal.
- 16: one file chip under each mechanism (the four files of the callout).
- 17: the callout is the slide's "why" sentence (*The agent contributes through
  a pull request like anyone else and never touches the cluster.*), not a
  repeat of the h2; two zones (agent | governed path) with the dashed PR arrow as
  the only crossing.
- 18: owners and *allowed for* lines are placeholders, marked in the notes.
- 22: the quote takes three lines (the first sentence does not fit two at 48 px);
  the three takeaways enter before the quote, as spoken.
- 23: the registration QR is shown faded with *Slides & repos / QR to come*
  until the real link exists.

**Added 29 Oct 2026: 05a · penthouse** (slide 6 of 23; between 05 and 07 since 06 was removed), built,
approved, then rebuilt twice the same day after the user's feedback (rounds
1–2, 5/4/5/4/5): h2 *Helm extends InnerSource into the cluster*; the top of
05's building with the roof off, seen from a garden terrace in front, Helm as
the star on a rooftop sign (`helm install`) over the cornice, the Kubernetes
logo over the core in the centre and five Helm-chart rooms around it, eight
project logos
(`assets/logos/` gained `kubernetes-`, `opencost-` and
`opentelemetry-icon-color.{svg,png}` from cncf/artwork); see §05a «Rebuilt».

**Removed 29 Oct 2026: 06 · helm** (*Helm: controllers make a cluster a
platform*, 1:00) at the user's request («remove slide 7»); fragment and figure
moved to `deck/removed/` (reversible); 05a is the deck's only Helm slide and its
bridge now points to 07 (see §06 and §05a). The deck was then 23 slides, ≈ 26:55.

**Rewritten 29 Oct 2026: 07 · the-gap** (*From the product's seat: a registry
of parts is not a platform*, 1:00; see §07): the complexities a product team
carries when it assembles pinned modules and charts alone, and the gap (the
assembly is nobody's artifact) that GitOps closes on 08. 07 left the cut
order, which is now 16 → 21.

**Rewritten 1 Nov 2026: 08 · gitops-heart** (*GitOps is the heart of the
platform*, 1:00; see §08): the user found the ring "not dynamic enough": the
curved ring and the green fan were "curly", reconciliation sat visually apart
from the pull request, there was no agent among the doors, Argo and Flux
shared one slide, and actors and outcomes had no images. The figure is now a
straight pipeline: four doors with images (portal · CLI · YAML request ·
coding agents) → pull request → desired state → Argo CD (alone) ⇄ actual
state, whose three tiles carry AWS · Azure · Google Cloud, Kubernetes, and Helm with
Crossplane.
Done in the main session without the crew (rendered draft → user's go), so it
had no reviewer rubric until the hover layer of 2 Nov, when the whole slide
was reviewed: 5/5/5/5/5 (see §08). The 29 Oct fragment and figure are in
`deck/removed/` (`08-gitops-heart-ring.html`, `08-gitops-heart-loop.svg`);
`assets/logos/` gained `aws-logo-color.svg`, `azure-icon-color.svg` and
`google-cloud-icon-color.png`. The deck stays at 26 slides, ≈ 29:40, AUDIT OK
on every slide.

**Rewritten 1 Nov 2026: 07 · the-gap** (*Parts are shared, the whole is not*,
1:00; see §07): the user found the 29 Oct message present but not effective.
The slide now shows the two things modules and charts in InnerSource do not
give — a golden path for a whole product (a Kubernetes cluster, a static
website, an event-driven backend) and a versioned strategy a company can adopt
at its own pace (DevOps on Tekton, platform with Backstage, slide 04's storeys
0 and 3) — each in a red dashed frame with its verdict (*no self-service ·
assembled by hand*; *no version · assembled N times*). Done in the main
session without the crew (rendered draft → user's go), so it has no reviewer
rubric yet. The 29 Oct fragment is in `deck/removed/07-the-gap-cards.html`;
`assets/logos/` gained `backstage-icon-color.svg`. The deck stays at 26
slides, ≈ 29:40, AUDIT OK on every slide.

**Rebuilt 2 Nov 2026: 08a · hub-and-spoke (v2), and added 08a1 · inside-an-app**
(user's reframing: hub-and-spoke "isn't just about a 'technicality', but the
main answer on how governance can be transmitted through InnerSource…
Observability, Security and general packages (Helm) can be administered through
a compliance repo"; v2 approved «Way better!… GitOps brings governance to the
table. Versioned and auditable»; then «a dynamic view of an application, like a
zoom effect…» → 08a1). **08a**: manager's draft, two rounds with the user,
inline figure (compliance repo `v1.4.0` with three shelves and logos → the hub
with Argo CD alone → three companies' apps on the *governance package* band →
the audit column with B's drift restored → the pull request back); reviewed
afterwards, **4/5/4/4/5, approved** (round 0; three `warn` deltas fixed by the
manager); 1:00 → 1:15 (1:30 with the step-4 clip,
`prompts/08a-building-code-video.md`, not generated yet); the 29 Oct fan
(5/5/5/4/5) is in `deck/removed/08a-hub-and-spoke-fan.{html,svg}`. **08a1**:
built by a builder (no artist), inline zoom-lens figure (company B's card from
08a → the lens grows from one window → the app on the band; OpenTelemetry →
Prometheus · Jaeger → Grafana on the left, Kyverno and Falco on the right);
**round 0 4/5/5/3/4 (iterate on Craft) → round 1 5/5/5/4/4, approved**; 0:50;
on-screen position 10 (08b–23 shift to 11–27). `assets/logos/` gained
`jaeger-icon-color.svg`, `falco-icon-color.svg` (cncf/artwork) and
`grafana-icon-color.svg` (grafana/grafana, `public/img/grafana_icon.svg`);
`deck/tools/ficha.mjs`, `lib.mjs` and `split.mjs` accept ids like `08a1`. The
deck is **27 slides, 69 steps, ≈ 30:45 (≈ 31:00 with 08a's clip), AUDIT OK on
every slide** (`presentation.html`, 281 229 bytes); the spoken words of 08a
(manager's) and 08a1 (planner's) are drafts to be validated by Oscar; the
pending cuts (16, then 21) remain the user's call. Details in the «Built (2 Nov
2026)» paragraphs of §08a and §08a1.

**Built 3 Nov 2026: 08d · company-overlays added** (on-screen slide 12, between
08c and 09; user's brief in `prompts/12-slide-prompt.md`: «How can companies
share a platform without becoming identical?» — one shared blueprint, two
tracing sheets, two related but differently configured buildings). Planner
card + §08d written 2 Nov afternoon, user's «Go!» on 3 Nov with four
decisions (a Kustomize logo, yes — the kustomize.io icon fetched from
`site/static/favicons/favicon-1024.png` in the kubernetes-sigs/kustomize
repository → `assets/logos/kustomize-icon-color.png`, 256 px; cncf/artwork has
no mark; one Argo CD per company; **no changes to 08c**; duration is not a
worry; `light` canvas). Builder Opus with an **artist figure**
(`deck/figures/08d-company-overlays-table.svg`, 1184 × 400, embedded with
`@figure` — the card had asked for an inline figure); reviewer round 0
4/4/5/4/4 approved with reservations → three polishes (sheet opacity .92, a
small tracing of the silhouette inside each sheet, the PR rail born at B's
note *+ gateway autoscaling*) → round 1 4/4/5/3/4 iterate (the tracing struck
through the pin; B's header cramped) → **round 2 4/4/5/4/4, approved**
(tracing at `scale(.2)` bottom right of each sheet; *overlay* in `.txt.i.k`
13.5 px; reservation: legible but weak on video — the ground legend says
*tracing sheet: a Kustomize overlay* at 17 px). Integrated by the manager:
`assemble.mjs` → `presentation.html` **27 slides** (358 518 bytes; 08b had
left on 2 Nov evening, so 26 + 08d = 27), `render.mjs --deck` AUDIT OK on all
27; 09–23 move from 12–26 to 13–27. `content light`, h2 *Share the platform,
keep your differences*, Argo CD alone (one per company), 3 steps + callout,
**1:20** (the deck goes to ≈ 31:20, ≈ 31:35 with 08a's clip), the deck's third
hover layer (keys 1–2; B's `kustomization.yaml` card). Details in the «Built
(3 Nov 2026)» paragraph of §08d.

**Built 3 Nov 2026 (afternoon): 08c1 · governed-now-yours added as slide 12;
08d's kicker changed** (user's request after reviewing slide 12: «a short
transition… what GitOps provides from an infrastructure governance
perspective… the question "How to customize the platform's experience?"…
from "product" to "framework"»). Planner card (`ficha.mjs 08c1`), builder
in draft (`deck/out/draft-08c1/`), reviewer round 0 4/4/5/4/4 + polish r1
(the four-scene street in miniature), installed on the user's «Go!» with the
h2 the user chose, *The platform is governed; now make it yours*. **Then,
the same afternoon, step 0 rebuilt** (the user: the street summary «is felt
as overwhelming… Something like: It's the heart of the platform · Enforces
compliance everywhere · It's behind your AI strategy»): three lines on the
*GitOps behind it* band, one emblem each (yellow hexagon + `Git` · teal
hexagon + `v1.4.0` · the awning; the Argo CD mark on the band), steps 1 and
2 unchanged; draft `deck/out/draft-08c1-r2/`, reviewer **r2 5/4/5/4/4
approved** + polish r2.1 (emblems at y ≈ 56, Argo CD mark at left 8 / top
150, «the three lines dim»), installed on the user's «Go!». **Then rebuilt
twice more the same afternoon**: the user found r2 «boring, the images
aren't there» and chose a triptych of pictures; the r3 draft
(`deck/out/draft-08c1-r3/`: Argo CD at the door «on the floor», three
buildings and Kyverno «without meaning», three loose logos under the
awning) was not installed («the idea wasn't that bad, but the execution
wasn't great»); **r4, the corrected triptych** (`deck/out/draft-08c1-r4/`):
the platform building with **Argo CD beating at its heart** in a yellow
glow · **a gated neighbourhood** (barbed fence, a gate with Kyverno, two
CCTV cameras, Falco on the left one) on the teal floor pinned `v1.4.0` ·
**the market stall** (the awning over a frame with three compartments,
swan · paper plane · MCP); reviewer **r4 4/4/5/3/4 iterate → r4.2
4/4/5/4/4 approved** (glow at .7 with its own `fade`, cameras with visor,
snout and lens, buildings 3 px up, Kyverno 30 px, rear wire shortened),
installed on the user's «Better! Go». Steps 1 and 2 and the spoken text
unchanged throughout. `content dark`, inline figure, **2 steps**, **0:45**,
no hover. 08d keeps everything but
its kicker, now *Part 4 · The platform as a framework* (this slide only;
09–12 stay *Part 3 · GitOps*, 13–16 *Part 4 · Governance, written down*: the
user's decision). `assemble.mjs` → `presentation.html` **28 slides**
(390 596 bytes after r4; 380 103 after r2), `--check` valid, AUDIT OK on all
28 (slide 12: max-bottom 650, steps 2);
08d is now 13, 09–23 are 14–28; the deck is ≈ 32:05 (≈ 32:20 with 08a's
clip). The two spoken bridges proposed for 08c and 08d are **not applied**
(no answer from the user yet; see §08c1 Honesty). Details in the «Built (3
Nov 2026, afternoon)», «Revised (… step 0 rebuilt, r2)» and «Revised (…
step 0 rebuilt as a triptych, r4)» paragraphs of §08c1.

**Revised 4 Nov 2026: 08c1 · governed-now-yours repainted (r5/K1), slide 12.**
The user's requests of the day (the teal-only neighbourhood «seems like a
prison… adding some life to it»; «don't only paint the buildings in the
middle… paint a mural or something»; a mural on the *product* that «looks
natural» and keeps its windows; «a glass-effect on the windows», then the
same effect on every building of the first scene), one builder, drafts in
`deck/out/draft-08c1-r5/`. **Step 0**: the buildings of columns 1 and 2
leave the plain teal for the **P1 pastel palette** (`--p1-cream / sky /
lilac / mint / rose`, new shell tokens; brief §2 records the illustration
exception) — the platform building sky / lilac / rose with a flat mural
(sun, hills, rainbow) on its ground floor; the gated neighbourhood sky /
lilac / cream with rose doors, a rose awning and two mint trees; the Argo CD
halo at opacity 1, still the only yellow — and **every window becomes
glass** (gradient white → sky, a white glint, a cross mullion where the pane
allows); column 3 unchanged. **Step 2**: the *product* is the same building,
painted — rose wall, six glass windows per floor with teal-800 frames, a
door with transom and handle, the plate as a sign — under a **photo mural**
covering the whole façade (`assets/jaguar-mural-wall.png`, cut from the web
thumbnail the user supplied, `assets/jaguar-mural.png`), placed as
`<img class="lg mural">` with the windows, door and plate clipped through it,
entering with the building. Framework, *becomes*, labels, callout, steps 1–2
timings, `data-title`, h2, kicker and the spoken text unchanged. Reviewer K1
**5/5/5/5/5**, installed; `presentation.html` 28 slides, 401 657 bytes,
AUDIT OK on all 28. The mural photo is third-party: origin and rights to
confirm before the talk (open item). Details in the «Revised (4 Nov 2026;
r5/K1)» paragraph of §08c1.

**Built 2 Nov 2026 (afternoon): 08c · agentic-control-plane rebuilt again,
v3 «the agentic marketplace»** (user's rejection of the morning's v2: «too flat
and too simple… something more dynamic, creative and original… an agentic
marketplace can be built with InnerSource and used by the platform. Where
GitOps sits behind it, governing them»; on the v3 draft: «Wow! Much better.
Looks amazing. Merge it!»). Planner card + §08c rewritten, builder Sonnet (no
artist, inline figure, hover layer as on 08), reviewer round 0 iterate
4/4/5/3/4 (the hover pill overlapped the room's function line; the basket did
not read as a shopping bag; Argo CD's border was missing from the hover
cascade) → builder round 1 → reviewer round 1 **approved 4/4/5/4/4** (one
non-blocking reservation: the cluster is still a column of cards). The
manager installed the draft (`deck/out/draft-08c/08c-agentic-marketplace.html`)
as `deck/slides/08c-agentic-control-plane.html` (same slug and file name),
moved the v2 to `deck/removed/08c-agentic-control-plane-chain.html` (the 29 Oct
v1 stays in `…-rooms.{html,svg}`), assembled `presentation.html` and audited
it: AUDIT OK. `content light`, h2 *An agentic marketplace, with GitOps behind
it*, Argo CD alone, 3 steps + callout, **1:20** (was 1:15; the deck goes to
≈ 30:50, ≈ 31:05 with 08a's clip), the deck's second hover layer (keys 1–3).
Details in the «Built (2 Nov 2026, v3)» paragraph of §08c.

**Built 2 Nov 2026 (later in the morning): 08c · agentic-control-plane rebuilt,
v2 — superseded the same afternoon by v3** (user's
request: «Slide 11 should be rebuilt… white background… the viewer understands
that GitOps can also be the heart of the agentic strategy using the
kagent-trio. Agents would be obtained from other versioned repositories and
linked to platform's repo. With a similar experience for skills and MCPs…
Where the approval recalls on the PR»). Planner card + §08c rewritten, builder
Sonnet (no artist, inline figure), reviewer round 0 **approved 5/5/5/4/5**,
two polishes by the manager (source boxes aligned to y 0–390, pins at x 38),
a third rejected (*consume · pinned* stays in two lines, as on 08a).
`content light`, h2 *GitOps is the heart of the agentic strategy too*, Argo
CD alone, 3 steps + callout, 1:15 unchanged. The 29 Oct fragment and
`08c-agentic-control-plane-rooms.svg` are in `deck/removed/`. Details in the
«Built (2 Nov 2026)» paragraph of §08c.

**Built 29 Oct 2026 (wave 9): 08 rewritten as `gitops-heart` and three
slides added after it, 08a · hub-and-spoke, 08b · compliance-layer,
08c · agentic-control-plane** (user's request: GitOps introduced through four
goals, one slide each — the heart of platform engineering, hub-and-spoke
governance, a reusable compliance layer for platforms of any kind, and the
governance of agentic platforms with the kagent trio; ideas from the user's
*From DevOps to DevEx* deck). All four approved by a reviewer each and
integrated: **08 5/5/5/4/4** (round 1; round 0 asked for a ring that reads as
a ring) · **08a 5/5/5/4/5** (round 0) · **08b 5/4/4/4/4** (round 1, one
fidelity wording fixed) · **08c 5/4/5/4/4** (round 1). The four builders drew
their own figures (`deck/figures/08-gitops-heart-loop.svg`,
`08a-hub-and-spoke-fan.svg`, `08b-compliance-layer-bands.svg`,
`08c-agentic-control-plane-rooms.svg`), no artist. The old 08
(`08-gitops-101`, rubric 5/5/5/4/5) is kept in `deck/removed/` with its
figure. 08c names kagent · kmcp · agentgateway on screen — a conscious
exception to the 26 Oct decision below, for that slide only. The deck is
**26 slides, 64 steps, ≈ 29:40, AUDIT OK on every slide**; the spoken words of
08–08c are the planner's drafts, to be validated by Oscar; see **Open items**
for the time decision and the small follow-ups (07's stale bridge note, 09's
opening, 08c's optional polish). Details per slide in the «Built (29 Oct
2026)» paragraph of §08, §08a, §08b and §08c.

---

## 01 · title — *GitOps in InnerSource: A Roadmap for Enterprise Infrastructure Governance* (0:30 · JD)

**Why this slide.** The accepted title, the two names and the topic in one
sentence: the audience should know what the talk is about before anyone
speaks.

**On screen.** The template's `teal title-slide` (the committee card on 16:9)
with a **two-speaker variant**: pill *InnerSource Summit 2026 · Online*, the
title as is, under it one subtitle line in the band's dark teal:
*What if infrastructure could be an InnerSource project too? Not a module here
and a component there: the whole platform.* Two names in the card's red
(*Oscar Lobaton* · *Juan David Arguello Plata*), each with a role line, two
circular photos on the right (`assets/headshot.jpg` for Juan David;
`assets/oscar.jpg` to add ⚠️). Footer band: date, event URL, `#InnerSourceSummit`.

**Content.** Title · subtitle question · two names + roles · date.

**Spoken.** Introductions by the host; first words belong to 02. If the
session starts with screen share before the host hands over, show the
template's `night cover` as a holding slide (it is not counted in the 23).

**Honesty / verify.** Oscar's role line and company ⚠️. The subtitle reuses
the "what if" sentence of the abstract and of the LinkedIn post, so the three
surfaces say the same thing.

**Built (26 Oct 2026).** `teal title-slide duo`, `data-title` *Title*; no h2: the h1 carries the title and the "what if" subtitle. One entry step (0: h1 enters, photos pop; nothing spoken). Deviations: Oscar's card first (left); his role reads «Role · Company …» in muted and a dotted «photo» marker stands in for `assets/oscar.jpg`; a date pill (*12 Nov 2026*) sits above the event pill. Rubric 5/4/5/4/4.

---

## 02 · who-we-are — *Who we are, and why this talk* (1:00 · both)

**Why this slide.** Two speakers need one slide, and the vantage point (a
holding group, an InnerSource program) is the credential that makes the rest
credible.

**On screen.** `content light`, kicker *Who we are*, `cols2` with one `card`
per speaker: circular photo, name, role line, two bio lines, LinkedIn handle.
Under both cards a single `callout`: **Why us.** *We work inside a holding
group: several companies, several platform teams, the same problems arriving
one after another. This talk is the roadmap we wish we had.*

**Content.**
- **Juan David Arguello Plata** — InnerSource Program Lead, Credicorp · MSc
  Computer Science (Bath), Postgraduate in AI & ML (UT Austin) · Kubestronaut.
- **Oscar Lobaton** — ⚠️ role, company, two lines (what Oscar owns: platform?
  infrastructure? security?), LinkedIn.

**Spoken.** Each speaker: one sentence, name and what they do all day.
Then Juan David: the vantage point line from the callout, and the promise:
*by the end you'll have a five-stage roadmap and four mechanisms you can
take back to your own platform repo.*

**Honesty / verify.** The bio lines for Juan David come from the Istio Day
deck (slide 0b). "Credicorp" is on the committee card, so naming the holding
is fine; do not name subsidiaries unless Oscar's company is one and Oscar
agrees. Keep the company's internal status out of this slide: the talk is a
roadmap (see the LinkedIn notes).

**Built (26 Oct 2026).** `content light`, h2 *Who we are, and why this talk* (no kicker; `data-title` same). Steps: 0 the two cards stagger in (each speaker, one sentence) · 1 the **Why us** callout (Juan David: the vantage-point line, then the promise). Deviations: Oscar's card first; his card shows a muted ⚠ bio placeholder (*what Oscar owns…*), *Role, Company*, */in/handle* and the «photo» marker; Juan David's bio in two lines (MSc · Kubestronaut / Postgraduate). Rubric 4/4/5/4/4.

---

## 03 · innersource-registry — *InnerSource in one picture: the internal registry* (1:30 · JD · hero)

**Why this slide.** The whole talk rests on one analogy: InnerSource works
because artifacts are **published once and consumed many times**, like PyPI
or Maven inside the company. If this picture lands, every later slide is
"the same picture, for infrastructure".

**On screen.** `content light`, kicker *Part 1 · The basics*, title
*InnerSource in one picture*. Figure, **hub-and-spoke** model, pieces in
drawing order:
1. Centre: a hexagon (the summit logo's shape) labelled **internal registry**,
   with a small caption *your PyPI · Maven · npm · container registry*.
2. Left, three producers publishing into it, each a packaged box: **library**
   (a framework, a SDK), **template** (a service skeleton, a pipeline), **service**
   (a container image + its chart). Arrow label: *publish, versioned*.
3. Right, consumers across companies (three small company tiles) pulling from
   it. Arrow label: *consume, pinned to a version*.
4. A dashed arrow from a consumer back to the registry: *contribute back:
   a pull request, reviewed by a Trusted Committer*.
Side column (right of the figure, three bullets): **Contributor** · **Trusted
Committer** · **Consumer**, one line each. One `callout`: *An artifact is
packaged or containerized once; whoever needs a change contributes it instead
of waiting for it.*

**Content.** Registry hub · publish / consume / contribute arrows · three
roles · callout.

**Spoken.**
> InnerSource is open source practice inside the company walls. The part that
> makes it work is boring: a registry. A team packages a framework, a template
> or a service, publishes it with a version, and any other team pulls it. When
> the consumer needs something the artifact doesn't do, they don't open a
> ticket: they open a pull request, and a Trusted Committer reviews it. The
> registry is the InnerSource Portal made concrete. Keep this picture: the rest
> of the talk draws it again with different boxes.

**Honesty / verify.** "InnerSource Portal" and "Trusted Committer" are names
of patterns in the InnerSource Commons patterns book ⚠️ (verify spelling and
that the Portal pattern still exists under that name at
patterns.innersourcecommons.org). The three roles are stated the way the
audience uses them; don't invent a fourth.

**Built (26 Oct 2026).** `content light`, h2 *Part 1 · The basics* + **Publish once, consume many, contribute back**; the section title is the `.sub` line and the `data-title`. Figure `03-innersource-registry-hub.svg`. Steps: 0 the registry hexagon and its caption («a registry») · 1 the three producers and the *publish* arrows («publishes it with a version») · 2 the company tiles and *consume · pinned* («any other team pulls it») · 3 the dashed *contribute back (PR) · reviewed by a Trusted Committer* arrow, the three roles and the callout («they open a pull request»); publish/consume dim at 3. Deviations: each company tile carries a `v1.4.0` pin; the arrow labels are the registry grammar (publish / consume · pinned / contribute back (PR)), not the long sentences of «On screen»; the role lines are one illustrative sentence each. Rubric 5/4/5/4/4.

---

## 04 · the-pace — *The pace: DevOps → Platform Engineering → Agentic Platforms* (1:30 · JD)

**Why this slide.** The abstract's second paragraph: everything is
accelerating, and a holding sees the same mistakes repeated per company. It
ends on the question that is the thesis and doubles as the map of the talk.

**On screen.** `content dark`, kicker *Part 1 · The basics*. Three `steps`
(hexagon badges 1–3) across the top: **DevOps** · **Platform Engineering** ·
**Agentic Platforms**. Under each, two lines: *who builds infrastructure* and
*what governance is asked for*. Under the row, a strip of three company tiles
(A · B · C), each with its own slightly different stack and the same three
incident labels (*same outage · same audit finding · same re-platforming*).
Bottom `callout` in yellow: **What if infrastructure could be a reusable
framework too? Not single components: a whole suite, extensible and
customizable to each company.**

**Content.**
- **DevOps** — every team runs its own pipeline and its own infrastructure
  code · governance by tickets and reviews.
- **Platform Engineering** — a platform team offers golden paths and
  self-service · governance by the platform's defaults.
- **Agentic Platforms** — agents consume and change the platform through tools
  · governance must hold on every action, human or not.
- **The five levels on screen** (bottom to top, one per storey, each with its
  one literal line): **0 DevOps & DORA** — every team runs its own pipeline
  and its own infrastructure code · **1 InnerSource** — one shared platform:
  PRs, Trusted Committers, guardrails · **2 GitOps & releases** — canary and
  blue-green releases; merged means deployed · **3 Platform Engineering** — a
  platform team offers golden paths and self-service · **4 Agentic
  Platforms** — agents consume and change the platform through tools.
- **In a holding** — N companies × the same platform, rebuilt N times.
- The question (callout).

**Spoken.**
> Every company wants to keep its pace. DevOps gave each team its pipeline;
> InnerSource gave the group one registry for code; GitOps gave it releases
> from git; Platform Engineering gave them golden paths; and now agents want
> to use those paths too. From inside a holding you see the cost of that pace: each company
> builds its platform again, with slightly different versions, and hits the
> same outage and the same audit finding a few months apart. We already solved
> this for code with the registry. So: what if infrastructure could be an
> InnerSource project too? Not a module here and a component there, but the
> whole suite. That question is the rest of this talk: parts 2 and 3 are the
> artifacts, 4 is the governance, 5 is the agentic era.

**Honesty / verify.** The incident labels are illustrative; if a real,
anonymised example from the group can be told in one sentence, use it here and
mark it as real. The three-stage arc is the abstract's own wording.
Pending: slide 20 must adopt the same five names and order (0 DevOps & DORA ·
1 InnerSource · 2 GitOps & releases · 3 Platform Engineering · 4 Agentic
Platforms) so that its stage 1 becomes "the step this talk is about"; not done
yet. Real brand logos on towers of different heights read as a maturity ranking
(Credicorp highest, Yape lowest): confirm with Oscar before rehearsal, or
equalise the heights.

**Built (28 Oct 2026).** `content dark`, h2 *Part 1 · The basics* + **The pace keeps rising; the mistakes repeat**; `data-title` = section title; callout, voice and time unchanged. Fourth build (the user asked on 28 Oct to «switch InnerSource after DevOps»): the five stage blocks in the right column (`left: 604px`; neutral hexagonal badge 0–4 on `--surface-2` + h3 at 20 px + one literal line at 17 px; `.stage s0…s4` at `top` 260 · 208 · 156 · 104 · 52, dashed `--muted` level lines to the towers, all in ink) now read, bottom to top: 0 **DevOps & DORA** · *every team runs its own pipeline and its own infrastructure code* · 1 **InnerSource** · *one shared platform: PRs, Trusted Committers, guardrails* · 2 **GitOps & releases** · *canary and blue-green releases; merged means deployed* · 3 **Platform Engineering** · *a platform team offers golden paths and self-service* · 4 **Agentic Platforms** · *agents consume and change the platform through tools* — each level keeps its own line; only the content of s1–s3 moved, badges, styles and positions did not. Figure `04-the-pace-towers.svg` (560 × 320, top-left of `.body`; no text inside, tokens only): the same five-storey building built three times inside the same dashed ghost silhouette (built floors Yape 0–1 · BCP 0–2 · Credicorp 0–2 plus the scaffold cage on storey 3, now Platform Engineering), with one change edited by the builder without the artist: the red, cracked storey (the only red; a separate piece that enters at step 2) moved from storey 1 down to the **ground floor** in all three towers (`f04-broken-a/b/c` translated +52 px in y, windows and cracks inside storey 0; `aria-label` updated) — because with the new order storey 1 is InnerSource, the registry the three brands already share on 03, and the level-0 line is exactly the floor each company rebuilds. Company markers unchanged: the three brands of 03 as `<img>` overlays (44 px, rounded) on a `--teal-800` chip, logo only, over the crane masts, Yape · BCP · Credicorp left to right (the BCP wordmark still gets its CSS `scale(1.5)`; asset untouched). One row under figure and blocks (`.hold`, top 340 px): *In a holding: N companies × the same platform, rebuilt N times* and the three red `.tag`s (*same outage · same audit finding · same re-platforming*) once, at 17 px; the yellow `.callout` anchored at the bottom (the only yellow). Steps: 0 h2 and the towers with the slide (ground floor still teal) · 1 the five blocks and level lines `stagger` bottom to top («DevOps gave each team its pipeline; InnerSource gave the group one registry for code; GitOps gave it releases from git; Platform Engineering gave them golden paths; and now agents want to use those paths too») · 2 the logos `pop` (`data-delay` 0/120/240), the red ground floors, then the holding row (`rows`; «From inside a holding you see the cost») · 3 the callout (`enter`; «So: what if…»). AUDIT OK. Deviations from «On screen» (declared in the roadmap): the five levels in the new order instead of the abstract's three stages; the red storey on the ground floor; brand markers over the crane masts instead of a strip of three tiles; the incident labels once, shared, in the row under figure and blocks; the scaffold only on Credicorp; the CSS zoom on the BCP logo. Notes: cue 1 *the five levels, bottom to top* with the sentence above (the former «InnerSource is the storey nobody in the group has built yet» is gone: all three towers now have storey 1); cue 2 *the companies land on their cranes; the red ground floor; the shared incident labels*; cue 3 *the yellow question*; for the speaker only: level 0 is measured with DORA, level 4 is a marketplace of agents, skills and MCP tools; the warn keeps everything from the third build (the five-level scale is this talk's own framing, not CMMI; the brands are the ones from 03 and the tower heights are illustrative, not a maturity assessment — confirm with Oscar / the brands or equalise the heights; the red storey and the incident labels are illustrative; a real, anonymised example if there is one, marked as real; never "we run this") and adds one sentence: *the red storey is level 0 by design (its own line: every team runs its own pipeline and its own infrastructure code), not InnerSource — InnerSource (storey 1) is the registry all three already share for code*. Rounds: builder v4 → reviewer r0 conforme 5/5/5/5/4, approved. Rubric 5/5/5/5/4.

---

## 05 · iac-layers — *OpenTofu / Terraform: infrastructure in layers* (1:15 · OL)

**Why this slide.** The first building block, explained from zero: generic
infrastructure is built in **layers, one on top of the other**, and each layer
is a versioned module — an artifact.

**On screen.** `content light`, kicker *Part 2 · Infrastructure as
artifacts*. Figure, **layered stack** model (five slabs, drawn bottom to top,
each a rounded bar with a module name and a version tag on the right):
1. **Networking** — VPC, subnets, routing, peering · `module net v2.3`
2. **Identity** — IAM roles, groups, policies · `module iam v1.8`
3. **Compute** — VMs, node pools · `module compute v3.0`
4. **Kubernetes clusters** — control plane, add-ons bootstrap · `module k8s v4.1`
5. **Edge** — load balancers, DNS, certificates · `module edge v1.2`
Thin arrows up the left side labelled *outputs become the next layer's
inputs* (VPC id → subnets for nodes → cluster name → DNS records). The five
labels painted on the bars read **Networking · Identity · VMs · K8s cluster ·
DNS** (the clip's names; VMs' detail line is *node pools*); the concern lines,
versions and arrows are the ones above. Right column, three bullets + a
`callout`. Last beat (step 3): the clip `assets/IaC-building.mp4` (1280 × 720,
10 s, muted) fades in over the figure, covering the whole 740 × 434 slot, plays
**once** and holds on its last frame — the same five-storey building, opened
like a dollhouse, each floor a module with its files; the three bullets enter
with it and the callout lands when the clip has ended.

**Content.**
- **One layer per concern**, each its own state: a DNS change never re-plans
  the network.
- **Each layer is a module** with inputs, outputs and a version; modules live
  in a module registry.
- **Outputs are the IDs** (VPC id, cluster name, role ARNs) that the company's
  repo will reference later (slide 12).
- Callout: *A layer is an InnerSource artifact: published, versioned, pinned,
  contributed to.*

**Spoken.**
> Infrastructure as code starts with OpenTofu, or Terraform if you prefer the
> original name. The useful habit is to build in layers: networking at the
> bottom, identity, compute, the Kubernetes clusters, and at the top the
> entry points: load balancers, DNS, certificates. Each layer is a module
> with a version, and each layer's outputs are the inputs of the next. Those
> outputs, the VPC id, the cluster name, the role ARNs, are the IDs you will
> see again when we get to the company's repo.

**Honesty / verify.** Layer names and versions on the figure are
illustrative; use the real layer names of the group's modules if they can be
shown. Say "OpenTofu / Terraform" once on the slide and "OpenTofu" afterwards
(CLAUDE.md §5). Remote-state vs. data-source wiring is a notes-level detail,
not a slide line. The step-3 clip is an AI-generated illustration of the
callout, not an image of the group's registry; the floor names and the `v3.0`
plate are illustrative (the same as the stack; `v3.0` is `module compute`).
The seven files it shows are the conventional anatomy of a module (`main.tf`
`variables.tf` `outputs.tf` `versions.tf` `README.md`) plus the two
InnerSource files the deck already names (`CODEOWNERS`, `CONTRIBUTING.md`);
`examples/` and `tests/` only if asked. Known defects of the asset's render:
in the final frame (the one the audience and the PDF see) the Identity floor is
missing and the back wall of the top floor shows an illegible word next to
DNS; during the rise a floor label is duplicated for an instant. The clip is
shown cropped (about 4 % per side and 8 % at the bottom, via `object-view-box`)
to hide a second "Networking" label at the base of that final frame; the
missing Identity floor and the illegible word remain visible. Remedy:
regenerate the clip from `prompts/05-module-building-video.md` (same mp4 file
name), re-extract `IaC-building-last.png`, and drop the crop if it is no
longer needed. The spoken line still says *compute, the Kubernetes clusters,
… the entry points* while the screen says VMs / K8s cluster / DNS: the voice
explains what the label abbreviates. The slide does not depend on the clip: if
it fails to load, the stack stays underneath.

**Built (28 Oct 2026).** `content light`, h2 *Part 2 · Infrastructure as artifacts* + **OpenTofu / Terraform: one module per layer**; `data-title` = section title; voice, time, bullets and callout unchanged. Second build (the user asked on 28 Oct to include `assets/IaC-building.mp4` «as an analogy of how every floor of a building, representing a TF module, is also an InnerSource asset»). Figure `05-iac-layers-stack.svg` (740 × 434, layered stack, four wires up the left side with the ID labels, `cap` *outputs become the next layer's inputs*) edited by the builder without the artist: the five `.ttl.nm` now read **Networking · Identity · VMs · K8s cluster · DNS** (the clip's names: Compute → VMs, Kubernetes clusters → K8s cluster, Edge → DNS), the VMs detail line is *node pools*, `aria-label` updated; ids, versions (`module net v2.3 … module edge v1.2`), concern lines and arrows as before. Steps: 1 the five slabs `stagger` up from the bottom («networking at the bottom, identity, compute…») · 2 the arrows `draw` («each layer's outputs are the inputs of the next») — both unchanged · 3 the clip: `<video class="clip screen-only" … muted playsinline preload="auto" data-step="3" data-effect="fade" data-play-at="3">` fades in over the figure (`.p05 .fig` is `position: relative`; `.clip` absolute, 740 × 434, `object-fit: fill` with `object-view-box: inset(0 77.7px 60.4px 77.7px)` to crop the asset's stray base label), plays once from the start when step 3 enters with its score and holds on its last frame (rewinds and stops below step 3 or on another slide; never loops); `<img class="clip print-only" src="assets/IaC-building-last.png" alt="…">` stands in for the PDF (`?print=1` hides every `video`); the three bullets enter at the same time (`rows`) and the callout `enter`s with `data-delay="10000"`, as the clip ends («Those outputs, the VPC id…»). AUDIT OK. Deviations from «On screen» (declared in the roadmap): the three label names and the VMs detail line (aligned to the fixed asset); the clip itself. Notes: spoken text unchanged; cue 3 *the stack becomes a building: the clip plays once (10 s), the three bullets, and the callout lands as the clip ends*; the warn keeps the earlier lines (illustrative names and versions; "OpenTofu / Terraform" once; remote state vs. data sources in notes) and adds the clip's provenance, the seven files, the known render defects, the crop and the regeneration remedy (see Honesty / verify). Rounds: builder r0 + r1 (crop via `object-view-box`, `alt` text, warn) · reviewer r0 iterar 3/4/4/4/4 → r1 approved 4/4/4/4/4, with a reserve on the asset (missing Identity floor and illegible word in the final frame until the clip is regenerated). Rubric 4/4/4/4/4.

---

## 05a · penthouse — *The penthouse: Helm extends the cluster, and InnerSource with it* (1:00 · OL)

**Why this slide.** Added 29 Oct 2026 at the user's request ("a copy of slide
5" with a diagram of the Kubernetes cluster as *the penthouse*); reframed the
same day after the first build. It sits between the layered stack (05) and the
registry (07; the chart-anatomy slide 06 was removed on 29 Oct): the audience has just watched the building rise; now the
camera stays outside, climbs to the top floor, and the roof comes off. **The
star is Helm**: Kubernetes ships only a small core; Helm adds everything that
makes the cluster a platform, room by room, and because each of those rooms is
a chart, **InnerSource reaches what runs inside the cluster**: published,
versioned, pinned, contributed to, like the modules on the floors below.

**On screen.** Same anatomy as 05: `content light`, kicker *Part 2 ·
Infrastructure as artifacts*, h2 **Helm extends InnerSource into the
cluster**; `.grid` 740 px + 1fr: left the figure (740 × 434, an SVG, no
clip), right three bullets + a `callout`. Figure, **building seen from
outside, top cut open**: the top of 05's building, roof removed, seen from a
garden terrace in front of it. Above the cornice, centred, a **rooftop sign**
on two short legs: a white plate with the **Helm logo** (54 px, the largest
mark in the picture), *Helm* and `helm install`. The penthouse (y 70–358):
thick teal outer walls with a cornice; **inside the frame**, top left, the
title *The penthouse* with *roof off* beside it, top right the legend ⬡ *= a
Helm chart*; in the centre the **Kubernetes logo** (40 px, in place of any
title; no *what the cluster ships with* line), four solid teal rows **API
server · etcd · scheduler · controller manager**, three *node* chips and *a
kubelet on every node*; around it five rooms, each a white box with a small
teal hexagon by its name (= a chart), one line of purpose in the user's
words, and the project's logo in its free corner:
1. **Crossplane** — *self-service provisioning*
2. **Tekton** — *governs the DevOps strategy*
3. **OpenCost** — *evaluates platform costs*
4. **OpenTelemetry & Prometheus** — *observability* (two logos)
5. **Istio** — *security, observability, resilience* (a band along the floor:
   the corridor every room opens onto)
In front (y 358–400): the **garden terrace**, a pale ground with a railing,
three planters with round shrubs and a small tree at each end. Bottom band:
one closed floor of the building as a solid teal band with window strips, cut
by the bottom edge, like the floors of 05's clip. No arrows, no registry
hexagon, nothing yellow (this slide is not the registry). Logos are `<img>`
overlays (`assets/logos/`: helm, kubernetes, crossplane, tekton, opencost,
opentelemetry, prometheus, istio), never `<image>` inside the SVG.

**Content.**
- **The core is what Kubernetes ships:** API server, etcd, scheduler,
  controller manager, a kubelet on every node. It runs containers, not a
  platform.
- **Helm adds the rest, room by room:** Crossplane, Tekton, OpenCost,
  OpenTelemetry & Prometheus, Istio; each a named project, each a chart.
- **Each chart is an InnerSource artifact:** published to the registry,
  consumed by every cluster at a pinned version, contributed back with a pull
  request.
- Callout: *Helm carries InnerSource into the cluster: every chart is
  published, versioned, pinned, contributed to.*

**Spoken.** (planner's draft, revised 29 Oct 2026, to be validated by the
speakers ⚠️)
> Now climb to the top of that building: the Kubernetes floor, the penthouse,
> with the roof off. What Kubernetes itself ships is small: an API server,
> etcd to remember the state, a scheduler, a controller manager, and a kubelet
> on every node. That core runs containers; it does not run a platform. Helm
> is what adds the rest. Everything around the core came in through one door,
> helm install, room by room: Crossplane, so teams can provision what they
> need themselves; Tekton, to govern the DevOps strategy, the pipelines;
> OpenCost, to see what the platform costs; OpenTelemetry and Prometheus, for
> observability; and Istio, for security, observability and resilience across
> all of it. Each room is a Helm chart: a package with a name and a version.
> And a chart is an InnerSource artifact like the modules on the floors below:
> published to the registry, consumed by every cluster at a pinned version,
> contributed to with a pull request. That is how InnerSource reaches what
> runs inside the cluster. And where do modules and charts live? That is the
> next slide.

**Honesty / verify.** The spoken text is a planner's draft in the deck's
register, not yet read by Oscar or Juan David ⚠️; at ≈ 165 words it runs
≈ 1:05, so 1:00 is a proposal ⚠️ (trim "like the modules on the floors below"
first; total ≈ 26:40). The five projects are the user's list of 29 Oct 2026
and illustrative of the model: confirm them with the group ⚠️. They are not
the same list as the controllers of the removed slide 06 (only Crossplane was
on both); both lists are examples, not an inventory, and the deck never says
"we run this". Slide 06 (Helm: a chart is a package: `Chart.yaml`,
`templates/`, `values.yaml`, `charts/`, pushed to an OCI registry; applications
vs. controllers) was removed from the deck on 29 Oct 2026 at the user's
request, so this is now the deck's only Helm slide: the one-sentence definition
in the voice ("a package with a name and a version") carries it, the chart
anatomy is answered from the removed slide's notes (`deck/removed/06-helm.html`,
§06) if asked, and the bridge now points to 07 (*And where do modules and
charts live? That is the next slide.*). "Published to the registry … pinned version … pull request" is the
grammar fixed in 03 (publish · consume · pinned · contribute back), applied to
charts; 07 then says the same for modules, charts and images in one picture.
In 05's stack the DNS layer sits *above* the K8s cluster; "the penthouse" is
the user's name for the cluster floor, and the figure shows nothing above it
but Helm's rooftop sign (the edge layer would be the roof gear, not a floor:
say nothing about it on screen). Since round 2 the sign reads only
`helm install`: *from the registry* left the screen with the arrow, and the
registry is named in bullet 3 and in the voice. Core components are shortened on screen from the
names Kubernetes uses (kube-apiserver, etcd, kube-scheduler,
kube-controller-manager, kubelet). Logos come from the CNCF artwork repo
(`assets/logos/`); `kubernetes-`, `opencost-` and `opentelemetry-icon-color.{svg,png}`
were added on 29 Oct from the cncf/artwork repo: if any file is missing at
build time the room keeps its name and the gap is noted. Bullet 3 on screen
ends at "pull request": its closing sentence *That is how InnerSource reaches
what runs in the cluster.* was dropped in round 1 (manager's decision; the h2
and the callout carry it) and survives only in the spoken text.

**Built (29 Oct 2026).** `content light`, h2 *Part 2 · Infrastructure as artifacts* + **Kubernetes ships the core; charts add the rest** (*charts* in `em`); `data-title` = section title; voice (planner's draft) and time (1:00 ⚠️) as in the roadmap card; bullets and callout literal. Same anatomy as 05 (`.grid` 740 px + 1fr, `.fig` 740 × 434 `position: relative`, bullets 19 px) without the clip. Figure `05a-penthouse-floor.svg` (740 × 434, floor-plan model, by the artist, r0): the floor is a dashed outline (`.box.dash`, rx 16) titled *The penthouse · Kubernetes cluster* (`.ttl.lg`) with *roof off, seen from above* (`.lab.g`) and, top right, the legend as a teal hexagon (`.hex.t`) + *= a Helm chart* (`.txt.lg`, 17 px) over `helm install` (`.edge-lab.mono`); in the centre the white box **Kubernetes core** / *what the cluster ships with*, four solid teal rows (`.box.k`, white text) **API server · etcd · scheduler · controller manager**, three *node* chips and the line *a kubelet on every node* (`.txt.lg`, 17 px); around it five white rooms (`.box.w`, rx 12), each with a small `.hex.t` by its name (`.ttl.lg`, 20 px) and its purpose line (`.txt.lg`): **Crossplane** *self-service / provisioning* (top left) · **Tekton** *governs the DevOps / strategy* (top right) · **OpenCost** *evaluates platform / costs* (bottom left) · **OpenTelemetry & Prometheus** *observability* (bottom right) · **Istio** *security, observability, resilience* as the 708 px band along the bottom. No registry hexagon, no arrows. Logos as `<img class="lg">` overlays, 44 × 44 px, absolute in figure coordinates, in the free corner of each room (never `<image>` in the SVG): `helm-icon-color.svg` by the legend (676, 6) · `crossplane-icon-color.svg` (164, 144) · `tekton-icon-color.png` (664, 144) · `prometheus-icon-color.svg` (664, 300) · `istio-icon-color.svg` (672, 371); no OpenCost or OpenTelemetry logo. Steps: 0 the floor outline and the legend (`dia`), the Helm logo `pop`s at 400 ms · 1 the core (`dia`; «What Kubernetes itself ships is small…») · 2 the five rooms `stagger` in the spoken order Crossplane → Tekton → OpenCost → OpenTelemetry & Prometheus → Istio, each logo `pop`ping at 450 / 540 / 720 / 810 ms («Everything else is added, room by room…») · 3 the three bullets (`rows`) and the callout (`enter`, 600 ms; «Each of those rooms arrives as a Helm chart…»). AUDIT OK. Deviations from «On screen» (declared in the roadmap): logos sit in the free corner of each room rather than by the name (the name keeps the hexagon; the corner keeps the ≥ 17 px text clear); the legend takes two lines. Content deviations, declared in the roadmap card: "Helm chart" said and written one slide before 06 defines it (one-sentence definition in the voice + bridge *The next slide opens one*); the five projects are illustrative and differ from 06's controllers; "the penthouse" names the cluster floor although 05's stack has DNS above it (notes only). Notes: cues 1 *the core* · 2 *the five rooms, in this order* · 3 *the bullets and the callout*; the `warn` carries the Honesty / verify items (planner's draft and 1:00 to validate ⚠️, total ≈ 27:40; the project list to confirm with the group, not 06's list, not an inventory; the Helm-chart term order, brief §8.7; DNS above the cluster in 05; shortened core names; no OpenCost / OpenTelemetry logo, Prometheus alone in the shared room; never "we run this"). Rounds: builder r0 + one retouch after review (legend *= a Helm chart* raised to `.txt.lg` 17 px; a *NODES* label over the chips removed) · reviewer r0 approved 5/4/5/4/5 (conforme). Rubric 5/4/5/4/5. **Rebuild requested 29 Oct (round 1), after the user saw the slide:** (1) the frame becomes the building seen from outside, roof off (thick walls, cornice, closed floors with window strips below); (2) Helm is the star: its logo, the largest and highest piece, above the building, with one wide `helm install · from the registry` arrow into the penthouse; (3) *Kubernetes cluster* leaves the figure title: the Kubernetes logo sits in the core block instead of the words *Kubernetes core*; (4) OpenCost, OpenTelemetry and Kubernetes logos added (`assets/logos/`); (5) h2, bullets, callout and spoken text reframed on the main message «Helm extends InnerSource into the cluster». Steps stay three; the core, the rooms and their texts are kept and re-laid out; see the roadmap card (`rehacer`).

**Rebuilt (29 Oct 2026, round 1).** `content light`, h2 *Part 2 · Infrastructure as artifacts* + **Helm extends InnerSource into the cluster** (*InnerSource* in `em`); `data-title` = section title (*The penthouse: Helm extends the cluster, and InnerSource with it*); voice (planner's revised draft) and time (1:00 ⚠️) as in the roadmap card. Same anatomy as 05 (`.grid` 740 px + 1fr, `.fig` 740 × 434 `position: relative`), right column tighter than 05's and accepted as such: bullets 19 px, line-height 1.33, 12 px margins, callout 12 px above. Figure `05a-penthouse-building.svg` (740 × 434, by the artist, r0 + r1), the building seen from the street with the roof off: outer walls `rect.box.wall` (x 8, y 70, 724 × 310, rx 6) and a `rect.cornice` (4, 66, 732 × 8), both styled in the slide's `<style>` (`.wall` stroke teal-700 3 px, overriding the shell's `.box` stroke; `.cornice` fill teal-700); two closed floors below (teal-700 bands at y 384 and 412, 22 px high, each with 17 teal-200 window strips of 28 × 8, cut by the bottom edge); title *The penthouse* (`.ttl.lg`) with *roof off, / seen from the street* (`.lab.g`, two lines); top right the legend `.hex.t` + *= a Helm chart* (`.txt.lg`, right-aligned at x 724). Inside, centre: the white core box (254, 82, 232 × 228) with the **Kubernetes logo** in place of the words *Kubernetes core* (no *what the cluster ships with* line), four solid teal rows of 26 px (`.box.k`, white `.ttl`) **API server · etcd · scheduler · controller manager**, three *node* chips (62 × 24) and *a kubelet on every node* (`.txt.lg`). Around it four rooms (`.box.w`, 216 × 108, rx 12) with a `.hex.t` by the name (`.ttl.lg`) and the purpose line (`.txt.lg`): **Crossplane** *self-service / provisioning* (top left) · **Tekton** *governs the DevOps / strategy* (top right) · **OpenCost** *evaluates platform / costs* (bottom left) · **OpenTelemetry & Prometheus** *observability* (bottom right), plus the **Istio** band (712 × 44) *security, observability, resilience* along the floor. Top band: *Helm* (`.ttl.lg`, x 284) over `helm install · from the registry` (`.edge-lab.mono`) and one arrow `path.ln.wire` `M 242 68 V 300` (`marker-end` `#ar-teal`) dropping through the open roof to the core's level, left of the core. No registry hexagon, nothing yellow. Eight logos as `<img class="lg">` overlays in figure coordinates (never `<image>` in the SVG): Helm 64 px at (210, 2) · Kubernetes 40 px at (350, 86) · Crossplane (186, 148) · Tekton (682, 148) · OpenCost (186, 268) · OpenTelemetry (642, 268) and Prometheus (682, 268), two of 36 px in the shared room · Istio (680, 326); all others 36 px. Steps: 0 the building, title, subtitle and legend (`dia`) · 1 the core (`dia`) with the Kubernetes logo `pop`ping at 300 ms («What Kubernetes itself ships is small…») · 2 Helm first — its logo `pop`s with the step and the *Helm* label and the arrow enter (`dia`) — then the five rooms `stagger` from 600 ms in the spoken order, each logo `pop`ping at 700 / 800 / 900 / 1000 / 1060 / 1120 ms («Helm is what adds the rest. Everything around the core came in through one door…») · 3 the three bullets (`rows`) and the callout (`enter`, 600 ms; «Each room is a Helm chart…»). AUDIT OK. Deviations from the roadmap card, decided by the manager in round 1: bullet 3 drops its last sentence *That is how InnerSource reaches what runs in the cluster.* (the h2 and the callout carry it; the voice keeps it); the core box has no *what the cluster ships with* line (the logo replaces the title); two closed floors, not one. Notes: cues 1 *the core, Kubernetes* · 2 *Helm, the arrow, the five rooms in this order* · 3 *the bullets and the callout*; the `warn` carries the Honesty / verify items (revised draft ≈ 165 words ≈ 1:05, trim «like the modules on the floors below» first, total ≈ 27:40; the project list to confirm, not 06's list, not an inventory; the Helm-chart term order, brief §8.7; 03's grammar applied to charts, 07 repeats it; DNS above the cluster in 05, only the Helm logo above the penthouse; shortened core names; logos from the CNCF artwork repo as HTML overlays; never "we run this"). Rounds: builder r0 (rebuild) + r1 (four changes after review) · reviewer r1 iterar 4/3/3/4/5 → r2 approved 5/4/5/4/5 (conforme). Rubric 5/4/5/4/5.

**Rebuilt (29 Oct 2026, round 2).** Only the figure and the logo positions changed; h2, `data-title`, bullets, callout, voice, time and the notes' spoken text are those of round 1. Why: the user's feedback on round 1 («I was expecting to see other kind of frame. Not only the street, but some arrangements (e.g., a garden). Additionally, it was ok to have the "Penthouse" title inside the frame» · «that down-arrow don't make much sense and looks awful»). Figure `05a-penthouse-building.svg` reworked by the builder without the artist: step 0 `dia` = `f05a-building` (walls `rect.box.wall` 8, 70, 724 × 288, rx 6 + `rect.cornice` 4, 68, 732 × 6; **inside** the frame the `.ttl.lg` *The penthouse* at (20, 96) with the `.lab.g` *roof off* beside it and, top right, the legend `.hex.t` + *= a Helm chart* right-aligned at x 722; *seen from the street* no longer exists) + `f05a-terrace` (the garden terrace in the foreground: `.ground` teal-100 8, 358, 724 × 40; a `.rail` railing teal-700 2 px, one bar at y 388 with posts every 24 px; three `.box.k` planters 76 × 14 at x 112 / 332 / 552 with three round shrubs each, teal-600 / teal-700 with teal-200 highlights; a small tree at each end, x 38 and 702) + `f05a-facade` (one closed floor, a `.cornice`-filled band 8, 400, 724 × 34 with 17 teal-200 window strips 28 × 9, cut by the bottom edge) · step 1 `f05a-core` (`dia`): white box 254, 104, 232 × 204, the Kubernetes logo 40 px at (350, 108) `pop`ping at 300 ms, four `.box.k` rows of 24 px (y 150 / 177 / 204 / 231), three *node* chips 62 × 22 (y 260), *a kubelet on every node* (y 299) · step 2: first `f05a-helm` (`dia`), **Helm's rooftop sign** centred over the cornice — white plate `.box.w` 254, 2, 232 × 60, rx 10 with *Helm* (`.ttl.lg`, x 330) over `helm install` (`.edge-lab.mono`), the Helm logo `<img>` 54 px at (264, 5) on the plate's left, and two short `.leg` posts 4 × 9 teal-700 at x 274 and 462 joining the plate to the cornice — while the logo `pop`s with the step; then the five rooms `stagger` from 600 ms (216 × 98 at y 104 / 210; Istio band 14, 316, 712 × 36) with their logos `pop`ping at 700 / 800 / 900 / 1000 / 1060 / 1120 ms (36 px; Crossplane 186, 162 · Tekton 682, 162 · OpenCost 186, 268 · OpenTelemetry 642, 268 · Prometheus 682, 268 · Istio 32 px at 684, 318) · step 3 unchanged. **The arrow `helm install · from the registry` no longer exists**: the sign says only `helm install`; the registry is named in bullet 3 and in the voice. Slide CSS adds `.ground`, `.leg` and `.rail` to `.wall` and `.cornice` (tokens only, no new colour). AUDIT OK (652 / 654). Deviations from round 1's «On screen», declared in the roadmap: no arrow; title and legend inside the frame; terrace instead of a second closed floor; Helm logo 54 px on the sign rather than 64 px free-standing. Notes: cue 2 still reads *Helm, the arrow, the five rooms in this order* and the `warn` still says *above it there is only the Helm logo*: read "the sign" for both (the fragment's notes were not retouched in round 2). Rounds: builder r2 (no artist) + one retouch (the two legs under the sign) · reviewer r3 approved 5/4/5/4/5 (conforme). Rubric 5/4/5/4/5.

**Notes updated (29 Oct 2026, after slide 06 was removed).** Manager's edit of the fragment's notes only (no visual change): the bridge became *And where do modules and charts live? That is the next slide.*; in the `warn`, the term-order line (brief §8.7) was replaced by the note on the removed slide 06 (anatomy answered from `deck/removed/06-helm.html` if asked), «06's controllers» became «the controllers of the removed slide 06», and the total reads ≈ 26:40.

---

## 06 · helm — *Helm: packaging applications and controllers* (1:00 · OL)

**Removed from the deck (29 Oct 2026).** The user asked to remove slide 7, which
on screen was this one (after 05a); 05a is now the deck's only Helm slide.
Fragment `deck/slides/06-helm.html` and figure `deck/figures/06-helm-cluster.svg`
are kept in `deck/removed/` (reversible). What absorbs its content: the
one-sentence definition of a chart ("a package with a name and a version") is
spoken on 05a; the chart anatomy (`Chart.yaml`, `templates/`, `values.yaml`,
`charts/`, pushed to an OCI registry; applications vs. controllers) stays in
05a's notes, answered from this section if asked; that charts and images go to
the same registry is said by 07. The section below is kept as written, for
reference.

**Why this slide.** Second building block: what runs *on* the clusters comes
as packages too. The point the audience must keep: **controllers are what
turn a cluster into a platform**, and a chart's values file is the
customization surface.

**On screen.** `content light`, kicker *Part 2*. `cols2`. Left, a `card`
titled **A chart is a package**: a small box diagram with `Chart.yaml`
(name, version), `templates/` (the Kubernetes manifests), `values.yaml` (the
knobs), `charts/` (dependencies), and an arrow *push → OCI registry*. Right,
two shelves as pills + short lists: **Applications** (your services: an API,
a worker, a web app) and **Controllers** (ingress controller, cert-manager,
external-dns, secrets operator, policy engine, Crossplane, Argo CD / Flux
themselves). `callout`: *Applications are what the company ships;
controllers are what make the cluster a platform.*

**Content.** Chart anatomy · two shelves · callout.

**Spoken.**
> Helm is to Kubernetes what a package is to a language. A chart bundles the
> manifests, exposes a values file as its knobs, and is pushed to the same
> kind of registry a container image goes to. We package two kinds of things:
> the applications a company ships, and the controllers that make a cluster
> behave like a platform: ingress, certificates, DNS, secrets, policies, and
> the GitOps engines themselves. Values are how a consumer customizes without
> forking.

**Honesty / verify.** Helm charts as OCI artifacts are GA (Helm ≥ 3.8); fine
to say "the same registry". Keep the controller list to tools the group
actually runs or plans to run ⚠️.

**Built (26 Oct 2026).** `content light`, h2 *Part 2 · Infrastructure as artifacts* + **Helm: controllers make a cluster a platform**; `data-title` = section title. Steps: 0 the chart-anatomy card draws with the slide (inline SVG) · 1 the Applications shelf («the applications a company ships») · 2 the Controllers shelf and the callout («the controllers that make a cluster behave like a platform»). Deviations: none in wording; `values.yaml` is the highlighted chip of the anatomy; the slide has ~4 px of vertical margin left, so nothing can be added. Rubric 4/4/4/4/4.

---

## 07 · the-gap — *Parts are shared, the whole is not: no golden path for a product, no versioned strategy per company* (1:00 · OL)

**Why this slide.** Rewritten 1 Nov 2026 at the user's request. The 29 Oct
version argued the pain of assembling pinned modules and charts by hand
(four cards: Versions, Order, Hands, Owner); the user found the message
present but not effective, and restated what the slide must show: even with
OpenTofu modules and Helm charts in the InnerSource registry, two things are
still missing. (1) **Golden paths**: the parts can be consumed one by one, but
there is no self-service to build a company's *products*, such as a
Kubernetes cluster, a static website or an event-driven backend that
processes user interactions. (2) **Each company's own pace** (slide 04): a
company that wants its DevOps strategy on Tekton, or its platform strategy
with Backstage, has to assemble those pieces again and again. In a holding,
provisioning single modules through InnerSource is not enough; what is
wanted is a versioned strategy from which each company can centrally
provision a whole product. The slide still answers 05a's bridge (*where do
modules and charts live?* — in the same registry) and still names GitOps once,
in the callout, explaining nothing about it (08 does). 09 later defines the
bundle and shows the drift; 07 is the *unit* that is missing, not the drift.
The previous fragment is kept in `deck/removed/07-the-gap-cards.html`.

**On screen.** `content dark`, kicker *Part 2 · Infrastructure as artifacts*,
h2 **Parts are shared; the whole is not** (`em` on *the whole*; 35 characters;
it plants the word 19 scales to the holding). One figure (`svg.dia`
1184 × 374, inline in the fragment) and one callout, no cards:
1. **Left: the registry.** `.hex.y` *the same / registry* (the only yellow)
   with the InnerSource Commons logo nested in its top, and under it the
   OpenTofu and Helm logos on white tiles labelled *modules* · *charts*. One
   solid arrow *consume · pinned* leaves the hexagon and forks (an elbow at
   x 236) into the two frames on the right.
2. **Frame 1 — a whole product** (`.box.dash.bad`, header *a whole product —
   what a team asks for*; red chip *no self-service · assembled by hand*):
   three tiles, **Kubernetes cluster** (logo) *network · compute · charts* ·
   **static website** (drawn browser window) *bucket · CDN · certificate* ·
   **event-driven backend** (drawn user → queue → processor) *queue ·
   functions · storage*.
3. **Frame 2 — a whole strategy** (`.box.dash.bad`, header *a whole strategy
   — what a company asks for*; red chip *no version · assembled N times*):
   **DevOps strategy** under 04's storey badge **0**, with the Tekton logo and
   *Tekton · pipelines, per team* · **platform strategy** under storey badge
   **3**, with the Backstage logo and *Backstage · portal · golden paths* ·
   on the right *× every company*, the three brand chips of 03/04 (Yape ·
   BCP · Credicorp) and *at its own pace*.
4. Bottom `callout`.

**Content.**
- Registry: *the same registry* · *modules* · *charts* · *consume · pinned*.
- Frame 1: *a whole product — what a team asks for* · Kubernetes cluster ·
  static website · event-driven backend · *no self-service · assembled by hand*.
- Frame 2: *a whole strategy — what a company asks for* · 0 DevOps strategy
  (Tekton) · 3 platform strategy (Backstage) · *× every company · at its own
  pace* · *no version · assembled N times*.
- Callout: **Share the whole, versioned:** a product any team can order, a
  strategy any company can adopt at its own pace, provisioned centrally.
  **That layer is what GitOps adds.**

**Spoken.** (draft, 1 Nov 2026, to be validated by Oscar ⚠️)
> Modules and charts live where the code lives: in the same registry,
> published, versioned, pinned. Now take the seat of a team that builds a
> product. Nobody there asks for a module. They ask for a Kubernetes cluster,
> a static website, an event-driven backend to process what users do. Each
> one is several modules and charts, assembled, and the registry offers no
> such thing: there is no golden path to order it, so the team assembles it
> by hand. Now take the seat of a company. Remember the towers: each one
> climbs at its own pace. One wants its DevOps storey, on Tekton; another its
> platform storey, with Backstage, the developer portal. The parts are in the
> registry; the storey is not, so every company assembles it again. Parts are
> shared; the whole is not. What a holding needs to share is the whole,
> versioned: a product any team can order, a strategy any company can adopt
> at its own pace, provisioned centrally. That layer is what GitOps adds.

**Honesty / verify.**
- "The model", never "we run this". The three products and the two strategies
  are the user's examples (1 Nov 2026), illustrative of the pattern, not an
  inventory of the group; the parts lines under each product are
  illustrative too.
- Storey numbers 0 and 3 are 04's levels (0 DevOps & DORA · 3 Platform
  Engineering); *assembled N times* echoes 04's *rebuilt N times*. 04, 07 and
  09 all say "again per company": 07 adds the missing unit (the strategy), 09
  the drift; if it feels repetitive in rehearsal, trim 09's drift tiles, not 07.
- Backstage is not introduced before this slide: the voice introduces it in
  one clause ("the developer portal"); Tekton was introduced on 05a. The
  Backstage icon comes from cncf/artwork (`assets/logos/backstage-icon-color.svg`,
  mint on a deep-teal tile because it does not read on white).
- The three brands are the illustration of the holding used on 03 and 04, not
  a claim about what each company assembles today.
- Spoken draft ≈ 165 words ≈ 1:05 (ceiling 1:15): trim "to process what users
  do" and "the developer portal" first. Total unchanged (≈ 29:40).
- GitOps appears once, in the callout, as the name of the layer; Argo CD and
  Flux are not named (the two-engine rule binds 08–12). Bridge: 08 opens with
  *Here is that layer. A platform is a product, and people consume it at the
  level they choose* (07's stale bridge note «GitOps is a loop» is gone).
- 07 stays out of the cut order (16 → 21); last resort unchanged (its callout
  spoken at the start of 08).

**Built (1 Nov 2026).** Rewritten by the manager in the main session without the crew (user's go after a rendered draft; no planner, builder or reviewer round, so **no rubric yet** ⚠️). `content dark`, h2 as above, `data-title` = the section title, 1:00, voice Oscar. `.body` column with 12 px gap: figure 1184 × 374 + callout (10/22 px padding). Figure inline in the fragment: registry hexagon `f07-registry` (r 63, centre 76 · 112, `.ttl.d.lg` *the same / registry*) with the InnerSource logo overlay (38 × 44), OpenTofu and Helm on 38 px white tiles (+4 padding) at y 204 and 260 with *modules* · *charts* in `.txt.lg`; connectors `M131 112 H284` (step 1, `flow`, `data-to="f07-product"`) and `M236 112 V280 H284` (step 2, `flow`, `data-to="f07-strategy"`), one `.edge-lab` *consume · pinned* at (209, 100); two frames `.box.dash.bad` 888 × 172 (x 288; y 6 and 194; red tint .07, stroke 3) each with a `.ttl.lg` header, a `.txt.lg` subtitle and a solid red chip (`rect.chip` + `.ttl.w` 17 px) at its top right; frame 1 tiles `.box.w` 276 × 118 (x 300 · 594 · 888, y 52) with the Kubernetes logo (44 px overlay) and two drawn pictograms (`.pic`, teal-100 strokes: a browser window; user → queue → processor), `.ttl.lg` names and `.txt.lg` parts lines; frame 2 tiles 330 × 118 (x 300 · 648, y 240) with a storey badge (`polygon.badge`, surface-2, r 20, `.ttl.lg` number 0 / 3), Tekton on a white tile and Backstage on a `--teal-900` tile (38 px), `.ttl` tool name and `.txt.lg` detail; companies group at x 996–1164 (`.ttl` *× every company*, three 52 px brand chips in 04's marker style, `.txt.lg` *at its own pace*). Steps: 0 h2, hexagon, logos `pop` (350/500/600 ms) · 1 frame 1 with its three tiles and the first connector (`flow`), the Kubernetes logo `pop` at 500 ms, the red chip `dia` at 1200 ms («Now take the seat of a team…») · 2 frame 2, the second connector, the tiles and the companies (`flow`), Tekton 500 · Backstage 600 · brands 800/900/1000 ms, the red chip at 1300 ms («Now take the seat of a company…») · 3 the callout (`enter`). `render --slide` AUDIT OK (max-bottom 650/654, 3 steps); `render --deck --audit-only` AUDIT OK on all 26. Notes: cues as above; `warn` with the Honesty / verify items. On-screen names drop the article («Kubernetes cluster», not «a Kubernetes cluster») so they fit at 20 px in 276 px. Previous fragment (four cards, 29 Oct, with the 1 Nov logo retouches) kept as `deck/removed/07-the-gap-cards.html`; `assets/platform-logo.webp` is no longer used by any slide. Rubric: pending (no reviewer round).

---

## 08 · gitops-heart — *GitOps as the heart of platform engineering: every interface converges on one desired state* (1:00 · OL · hero)

**Why this slide.** The audience may not know GitOps, and 07 has just shown
the gap: the assembly is nobody's artifact. This slide gives GitOps as the
heart of platform engineering, not as a tool: a platform is a product that
people consume at different levels of abstraction, every door of that product
writes the same thing — a desired state in Git — and a reconciling loop turns
it into what runs. The loop (repo → controller → actual state → reconcile),
the pull request as the only gate and "merged means deployed" are kept from
the 26 Oct slide; what changes is the frame around them (user's request,
29 Oct; the idea is the user's *From DevOps to DevEx* deck, slides 10, 14
and 15, where reconciliation sits at the centre of the product mindset). The
h2 rhymes on purpose with 19: 08 plants *the heart of the platform*, 19 scales
it to *the heart of the holding*. Redrawn 1 Nov 2026 as a straight pipeline
with coding agents as a fourth door (user's request; see «Rewritten 1 Nov
2026» in the history and the «Built (1 Nov 2026)» paragraph).

**On screen.** `content light`, kicker *Part 3 · GitOps*, `.sub` *from
artifacts to a whole platform*. h2 **GitOps is the *heart* of the platform**.
One full-width figure, a straight pipeline with orthogonal connectors only
(rebuilt 1 Nov 2026 at the user's request; the 29 Oct ring is history below):
1. **The product's doors** — four stacked tiles, each with an image and its
   level of abstraction: **a portal** — *knows no Kubernetes* (Backstage icon,
   as on 07) · **a CLI** — *knows the commands* (drawn `>_` tile) · **a YAML
   request** — *writes the manifest* (drawn document glyph) · **coding
   agents** — *propose, never push* (the user's own illustration, square crop
   of its icon). A bus joins the four into
   one tile **pull request · merged**.
2. **The states** — from the PR, the only dashed arrow enters **desired
   state** — *Git repository* (yellow: the only yellow element, with a git-fork glyph drawn after the
   user's reference `assets/branches-logo.jpeg`). **Argo CD** — *GitOps controller* — *compares · converges ·
   corrects drift* (Argo CD chip; Argo CD alone, user's decision) *reads* it.
   Two vertical arrows close the loop with reality: green down, **merged =
   deployed**; dashed red up, **drift**.
3. **actual state · what runs** — a band with three logo tiles: **cloud
   infrastructure** (AWS · Azure · Google Cloud, the production environment) ·
   **the cluster** (Kubernetes) · **applications** (Helm · Crossplane).
`callout`: **"Merged" means "deployed".** The four OpenGitOps principles stay
off screen (notes only); *Kubernetes API + CRD* left the screen too.

**Hover / keys 1–4 (2 Nov 2026).** A preview layer on the figure, not a new
step (user's request: show how each actor's will becomes a PR that triggers
the reconciliation between desired and actual state). Hovering a door — or
pressing **1–4**; a click pins it — lights that actor's chain in a cascade
(≈ 1.5 s, along the existing orthogonal connectors) and only as far as the
current step has revealed: the door stands out and the other three dim, its
subtitle gives way to the actor's **will in its own language**; its branch of
the bus lights and a **PR card** appears under *pull request · merged* (who
opens it · PR title · the file it adds · state); the dashed arrow lights, the
branch node of the git glyph fills teal and a pill reads **+1 commit**; *reads*
lights, Argo CD shows **out of sync → in sync** and *drift* dims; *merged =
deployed* lights and the **tile that PR produces** gets a short pill, the
other tiles dim. One illustrative thread, graduated by level of abstraction:
the company wants a **checkout** service with its database. **Portal** (1):
will *new service: checkout* (a form field) · PR *opened by the portal* /
**Add checkout service** / `+ apps/checkout.yaml` / *merged* · tile
**applications** *+ checkout · Helm release*. **CLI** (2): will `$ platform
namespace` / `create checkout` (mono, two lines) · PR *opened by the CLI* /
**Add namespace checkout** / `+ ns/checkout.yaml` / *merged* · tile **the
cluster** *+ namespace checkout*. **YAML request** (3): will `kind: Database`
/ `name: checkout-db` (mono, two lines; a Crossplane claim) · PR *opened by
hand* / **Add checkout database** / `+ db/checkout.yaml` / *merged* · tile
**cloud infrastructure** *+ checkout database*. **Coding agents** (4): will
*“checkout, with a database”* (a prompt) · PR *drafted by an agent* / **Add
checkout + database** / `+ apps/checkout.yaml` + `+ db/checkout.yaml` /
*human approves · merged* · tiles **applications** *+ checkout · Helm
release* **and** **cloud infrastructure** *+ checkout database*. *+1 commit*
and *out of sync → in sync* are the same for all four on purpose: whatever
the door, the same thing. Without hover (and in `?print=1`) the slide is
exactly as above; nothing moves under `reduce-motion`.

**Content.** Four door tiles · PR tile · desired state · Argo CD · actual-state band with three tiles · callout, as above + hover layer: four actor cards, as above.

**Spoken.**
> Here is that layer. A platform is a product, and people consume it at the
> level they choose: through a portal; through a CLI; by writing the YAML
> request themselves; and, increasingly, by asking a coding agent to draft it.
> Whatever the door, it produces the same thing: a pull request. Merged, it
> becomes the desired state, kept in Git, and that is the only way the desired
> state changes. At the heart sits a loop. A controller, Argo CD, runs inside
> the cluster, reads the desired state, compares it with what runs, and
> converges; if reality drifts, it corrects it. Nobody pushes to production,
> not even the agent. What the loop produces is the real thing: cloud
> infrastructure, the cluster, the applications. Merged means deployed. That
> one sentence is why InnerSource applies: if a merged pull request is how the
> platform changes, then who may open one, who may approve it and what checks
> it must pass is, by definition, the governance. Hold this picture: GitOps is
> the heart of the platform; by the end, of the holding.

**Honesty / verify.** ⚠ Spoken text is the manager's draft (1 Nov 2026, after
the figure's redesign), to be read by Oscar; ≈ 175 words ≈ 1:10 (ceiling 1:15;
trim "by the end, of the holding" first, then "not even the agent"). The four
OpenGitOps v1.0 principles (Declarative · Versioned and immutable · Pulled
automatically · Continuously reconciled) are notes-only; verify the wording
only if quoted. **Argo CD alone** on this slide, on screen and aloud (user's
decision 1 Nov 2026: not both engines on one slide); Flux is the alternative
engine, name it if asked; the other GitOps slides keep both and the examples on
10–12 use Argo CD. Coding agents are the fourth door (user, 1 Nov 2026); 17
develops it ("AI proposes, GitOps disposes"); the icon is the user's own
illustration, `assets/coding-agents-logo.jpeg` (square crop of its icon in
`assets/coding-agents-logo-crop.png`, original kept; added 1 Nov 2026). Cloud marks: Google Cloud icon from the
user's own PPTX, AWS and Azure from Wikimedia Commons (`assets/logos/`). "A
portal" is the IdP / InnerSource Portal of the user's deck (slide 14), drawn
with the Backstage icon introduced on 07; "Kubernetes API + CRD" is spoken as
"a YAML request" (11 picks it up with Crossplane). The model, never "we run
this". The hover layer's examples (the *checkout* service, the `platform` CLI
name, the `Database` claim kind, every file path, the PR titles) are
illustrative, not a real repository; Argo CD's own labels for the pill are
*OutOfSync* / *Synced*, shown here as *out of sync → in sync* to match 08a.

**Built (26 Oct 2026) — superseded 29 Oct 2026, kept as history.** `content light`, h2 *Part 3 · GitOps* + **GitOps in one picture: merged means deployed** (= `data-title`); the kicker's long form (*from artifacts to a whole platform*) is a sub line. Figure `08-gitops-101-loop.svg`. Steps: 0 the repository enters with the slide («The repository holds the desired state») · 1 controller, cluster, reconcile and the ring («A controller, Argo CD or Flux…») · 2 the dot runs the loop once, then the four principles («Nobody runs kubectl apply») · 3 the dashed PR arrow and the callout («You change production by merging a pull request»). Deviations: the PR piece is a small *PR · merged* box left of the repo with *contribute back (PR)* on the dashed arrow (registry grammar); the long arrow sentence of «On screen» is spoken, not printed. Rubric 5/5/5/4/5.

**Built (29 Oct 2026) — superseded 1 Nov 2026, kept as history.** `content light`, h2 *Part 3 · GitOps* + **GitOps is the *heart* of the platform** (`em` on *heart*); `data-title` = section title; `.sub` *from artifacts to a whole platform*; 1:00; voice Oscar. Figure `deck/figures/08-gitops-heart-loop.svg` (1184 × 370; drawn by the builder, no artist), three zones left to right: **doors** — three tiles 186 wide, *a portal* / *knows no Kubernetes* · *a CLI* / *knows the commands* · *a YAML request* / *writes the manifest* (+ *Kubernetes API + CRD* in `.lab.g` 12.5 px), converging on a small *pull request · merged* tile; **the heart** — an elliptical ring (centre 664,185; radii 170 × 140) with four equal pieces 176 × 80: *Git repository · desired state* (the only yellow), *GitOps controller · Argo CD or Flux* (176 × 108, the two logos as 28 px `<img>` chips on white inside the box), *actual state · what runs*, *reconcile · compare, converge, correct drift*; **what runs** — three tiles 190 × 56, *cloud infrastructure* · *the cluster* · *applications*, reached by a green fan of three arrows (origins 12 px apart) with *merged = deployed* once above it. Callout **"Merged" means "deployed".** Steps: 0 h2, `.sub` and the three doors (`dia`; «A platform is a product, and people consume it at the level they choose…») · 1 the convergence on the PR tile, the dashed *contribute back (PR)* arrow and the yellow repository (`flow`, `data-to="f08-repo"`; «Whatever the door, it produces the same thing… by merging a pull request») · 2 controller, actual state and reconcile, the dot runs the loop once, the Argo CD and Flux chips pop, then the green fan and the three realities (`flow`; «At the heart sits a loop… And what the loop produces is the real thing») · 3 the callout (`enter`; «Merged means deployed. That one sentence is why InnerSource applies…»). AUDIT OK. Not one word changed on screen or in the notes against the roadmap card; deviations of form, declared and accepted by the reviewer: the PR tile sits 62 px from *reconcile*, its dashed arrow enters the repository straight from the left (y = 28) and the reconcile arc also enters from the left 37 px lower (two entries into the repo, accepted); the doors enter with `dia`, not `stagger`; *cloud infrastructure* and *pull request* at 18 px (`.ttl.md`, slide class); *Kubernetes API + CRD* at 12.5 px (carries no meaning). Notes: cues 1–3 as above; the `warn` carries the Honesty items (≈ 160 words ≈ 1:04, trim «never seeing Kubernetes» first; the rhyme with 19; the four OpenGitOps principles off screen, verify if quoted; both engines; portal / YAML request; the model; bridge «Now the neighbourhood»). The previous fragment `08-gitops-101.html` and `08-gitops-101-loop.svg` are in `deck/removed/`. Rounds: reviewer r0 iterate 4/3/5/3/4 (the ring did not read as a ring) → r1 approved 5/5/5/4/4; final polish (fan and chips) applied afterwards. Rubric 5/5/5/4/4.

**Built (1 Nov 2026).** Same canvas, h2, `.sub`, time, voice and callout. Figure `deck/figures/08-gitops-heart-pipeline.svg` (1184 × 370; drawn by the manager, no artist; the user rejected the ring and the bezier fan as "curly effects"): **four doors** (250 × 76, `.box.w`, a 36 px image tile on each: Backstage `<img>` on a deep-teal tile, drawn `>_` tile, drawn document glyph, the user's coding-agents illustration cropped to its icon, `assets/coding-agents-logo-crop.png`, 256 px, dark background kept, `object-fit: cover`) joined by an orthogonal bus (four `path.ln`, one per door, through a collector at x = 270 into the PR; one dot each) → **pull request · merged** (`.box.t`, 120 × 68) → dashed `.ln.d` (`data-to`) → **desired state · Git repository** (`.box.y` 166 × 140 with a git-fork glyph in ink, trunk between two ring nodes and a branch to a third, drawn after the user's reference `assets/branches-logo.jpeg`) → *reads* → **Argo CD · GitOps controller · compares · converges · corrects drift** (`.box.k` 300 × 140, Argo CD chip 44 px on white) → two vertical arrows into the **actual state · what runs** band (`.box.w` 714 × 164): green `.ln.ok` down *merged = deployed*, dashed red `.ln.d.bad` up *drift*; inside the band three `.box` tiles 222 × 108 with chips on white: *cloud infrastructure* (AWS · Azure · Google Cloud, three 54 × 46 chips) · *the cluster* (Kubernetes) · *applications* (Helm · Crossplane, two chips; Crossplane added at the user's request). Steps: 0 h2, `.sub` and the four doors (`dia`; the Backstage tile pops) · 1 the bus, the PR tile, the dashed arrow and the desired state (`flow`: four dots converge on the PR, one carries the merge into the desired state) · 2 the controller and its chip, *reads*, the band, the green and red arrows with their labels and the three tiles with their logos (`flow`) · 3 the callout (`enter`). AUDIT OK (max-bottom 650/654). Notes: cues 1–3 as above, the spoken draft of 1 Nov (≈ 175 words), `warn` as in Honesty. Done in the main session without the crew (scratchpad draft → user's go, with two corrections: AWS · Azure · Google Cloud instead of OpenTofu on *cloud infrastructure*; a document glyph instead of a second Kubernetes logo on the YAML door). Conscious exceptions to the brief, declared in the roadmap card: §7.1/§8.2 (08's loop is no longer a ring: two vertical arrows controller ⇄ actual state) and §8.6 (Argo CD alone on 08). The 29 Oct fragment and figure are in `deck/removed/08-gitops-heart-ring.html` and `deck/removed/08-gitops-heart-loop.svg`. No reviewer rubric yet.

**Built (2 Nov 2026, hover layer).** Everything of 1 Nov unchanged on screen, in the steps and in the spoken text; the layer is additive and invisible until a door is hovered. **Mechanics:** `data-pick="portal|cli|yaml|agents"` on the four `g.piece#f08-door-*` (hover sets `data-show` on the section, a click pins it, keys 1–4 pin the n-th door); one `<g class="hov" aria-hidden="true">` at the end of the SVG with a `.hov-<actor>` subgroup each (nothing in it is a `.piece` or a `path.ln`), each piece carrying its step class (`.s0/.s1/.s2`) and its delay class (`.t…`); step gating with the sibling combinator (`[data-step="1"].on ~ g.hov`, `[data-step="2"].on ~ g.hov`); `pointer-events: none` on the layer and on `.lg.door`; new ids `#f08-bus-portal|cli|yaml|agents`, `#f08-ln-merge`, `#f08-ln-reads`, `#f08-ln-ok`, `#f08-ln-drift`, `#f08-argo-role`, `#f08-argo-fix`, and *compares · converges* split into two `<tspan>` (`#f08-argo-cmp`, `#f08-argo-cnv`); guards for `html.reduce-motion` and `body.print-mode` (transition and animation none); `@keyframes p08-pop` on the highlighted tile's chip. **Score (≈ 1.5 s, manager's decision over the card's ≈ 1.2 s):** 0 ms the door gets a 3 px isc-teal border, the other three doors and their logos go to .42, the subtitle leaves and the will enters · 200 its branch of the bus (teal-900, 3 px; the others .42) · 350 the PR card · 550 the dashed arrow lit, the ring node (566,44) filled and the *+1 commit* pill · 700 *reads*, *compares* marked, *GitOps controller* and *corrects drift* to .5, *drift* to .42, the *out of sync* pill · 850 *converges* · 1250 *in sync* (on top) · 1300 the green *merged = deployed* at 3.4 px · 1350 tiles and chips to .42 except the actor's (3 px isc-teal border) · 1450 the tile pills and `p08-pop` on the chip (Helm · Kubernetes · the three cloud marks). Release is immediate. **Geometry:** wills in the door at weight 700 (the portal's in a `rect.field` form field; the agents' in a `rect.bubble`, x 56, 190 wide, text centred at x 151; CLI and YAML in `.mono` on two lines); PR card x 279–461 · y 127–248 with a `path.nub` tab under the PR's centre (x 352); *+1 commit* as an isc-teal pill astride the desired state's right edge (x 579–661, y 34–56); Argo CD pills *out of sync* (white) / *in sync* (green) at x 934–1028 · y 28–52; tile pills at y 346, 20 high, baseline 360.5 (cloud 515 · 160 wide · cluster 741 · 172 · applications 963 · 192). All hover text at 13.5 px; titles stay at 17–20. **Accepted deviations from the card:** the *+1 commit* pill sits astride the yellow box's edge (as loose text it did not fit inside); the Crossplane chip does **not** pop on the YAML hover (the card's option, dropped: it sits on *applications*, which dims); the score is ≈ 1.5 s. Notes: the `warn` gained the cue «hover a door, or press 1–4, to show that actor's request» and the honesty sentence (illustrative examples; OutOfSync / Synced shown as *out of sync → in sync*); spoken text intact. Rounds: builder r0 → reviewer r0 approved 5/5/5/4/4 with four polish items → builder r1 → reviewer r1 **approved 5/5/5/5/5** (the whole slide, layer included). `presentation.html` assembled (27 slides), `render --deck --audit-only` AUDIT OK on all 27 (max-bottom 650 on the normal slide and on the four hover copies). Previous fragment and figure in `deck/out/hov/before/`.

**Built (2 Nov 2026, click widgets).** A click on a door (or its key 1–4), which already pinned the hover cascade, now also opens that door's window over the left 460 px of the figure (the doors and the PR card), so the cascade keeps playing on the right (+1 commit → out of sync → in sync → the tile). × or the same key closes it; keys 1–4 switch windows; clicks inside never advance the deck (`data-ui`, a new shell guard with `select`, `textarea`, `label` and `[contenteditable]`). The four windows, all illustrative: **Backstage** — a scaffolder page (*Create · Managed database*, *Provision a managed database*, stepper *Fill in parameters · Review · Create*, six editable fields: Name `checkout-db`, Owner `team-payments`, Engine `PostgreSQL`, Version `16`, Size `small`, Environment `production`; *Create* completes the stepper, locks the fields and shows *✔ Pull request opened · Add checkout database · + db/checkout.yaml · awaiting approval · merged = deployed*; *← Edit again* reopens the form — a hidden checkbox, no script); **CLI** — a black console where `platform namespace create checkout` types itself, then *✔ request validated · namespace checkout*, *✔ owner team-payments · from your identity*, *✔ wrote ns/checkout.yaml · branch cli/checkout*, *✔ opened pull request #1286 · Add namespace checkout*, *awaiting approval · merged = deployed*, *nothing was pushed to the cluster*; **YAML** — a black editor, `db/checkout.yaml`, the Crossplane `Database` claim with the form's fields (`platform.example.org/v1alpha1`, metadata name/namespace/labels.owner, `spec.parameters` engine/version/size/environment, `writeConnectionSecretToRef`), editable, status bar *⎇ yaml/checkout-db · ✔ PR #1285 · Add checkout database*; **Claude Code** — a black console (*✻ Welcome to Claude Code! · cwd: ~/platform*), the request in plain words, editable (*Add a small PostgreSQL 16 database for the checkout service, owner team-payments, production. Open a PR.*), the reply and three tool calls (`Write(db/checkout.yaml)`, `Update(apps/checkout.yaml)`, `Bash(gh pr create --title "Add checkout database")` → *PR #1287 opened · awaiting human approval*), lines entering in sequence. The *coding agents* door now carries the user's origami swan (`assets/coding-agent-logo-crop.png`), white on a teal tile like the CLI and YAML doors. Nothing changes without a click: print, hover and steps 0–3 are those of the morning. Fragment, the five open-state copies (`deck/out/widgets/`) and the whole deck AUDIT OK; `presentation.html` == fragments. Honesty: PR numbers, the `platform` CLI, `platform.example.org` and the Claude Code transcript are illustrative; edits in one window are not carried to the others (no script in a slide); the Claude Code look is a sketch of its terminal UI, not a capture.

---

## 08a · hub-and-spoke — *Hub-and-spoke governance: one versioned compliance repo, enforced by the hub under every company's apps, audited by every cluster's sync state, improved by pull request* (1:15 · OL)

**Why this slide.** Goal 2 of the GitOps introduction (user's request, 29 Oct):
in a holding, every company runs its own cluster, and the things that must be
identical everywhere — security, observability, administration policies —
would be N copies again. A management cluster (the hub) running a GitOps
engine reconciles one governance package onto every business cluster (the
spokes). Source: the user's *From DevOps to DevEx* deck, slide 23 "Modelo de
Gobierno GitOps" (hub = manager cluster with Flux reading the Cloud Manager
repo; security = Istio + OPA, monitoring = Prometheus + Grafana, delivered as
Helm charts; remote deploy onto one cluster per business line; each spoke with
tools + apps). **Reframed 2 Nov 2026** (user): hub-and-spoke "isn't just about
a 'technicality', but the main answer on how governance can be transmitted
through InnerSource… Observability, Security and general packages (Helm) can be
administered through a compliance repo… The technical explanation can also be
highly improved"; after the first redraft, "it isn't clear how GitOps can bring
governance and compliance to projects"; the second redraft was approved: "Way
better!… GitOps brings governance to the table. Versioned and auditable." So
the slide now shows the compliance repo itself (versioned, owned by Trusted
Committers), the hub enforcing it under every company's apps, the audit view
(sync state per cluster, drift corrected) and the pull request back.

**On screen.** `content dark`, kicker *Part 3 · GitOps*. h2 **One *compliance
repo*, enforced on every cluster**. Full-width inline figure (1184 × 390),
**hub with spokes, an audit column and a contribution loop back**, pieces in
spoken order:
1. A yellow hexagon **compliance repo** · `v1.4.0`, the InnerSource Commons
   mark inside it, *owned by Trusted Committers* beneath; three shelves
   **security** (Istio, Kyverno logos) · **observability** (Prometheus,
   OpenTelemetry) · **general packages** (Helm); *one rule:*
   `encrypt-traffic.yaml`.
2. **the hub** — *a management cluster* — **Argo CD** (logo) — *reads one tag ·
   one Application · per spoke, remotely*; arrow from the hexagon, *consume ·
   pinned*; three orthogonal radii to the spokes, labelled once *enforces the
   same version*.
3. Three spokes **company A** · **company B** · **company C** — *its own apps*,
   four small app windows each, standing on a solid band **governance package
   · from the hub**.
4. **the audit view**: `v1.4.0` + green *in sync* on A and C; on B `v1.4.0`,
   red *drift 03:12*, then green *restored 03:13*.
5. A dashed arrow from company C back to the repo, *contribute back (PR)*.
`callout`: **GitOps brings governance to the table:** versioned, enforced
everywhere, auditable.

**Content.** Hexagon (repo, shelves, rule) · hub with Argo CD · three spokes
on their bands · audit column · pull request back · callout, as above. Steps:
0 the repo · 1 hub and spokes (each radius carries the package; the band
appears under the apps) · 2 the audit view (then B's drift and restore) · 3
the PR back and the callout · 4 reserved for the 15-second clip
`prompts/08a-building-code-video.md`.

**Spoken.**
> Now the neighbourhood. In a holding each company runs its own cluster, and
> what must be identical everywhere would be N copies again. In this model it
> lives once, in a compliance repo: security, observability, the general
> packages every cluster needs, as Helm charts, at one version. It is an
> InnerSource project, owned by Trusted Committers. Take one rule: every
> connection between services is encrypted. It is a file on the security shelf.
> One management cluster, the hub, runs Argo CD, reads that repo at one tag and
> deploys one Application per spoke: the same package lands under every
> company's own applications, the floor they stand on, remotely, on every
> cluster. And every cluster reports back: which version, and whether it is in
> sync. That is the audit. It stays in sync: if company B switches the rule off
> at 3:12 to debug something, at 3:13 the hub has put it back, and the event is
> on record. And the rules are a repo: a company that needs a change opens a
> pull request; merged by the Trusted Committers, the hub rolls it out to
> everyone. GitOps brings governance to the table: versioned, enforced
> everywhere, auditable.

With the step-4 clip (once it exists, 15 s): *The management office writes one
page; every building gets its lamp the same night; one is unscrewed and is
back by morning; the inspector reads the book, never the buildings.*

**Honesty / verify.** ⚠ Spoken text is the manager's draft (2 Nov 2026), to
be read and validated by Oscar; ≈ 190 words ≈ 1:16, so 1:15 is a proposal;
with the clip the slide becomes 1:30. Argo CD alone on screen (user decision
1 Nov 2026 for 08: not both engines on one slide; Flux is the alternative,
name it if asked; 08b and 08c still show both). The spokes show *tools + apps*
as the user's slide does; Crossplane and the cloud resources left this slide
(08b: "cloud resources, through Crossplane"; 11 gives the mechanics). Logos:
Istio, Kyverno (no OPA asset; 15 says "Kyverno / OPA"), Prometheus,
OpenTelemetry, Helm (`assets/helm_logo.svg`, the user's file), Argo CD,
InnerSource Commons in the hexagon as on 03 and 07; all `<img>` overlays.
Kyverno is not spoken here (08a1 names it, "a policy engine, Kyverno"; 15
introduces it). `encrypt-traffic.yaml` is illustrative (a mesh-wide strict
mTLS policy, enforced by Istio); 03:12 / 03:13 are illustrative; `v1.4.0` is
the deck's illustrative tag (03, 19). Mechanism, for Q&A: the hub registers
every spoke as a cluster (credentials in the hub), an ApplicationSet with a
cluster generator stamps one Application per spoke from the same source and
tag, and sync corrects drift; the audit column is what the hub's Argo CD shows
(sync status and revision per cluster) plus the repo's git history (who, what,
when, approved by whom), which 08b names. "Compliance repo" is the user's
term: the governance package of the InnerSource platform repo (11) or a repo
of its own; 08b calls it "the platform repo": same repo, same mechanism. 08a =
across the holding's clusters (who enforces, where, with what proof); 08a1 =
the view from one app; 08b = across platform kinds; 08b's two "comes for free"
lines repeat beat 2 here (trim there if it reads twice). "Cluster" was defined
on 05a; "hub" and "spoke" are introduced in the sentence that uses them;
"Application" is Argo CD's word for one deployment. *The model*, never "we run
this"; company A / B / C are drawing names. The pull request and Trusted
Committers in `CODEOWNERS` are Part 4 (13, 14): here only announced. Tension
with 09 ⚠: say "in this model". 11 also looks like a hub, but there the hub is
the platform repo, not a cluster. Bridge: 08a1 zooms into one of company B's
apps; 08b opens with "And the code is not written for one kind of building".

**Built (29 Oct 2026).** `content dark`, h2 *Part 3 · GitOps* + **A hub reconciles governance onto *every spoke*** (`em` on *every spoke*); `data-title` = section title; 1:00; voice Oscar. Figure `deck/figures/08a-hub-and-spoke-fan.svg` (1184 × 384; builder's own), hub with spokes fanning to the right: the small yellow hexagon *desired state* with the line *the governance package* over three chips *security · observability · admin policies*; *consume · pinned* → **the hub** (240 × 260, not 280 × 150) *the management cluster / Argo CD or Flux · one engine* with the two logos (54 px `<img>` on white tiles, slide CSS); three radii labelled once *reconciles · the same package* → *company A / B / C — a cluster · its own engine · its own apps*, each with the Crossplane logo (42 px on a white tile); short arrows labelled once *provisions · Crossplane* → dashed *cloud resources — databases / caches · queues*; texts split in 2–3 lines. Callout **Governance from the hub; autonomy on the spoke.** (top ≈ 632). Steps: 0 h2, hexagon, chips, *consume · pinned* and the hub with its logos (`dia`, logos `pop` at 800/900 ms; «Now the neighbourhood… pointed at one desired state») · 1 the three radii and the three spokes (`flow`: the dot leaves along each radius and the spoke rises when it arrives, `data-delay` 520/940/1360; cue in the notes *each radius carries the package to its spoke*; «and reconciles the governance package onto every business cluster, the spokes…») · 2 the Crossplane logos and the cloud tiles (`dia`; «Each spoke keeps its own engine… provisions its own cloud resources») · 3 the callout (`enter`; «Governance from the hub, autonomy on the spoke…»). AUDIT OK. Words on screen and in the notes as the card; deviations of form, declared and accepted: hub proportions 240 × 260, texts in 2–3 lines, the *the governance package* line over the chips, cloud tiles reading *databases / caches · queues*, logos on white tiles by the slide's CSS. The `warn` carries the Honesty items (≈ 130 words ≈ 0:55; cluster defined on 05a; the model, PPTX slide 23 runs Flux + Helm; drawing names; governance-package tools off screen; Crossplane mechanics on 11; tension with 09, say «in this model»; 11's hub is a repo; bridge to 08b). Rounds: reviewer r0 approved 5/5/5/4/5. Rubric 5/5/5/4/5.

**Built (2 Nov 2026).** Rebuilt without the crew (manager's draft, two rounds with the user; v2 approved: «Way better!… GitOps brings governance to the table. Versioned and auditable»), then reviewed (round 0: fidelity non-conforming only in the `warn` — the bridge to 08a1, Kyverno named by 08a1, the duration — fixed by the manager; rubric **4/5/4/4/5, approved**). Fragment `deck/slides/08a-hub-and-spoke.html` with an inline figure (`svg.dia` 1184 × 390, ids `f08a-…`; the 29 Oct fragment and `08a-hub-and-spoke-fan.svg` are in `deck/removed/08a-hub-and-spoke-fan.{html,svg}`). `content dark`, h2 *Part 3 · GitOps* + **One *compliance repo*, enforced on every cluster** (`em` on *compliance repo*); `data-title` = section title; 1:15; voice Oscar. On screen, left to right: the yellow hexagon **compliance repo** · `v1.4.0` with the InnerSource Commons mark (38 × 44, directly on the hexagon) and *owned by Trusted Committers*; three shelves **security** (Istio, Kyverno) · **observability** (Prometheus, OpenTelemetry) · **general packages** (Helm), the logos as 44 px `<img>` on white tiles (security at top 198, observability at 268, Helm at 316); the rule `encrypt-traffic.yaml` hangs from the *security* shelf with an elbow `.ln.g` and the indent *rule:*; `.box.k` **the hub** 230 × 292 — *a management cluster* — **Argo CD** (54 px tile) — *reads one tag / one Application / per spoke, remotely*; `.edge-lab` *consume · pinned* (hexagon → hub) and *enforces the same version* (hub → spokes); three orthogonal radii (H → V → H) from the hub to **company A / B / C** (`.box.w` 350 × 92, *its own apps*, four app windows each) standing on bands `.box.k` 330 × 26 *governance package · from the hub*; the audit column at x 1020 under *the audit view* (`.edge-lab`, 17 px): `v1.4.0` + green pill *in sync* on A and C; on B `v1.4.0`, red *drift 03:12*, green *restored 03:13*; dashed `.ln.d` from company C along the bottom and left edges back to the hexagon, *contribute back (PR)*. Callout **GitOps brings governance to the table:** versioned, enforced everywhere, auditable. Steps: 0 h2, hexagon, owner, the three shelves with their logos (`pop` 400–940 ms) and the rule · 1 *consume · pinned*, the hub with Argo CD (`pop` 300), then the radii (`flow`, `data-to`): each spoke rises when its dot arrives (940 / 1360 / 1780) and its band appears under the apps (1300 / 1720 / 2140) · 2 the audit column (`flow`: 90 / 180 / 270; drift at 1100, restored at 2300) · 3 the dashed PR with its label (500) and the callout (`enter`, 1500) · 4 reserved for the 15-second clip (`prompts/08a-building-code-video.md`): not generated (`assets/neighbourhood-code.mp4` and `-last.png` do not exist) and not wired yet. Yellow only the hexagon; green only *in sync* / *restored*; red only *drift*; connectors H/V only, no arcs. AUDIT OK (max-bottom 650 at scale 0.5) after the manager's retouches: *the audit view* at 17 px, the rule under the *security* shelf (observability and general-package tiles one row down), bands at 26 px, `warn` with the bridge to 08a1 and the ≈ 30:45 / 31:00 duration. Words on screen and in the notes as this section. Deviations declared and accepted: Argo CD alone (08b and 08c still show Argo CD + Flux); Crossplane and the cloud tiles left the slide; Kyverno drawn on the shelf but not spoken (08a1 names it); the 08a1 bridge in the `warn`. Rounds: r0 (2 Nov) `warn` fixed, 4/5/4/4/5 → approved. Rubric 4/5/4/4/5.

---

## 08a1 · inside-an-app — *Inside one of company B's apps: the team wrote the app; observability (OpenTelemetry → Prometheus and Jaeger → Grafana) and security (Kyverno at admission, Falco at runtime) came from the compliance repo* (0:50 · OL)

**Why this slide.** User's request, 2 Nov 2026, right after approving 08a v2:
"Now, I'm thinking about making a dynamic view of an application, like a zoom
effect. Where it is possible to see that the compliance repo provided Grafana
dashboards to see metrics and traces (OTel, Prometheus & Jaeger); Kyverno and
Falco for security configuration and security monitoring." 08a shows who
enforces, where and with what proof; this slide is the view from the project:
one of company B's apps, up close, and everything around it that the team did
not write. The claim: *the team wrote the app; the compliance repo brought the
rest.* Inserted after 08a and before 08b (on-screen position 10).

**On screen.** `content dark`, kicker *Part 3 · GitOps*. h2 **One app, up
close: *the repo brought the rest***. Full-width inline figure (1184 × ≈ 390),
**a zoom lens**, pieces in spoken order:
1. Left, **company B's card exactly as drawn on 08a** — *company B · its own
   apps*, four small app windows on the band *governance package · from the
   hub* — with one window **highlighted** (teal ring).
2. The **lens**: a large white panel that grows out of the highlighted window
   (zoom animation; off under reduced motion and in print). Inside, in the
   centre, **company B's app**, large — *written by the team* — standing on
   the same band, *governance package · from the compliance repo*, across the
   foot of the lens.
3. Left half, **observability** · *from the compliance repo*: **OpenTelemetry**
   next to the app, *instruments it* → **Prometheus** *metrics* and **Jaeger**
   *traces* → **Grafana** *dashboards*, with a drawn dashboard glyph (one
   metric curve, a waterfall of trace bars).
4. Right half, **security** · *from the compliance repo*: **Kyverno** at the
   app's door — *security configuration · admission: what may run* (a gate
   glyph with a green check); **Falco** watching the app — *security
   monitoring · runtime: what is happening* (an orthogonal arrow to the top
   of the app with a red *alert* dot on it; the eye / radar glyph of the
   first draft was dropped in review).
Logos as overlays on white tiles; connectors orthogonal only; no yellow in
the figure, green only on the check, red only on the alert.
`callout`: **The team wrote the app.** Observability and security came with
the floor: versioned, from the compliance repo.

**Content.** Company B's card with one highlighted window · the lens with the
app on the band · observability chain (OpenTelemetry → Prometheus · Jaeger →
Grafana) · security pair (Kyverno, Falco) · callout, as above. Steps: 0 the
card with the highlighted window · 1 the lens grows from the window: the app
and the band · 2 observability · 3 security, then the callout.

**Spoken.**
> Let's zoom in on one of company B's applications: one of those small
> windows. The team wrote the app. Everything around it, they did not write.
> Observability: OpenTelemetry instruments the app; metrics go to Prometheus,
> traces to Jaeger; and Grafana shows both on dashboards that came with the
> floor, open from day one. Security: a policy engine, Kyverno, sets the
> security configuration at admission: what may run, and with which
> privileges. And Falco watches at runtime: what is happening, and raises the
> alert. Nobody on the team wrote a dashboard or a policy; they consume them.
> The same for every app, in every company, versioned in the compliance repo.
> The team wrote the app; the compliance repo brought the rest.

**Honesty / verify.** ⚠ Spoken text is the planner's draft (2 Nov 2026), to
be read and validated by Oscar; ≈ 120 words ≈ 0:48, so 0:50 is a proposal.
With this slide the deck runs ≈ 30:45 without 08a's clip and ≈ 31:00 with it
(29:40 in the running order + 0:15 from 08a v2 + 0:50): the pending cuts (16,
then 21) are the user's call. Grafana, Jaeger and Falco are the user's choice
(2 Nov 2026); Grafana is not a CNCF project (OpenTelemetry is CNCF incubating;
Prometheus, Jaeger and Falco are CNCF graduated); 05a names "OpenTelemetry &
Prometheus"; Jaeger, Grafana and Falco appear here for the first time. The
exact flow is OpenTelemetry (SDK + Collector) → Prometheus (metrics) and
Jaeger (traces), with Grafana reading both as data sources; on screen it is
simplified to *metrics* / *traces* / *dashboards*. Kyverno = admission control
(validate / mutate / generate) → "security configuration"; Falco = runtime
security (syscalls / Kubernetes audit) → "security monitoring". Say "a policy
engine, Kyverno": 15 (policy-as-code) introduces it properly; Istio (mTLS, the
`encrypt-traffic.yaml` rule) stays on 08a. 08a shows two representative logos
per shelf (Istio · Kyverno; Prometheus · OpenTelemetry): this slide completes
the set. *The model*, never "we run this"; company B is a drawing name; the
dashboard, the traces and the alert drawn are illustrative. The app team
writes no policies and no dashboards: it consumes them (the band is 08a's
band). 08a = who enforces, where, with what proof; 08a1 = the view from the
project; 08b = the layer for platforms of any kind; 08c = the agentic platform
under the same code. Bridge: 08b opens with "And the code is not written for
one kind of building".

**Built (2 Nov 2026).** Fragment `deck/slides/08a1-inside-an-app.html` (class `p08a1`; builder Sonnet, no artist; inline figure `svg.dia` 1184 × 390, ids `f08a1-…`). `content dark`, h2 *Part 3 · GitOps* + **One app, up close: *the repo brought the rest*** (`em` on *the repo brought the rest*); `data-title` = section title; 0:50; voice Oscar. On screen: left, **company B's card copied from 08a** (`.box.w` 350 × 92 at x 0, y 150: *company B* · *its own apps*, four app windows, band `.box.k` 330 × 22 *governance package · from the hub*) with the second window ringed (`.ring`, teal-200, 3 px, `pop` at 500 ms); the **lens** `#f08a1-lens` (`.box.w` 792 × 382 at x 392–1184, y 4–386, rx 18) carries the ring's stroke on its border (teal-200, 3 px) instead of the diagonal guides of the card; inside, **company B's app** (a large `.app` window 190 × 138 at x 693, y 220, with its bar), labelled *company B's app* · *written by the team* inside the window, standing on the band `.box.k` 760 × 22 *governance package · from the compliance repo* across the foot of the lens. Left half, **observability** · *from the compliance repo*: the OpenTelemetry tile (44 px, top 258) against the app's left edge with *instruments it*; one trunk H/V from it to **Prometheus** *metrics* (tile at top 76) and **Jaeger** *traces* (tile at top 180), and from both to **Grafana** *dashboards* (tile at left 424, top 128), with the dashboard glyph (a metric polyline and three trace bars) centred on the Grafana tile (x 446); every label under its tile. Right half, **security** · *from the compliance repo*: **Kyverno** (tile at left 946, top 226) *security configuration* · *admission: what may run*, its gate drawn as a box with three bars and a green check pressed against the app's right edge (arrow tile → gate; no Kyverno → app connector); **Falco** (tile at left 889, top 78) *security monitoring* · *runtime: what is happening*, with an orthogonal arrow H → V to the top of the app and the red *alert* dot on its vertical leg (no eye / radar glyph). Callout **The team wrote the app.** Observability and security came with the floor: versioned, from the compliance repo. Steps: 0 h2 + the card and the ring · 1 the lens with the app and the band (`fade` on the group plus `@keyframes p08a1-zoom`: scale .08 → 1, 900 ms, `cubic-bezier(.16,1,.3,1)`, `transform-box: view-box; transform-origin: 185px 195px` = the centre of the ringed window; `animation: none` under `html.reduce-motion` and `body.print-mode`, written as `.p08a1:is(html.reduce-motion *) …` because the validator rejects `html.reduce-motion .p08a1`; `animations-after-cancel=0`; the lens stays empty until step 2 — a deliberate pause) · 2 observability (`flow`: OpenTelemetry `pop` at 100, Jaeger 800, Prometheus 1200, Grafana 2000, the dashboard at 2300) · 3 security + callout (`enter`: Kyverno and the gate at 0, Falco and its arrow at 600, the alert at 1200, the callout at 1800). No yellow in the figure; green only the check; red only the alert; connectors H/V only. AUDIT OK (max-bottom 654 at scale 0.5); the zoom was verified apart from `render.mjs --mid`, whose mid frames freeze WAAPI animations only, not CSS keyframes. Words on screen and in the notes as this section. Deviations declared and accepted: card 350 × 92 (copied from 08a; the card said 300 × 92) and the lens at x 392–1184 (the card said x 345–1175); the app's label inside the large window; Kyverno's gate as a box with three bars and the check against the app, without a Kyverno → app connector; Falco with an H → V arrow to the top of the app; no "eye"; the OpenTelemetry tile touches the corner of the app's bar (reservation accepted). Rounds: r0 fidelity conforming, 4/5/5/3/4 → iterate on Craft only (the two diagonal `.ln.g` guides removed — one crossed the band's *· from the hub*; a «fan» was rejected by the user —, OpenTelemetry's label no longer paired with Jaeger's — tile at top 258, all labels under their tiles, Prometheus and Jaeger at top 76 and 180, one trunk from OpenTelemetry to both and from both to Grafana —, Falco's concentric-circle eye removed, the dashboard glyph aligned with the Grafana tile) → r1 **5/5/5/4/4, approved**. Rubric 5/5/5/4/4. Assets added: `assets/logos/jaeger-icon-color.svg`, `falco-icon-color.svg` (cncf/artwork) and `grafana-icon-color.svg` (grafana/grafana, `public/img/grafana_icon.svg`). Tools: `deck/tools/ficha.mjs`, `lib.mjs` and `split.mjs` now accept ids `NN[a-z]?\d?` (`08a1`).

---

## 08b · compliance-layer — *GitOps as a reusable compliance layer: policies, security, observability and cost, declared once and reconciled onto platforms of any kind* (0:45 · OL)

**Removed from the deck (2 Nov 2026).** The user asked to remove slide 11, which
on screen was this one (between 08a1 and 08c); fragment
`deck/slides/08b-compliance-layer.html` and figure
`deck/figures/08b-compliance-layer-bands.svg` are kept in `deck/removed/`
(reversible). The section below is the 29 Oct plan and build, kept as
reference; its *comes for free* lines were already covered by 08a's audit
column, and the reach to «platforms of any kind» is 19's.

**Why this slide.** Goal 3 (user's request, 29 Oct): compliance is a layer you
declare once and reconcile everywhere, not a checklist you repeat per
platform. Policies, security, observability and cost live in the platform
repository and the loop applies them to anything with a declarative API:
Kubernetes clusters, cloud resources (Crossplane), the creation of the
clusters themselves, data / ML platforms and — next slide — agentic
platforms. Drift correction and the trace (git history: who, what, when,
approved by whom) come for free. It stays at the level of the *layer*: how
policies are written and enforced is 15; the pull request and `CODEOWNERS`
are 13–14. Source: the user's deck, slide 6 (the four cognitive-load
questions: central state, detect and remediate, secrets per layer, switch off
what is unused — cost) and slide 14 (reconciliation reaches the cloud
providers, not only the cluster).

**On screen.** `content light`, kicker *Part 3 · GitOps*. h2 **Declared once,
reconciled on *every platform***. Full-width figure in **three layers**, top
to bottom:
1. **declared once** — the yellow hexagon **the platform repo** and four
   artifact chips: **policies** · **security** · **observability** · **cost**.
2. **reconciled · Argo CD or Flux** — a thin solid band (both logos); short
   connectors from the chips into the band and from the band down to each
   platform.
3. **platforms of any kind** — five tiles, each with *a declarative API*:
   **Kubernetes clusters** · **cloud resources** — *through Crossplane* ·
   **cluster creation** — *the clusters themselves* · **data & ML platforms**
   · **agentic platforms** — *next* (dashed tile).
Right of the band, two lines under **comes for free**: *drift is corrected,
not just reported* · *the trace is the git history: who, what, when, approved
by whom*. `callout`: **Declare compliance once; the same layer governs
platforms of any kind.**

**Content.** Three layers · two "comes for free" lines · callout, as above.

**Spoken.**
> And the code is not written for one kind of building. Policies, security,
> observability, cost: declared once, in the platform repository, and
> reconciled onto anything that speaks a declarative API: Kubernetes clusters;
> cloud resources, through Crossplane; the creation of the clusters
> themselves; data and machine-learning platforms; and, next, agentic
> platforms. Two things come for free with the loop. Drift is corrected, not
> just reported. And the trace is the git history: who changed what, when,
> approved by whom. How the policies are written and enforced is Part 4; here
> the point is the layer: declare compliance once, and the same layer governs
> platforms of any kind.

**Honesty / verify.** ⚠ Spoken text is the planner's draft (29 Oct 2026), to
be read by Oscar; ≈ 105 words ≈ 0:43. Layer level only: no Kyverno / OPA, no
PR + admission (15), no `CODEOWNERS` (14) on this slide; point to Part 4 if
asked. "Cluster creation" = clusters provisioned by reconciliation too
(Terraform from the hub in the user's deck; OpenTofu / Crossplane in the notes
here, no tool on screen). "Data & ML platforms" is an example of reach
(anything with a declarative API), not an inventory of the group: *the model*.
"Cost" links to OpenCost on 05a without naming it.

**Built (29 Oct 2026).** `content light`, h2 *Part 3 · GitOps* + **Declared once, reconciled on *every platform*** (`em` on *every platform*); `data-title` = section title; 0:45; voice Oscar. Figure `deck/figures/08b-compliance-layer-bands.svg` (1184 × 386; builder's own), three bands top to bottom with their labels unified in `.ttl` 17 px: **declared once** — an empty yellow hexagon with *the platform repo · declared once* to its right and four chips *policies · security · observability · cost*; **reconciled** — a band across the full width with the Argo CD and Flux logos (32 px) and, inside it in white 17 px, the two **comes for free** lines (*drift corrected, not just reported* · *git history: who · what · when · approved by whom*); **platforms of any kind** (label between arrows 2 and 3) — five tiles 116 px high: *Kubernetes clusters — a declarative API* · *cloud resources — through Crossplane* · *cluster creation — the clusters themselves* · *data & ML platforms — a declarative API* · *agentic platforms — next* (dashed), the Kubernetes and Crossplane logos (28 px) centred over the titles of tiles 1 and 2; arrows chip → band (with marker) and band → tile (the fifth dashed). Callout **Declare compliance once;** the same layer governs platforms of any kind. Steps: 0 h2, hexagon and the four chips (`stagger`; «Policies, security, observability, cost: declared once, in the platform repository») · 1 the band with the logos, the arrows and the five platforms (`dia`, logos `pop`; «and reconciled onto anything that speaks a declarative API… and, next, agentic platforms») · 2 the two *comes for free* lines, then the callout 500 ms later (`enter`; «Two things come for free with the loop… platforms of any kind»). AUDIT OK. Deviations declared and accepted: the *comes for free* lines sit inside the full-width band, not to its right, and read *drift corrected, not just reported* / *git history: who · what · when · approved by whom*; the hexagon is empty with its label beside it; the chip → band arrows carry a marker; *a declarative API* only under tiles 1 and 4 (2 and 3 carry *through Crossplane* / *the clusters themselves*); *platforms of any kind* between the arrows. The `warn` carries the Honesty items (≈ 105 words ≈ 0:43; layer level only, Part 4 for policies; cluster creation; reach, not inventory; cost ↔ OpenCost; bridge to 08c; logos as HTML overlays). Rounds: reviewer r0 5/4/4/4/4 with one fidelity delta (*drift corrected, not **just** reported*, fixed) → r1 approved 5/4/4/4/4. Rubric 5/4/4/4/4.

---

## 08c · agentic-control-plane — *An agentic marketplace, with GitOps behind it: teams publish agents, skills and MCP servers to stalls kept by Trusted Committers; the platform pins its picks in the platform repo through an approved pull request; Argo CD reconciles them onto the cluster, where kagent, agentgateway and kmcp run them* (1:20 · OL)

**Why this slide.** Third version, 2 Nov 2026 (afternoon). The second version
built this morning (three source repos → bus → platform-repo hexagon ← PR →
Argo CD → cluster; approved 5/5/5/4/5) was rejected by the user: *"too flat
and too simple… I was expecting something more dynamic, creative and
original. Similar to what we have done in previous slides. The idea is that
the audience gets the concept that an agentic marketplace can be built with
InnerSource and used by the platform. Where GitOps sits behind it, governing
them."* So the slide becomes a **scene**, like 05a's penthouse, 08's four
doors with their hover layer and 08a's governance band: **a covered market on
the neighbourhood street**. Three beats in the order of the steps: **built
with InnerSource** (any team publishes through the back door; Trusted
Committers keep each stall), **used by the platform** (the platform repo is
the basket, every item pinned; the receipt is a pull request approved by a
Trusted Committer and merged), **governed by GitOps** (the floor the whole
street stands on: Argo CD reads the platform repo, reconciles it onto the
cluster, in sync). The kagent trio is the *how* inside the cluster building —
kagent runs the agents and skills, agentgateway routes every call and checks
who may reach what, kmcp runs the MCP servers. Boundaries: 17 draws one
agent's request path (AI proposes, GitOps disposes); 18 the marketplace as
cards (version, owner, allow-list; catalog/ → components:); 08c draws the
marketplace as a place and says in the spoken text that, in InnerSource
terms, it is a shelf in the registry you already have. **Conscious
exception** to brief §8.6 (the trio on screen) stays here and only here; 17
and 18 do not change. Sources: the `enterpriseclaw` skill (the trio; build
status), `EnterpriseClaw/gitops/agentic-appset.yaml` (the real "pin":
`repoURL` + `targetRevision` + `path`), `agentic/agents/*/agent.yaml`
(`a2aConfig.skills`), the placeholders and owners of 18, brief §7.1 (the
grammar) and §7.2 (the hover layer, as on 08).

**On screen.** `content light` (white), kicker *Part 3 · GitOps*. h2 **An
agentic marketplace, with *GitOps behind it*** (45 characters; chosen over
*InnerSource builds the marketplace; GitOps runs it*, 47: it names what is
seen and what holds it up, in the order of the steps, and does not credit
GitOps with what the trio runs). Full-width inline figure (1184 × 400),
orthogonal connectors only, Argo CD alone, a real logo on every named piece,
**three zones standing on one floor**:
1. **The market** (left, ≈ 52 %): a façade with cornice and wall; inside the
   frame the **sign** — the yellow hexagon (the only yellow), **the agentic
   marketplace**, the InnerSource Commons mark, *an InnerSource project* /
   *kept by Trusted Committers*; a striped **awning**; under it a back row
   *teams across the holding* —**publish**→ *teams publish here* (the back
   door); three **stalls** side by side, each with two shelves, its goods as
   small hexagons with their pin and name, a dark **counter** with the owner's
   handle and a **keeper** figure behind it: **agents** — `v0.3`
   `reviewer-agent` (the user's coding-agent swan on the shelf; the skills stall carries their paper plane, the MCP stall the official MCP mark) · `…` ·
   `@holding/ai-platform-tc` · **skills** — `v1.1` `golden-path-service` ·
   `…` · `@holding/ai-platform-tc` · **MCP servers** — `v2.0` `github-mcp` ·
   `v0.9` `cloud-mcp` · `@holding/governance-tc`. From the foot of each stall
   a solid line joins a collector rail labelled **consume · pinned** that
   leaves the market.
2. **The customer** (centre): the **receipt** — a card titled **pull request**
   with `+ reviewer-agent v0.3` · `github-mcp v1.9 → v2.0` · *approved by*
   **a Trusted Committer** · a green pill **merged** · a green **stamp**
   *approved*, tilted a few degrees — and a dashed arrow down into the
   **basket**: a dark box **platform repo** · *the basket · pinned* ·
   `reviewer-agent v0.3` · `golden-path-service v1.1` · `github-mcp v2.0`
   (`cloud-mcp v0.9` stays on the shelf: the platform did not buy it).
3. **Behind the counter = GitOps** (right): a solid line from the basket up
   into **the cluster**, the street's new building (cornice, title inside the
   frame with the Kubernetes mark and a green pill **in sync**): its top floor
   is **Argo CD** (logo) — *reads the platform repo* — *reconciles*; a green
   arrow **merged = deployed** down to three rooms with big logos: **kagent**
   — *runs agents and skills* — ⬡ `v0.3` ⬡ `v1.1` · **agentgateway** —
   *routes every call · checks who may reach what* · **kmcp** — *runs the MCP
   servers* — ⬡ `v2.0`.
4. **The floor** (full width, under all three): a dark band **GitOps behind
   it:** *declared in the platform repo · approved in a pull request ·
   reconciled by Argo CD · audited: in sync*.
`callout`: **Built with InnerSource, used by the platform, governed by
GitOps.** Hover (keys 1–3): pointing at a stall follows its item along the
real path — goods → its bus line → its receipt line (agents, MCP servers;
skills has no line in this PR) → the stamp → its basket line → Argo CD → its
room (agents and skills → kagent; MCP servers → kmcp) with *in sync · vX.Y*.

**Content.** Sign · awning · back door with *publish* · three stalls with
goods, pins, counters and keepers · rail *consume · pinned* · receipt with
*approved* stamp and *merged* · basket with three pins · Argo CD floor ·
*merged = deployed* · three rooms with logos and pins · *in sync* · the floor
band · callout, as above. Steps: 0 the empty façade (sign, awning; no floor
band yet) · 1 the stalls fill, then the back door and the *publish* dot · 2
the basket, the three *consume · pinned* dots, the receipt, the stamp,
*merged*, the dashed arrow · 3 the floor band enters under everything,
then basket → Argo CD → *merged = deployed* → kagent → agentgateway → kmcp →
*in sync*, and the callout. Optional step 4, not wired: the market clip
(`prompts/08c-agentic-market-video.md`). As built (v3, 2 Nov afternoon): see
«Built (2 Nov 2026, v3)» below.

**Spoken.**
> One more building on the street: a market. The agentic marketplace, an
> InnerSource project. Three stalls: agents; skills; and MCP servers, Model
> Context Protocol, the servers that give agents their tools. Any team in the
> holding publishes here, through the back door; Trusted Committers keep each
> stall. A marketplace which, in InnerSource terms, is a shelf in the registry
> you already have. The platform shops here. Its basket is the platform repo:
> a reviewer agent at 0.3, a golden-path skill at 1.1, the GitHub tool server
> at 2.0, each pinned. The receipt is a pull request: add an agent, bump a
> tool server from 1.9 to 2.0. A Trusted Committer approves; merged. And
> GitOps sits behind the counter. Argo CD reads the platform repo and
> reconciles it onto the cluster, where three CNCF Sandbox projects, pinned
> together, run it: kagent runs the agents and their skills, agentgateway
> routes every call and checks who may reach what, kmcp runs the MCP servers.
> In sync: what runs is what was approved. Built with InnerSource, used by the
> platform, governed by GitOps. First, what exactly goes into a platform, and
> why every company builds its own.

**Honesty / verify.** ⚠ Spoken text is the planner's draft (2 Nov 2026,
afternoon), to be read by Oscar; ≈ 193 words ≈ 1:17 (ceiling 1:20: trim
"through the back door" first, then "an InnerSource project" — the sign says
it); with the optional clip the slide becomes 1:35. **Never "we run this"**:
*the design* — in the reference repo the agentic workload exists in GitOps as
an `agentic` Argo CD ApplicationSet pointing at a `repoURL` +
`targetRevision` + `path` (agents, mcps, mcp-gateway, llm-gateway), dry-run
proven on 26 Jun 2026; "pinned" is that mechanism. Today the four paths point
at the same repository and `main`: "other repos", "a skills repo" and the
marketplace itself are the InnerSource reading of the design, not an
inventory. **The market, the stalls, the keepers, the basket, the receipt and
the stamp are the metaphor**; underneath: a registry of versioned artifacts,
`CODEOWNERS` / Trusted Committers, the platform repo with pins, an approved
pull request, Argo CD, the cluster. **"A skills repo" is illustrative** —
each kagent `Agent` declares its skills in `a2aConfig.skills` of its own
YAML; on screen skills get the same experience as agents and MCP servers
because that is the model the talk proposes. Item names, versions and owners
are the placeholders of 18 (`reviewer-agent v0.3` · `golden-path-service
v1.1` · `github-mcp v2.0` · `cloud-mcp v0.9`; `@holding/ai-platform-tc` ·
`@holding/governance-tc`); the PR bumps `github-mcp` v1.9 → v2.0 so that what
runs matches 18's pin; `golden-path-service v1.1` was already in the basket
(not in this PR, so the skills hover skips the receipt); `cloud-mcp v0.9`
stays on the shelf and does not run. The agent's write path, archive,
Crossplane and Kyverno are not green; check the skill before November.
kagent, kmcp and agentgateway are CNCF Sandbox, pre-1.0, pinned as one set:
say "pinned together", no versions on screen or aloud. MCP is introduced in
the sentence that uses it; "CRD" is not spoken. agentgateway validates the
human's JWT and authorises on workload identity and claims; on screen and
aloud only "checks who may reach what" (the two identity rails stay a
sentence on 18). Argo CD alone on screen (as 08 and 08a); Flux in the notes if
asked. No reference to 08b (removed 2 Nov). Boundary with 18 resolved in the
spoken text ("a shelf in the registry you already have"); 18 could open with
"the marketplace you saw in Part 3" — 18 is not edited here; 17 does not
change. Adaptations to the manager's card, declared: *kept by Trusted
Committers* once on the sign (per stall it does not fit beside the handle);
handles at 13.5 px mono (15–17 does not fit in a 200 px stall); room pins as
hexagon + version (the full name comes with the hover); kagent's room says
*runs agents and skills* (the spoken text keeps the long phrase); no label on
the dashed receipt → basket arrow nor on the basket → Argo CD line (the card
and the floor say it). Logos as `<img>` overlays, never `<image>` in the
SVG: `assets/innersource-commons-logo.png`, `assets/coding-agent-logo-crop.png`, `assets/skills-logo-crop.png`, `assets/logos/mcp-icon.svg`,
`assets/logos/argo-icon-color.svg`, `kubernetes-icon-color.svg`,
`kagent-icon-color.svg`, `agentgateway-icon.svg`, `kmcp-logo-dark.svg`
cropped to its mark. The optional clip, if generated, is an AI-generated
illustration of the metaphor, not an image of the group's systems. Bridge:
09 opens with "When we say platform we mean a bundle".

**Built (29 Oct 2026, superseded).** `content dark`, h2 *Part 3 · GitOps* + **An agentic platform is *desired state* too** (`em` on *desired state*); `data-title` = section title; 1:15; voice Oscar. Figure `deck/figures/08c-agentic-control-plane-rooms.svg` (1184 × 382; builder's own), repo → cluster opened into three rooms. Right, the frame **the cluster** (Kubernetes logo 30 px by the label) with the subtitle *the newest building, same code* in `.txt.lg.i`; inside, three rooms as white opaque cards (`box room`, slide class, so the purple logos read on the dark canvas) with the trio's logos as the largest pieces of the figure — kagent icon in a 104 px box (≈ 70 visible), agentgateway icon 64, the kmcp wordmark cropped to its mark (72 × 64, `object-fit: cover; object-position: left center`); role and detail in `.txt.lg` 17 px: **kagent** — *the agent runtime* — *which agents exist, with which model, which tools* · **agentgateway** — *the gateway* — *routes every call; checks who is calling, human or agent* · **kmcp** — *Model Context Protocol* — *servers, in the cluster: which tools exist*; from the gateway a two-branch bus above the rooms, *to agents* · *to tools* (17 px, `.ln.g`). Left, the yellow hexagon *the platform repo* with three chips `Agent · ModelConfig` · `MCPServer` · *gateway routes*; one solid arrow to the cluster with *reconciles* over the line and *Argo CD or Flux* between the two logos (34 px) under it, no «·». Under the frame, inside the figure, the strip of three `.box.k` chips *the same pull request* · *the same `CODEOWNERS`* · *the same policies*. Callout **The agentic platform is declared, reviewed and reconciled like everything else.** Steps: 0 h2 and the empty cluster frame (`dia`; «The newest building in the neighbourhood is the agentic platform, and it goes under the same code») · 1 the three rooms (`dia`), their logos popping in the spoken order kagent (240 ms) → kmcp (330) → agentgateway (420) («An agentic platform needs three things… Three CNCF Sandbox projects, pinned together») · 2 the hexagon with its three manifests, the arrow and the Argo CD / Flux logos (`flow`, `data-to="f08c-cluster"`; «The point for us is not the names… exactly like the loop we just drew») · 3 the three *the same* chips, then the callout (700 ms; «Same pull request, same CODEOWNERS, same policies… why every company builds its own»). AUDIT OK. Deviations declared and accepted: the kmcp room spells MCP out on screen (asked by the reviewer) — role *Model Context Protocol*, detail *servers, in the cluster: which tools exist* (the card said *tool servers (MCP)* / *runs the MCP servers in the cluster: which tools exist*); the arrow label is split in two lines without «·»; rooms are white on dark; the gateway's two lines run as a bus above the rooms; the *the same…* strip lives inside the figure. **Optional polish, not applied:** role *tool servers* + detail «Model Context Protocol servers in the cluster: which tools exist». Minor: the notes say the Argo / Flux icons are 32 px; the CSS has 34. The `warn` carries the Honesty items (≈ 180 words ≈ 1:13; never «we run this», `agentic` ApplicationSet dry-run 26 Jun 2026, write path / archive / Crossplane / Kyverno not green; Sandbox, pre-1.0, «pinned together», no versions; the one exception to the trio-in-notes rule; MCP introduced in its sentence, no «CRD»; JWT / SPIFFE as one sentence on 18; boundaries 17 / 18 / 08c; logo variants; manifest names illustrative; bridge to 09). Rounds: reviewer r0 iterate 4/4/4/3/4 → r1 approved 5/4/5/4/4. Rubric 5/4/5/4/4.

**Built (2 Nov 2026, v2, superseded the same day).** Fragment `deck/slides/08c-agentic-control-plane.html` (class `p08c`; builder Sonnet, no artist; inline figure `svg.dia` 1184 × 392, ids `f08c-…`, no file in `deck/figures/`; the 29 Oct fragment and `08c-agentic-control-plane-rooms.svg` are in `deck/removed/08c-agentic-control-plane-rooms.{html,svg}`). `content light`, h2 *Part 3 · GitOps* + **GitOps is the heart of the *agentic strategy* too** (`em` on *agentic strategy*; 47 characters, echo of 08); `data-title` = section title; 1:15; voice Oscar. On screen, left to right: three source repos as `.box.w` 300 × 104 at x 0, y 0 / 143 / 286 — **an agents repo** (the coding-agents illustration, 36 px, top right) with `.hex.t` + `reviewer-agent v0.3` · **a skills repo** with `golden-path-service v1.1` · **an MCP servers repo** with `github-mcp v2.0` and `cloud-mcp v0.9` (pins `.mono` at x 38); a collector bus of three solid paths (trunk at x 316) into the yellow hexagon **platform / repo** (cx 462, cy 230, r 58) with *linked by URL and version* under it (y 312), the `.edge-lab` *consume ·* / *pinned* in two lines at x 364; above the hexagon the **pull request** card (`.box.w` 316 × 130 at x 330, y 0): `+ reviewer-agent v0.3` · `github-mcp v1.9 → v2.0` · *approved by* **a Trusted Committer** · green pill **merged** (92 × 26), and a dashed `.ln.d` down into the hexagon (x 462, y 130 → 170); *reads* → `.box.k` **Argo CD** 110 × 160 at x 582–692 (logo 44 px on a white tile) — *reconciles* — green pill **in sync** (78 × 24); `.ln.ok` with *merged =* / *deployed* (two lines at x 737) → the frame **the cluster** (`.box` x 782–1184, y 0–390, `--surface` fill; Kubernetes logo 28 px by the title) with three rooms `box room` 378 × 108 (white, teal border) at y 42 / 156 / 270 and their logos: **kagent** (icon in an 80 px box, ≈ 54 visible) — *runs the agents and their skills* — `reviewer-agent v0.3` · `golden-path-service v1.1` · **agentgateway** (56 px) — *between agents and tools* — *routes every call* — *checks who may reach what* · **kmcp** (wordmark cropped to its mark, 70 × 56) — *runs the MCP servers* — `github-mcp v2.0` / `cloud-mcp v0.9` on two lines. Callout **Agents, skills and MCP servers: linked by version, approved in a pull request.** Steps: 0 h2, the hexagon and *linked by URL and version* (`dia`) · 1 one `flow`: the three source repos, the coding-agents logo (`pop` 150), the label at 700 and the three bus paths with `data-to="f08c-repo"` · 2 one `flow`: the PR card, *approved by* at 350, *merged* at 700; a second `flow` at 800 ms for the dashed arrow into the hexagon · 3 one `flow` with `data-delay`: Argo CD at 0 (logo `pop` 200), *reads* at 300, the cluster frame at 700 (Kubernetes `pop` 800), *merged = deployed* at 900, the rooms kagent 1050 → agentgateway 1200 → kmcp 1350 (logos `pop` 1150 / 1300 / 1450), *in sync* at 1900, the callout (`enter`) at 2600. Yellow only the hexagon; green only *merged*, *in sync* and the ok arrow; connectors H/V only, no arcs; logos as `<img>` overlays, never `<image>`. AUDIT OK. Words on screen and in the notes as this section. Deviations declared by the builder and accepted by the reviewer: source boxes 300 wide (the card said 236) and the geometry shifted right — trunk x 316, hexagon cx 462, Argo CD x 582–692, frame x 782–1184 (the card said 254 / 406 / 556–666 / 740–1184); PR card 316 × 130 at x 330 (card: 300 × 130 at x 286); kmcp's pins on two lines without «·»; the cluster frame filled `--surface` instead of `.box.w` / `.box.dash`; step 3 a single `flow` with delays instead of `flow` + `dia`; step 2's dashed arrow in its own `flow` at 800 ms; logos kagent ≈ 54 visible in an 80 box, agentgateway 56, kmcp 70 × 56 cropped (card: 48 / 48 / 56 × 48), coding agents 36, Argo CD 44, Kubernetes 28; figure inline rather than a file. Manager's polish after approval: source boxes aligned to y 0–390 with the cluster frame and the PR card; pins at x 38; a third polish (joining *consume · pinned* on one line) rejected — two lines, as on 08a. The `warn` carries the Honesty items (≈ 181 words ≈ 1:13 and the trims; never «we run this»: the `agentic` ApplicationSet with `repoURL` + `targetRevision` + `path`, dry-run 26 Jun 2026, today one repo and `main`; «a skills repo» illustrative, `skills:` in the `Agent` YAML; write path / archive / Crossplane / Kyverno not green; Sandbox, pre-1.0, «pinned together», no versions; MCP introduced in its sentence, no «CRD»; JWT / claims as «checks who may reach what», the two rails on 18; placeholders of 18, `github-mcp` v1.9 → v2.0, `cloud-mcp v0.9` unchanged; Argo CD alone, Flux if asked; no reference to 08b; boundaries 17 / 18 / 08c; logo variants; the one exception to brief §8.6; bridge to 09). Rounds: reviewer r0 fidelity conforming, **approved 5/5/5/4/5**. Rubric 5/5/5/4/5. Rejected by the user the same afternoon («too flat and too simple»); fragment kept as `deck/removed/08c-agentic-control-plane-chain.html`.

**Built (2 Nov 2026, v3).** Fragment `deck/slides/08c-agentic-control-plane.html` (header comment «08c · THE AGENTIC MARKETPLACE»; class `p08c`; builder Sonnet, no artist; inline figure `svg.dia` 1184 × 400, ids `f08c-…`, no file in `deck/figures/`; drafted as `deck/out/draft-08c/08c-agentic-marketplace.html` and installed by the manager under the same slug and file name). `content light`, h2 *Part 3 · GitOps* + **An agentic marketplace, with *GitOps behind it*** (`em` on *GitOps behind it*; 45 characters); `data-title` = section title (196 characters); **1:20** (was 1:15); voice Oscar; on-screen position 11. On screen, three zones standing on one floor (≈ 52 / 20 / 24 %: market x 0–618 · customer 638–876 · cluster 896–1184): **the market** — cornice and wall (`.wall`, teal-700, 3 px), the sign inside the frame (yellow hexagon r 28 with the InnerSource Commons mark 30 × 35 on it, **the agentic marketplace** at 26 px, *an InnerSource project* / *kept by Trusted Committers* right-aligned), a striped awning with scalloped edge (16 bands teal-600 / teal-100), the back row *teams across the holding* (`.box.dash`) —*publish*→ *teams publish here* (`.box.k` with a door glyph), three stalls `.box.w` 192 × 164 (**agents** · **skills** · **MCP servers**), each with two shelves, goods as `.hex.t` + pin and name in `.mono` 15 (`v0.3` `reviewer-agent`, the coding-agents illustration 40 px standing on shelf A; `v1.1` `golden-path-service`; `v2.0` `github-mcp` · `v0.9` `cloud-mcp`), a keeper (head, shine, shoulders, as 05a's terrace people) behind a dark counter 196 × 30 carrying the owner's handle in `.mono` 13.5 (`@holding/ai-platform-tc` × 2 · `@holding/governance-tc`); from the foot of each counter a complete solid path (`M108,306 V330 H636` and its two siblings) to the bag, the `.edge-lab` *consume · pinned* under the rail; **the customer** — the receipt `.box.w` with a zigzag bottom edge (**pull request** · `+ reviewer-agent v0.3` · `github-mcp v1.9 → v2.0` · *approved by* **a Trusted Committer**), the green stamp **approved** (rotated −8° in an inner `<g>`) and the green pill **merged**, a dashed `.ln.d` down through the handle of the **shopping bag** (`.box.k` trapezoid with a thick top rim and a handle): **platform repo** · *the basket · pinned* · `reviewer-agent v0.3` · `golden-path-service v1.1` · `github-mcp v2.0`; **behind the counter = GitOps** — *reads* (`M880,272 H886 V78 H906`, crossing the cluster's wall on purpose) into **the cluster** (cornice and wall, Kubernetes 28, green pill **in sync**): the **Argo CD** floor (`.box.k`, logo 44 on a white tile; *reads the platform repo* · *reconciles*), the green `.ln.ok` *merged = deployed* down to three rooms `.box.w` 264 × 66 with real logos (kagent 56 visible in an 84 box · agentgateway 49 × 56 · kmcp 60 × 56 cropped to its mark): **kagent** — *runs agents and skills* — ⬡ `v0.3` ⬡ `v1.1` · **agentgateway** — *routes every call ·* / *checks who may reach what* · **kmcp** — *runs the MCP servers* — ⬡ `v2.0` (room functions at 15 px); **the floor** `.box.k` 1184 × 38 **GitOps behind it:** *declared in the platform repo · approved in a pull request · reconciled by Argo CD · audited: in sync*. Callout **Built with InnerSource, used by the platform, governed by GitOps.** Steps: 0 h2 + the empty façade — market frame, sign (ISC mark `pop` 400), awning (`dia`; «One more building on the street: a market…») · 1 the three stalls (`stagger`, with the agents illustration `pop` 300), then at 900 ms the back door (`flow`: *teams across the holding* —publish→ *teams publish here*; «Three stalls… Any team in the holding publishes here… Trusted Committers keep each stall») · 2 the bag and the three *consume · pinned* dots (`flow`, 0 / 120 / 240), the receipt (`enter` 1200), the stamp (`pop` 1700), *merged* (`pop` 2000), the dashed arrow into the bag (`flow` 2200; «The platform shops here… A Trusted Committer approves; merged») · 3 the floor band (`enter`, 0), then one `flow` at 500 with `data-delay`: bag → Argo CD (cluster frame 0, Argo CD floor 150, Kubernetes `pop` 600, Argo CD `pop` 800), *merged = deployed* (700), the rooms kagent 1000 → agentgateway 1150 → kmcp 1300, *in sync* 1800 (group delays, relative to the `flow` at 500: the rooms land at 1500 / 1650 / 1800 and *in sync* at 2300; the logo `<img>` pops are absolute: Kubernetes 600, Argo CD 800, kagent 1600, agentgateway 1750, kmcp 1900), the callout (`enter`) at 3000 («And GitOps sits behind the counter… In sync: what runs is what was approved. Built with InnerSource, used by the platform, governed by GitOps»). **Hover** (brief §7.2, as on 08): `data-pick="agents" | "skills" | "mcp"` on the three stalls (keys 1–3; a click pins, the same key releases); the other two stalls and the agents illustration dim to .42; the picked stall's box gets an isc-teal border; the cascade (≈ 1.5 s by `transition-delay`, release instant, gated by the step groups already `.on`): goods (teal outline + bold pin and name) → its bus line at 250 (teal-900, 3 px) → its receipt line at 500 (agents: `+ reviewer-agent v0.3`; MCP servers: `github-mcp v1.9 → v2.0`; **skills has no line in this PR** and skips to the bag) → the stamp's green ring at 650 → its bag line at 800 (white on teal-700) → *reads* at 1000 → the Argo CD floor's isc-teal border at 1150 → its room's border at 1350 with the pin in bold (agents and skills → kagent; MCP servers → kmcp) → a green pill *in sync · v0.3* / *v1.1* / *v2.0* at 1500 beside the room's title. Validated with forced copies in `deck/out/draft-08c/hov/` (`08c-hov-agents|skills|mcp.html`). Yellow only the sign's hexagon; green only the stamp, *merged*, *in sync*, the ok arrow and the hover pills; connectors H/V only; logos as `<img>` overlays, never `<image>`; `html.reduce-motion` / `body.print-mode` guards. AUDIT OK. Words on screen and in the notes as this section. Deviations declared by the builder and accepted by the reviewer: zones ≈ 52 / 20 / 24 % (the card said 55 / 18 / 23); pins, goods names, receipt, bag and rooms in `.mono` 15 (card: 13.5), room functions 15, handles 13.5; sign at 26 px with the ISC mark on the hexagon (card: beside it); every bus line a complete path stall → bag (card: one shared trunk); stamp and *merged* as their own `pop` groups in step 2; floor band `enter` (card: `slide`); step-3 timings as above (card: rooms 1500 / 1650 / 1800 after the `flow` at 500, *in sync* 2300, callout 3000 — the same absolute times); the bag as a shopping bag (card: a plain `.box.k`); scene details added (zigzag receipt, scalloped awning, door glyph, isc-teal borders in the hover); logos kagent 56 visible, agentgateway 49 × 56, kmcp 60 × 56, agents 40, Argo CD 44, Kubernetes 28 (card: 56 / 56 / 60 × 56 / 36 / 44 / 28); *reads* crosses the cluster wall; figure inline; optional step 4 (the market clip) not wired. The `warn` carries the Honesty items (≈ 193 words ≈ 1:17 and the trims; never «we run this»: the `agentic` ApplicationSet with `repoURL` + `targetRevision` + `path`, dry-run 26 Jun 2026, today one repo and `main`; market, stalls, keepers, bag, receipt and stamp = the metaphor; «a skills repo» illustrative, `a2aConfig.skills`; placeholders and owners of 18, `github-mcp` v1.9 → v2.0, `golden-path-service` already in the bag, `cloud-mcp v0.9` on the shelf; write path / archive / Crossplane / Kyverno not green; Sandbox, pre-1.0, «pinned together», no versions; MCP in its sentence, no «CRD»; «checks who may reach what», the two rails on 18; Argo CD alone, Flux if asked; no reference to 08b; boundaries 17 / 18 / 08c and the resolved wording; the one exception to brief §8.6; the hover's use; the logo set; the optional clip as an AI-generated illustration; bridge to 09). Rounds: reviewer r0 iterate 4/4/5/3/4 (hover pill over the room's function line; basket not read as a shopping bag; Argo CD's border missing from the hover cascade) → builder r1 → reviewer r1 **approved 4/4/5/4/4** (non-blocking reservation: the cluster is still a column of cards). Rubric 4/4/5/4/4. **Logos update (2 Nov 2026, 12:30, user's request: "I've built new logos for coding agents and skills. Use them in slide 11. Also, add MCP official logo"):** each stall carries a mark, 44 px standing on shelf A (`.lg.agents` / `.lg.skills` / `.lg.mcp`, `pop` 300 / 385 / 470 ms): the user's new coding-agent illustration (`assets/coding-agent-logo.jpeg` → `coding-agent-logo-crop.png`, the origami swan; replaces the 08 crop on this slide only, 08 keeps `coding-agents-logo-crop.png`), the user's skills illustration (`assets/skills-logo.jpeg` → `skills-logo-crop.png`, the paper plane) and the official MCP mark (`assets/logos/mcp-icon.svg`: the three strokes of `docs/logo/light.svg` in the modelcontextprotocol repository, unchanged, black on light; the full lockups kept as `mcp-logo-light.svg` / `-dark.svg`). The crops are 320 px squares with the white unmixed to alpha, so they sit on the white cards and dim cleanly; the hover dims and lifts each mark with its stall. Verified: step 3 render and the three forced-hover copies AUDIT OK 650/654; deck re-assembled, 26 slides, AUDIT OK on all.

---

## 08c1 · governed-now-yours — *Part 3 in three lines, what GitOps is to the platform: it is the heart of the platform; it enforces compliance everywhere; it is behind your AI strategy. And the question it leaves open: how do you customize the platform's experience? From a product you take to a framework you shape* (0:45 · OL · transition)

**Why this slide.** New on 3 Nov 2026 (afternoon), on the user's request after
reviewing slide 12 (then 08d): *"While I like it, I think the presentation
could benefit from a short transition. So people may get the message
regarding what GitOps provides from an infrastructure governance
perspective. I'd like to propose a new slide 12 where brings a short summary
of it and introduces the question to: 'How to customize the platform's
experience?'. Each company, while have similar platforms/strategies, it
should customize their realities while evolving the platform from the
concept of 'product' to 'framework'. Current slide 12 will then be the new
slide 13."* Slides 08–08c walk one street — the heart, the hub, one app up
close, the market — and 08d answers a question nobody had asked out loud.
This slide asks it. It is a **transition**: it closes Part 3 by recalling
the four stops with their own objects, in miniature, and opens the question
08d answers, without giving the answer (no blueprint, no tracing sheets, no
Kustomize, no company names). Single takeaway: **from a product you take to
a framework you shape.** Three beats in the order of the steps: *the street
so far · the question · product → framework*. The kicker stays *Part 3 ·
GitOps* (the slide is Part 3's summary; the threshold is the question, and
the new part, *Part 4 · The platform as a framework*, begins on 08d).

**On screen.** `content dark` (the planner's choice: it breaks the run of
four light canvases 08c · 08d · 09 · 10 that 08d declared as a cost; 07, the
other bridge between parts, is dark too, so the audience reads "the light
drops, a new stretch begins"; the 08a and 08a1 memories return to their dark
canvas; and the open frame of step 2, light lines on dark, is already the
look of 08d's blueprint, so the hand-over to the drawing table is visual),
kicker *Part 3 · GitOps*. h2 **The platform is governed; *now make it
yours*** (44 characters; chosen by the user on 3 Nov over the alternative
*Governed as a product; shaped as a framework*, which is dropped). The
section title above is the `data-title` (rewritten 3 Nov afternoon with the
three lines). Full-width inline figure (`svg.dia` 1184 × 400, dark, ids
`f08c1-…`, no file in `deck/figures/`) in **two bands**. **Above, three pictures on the floor band** (y 8–186; step 0 as rebuilt on 3
Nov afternoon, r4, the corrected triptych, and repainted 4 Nov, r5/K1): the floor band **GitOps behind
it** (`.box.k`, x 0–1184, y 162–186, the same band as 08c; the only place the
word *GitOps* appears on the slide, so the "It" of the three lines reads as
GitOps). Standing on it, left to right, three columns (axes x 186 · 592 ·
998), each **one picture (y 8–114, no caption)** over **one statement in a
single line** (`.ttl.w.af` 26 px / 600 with the user's word in a `tspan` at 28
px / 800, `text-anchor="middle"`, baseline y 146; at 28/30 the middle line
would touch the first): **(a) 08, the heart** — the platform building (08d's
silhouette at scale .7, **painted since 4 Nov, r5/K1**, in the P1 pastel
palette: sky walls, the middle floor lilac, cornice and door rose, a flat
mural of sun, hills and rainbow on the ground floor; six glass windows on
the top floor and only the two outer windows on the middle floor, glass too
— gradient white → sky, a white glint, a cross mullion; a short ground
`.box.k` under it: the same building step 2 shows as the *product*) with **the Argo CD
mark at the centre of its middle floor** (`<img>` 36 px, no tile: the mark
carries its own disc; the only Argo CD on the slide) **inside a yellow hexagon
glow** (`.hex.y.glow`, r 25, centre 186, 57, opacity 1 since r5/K1, .7 in r4; the
only yellow on the slide, and its brightest thing); mark and glow **beat twice together** once the picture has risen
(CSS keyframes; still under reduced motion and in print), over *It's the
**heart** of the platform*; **(b) 08a · 08a1, a gated neighbourhood** — three
small pastel buildings without letters (44 × 40 / 54 / 46, feet at y 63;
since r5/K1 sky / lilac / cream façades, rose doors, a rose awning on the
first, a cap, a parapet and a water tank on the roofs, a teal-200 plinth,
glass windows with a glint, and two mint trees between them)
behind **a fence** (corner posts up to y 24, short posts, two rails, **barbed
wire in front** at y 68 with ticks every 12 px, **and a second run of wire
behind the buildings** at y 30), **a gate in the middle** (teal frame and two
leaves, x 566–618, y 54–90) carrying the **Kyverno mark** (`<img>` 30 px on a
white tile: admission), and **two CCTV cameras on the corner posts pointing
inwards** (visor, snout and lens; the left one's body is the **Falco mark**,
`<img>` 22 px on a white tile: the runtime watch), all on the **teal floor**
(`path` x 396–788, y 90–106, drawn left to right: «everywhere») with the pin
`v1.4.0` (`.hex.t` r 9 + mono 14 px; the only text inside the pictures), over
*Enforces **compliance** everywhere*; **(c) 08c, the market stall** — the
striped awning (cornice x 848–1148, y 22–27; ten bands 30 × 16, scallops to y
50) over **a stall frame**: two posts from the cornice to the ground (x 860 /
1136), a counter (y 104–112) and two dividers (x 952 / 1044) that make **three
compartments of 92 px, one mark in each** — the agents' swan, the skills'
paper plane, the MCP mark (`<img>` 44 px on white tiles, centred at x 906 ·
998 · 1090, standing on the counter) — no stall labels, keepers or pins, over
*It's behind your **AI strategy***. Nothing else in step 0: no chips, arrows,
A · B · C, pills, `Git`, app window, lens or company names, and no Argo CD
outside the building (r2's mark on the band and r3's mark at the door are
gone).
**Below, left, the question** (x 0–520): **How do you
customize / the platform's experience?** at 34 px bold, white, two lines, and
under it in italics *same platform, same strategy; / a different reality in
each company*. **Below, right, the turn** (x 600–1184, one ground line):
**the product** — 08d's generic building silhouette at two thirds (cornice,
three floors, door; 169 × 140), **finished and painted** (since 4 Nov,
r5/K1): a rose wall (`--p1-rose`, the mural's own pink), six equal glass
windows per floor with teal-800 frames (gradient white → sky, a white glint,
a cross mullion), the floor lines showing, a door with transom and handle,
the plate `platform.example` as a sign with a border, and a **photo mural
covering the whole façade from cornice to ground** — a warrior with a jaguar
headdress, a street mural the user supplied as a web thumbnail
(`assets/jaguar-mural.png`, cropped to the wall as
`assets/jaguar-mural-wall.png`) — placed as `<img class="lg mural">` over
the SVG with the windows, the door and the plate cut through the image
(`clip-path`), entering together with the building; label pill **product** ·
*take it as shipped*; then the HTML arrow *becomes*; then **the framework** — the
**same silhouette as an open frame**, light lines only on the dark canvas,
the floors empty with a dashed **blank plate** `________` on each and
`*.________.example` over the door (08d's plate, literally); label pill
**framework** · *a shared base each company shapes*. Callout (HTML, under
the figure, step 2): **From a product you take to a framework you shape.**
No `.sub`, no hover layer (a transition is not explored). No green in step 0
(there are no results to mark); one yellow; the `--p1-*` pastel tokens only
on the buildings of step 0 and the *product* (brief §2's illustration
exception of 4 Nov; never on text, pills or boxes); connectors H/V only (the
*becomes* arrow); Argo CD alone (the mark at the heart of the building); no kagent ·
agentgateway · kmcp, no Flux, no Kustomize, no tracing sheets, no company
names.

**Content.** The floor band *GitOps behind it* · three pictures, one line
under each: *It's the **heart** of the platform* (the platform building with
Argo CD beating at its heart in a yellow glow, from 08) · *Enforces
**compliance** everywhere* (the gated neighbourhood on the teal floor pinned
`v1.4.0`: fence, barbed wire, Kyverno on the gate, cameras with Falco, from
08a and 08a1) · *It's behind your **AI strategy*** (the market stall: the
awning over three compartments with the swan, the paper plane and the MCP
mark, from 08c) · the question and its sub-line · product (*take it as
shipped*) → *becomes* → framework (*a shared base each company shapes*) · the
callout. The three lines are the user's words of 3 Nov («It's the **heart** of
the platform · Enforces **compliance** everywhere · It's behind your AI
strategy»); the three pictures answer the user's second and third verdicts of
the same afternoon («the images aren't there»; «ArgoCD should be the heart…
create the concept of a closed neighborhood, with wires and security cameras…
a framework that surrounds the carpet with three compartments, each per
logo»). Sources: §08 (h2 *GitOps is the heart of the platform*; *"Merged"
means "deployed"*; spoken *the heart of the platform; by the end, of the
holding* and *a controller, Argo CD, runs inside the cluster*: hence the mark
inside the building) → picture and line (a); §08a (*one versioned compliance
repo, enforced by the hub under every company's apps*; *the floor they stand
on, remotely, on every cluster*; the user's words *versioned, enforced
everywhere, auditable*) and §08a1 (*the team wrote the app; observability and
security came with the floor: versioned, from the compliance repo*; Kyverno at
the door, Falco beside it) → picture and line (b); §08c (*An agentic
marketplace, with GitOps behind it*; the striped awning and the three stalls'
marks; *Built with InnerSource, used by the platform, governed by GitOps*; the
*GitOps behind it* band) and this file's header (*GitOps is the heart of the
holding strategy*; the user's «GitOps can also be the heart of the agentic
strategy», 2 Nov) → picture and line (c); §08d (the blank plate
`*.________.example` and the silhouette: the only thing planted), §09 (*the
reusable framework InnerSource promised for code is exactly this bundle*), and
the abstract's second paragraph (*a reusable framework … extensible and
customizable to every company's needs*: hence *framework* and *customize*).

**Spoken.**

*(→ 0: the floor band, GitOps behind it; then the three pictures rise, left
to right: the platform building, Argo CD glowing and beating twice at its
heart; the floor band sweeping under a gated neighbourhood, three buildings
behind a wired fence with two cameras, Kyverno on the gate, Falco on a
camera; the market stall, its striped awning over three compartments, one
mark in each)* GitOps is the heart of the platform: one desired state, and merged
means deployed. It enforces compliance everywhere: one versioned compliance
repo, and every app inherits observability and security. And it's behind
your AI strategy: even agents, skills and MCP servers arrive pinned, through
an approved pull request.

*(→ 1: the three pictures and their lines dim; the question)* That is a
governed platform: a
product, taken as shipped. But every company in the holding shares the
strategy and has its own reality. So: how do you customize the platform's
experience?

*(→ 2: the finished building, the same one that had the heart; becomes; the
same silhouette drawn as an open frame, blank plates; then the callout)* The
platform has to stop being a
product you take and become a framework: a shared base each company shapes.
That shape has a drawing.

**Honesty / verify.** ⚠ Spoken text is the planner's draft (3 Nov 2026,
afternoon, step 0 revised; unchanged in r3 and r4, the three-picture triptych, and in
r5/K1, the 4 Nov repaint: only the stage directions describe the screen), to
be validated by Oscar.
≈ 105 words ≈ 0:42 (ceiling 0:45): trim "taken as shipped" first (the label
says it), then "even agents, skills and MCP servers" → "even agents" in step
0. · *AI strategy* is the user's wording (3 Nov) for the *agentic strategy* of
08c (the talk says *agentic* in 08c and in this file's header): the screen
says *AI strategy*; out loud, either works. The bold on *AI strategy* was the
planner's proposal, for symmetry with *heart* and *compliance* (the user had
not marked it); it stayed on screen through r2 and r4 without objection —
recorded as such, not as an explicit decision. · **Never "we run this"**: it
is *the design*; the pin `v1.4.0` and the marks on the pictures are
illustrative placeholders (the pictures are drawings copied from 08 / 08a /
08a1 / 08c, not an inventory). · **Kyverno and Falco are on screen but not
said** (they are the marks of 08a1, slide 10; 15 introduces policy-as-code).
The fence, the barbed wire, the gate and the cameras are the metaphor for
"protects": underneath are the admission (Kyverno, policy-as-code) and the
runtime watch (Falco) that the common floor brings — **not a new component**.
The three buildings of the second picture are a drawing (companies A · B · C
of 08a, without letters), not subsidiaries. · The swan and the paper plane are
the user's illustrations (08c); MCP is the official mark. · *Product* and
*framework* are the user's words (3 Nov) and the abstract's; *product* is
introduced here, in its sentence (08 says it in its card, not on screen). ·
The finished building and the open frame are the metaphor; underneath: a
pinned platform release versus a shared base with customization points (the
overlays of 08d / 13). Kustomize, tracing sheets and company names are **not**
said here: they belong to 08d. · Argo CD is only the mark beating at the heart
of the first picture's building (the subject is GitOps; Argo CD is named in 08
and 08c); Flux is the alternative engine, name it if asked. · **The mural on the
*product* is a third-party photo** (a street mural the user supplied as a web
thumbnail on 4 Nov: `assets/jaguar-mural.png` → `assets/jaguar-mural-wall.png`):
confirm its origin and usage rights before the public talk, or replace it; the
fragment's `warn` says so. Its reading, so that a decorated *product* does not
contradict *take it as shipped*: the product arrives already painted — you
take it as it comes; the framework is the bare frame each company paints its
own way. · The pastel palette (`--p1-*`) and the photo are illustration under
brief §2's exception of 4 Nov; the Argo CD halo stays the only yellow and the
brightest thing on the slide; the photo's colours are not tokens. · **Proposed
bridges, not applied** (the user has not approved them; 08c and 08d are
unchanged): 08c could end *"Built with InnerSource, used by the platform,
governed by GitOps. Step back for a second and look at the whole street."*
instead of its current last line (which points at 09 and now jumps over 08c1
and 08d); 08d could open *"Here is that drawing, on the drawing table: one
blueprint for the whole holding, the platform, release 1.4.0, kept by Trusted
Committers."* (the rest of 08d's spoken text unchanged). Pending the user's
decision.

**Built (3 Nov 2026, afternoon).** Fragment `deck/slides/08c1-governed-now-yours.html` (header comment «08c1 · THE PLATFORM IS GOVERNED; NOW MAKE IT YOURS»; class `p08c1`; builder, no artist; inline figure `svg.dia` 1184 × 400, ids `f08c1-…`, no file in `deck/figures/`; drafted in `deck/out/draft-08c1/` and installed by the manager on the user's «Go!»). `content dark`, h2 *Part 3 · GitOps* + **The platform is governed; *now make it yours*** (`em` on *now make it yours*; 44 characters; the user's choice, the alternative dropped); `data-title` = section title; `data-time` **0:45**; voice Oscar; **on-screen position 12** (08d moves to 13, 09–23 to 14–28). **Steps: 2** (0 / 1 / 2 — the card spoke of three counting step 0): 0 h2 + the floor band *GitOps behind it* with its lot lines (`enter`), then the four stops left to right (`stagger`, delay 150; the Argo CD logo `pop` 300) · 1 the street dims (`data-dim-at="1"`; the Argo CD logo to opacity .62, softer than the shell's .42 so the mark stays legible) and the question enters at 34 px (`enter`), its sub-line at 500 · 2 the product (`enter` 0, with its ground line and label), *becomes* (HTML `.arr`, `sweep` 500), the framework traced in light lines (`draw` 800), the blank plates (`fade` 1400), its label (`enter` 1600), the callout (`enter` 2000). Sizes: captions and *Argo CD* 17 px (`.ttl`), the question 34 px bold, secondary texts 14–15 px (raised from 13 in r1), pins and plates 13–15 px mono; nothing under 12.5 px. Logo: `assets/logos/argo-icon-color.svg` as an `<img>` overlay (28 px on a white tile at 106, 74), never `<image>`. No hover, no clip. AUDIT OK (max-bottom 650). Words on screen and in the notes as this section (spoken text identical; the notes' `warn` carries the Honesty items and the two proposed bridges). **Deviations from the card, all minor**: the floor band at y 152–176 with the street at y 18–150 above it (card: band at 128–150); scene (a) uses a dark *Argo CD* chip with the logo overlaid; the stall pins were kept (the card named them as the first thing to drop if space ran out); the question at y 250 / 292 with its sub-line at 334 / 358; the buildings at two thirds of 08d's silhouette (169 × 140) at y 196–336 on a sub-band y 332–340, the labels as pills at y 352–378; blank plates as dashed rectangles; *becomes* as an HTML arrow (x 830–914, y 263). **Rounds**: reviewer r0 fidelity conforming, **4/4/5/4/4 approved**; one polish round r1 asked by the manager — lot lines in the street at x 266 / 579 / 882 (four lots on one street), secondary texts 13 → 14–15 px, the *merged* pill on the awning's cornice, the Argo CD logo at .62 opacity when dimmed. Rubric 4/4/5/4/4. **User's decisions (3 Nov)**: the h2 *The platform is governed; now make it yours*; 08d's kicker becomes *Part 4 · The platform as a framework* and **only 08d's** (09–12 stay *Part 3 · GitOps*, 13–16 stay *Part 4 · Governance, written down*: the 3 → 4 → 3 → 4 sequence accepted); the two spoken bridges **not applied** (no answer yet). Integration: `presentation.html` 28 slides (383 589 bytes), AUDIT OK on all 28 (max-bottom 650 on 11–14); the contact sheet shows 12 dark breaking the light run 11 · 13 · 14 · 15; the kickers of 12 and 13 fit on one line.

**Revised (3 Nov 2026, afternoon; step 0 rebuilt, r2).** On the user's request after seeing slide 12 as built above («I've liked the second part of the slide. Where it's said "How do you customize the platform's experience". However, the first part, where a summary of what's been said in previous slides is felt as overwhelming. It isn't aesthetycal. A better summary should be provided. Something like: It's the **heart** of the platform · Enforces **compliance** everywhere · It's behind your AI strategy»), **step 0 only** was rebuilt: the four-scene street in miniature (hexagons, Argo CD chip, arrows, A · B · C, pills, app window, stalls with pins, lot lines at x 266 / 579 / 882) became the **three lines** on the same floor band (one emblem each: yellow hexagon + `Git` · teal hexagon + `v1.4.0` · the awning; the Argo CD mark on the band; superseded by the r4 triptych below, which *On screen* now describes); **steps 1 and 2 unchanged** (same geometry, texts and timings). `data-title` (the section title) and `aria-label` rewritten; spoken step 0 new (48 words), total ≈ 105 words ≈ 0:42; `data-time` still **0:45**; h2, kicker, canvas, voice and on-screen position 12 unchanged; still 2 steps. Mechanics: the band `enter` at 0 in its own group; the three columns as three `enter` groups with `data-delay` 0 / 60 / 120 (with the shell's 90 ms per piece in DOM order they rise at 0 / 150 / 300 ms; the card said `stagger`), all `data-dim-at="1"`; the Argo CD mark `enter` with `data-delay` 120 and `.dim` at .62 when the three lines dim. **Deviations from the card (`ficha.mjs 08c1`), all minor**: hexagons at r 20 (yellow) and r 14 (teal) instead of r 16 / r 12, both centred at y 56; `Git` at y 95 (card: 90); the pin `v1.4.0` at x 580 (card: 588); the Argo CD mark on the band (the card planned no logo in step 0 and gave this exact placement as the option if the manager wanted one); no lot lines. **Rounds**: drafted in `deck/out/draft-08c1-r2/`, reviewer **r2 5/4/5/4/4 approved** (fidelity conforming); polish r2.1 applied by the manager (emblems centred at y ≈ 56, the yellow hexagon at y 36–76 with `Git` at y 95; the Argo CD `<img>` 28 px at left 8 / top 150 with `data-delay` 120; the notes' stage direction «the three lines dim»); installed as `deck/slides/08c1-governed-now-yours.html` on the user's «Go!» (3 Nov, afternoon). Integration: `presentation.html` **28 slides** (380 103 bytes), AUDIT OK on all 28 (slide 12: max-bottom 650, steps 2). The fragment's `warn` still reads «§08c1 in slides.md is out of date for step 0 until the closing planner syncs it»: this paragraph is that sync. The two spoken bridges (08c → 08c1, 08c1 → 08d) remain **pending**, not applied.

**Revised (3 Nov 2026, afternoon; step 0 rebuilt as a triptych, r4).** The user's verdict on the installed r2: «Messages are there, but the images aren't. The slide stopped being overwhelming, and now has become simply boring.» Of three options he chose the triptych of pictures («Fine, let's try 1»). The **r3 draft** (`deck/out/draft-08c1-r3/`: the building with a small yellow hexagon beating and Argo CD 22 px at the door; three buildings and Kyverno on a teal band; three loose logos under the awning) was shown and **not installed**: «The idea wasn't that bad, but the execution wasn't great either. ArgoCD should be "the heart"... it's on the floor! Three buildings and Kyverno on one side.... what's the meaning of it? At least, create the concept of a "closed neighborhood". With wires, and security cameras. Now, the agentic market... Loved the carpet, but the three logos by themselfs as-is... put them on a framework that surrounds the carpet with three compartments, each per logo!» **r4** kept the triptych layout (pictures y 8–114, lines at 26/28 with baseline y 146, the *GitOps behind it* band at y 162–186) and rebuilt the three pictures as *On screen* now describes: **Argo CD 36 px beating at the centre of the building's middle floor inside a yellow glow** (the heart) · **the gated neighbourhood** (fence, barbed wire front and rear, gate with Kyverno 30 px, two CCTV cameras, Falco on the left one, on the teal floor with `v1.4.0`) · **the market stall** (awning over a frame with three compartments, one mark each). **Steps 1 and 2 unchanged**; spoken text unchanged (48 words in step 0, ≈ 105 ≈ 0:42; only the stage directions changed); `data-title`, h2, kicker, canvas, voice, position 12 and 2 steps unchanged; `aria-label` rewritten. Mechanics (effective times; the shell adds 90 ms per `[data-step]` in DOM order and the Argo CD wrapper sits before the `svg`): Argo CD `pop` and the glow's `fade` 550 · floor band 90 · building 180 · teal floor `draw` with its line 300 · awning 450 · stall frame `draw` 540 · rear wire, buildings and pin 650 · fence, gate and cameras 750 · swan 820 · plane 905 · MCP 990 · Kyverno 1080 · Falco 1170; Argo CD and its glow beat twice (CSS) from ≈ 1000, together; the `pop` (WAAPI) sits on a `div.lg-wrap` and the beat on the `<img>` so the two never share a transform; everything `data-dim-at="1"`; no animation under reduced motion or in print. **Deviations from the card (`ficha.mjs 08c1`), all accepted by the reviewer**: floor band at 90 (card 0), building at 180 (≈ 150), stall frame at 540 (≈ 520), Kyverno at 1080 (≈ 850), Falco at 1170 (≈ 920), beat from ≈ 1000 (1200); line (b) inside the teal floor's `draw` group rather than its own `enter` group; the glow at opacity .7 (card .45); Kyverno 30 px at left 577 / top 60 (card 26 px); the three buildings 3 px higher (feet at y 63) with the barbs at y 66–70; a rear run of wire (`M460 30 H724`) the card did not have; cameras drawn with visor, snout and lens. **Rounds**: draft `deck/out/draft-08c1-r4/`, reviewer **r4 4/4/5/3/4 iterate** (fidelity conforming) → builder polish → **r4.2 4/4/5/4/4 approved** (the glow at .7 in its own `g` with `fade` at 550; cameras with visor, snout and lens; buildings 3 px up and barbs 66–70; Kyverno 30 px; rear wire shortened to `M460 30 H724`); installed as `deck/slides/08c1-governed-now-yours.html` on the user's «Better! Go» (3 Nov, afternoon). Integration: `presentation.html` **28 slides** (390 596 bytes), `--check` valid, AUDIT OK on all 28 (slide 12: max-bottom 650, steps 2); 28 slides / 72 steps / 15 figures unchanged. The fragment's `warn` now reads that §08c1 was synced at the r4 closing: this paragraph is that sync. The two spoken bridges (08c → 08c1, 08c1 → 08d) remain **pending**, not applied.

**Revised (4 Nov 2026; r5/K1: painted, glass, photo mural).** On the user's requests of 4 Nov (the teal-only neighbourhood «seems like a prison… adding some life to it»; «don't only paint the buildings in the middle… paint a mural or something»; a mural on the *product* that «looks natural» and keeps its windows; «a glass-effect on the windows», then «the same window effect to the other buildings in the first scene»), one builder in `deck/out/draft-08c1-r5/` (the SVG dragon and the first photo mural were rejected on the way), reviewer K1 **5/5/5/5/5**, installed as `deck/slides/08c1-governed-now-yours.html`. **Step 0**: columns 1 and 2 painted with the **P1 pastel palette** (`--p1-cream / sky / lilac / mint / rose`, tokens added to the shell's `:root`; brief §2 records the illustration exception) as *On screen* now describes — the platform building `.c1-wall` sky, `.c1-mid` lilac (where Argo CD beats), cornice and door rose, a flat mural `#f08c1-mural` on the ground floor (sky background, rose sun, mint hills, lilac / cream rainbow); the neighbourhood's buildings `.hb1/.hb2/.hb3` sky / lilac / cream with rose doors `.entry`, a rose awning `.aw-c` on the first, a cap, a parapet and a tank on the roofs, a teal-200 plinth, two mint trees `.leaf`; the Argo CD halo at opacity 1, still the only yellow and the brightest thing on the slide; **every window in columns 1 and 2 is glass** (`#f08c1-glass` gradient white → sky, white glint `.glint` at .55, cross mullion on the 18 px panes, glint only on the 9–12 px ones); column 3 unchanged (teal awning). **Step 2**: the *product* is the same building, painted — `.walls.painted` rose, six equal glass windows per floor (x = 10.67 + 26k) with `.win-frame` teal-800 frames of 1.5 px, floor lines showing, door with transom and handle, the plate as a bordered sign — under the **photo mural** `<img class="lg mural" src="assets/jaguar-mural-wall.png">` (162 × 130 at left 640.67 / top 201, `object-fit: cover`, `clip-path: path(evenodd, …)` opening the twelve windows, the door and the plate, with 2 px slits for the floor lines; `data-delay="-360"` so it enters with `#f08c1-product`). The framework, *becomes*, labels, callout, steps 1–2 timings, the geometry outside the buildings, `data-title`, h2, kicker, 0:45 and the spoken text are unchanged; `aria-label` and the notes' `warn` (mural provenance) updated. Integration: `presentation.html` 28 slides, 401 657 bytes, AUDIT OK on all 28; 28 slides / 72 steps / 15 figures unchanged. Pending: the mural photo's origin and rights (open item below); Oscar's validation of the spoken text; the two bridges.

---

## 08d · company-overlays — *Shared platform with custom config, the GitOps way: one pinned platform release (the blueprint), one Kustomize overlay per company (the tracing sheet), Argo CD reconciling each company's result; reusable improvements return upstream by pull request* (1:20 · OL)

**Why this slide.** New on 2 Nov 2026 (afternoon), on the user's brief in
`prompts/12-slide-prompt.md`. The first eleven slides establish shared
artifacts → shared platforms → holding-wide governance → an agentic
marketplace. The next question is *"How can companies share a platform
without becoming identical?"* — and this is the scene that answers it, in
plain English, before 10 and 12 open the repositories and the file.
Single takeaway: **customize locally; contribute reusable improvements
upstream.** It is also Kustomize's plain-language introduction (the header
rule: every tool gets one plain slide before it is used in an argument;
until now Kustomize first appeared on 10/12). Metaphor, as asked: **one
shared architectural blueprint** (the versioned InnerSource platform base,
pinned at a release) on a drawing table; **two transparent tracing sheets**
(each company's Kustomize overlay) laid over it; **two recognisably related
but differently configured buildings** (each company's desired configuration,
reconciled into its environment by Argo CD, one crane per site); a **dashed
return path** (a reusable improvement proposed upstream by pull request,
reviewed by Trusted Committers). Differences shown (three, legible in
compressed video): the **domain** on the door plate, **capacity** (two gateway
windows vs six, `replicas 2` / `6`) and the **approved agent** (company A
runs 08c's `reviewer-agent v0.3`; B has not enabled one). Boundaries: 10 stays
the hero with the anatomy of the two repos; 12 stays the file line by line;
08d draws the mechanism as a place. Argo CD alone, as on 08, 08a and 08c; no
kagent trio on screen or aloud. Position: audience-visible slide **12**,
between 08c (11) and 09 (now 13); 09–23 move from 12–26 to 13–27.

**On screen.** `content light` (white; the blueprint is the one dark object
on the slide — teal-900 paper with light lines, the universal "blueprint"
icon — and only reads against white; the drawing table stands on 08c's white
street; cost: 08c · 08d · 09 · 10 were four light canvases in a row until
08c1, dark, stepped in between), kicker **Part 4 · The platform as a
framework** (since 3 Nov afternoon, the user's decision; was *Part 3 ·
GitOps*; this slide only — 09–12 keep *Part 3 · GitOps* and 13–16 keep
*Part 4 · Governance, written down*). h2 **Share the platform, *keep your differences*** (41
characters; the user's suggested title, *Shared platform with custom config -
the GitOps way*, is the `data-title`; alternative *One shared blueprint, two
different buildings*, 45). Full-width figure
`deck/figures/08d-company-overlays-table.svg` (1184 × 400, the artist's, embedded
with `@figure`; built as a file, not inline as first planned), orthogonal
connectors only, **a drawing table on the left and two building sites on the
right, all on one ground** (the buildings stand on the ground, their cornice
at y 132):
1. **The drawing table** (left, ≈ 34 %): a table top and, on it, **the
   blueprint** — a dark sheet with a fine grid; in its header the yellow
   hexagon (the only yellow) with the InnerSource Commons mark, **the shared
   platform**, *kept by Trusted Committers*; drawn in light lines **the
   generic building**: cornice, three floors and a door — top floor
   **agents** · *from the marketplace*; middle floor **ingress-gateway** with
   two windows and `replicas 2`; ground floor, the door plate left blank,
   `*.________.example`, and *policies* · *telemetry* either side of the
   door (what every company inherits); a white **version stamp** `v1.4.0` in
   the corner. On the ground under the table, the plain-English legend in two
   lines: *blueprint: the shared platform, v1.4.0* · *tracing sheet: a
   Kustomize overlay*, with the Kustomize mark (22 px) as the key of the
   second line.
2. **The rails**: a solid line from the stamp to each tracing sheet along a
   high rail, **consume · pinned**; a dashed line born at company B's note
   `+ gateway autoscaling` back to the blueprint along a higher rail,
   **contribute back (PR)** · *reviewed by Trusted Committers* (the review
   label in italics on the dashed rail).
3. **Company A's site**: the **tracing sheet** — translucent (.92), dashed
   border, folded corner, a small tracing of the building's silhouette
   (`scale(.2)`) bottom right, laid over the roof corner — **company A** ·
   *overlay* (13.5 px, italic) · ⬡ `v1.4.0 · base` · **domain** · **agents**;
   **the building**, the same
   silhouette as the blueprint (one silhouette reused): **agents** with the
   coding-agent swan and `reviewer-agent v0.3` · **ingress-gateway** with
   **two** windows and `replicas 2` · door plate `*.company-a.example` ·
   *policies* · *telemetry* dimmed (inherited); a **crane** (mast and jib,
   straight lines) with an **Argo CD** cabin at its foot and a green pill
   **in sync** hanging from the hook over the roof; on the ground, **Argo CD**
   · *reconciles*.
4. **Company B's site**: the same, with **company B** · *overlay* · ⬡
   `v1.4.0 · base` · **domain** · **capacity**; the building with **agents** ·
   *not enabled* · **ingress-gateway** with **six** windows and `replicas 6` ·
   `*.company-b.example` · *policies* · *telemetry*; crane, Argo CD, **in
   sync**; and, in step 3, a note hung under the sheet: `+ gateway
   autoscaling` (the reusable improvement that goes upstream; the dashed rail
   starts here). Only what each sheet changes is bold (A: door plate and
   agents; B: door plate and `replicas 6`; A's `replicas 2` reads muted). When
   the pull request lands, the blueprint's right edge, under the header, shows
   a green **merged** pill and `v1.5.0` · *next* — while both sheets still
   read `v1.4.0 · base`.
`callout`: **Customize locally; contribute reusable improvements upstream.**
Hover (keys 1–2): pointing at a company follows its layer — its sheet, its
*consume · pinned* line, its three changed details, its *in sync* pill (and,
for B, the dashed pull-request line) — and dims the other site; last, that
company's sheet lies back on the table as **the file**, in an editor window
(revised 3 Nov 2026, r3, at the user's request: dark canvas, a tab bar with
both files — the other company's tab opens its file —, a × that closes it,
line numbers, a change bar beside what the sheet changes; 7 visual lines,
mono 12.5 px, one space before the inline comment; names, versions and domains
illustrative; same URL, version and patch file as 12; company A's file is
12's trimmed to what the scene draws, its `components:` line soft-wrapped as
an editor does, no line number on the continuation; while open, the window
covers the blueprint's drawing, the stamp and the legend's first line —
transitory, accepted). Company B's:

```yaml
resources:
  - github.com/holding/platform//base?ref=v1.4.0
replicas:
  - name: ingress-gateway
    count: 6
patches:
  - path: patches/domain.yaml   # *.company-b.example
```

**Content.** Blueprint with header, generic building, blank door plate,
stamp `v1.4.0` · legend (two lines) · rails *consume · pinned* and
*contribute back (PR)* · *reviewed by Trusted Committers* · two tracing sheets
with ⬡ `v1.4.0 · base` and two changes each · two buildings with the same
silhouette and different details · two cranes, *Argo CD · reconciles*, *in
sync* × 2 · note `+ gateway autoscaling` · *merged* · `v1.5.0` *next* ·
callout, as above. Steps: 0 the table with the shared blueprint (sign, generic
building, stamp, first legend line) · 1 the *consume · pinned* dots run from
the stamp to two landing spots; each tracing sheet enters with its pin and
its changes, and under it the inherited drawing appears in faint dashed
lines with the changed details already bold; the second legend line · 2 the
cranes with Argo CD, the walls become solid over the dashed drawing, *in sync*
hangs from each hook · 3 the note on B, the dashed dot travels B → blueprint
along *contribute back (PR)*, *merged* and `v1.5.0` · *next* pop on the
blueprint, the callout. Four presenter advances, one mechanism: layering
reveals controlled variation. Reduced motion and print show the complete
final state.

**Spoken.**
> Back at the drawing table. One blueprint for the whole holding: the
> platform, release 1.4.0, kept by Trusted Committers. Nobody redraws it.
> Each company lays a tracing sheet over it and writes only what is its own.
> In Kubernetes terms, that sheet is a Kustomize overlay: the shared
> configuration underneath, the company's changes on top, nothing copied.
> Company A fills in its domain and enables the reviewer agent from the
> marketplace. Company B fills in its domain and asks for six gateways
> instead of two. Everything else shows through. Argo CD, one per company,
> reads the composed drawing and builds it. Two buildings, one silhouette,
> different details. In sync means what stands is what the sheets say; not
> that it is healthy, not that it is compliant. A sheet could redraw
> anything; what must not change is guarded by policy checks and by who may
> merge, not by the blueprint. Then B's team writes autoscaling for the
> gateway. That is not a company difference, that is an improvement, so it
> goes the other way: a pull request to the blueprint, reviewed by Trusted
> Committers, merged into 1.5.0. A and B stay on 1.4.0 until they bump, on
> purpose. Customize locally; contribute reusable improvements upstream.

The speaker notes end with the optional demo bridge, verbatim and as their
last paragraph (not with another slide): *"Now let's change one company's
configuration without rebuilding the platform."*

**Honesty / verify.** ⚠ Spoken text is the planner's draft (2 Nov 2026,
afternoon), to be read by Oscar; ≈ 204 words ≈ 1:22 (ceiling 1:20: trim
"not by the blueprint" first, then "from the marketplace", then "on
purpose"). **Duration**: the deck was ≈ 30:00 with 26 slides (no 08a clip);
with 08d it is ≈ **31:20** (≈ 31:35 once 08a's clip is wired; ≈ 31:50 with
08c's optional clip too); the cut order 16 → 21 (−1:40) would bring it to
≈ 29:40 and remains the user's decision. **Never "we run this"**: *the
model*. The holding, company A / B, `holding/platform`, `v1.4.0` / `v1.5.0`,
`ingress-gateway`, `*.company-a.example` / `*.company-b.example`, `gateway
autoscaling` and `reviewer-agent v0.3` (08c's / 18's placeholder) are
illustrative. **The metaphor, mapped**: blueprint = the versioned platform
base (10's InnerSource repo, pinned at a release); tracing sheet = the
company's Kustomize overlay (10's / 12's internal repo); building = that
company's desired configuration reconciled into its environment (its
cluster); crane = Argo CD, one per company, as 10 says ("Argo CD or Flux in
the company's cluster"; 08a's hub Argo CD applies the compliance package —
two loops, no contradiction, say so if asked); dashed rail = the upstream
pull request. **Responsibilities kept straight**: Helm packages the rooms
(the charts in the base; not on screen here, 05a did it); Kustomize
composes / customises Kubernetes manifests; Argo CD reconciles desired
state; policy engines (15) and authorisation (`CODEOWNERS`, 14) enforce the
constraints — **an inherited base cannot stop an overlay from changing it**;
mandatory controls are enforced separately (said aloud in step 2). **Not
implied**: that a merged PR guarantees a successful deployment (merged → Argo
CD reconciles; a sync can fail; *in sync* is the status Argo CD reports,
nothing more); that *synced* proves health or compliance (said aloud); that
publishing `v1.5.0` upgrades pinned consumers (A and B stay on `v1.4.0 ·
base` until they bump in a PR of their own — 12's *Pin* line); that secrets
belong in Git (the domain and the replica count are not secrets; secrets go
to an external secret manager, not into the overlay); that this holding is
in production. **Kustomize syntax** ⚠: remote base `github.com/org/repo//
path?ref=tag` as on 12 (verify against the Kustomize version shown); the
`replicas:` field (`name` + `count`) and `patches:` with `path:` (the modern
form; `patchesStrategicMerge` is deprecated) — verify; Flux users may prefer
`OCIRepository` + `Kustomization`; `patches/domain.yaml` sets the hostnames
the gateway serves, not the DNS zone (zone and IDs come from the OpenTofu
layers of 05, as 12 says): nothing here patches infrastructure. The
`replicas` target `ingress-gateway` is the room drawn in the scene. Argo CD
alone on screen (as 08, 08a, 08c); Flux in the notes if asked; no kagent ·
kmcp · agentgateway on screen or aloud. **Overlap with 10 and 12** (reported,
not edited): after 08d these lines are redundant — on 10, "it references the
generic platform at a version; it patches what is specific to the company,
the domain…", "the arrow goes the other way: a pull request to the base" and
the tagline *customize, never fork* (now the callout's echo); on 12, "This is
a company's overlay", "Line three references the generic platform at a tag"
(both hover windows show that line) and "Bumping the platform version is a
one-line pull request". 10 keeps the repo anatomy (trees, `CODEOWNERS`,
tags), 12 keeps the file; suggested openings, not applied: 10 "You saw the
drawing table; here are the two repositories behind it", 12 "Company A's
sheet, line by line". **Tension with 09**: 09 tells the starting point ("yet
each company builds and maintains its own copy") after 08a and 08d have shown
the target model (already noted on 08a: say "in this model"); 09 is not
edited. **Bridges proposed, not applied**: 08c now ends "First, what exactly
goes into a platform, and why every company builds its own", which jumps over
08d → proposed: "Shared, pinned, reconciled. But a holding is not one company:
how do they share a platform without becoming identical?"; 09 opens "When we
say platform we mean a bundle" and fits after 08d unchanged (optional lead-in:
"What exactly is drawn on that blueprint?"). Hover: keys 1–2 follow a
company's layer, gated by step, and open that company's `kustomization.yaml`
in an editor window (since r3, 3 Nov 2026: A's file too, so the brief's
"one excerpt" limit is lifted here by the user; not printed, not shown under
reduced motion: optional). Logos
as `<img>` overlays, never `<image>`: `assets/innersource-commons-logo.png`
on the yellow hexagon, `assets/logos/argo-icon-color.svg` on both crane
cabins, `assets/coding-agent-logo-crop.png` (08c's swan) in company A's
agents room, optional `assets/logos/kubernetes-icon-color.svg` on the
cornices; Kustomize mark `assets/logos/kustomize-icon-color.png` (22 px, as
the key of the legend line; fetched 3 Nov 2026 from the kubernetes-sigs/kustomize
repository, `site/static/favicons/favicon-1024.png`, the kustomize.io icon, as
was done for MCP; at planning time no Kustomize logo existed in `assets/`).

**Built (3 Nov 2026).** Fragment `deck/slides/08d-company-overlays.html` (header comment «08d · SHARE THE PLATFORM, KEEP YOUR DIFFERENCES»; class `p08d`; builder Opus **with an artist**: figure `deck/figures/08d-company-overlays-table.svg`, `svg.dia` 1184 × 400, ids `f08d-…`, embedded with `<!-- @figure -->` — the card asked for an inline figure; drafted in `deck/out/draft-08d/`, installed by the manager). `content light`, h2 *Part 3 · GitOps* + **Share the platform, *keep your differences*** (`em` on *keep your differences*; 41 characters); `data-title` = section title (235 characters); `data-time` **1:20**; voice Oscar; on-screen position 12. On screen, one scene on one ground (`--teal-100`, y 336–400): **the drawing table** (x 1–406, `--teal-700` 3 px) holding **the blueprint** (`--teal-900` sheet x 16–392, y 60–334, grid every 24 px in teal-700): the yellow hexagon (r 22 at 44, 88; the only yellow) with the InnerSource Commons mark 24 × 28 on it, **the shared platform** · *kept by Trusted Committers* in white; the **generic building** in `--teal-100` lines (one silhouette `#f08d-silhouette`: cornice 254 × 6, wall 246 × 198, floor lines at +60 and +136, door 36 × 42; drawn at 60, 126) with *agents* · *from the marketplace* · *ingress-gateway* with two outlined windows · `replicas 2` · `*.________.example` · *policies* · *telemetry*; the white **stamp** `v1.4.0` (x 314–390, y 292–326); the legend on the ground: a dark swatch + *blueprint: the shared platform, v1.4.0* (y 362) and the **Kustomize mark** (`<img>` 22 px at 11, 371) + *tracing sheet: a Kustomize overlay* (y 388, 17 px italic). **Two rails**: *consume · pinned* (`.ln`, `M390,309 H430 V44 …`, one path per sheet, label at 530, 50) from the stamp to the top of each sheet; *contribute back (PR)* (`.ln.d`, `M1176,162 V12 H418 V140 H392`) born at B's note and ending at *merged*, with *reviewed by Trusted Committers* as an italic `edge-lab` (17 px) on the dashed rail. **Company A** (sheet x 622–812, y 52–158: white .92, dashed border, folded corner, the silhouette traced small at `scale(.2)` bottom right; **company A** · *overlay* (`.txt.i.k`, 13.5 px) · ⬡ `v1.4.0 · base` · **domain** · **agents**) over **its building** (cornice at 492, 132; floors 54 / 76 / 68): **agents** + the coding-agent swan (28 px at 572, 141) + `reviewer-agent v0.3` · **ingress-gateway** with two pale windows · `replicas 2` muted · door plate **`*.company-a.example`** · *policies* · *telemetry* in italics; the **crane** (two masts at x 458 / 470 with rungs, jib y 62–70, hook line at x 546) with the **Argo CD** cabin (white 44 × 44 at 442, 292; logo 36 px at 446, 296) and *Argo CD* · *reconciles* on the ground; the green pill **in sync** (84 × 24) hanging at y 100. **Company B** (sheet 176 px wide, x 990–1166; **company B** · *overlay* · ⬡ `v1.4.0 · base` · **domain** · **capacity**) over its building (cornice at 864, 132): **agents** · *not enabled* · **ingress-gateway** with **six** dark windows · **`replicas 6`** · **`*.company-b.example`** · *policies* · *telemetry*; crane and Argo CD cabin (logo at 818, 296); **in sync**; in step 3 the **note** `+ gateway autoscaling` (white box x 984–1182, y 162–190, sans, centred) hung under the sheet. On the blueprint's right edge, under the header: the green pill **merged** (x 318–388, y 128) and `v1.5.0` · *next* in white. Callout **Customize locally; contribute reusable improvements upstream.** Steps: 0 h2 + the table, the blueprint with its header (ISC mark `pop` 400), the generic building, the stamp and the legend's first line (`dia`) · 1 one `flow` per rail (0 / 150 ms) from the stamp along *consume · pinned* (label at 400) to the sheets (`piece` at 1250 / 1450); the inherited drawing under each as a dashed `--teal-400` ghost (`fade` 1700 / 2000) with the changed details already in bold (same delays; the swan `pop` 1800); the legend's second line with the Kustomize mark (`enter` 2300) · 2 the two cranes with their cabins (`enter` 0 / 150; Argo CD logos `pop` 200 / 350); the solid walls rise from the ground over the ghost (`fade` 500 / 650 plus `@keyframes p08d-build`, a `clip-path` inset 1000 ms, delays 500 / 650; `animation: none` under `html.reduce-motion` and `body.print-mode`; `render.mjs --mid` does not freeze it); *in sync* `pop` 1500 / 1650 · 3 B's note (`enter` 0); the dashed dot runs B → blueprint (`flow` 500, labels at 300 / 500); *merged* `pop` 2100, `v1.5.0` · *next* `pop` 2350; the callout (`enter`) 2900. **Hover** (brief §7.2, as on 08 and 08c; the deck's third hover layer): `data-pick="a" | "b"` on the two sheets (keys 1–2; a click pins, the same key releases); the other company — its `f08d-b-…` / `f08d-a-…` ids and its `<img>` — dims to .42; the picked sheet's border turns isc-teal 3 px; its *consume · pinned* rail thickens (teal-900, 3 px, 250 ms); isc-teal outlines around its changed details at 500 (A: door plate and agents line; B: door plate and the window row); a green ring on its *in sync* at 800; for B, the PR rail thickens at 1000 and the **card** `company-b/kustomization.yaml` (white, isc-teal border, x 0–420, y 206–366) lands on the table at 1200 with the 7 lines in `.mono` 13 px — `resources:` · `- github.com/holding/platform//base?ref=v1.4.0` · **`replicas:`** · **`- name: ingress-gateway`** · **`count: 6`** · `patches:` · **`- path: patches/domain.yaml # *.company-b.example`** (one space before the comment so the line fits) — while the Kustomize mark steps aside (opacity 0 at 1200); gated by the step groups already `.on`; release instant. Yellow only the hexagon; green only *in sync* × 2, *merged* and the hover ring; red none; connectors H/V only (masts, jibs and hook lines included); logos as `<img>` overlays, never `<image>`. AUDIT OK (max-bottom 650 / 654 at scale 0.5). Words on screen and in the notes as this section (spoken text identical, 204 words; the notes end with the demo bridge as their last paragraph). **Deviations declared by the builder and accepted**: figure as an artist file, not inline; bold only on what each sheet changes (A: plate and agents; B: plate and `replicas 6`; A's `replicas 2` muted) and two outlines per company in the hover (the card said three); the hover card at 13 px mono (card: 13.5) with one space before `# *.company-b.example`, occupying y 206–366 and covering the blueprint's drawing, the stamp and the legend's first line while open (accepted as transitory; the card said it would spare the drawing); *reviewed by Trusted Committers* as an italic `edge-lab` 17 px on the dashed rail (card: `.lab` between the rails); buildings standing on the ground (origin y 132, floors 54 / 76 / 68; card: y 132–330 with floors at +66 / +132), the swan 28 px beside *agents* (card: 32), *in sync* pills 84 px wide (card: 72), the PR rail ending at the *merged* pill; B's note in sans `ttl`, centred (card: mono 15); the walls raised by `@keyframes p08d-build` (card: `draw`); B's sheet 176 px wide (x 990–1166; card: 190 at 994–1184); the PR rail born at the note, not at the sheet; the optional Kubernetes logo on the cornices omitted; Kustomize as an `<img>` beside the legend, not on the sheets. **Rounds**: reviewer r0 fidelity conforming, **4/4/5/4/4 approved with reservations** → three polishes asked by the manager (sheet opacity .72 → .92; the silhouette traced inside each sheet; the PR rail born at the note) → r1 4/4/5/3/4 iterate (the tracing struck through the pin; B's header cramped) → builder r2 (tracing at `scale(.2)` bottom right; *overlay* in `.txt.i.k` 13.5) → **r2 4/4/5/4/4, approved**; reservation: *overlay* at 13.5 px is legible but weak on compressed video — the ground legend carries the word at 17 px. Rubric 4/4/5/4/4. **User's decisions (3 Nov)**: a Kustomize logo, yes — `assets/logos/kustomize-icon-color.png` (256 px) from the kustomize.io icon, `site/static/favicons/favicon-1024.png` in the kubernetes-sigs/kustomize repository (cncf/artwork has no Kustomize mark); one Argo CD per company; **no changes to 08c** (the bridge proposed above stays a proposal in this slide's `warn`); duration is not a worry (deck ≈ 31:20, ≈ 31:35 with 08a's clip); `light` canvas. Integration: `presentation.html` 27 slides (358 518 bytes), AUDIT OK on all 27; 09–23 now 13–27.

**Revised (3 Nov 2026, morning, r3).** Three requests from the user after the first look in Chrome, applied to the canonical sources and reassembled: (1) *consume · pinned* was struck through by its rail — the label moved from y 50 to y 38, above the rail and under *contribute back (PR)*; (2) company A now opens its file too (only B had a card); (3) the white card became a VS Code-like editor window over the drawing table (x 0–420, y 206–370, clear of crane A's *Argo CD* caption at x ≈ 428): `--night` canvas (brief §2 reserves it for the night canvas: declared deviation, as 08's consoles; the user asked for a black window) with the `--isc-teal` border, a tab bar with both `kustomization.yaml` tabs (the folder as a muted suffix, as VS Code shows two files of one name; the other company's tab is a `data-pick` that opens its file), a × that is a `data-pick` of the same key and so releases the pin, line numbers and code at 12.5 px mono (51 columns in 420 px), a change bar beside the lines the sheet changes, keys `--yellow`, values `--isc-teal`, comments `--teal-200` italic; `data-ui` on the window (clicks inside never advance) and `pointer-events: visiblePainted` (it takes the pointer only while visible); once pinned the window opens at once, so a tab switch is instant, while the hover keeps the 1.2 s cascade; the legend's K icon no longer hides. The label *consume · pinned* starts at the rail's elbow (x 440). A's window is an excerpt of 12's file (said in the notes). Reviewer r3 4/4/4/3/4 iterate (the window covered the “A” of *Argo CD*; `--night`; tab-switch delay; stacked label; K icon) → fixes → r4. Previews: `deck/out/08d-hov-a/08d-hov-a.s3.png`, `deck/out/08d-hov-b/08d-hov-b.s3.png`, `deck/out/08d-company-overlays/*.png`. Not verifiable headless: the tab switch and the × (read the shell's `pin()`: same key releases, other key switches).


**Revised (3 Nov 2026, afternoon).** Only the kicker: `Part 3 · GitOps` → **`Part 4 · The platform as a framework`** (fragment line 61; the user's decision; the previous copy is in `deck/out/kicker-08d/before/`). The transition 08c1 now stands in front of it, so this slide is **on-screen position 13** (was 12); 09–23 are 14–28. Nothing else on the slide changed; the figure, hover, steps and spoken text are as above. The opening sentence proposed for the bridge from 08c1 («Here is that drawing, on the drawing table: one blueprint for the whole holding, the platform, release 1.4.0, kept by Trusted Committers») is **not applied**: the user has not approved it; it stays a proposal in §08c1's honesty paragraph.
---

## 08e · decision-rights — *One table, three companies, who decides what: the holding's three companies at one table, each seat a person with two names (company A / B / C and platform role: maintainer · Trusted Committer · contributor), answering the management questions from the screen — who changes it, who answers for it, who do I call after an incident, what goes first on the shared backlog, which switch is on for whom* (1:15 · OL ⚠ · r2 «oval office», built 4 Nov 2026 evening; the r1 drawing-table version below is history, superseded)

**Why this slide.** New on 4 Nov 2026, on the user's brief in
`prompts/14-slide-prompt.md`. 08d established the shared blueprint and the
company-owned tracing sheets; the audience's next question is not how to
write more YAML but *"Who may change what, and how do we keep local autonomy
without losing shared governance?"* 08d already says the answer aloud and
leaves it undrawn ("what must not change is guarded by policy checks and by
who may merge, not by the blueprint"): 08e is where that sentence gets its
picture. Single takeaway: **Decide locally within the contract; improve the
contract together.** It is an InnerSource operating agreement, not a
Kubernetes permissions lecture and not a new approval committee: three change
paths, each with one concrete example, directed on the same drawing table to
the owner who decides it. Position: audience-visible slide **14** (fragment
`08e-decision-rights.html`, which sorts between `08d-company-overlays.html`
and `09-platform-concept.html`); 09–23 move from 14–28 to 15–29; 29 slides.
The brief's "15 demo … 20 Q&A" are narrative targets with their own future
briefs; the slide that actually follows 08e is **09 *What a platform is***.
Deck ≈ 32:05 → ≈ 33:20 (noted, nothing cut: the user's 3 Nov decision).

**On screen.** `content light` (the anchors must be recognisable pixel for
pixel as 08d's; the blueprint is teal-900 paper and reads only on white; cost:
four light canvases in a row, 08d · 08e · 09 · 10, as 08c · 08d · 09 · 10 were
before 08c1), kicker **Part 4 · The platform as a framework** (08d's: the same
scene continues; 09–12 keep *Part 3 · GitOps*, 13–16 keep *Part 4 ·
Governance, written down*). h2 **Shared foundations, *explicit decision
rights*** (44 characters). Full-width figure
`deck/figures/08e-decision-rights-table.svg` (1184 × 400, the artist's,
orthogonal connectors only), **08d's drawing table with two anchors, a tray
of change requests on the right, and three routes**:
1. **The blueprint** (identical geometry to 08d: x 16–392, y 60–334, grid,
   the yellow hexagon with the InnerSource Commons mark, the only yellow):
   **the shared platform** · *kept by Trusted Committers*; the generic
   building without its *agents* floor (that floor receives stamp 2);
   **ingress-gateway** with two windows and `replicas 2`; the blank door
   plate `*.________.example`; *policies* · *telemetry*; the white stamp
   `v1.4.0`. In state 2: `+ autoscaling` beside the windows, *optional* over
   a second white stamp `v1.5.0`, and **stamp 2** on the top floor:
   **platform Trusted Committers** · *shared use · maintainability*.
2. **Company B's tracing sheet**, enlarged beside the blueprint on the same
   table (built geometry: x 430–790, y 64–278, so the whole sheet sits on the
   table, which spans x 1.5–796.5; the plan said x 430–800, y 64–296; dashed
   border, folded corner, the silhouette traced small): **company B** · *overlay* · ⬡ `v1.4.0 · base` (in state 2:
   `· stays pinned`) · **domain** · **capacity**. In state 1 **slip 1**
   docks on it — *company configuration* / **hostname · gateway capacity** —
   and **stamp 1** lands: **company B maintainers** · *approve within the
   shared contract*. Under the sheet, straddling the foundation line, the
   slide's only red (state 3): **waive TLS on the sheet?** / **refused by the
   policy check**.
3. **The tray** (built: x 906–1184, y 48–280 — widened from the planned
   x 964–1184 because the 17 px bold labels did not fit in 220 px): **change
   requests** · *who may change what?*;
   three slips, top to bottom *reusable platform capability* / **gateway
   autoscaling** · *company configuration* / **hostname · gateway capacity**
   · *mandatory control* / **encryption in transit** (top goes up, middle
   goes across, bottom goes down: no route crosses another; the spoken order
   is middle · top · bottom). A routed slip dims in the tray (built: to .55,
   not the shell's .42, so *encryption in transit*, written only there, stays
   readable).
4. **The routes.** Route 1: a thin **annotation leader** (no arrowhead, a
   tick at the sheet's edge; *who decides*, not a grammar arrow), labelled
   **local review**. Route 2: **08d's dashed rail**, the deck's only grammar
   arrow here — **contribute back (PR)** · *reviewed by Trusted Committers* —
   from the tray up and over to stamp 2. Route 3: a vertical leader from the
   bottom slip to the foundation line; the destination names itself. (Built
   paths: route 1 `M912,188 H790`; route 2 `M912,130 H890 V12 H418 V160 H394`,
   its tip stopping at the blueprint's edge; route 3 `M1045,270 V336`, landing
   on a 28 px teal-900 bar on the boundary line at x 1031–1059.)
5. **The foundation** (the ground band, y 336–400; in state 3 its top edge
   becomes the boundary, a 3 px line across the whole table): centre, under
   the sheet, **mandatory controls** (small teal hexagon seal) · *checked on
   the composed result*; right, under the tray, **control owners** · *review
   the versioned policy* / *a sheet cannot waive it on its own*; left, under
   the blueprint (where 08d's legend was), the merge rule: **every change is
   a pull request** / *reviews + policy checks govern the merge*.
No *consume · pinned* rail (the pin says it; 08d established it), no cranes
or Argo CD (no controller is needed), no buildings, no four-mechanism strip
(08e is not a mechanism slide). Yellow: the hexagon only. Green: none
(nothing is merged here; stamps are the right to decide, not approvals).
Red: the refused waiver only. Meaning-bearing text ≥ 17 px (owners in bold
17, details 17 regular; *company B*, *change requests*, *the shared platform*
at 20). `callout`: **Decide locally within the contract; improve the contract
together.** Hover (optional, keys 1–3): pointing at a slip or its stamp lights
that whole route and dims the other two to .42, gated by step as on 08d; no
windows, no click widgets; omitted without loss if it costs.

**Content.** The three change paths (the brief's table, a content contract):
| Change | Decision rights | What governs the merge | Example | On screen |
|---|---|---|---|---|
| Company configuration | Company maintainers own their overlay and approve changes within the shared contract | required review on the overlay repo + policy checks | a hostname or gateway capacity setting | slip on the sheet, stamp *company B maintainers · approve within the shared contract*, leader *local review* |
| Reusable platform capability | A consuming team proposes it; the relevant platform Trusted Committers review it for shared use and maintainability | required code-owner review of the base + checks; ships as an optional release | gateway autoscaling becomes an optional shared capability | dashed rail *contribute back (PR) · reviewed by Trusted Committers*, stamp *platform Trusted Committers · shared use · maintainability*, `v1.5.0 · optional`, the sheet `v1.4.0 · base · stays pinned` |
| Mandatory control | Designated control owners review changes to the versioned policy; a local overlay cannot unilaterally waive it | required review by the policy's owners + the policy check on the resulting configuration, before merge and at admission | a required security policy such as encryption in transit | leader to the foundation, *mandatory controls · checked on the composed result*, *control owners · review the versioned policy · a sheet cannot waive it on its own*, red *waive TLS on the sheet? refused by the policy check* |
Relationships carried: ownership names who is accountable and a pull request
makes the change and its reasoning visible (stamps + *every change is a pull
request*); required reviews and policy checks govern the merge and replace
routine approval-board handoffs, not accountable decision-making (legend +
spoken); reusable improvements return upstream (route 2); publishing an
optional release does not upgrade pinned consumers (`v1.5.0 · optional` +
*stays pinned*; a mandatory policy rollout may follow a separately governed
process — notes only); exceptions, when necessary, are explicit, approved,
auditable and time-bounded — **notes only** (no fourth branch; the red tag is
a *unilateral* waiver refused, not the exception process). Steps: 0 the
table, blueprint and sheet (`dia`, as 08d), the tray and its three slips
(`enter` + `stagger`) · 1 the middle slip dims in the tray; the leader *local
review* `flow`s to the sheet; slip 1 docks, stamp 1 lands; the merge rule
appears under the table · 2 the top slip dims; the dashed rail `flow`s (08d's
path, the audience knows it); stamp 2 lands on the blueprint; `+ autoscaling`,
*optional* · `v1.5.0`; *stays pinned* on the sheet · 3 the bottom slip dims;
its leader drops to the foundation; the boundary line `draw`s across; the
foundation texts; the red tag; the callout. Three presenter advances, one
mechanism: route and emphasise one decision path at a time with the whole
scene readable; no loops; print and reduced motion show the complete final
state.

**Spoken.**
> Same table, one more question: who may change what? Three change requests
> are waiting, and each one is a pull request. Company B needs a new hostname
> and more gateway capacity. That is company configuration: it goes on the
> sheet. The company's maintainers own the sheet and approve it themselves,
> as long as it stays within the shared contract. Then B's team writes
> gateway autoscaling. That is a reusable capability, not a company
> difference, so it goes the other way: a pull request to the blueprint,
> reviewed by the platform's Trusted Committers for shared use and
> maintainability. It ships as 1.5.0, optional. The sheet stays pinned to
> 1.4.0 until B decides to bump; a release upgrades nobody by surprise. And
> encryption in transit? That is a mandatory control. It lives in a versioned
> policy, and only its control owners review changes to it. A sheet cannot
> waive it on its own: if a sheet tries, the policy check refuses the result,
> before merge and at admission. The drawing enforces nothing; the check
> does. Three paths, three owners, one rule: required reviews and policy
> checks govern the merge. They replace the routine approval-board handoff,
> not the accountable decision. Decide locally within the contract; improve
> the contract together.

Cues: *(→ 1)* before "Company B needs…" (the middle slip crosses to the sheet
along *local review*; stamp *company B maintainers*; the merge rule under the
table) · *(→ 2)* before "Then B's team…" (the top slip travels the dashed rail;
the stamp lands on the blueprint; `+ autoscaling`, `v1.5.0 · optional`; *stays
pinned*) · *(→ 3)* before "And encryption in transit?" (the bottom slip drops
to the foundation; the boundary line; *mandatory controls*, *control owners*;
the red tag at "refuses"; then the callout). The speaker notes end with the
brief's demo bridge, verbatim and as their last paragraph: *"Now let's test
that agreement: two companies, one platform, and one improvement they can
share."* ⚠ Until a demo slide exists the next slide is 09: say instead *"That
is the agreement. Now, what exactly is drawn on that blueprint?"*

**Honesty / verify.** ⚠ Spoken text is the planner's draft (4 Nov 2026);
voice **proposed Oscar**, not confirmed — same scene and same narrator as 08d,
and the kicker is the framework's, not governance's; the governance mechanics
stay with Juan David in 13–15, which 08e points to; the case for Juan David
(decision rights are his governance thread; Oscar otherwise runs 05 → 12
unbroken) is recorded in the roadmap fiche. ≈ 205 words + the 16-word bridge
≈ 1:15–1:20 (trim order: "The drawing enforces nothing; the check does." →
"a release upgrades nobody by surprise" → "Three paths, three owners, one
rule:"). **`CODEOWNERS`** identifies owners and routes reviews; the file alone
enforces nothing: required code-owner reviews need the host's branch
protection / rulesets (name the host the group uses). **Kustomize composes, it
does not enforce an unchangeable base**: a sheet can draw anything; mandatory
controls need protected policy sources (14's `/policies/**`, 08a's compliance
repo), authorization over who may change them, and **checks against the
resulting configuration** — before merge (CI: OPA / conftest) and at admission
(Kyverno / Gatekeeper), 15's tiles; the red tag shows enforcement, never an
assumption that overlays are safe. **Encryption in transit, mechanism named
correctly**: the control is *a policy that requires TLS / mTLS settings* (a
gateway listener without TLS, or a mesh without mTLS, is refused) *and a check
that refuses what lacks them*; **neither the review rule nor GitOps encrypts
anything**. GitOps does not remove regulatory approvals, does not make every
proposed change acceptable (the stamps are the right to decide, not approvals;
nothing on this slide is merged — no green) and does not guarantee deployment
success. Publishing `v1.5.0` as optional upgrades no pinned consumer (the sheet
stays `v1.4.0 · base` until B bumps in a PR of its own, 12's *Pin* line); a
mandatory policy rollout may follow a separately governed process (notes
only). **Exceptions**, when necessary, are explicit, approved, auditable and
time-bounded — a PR with evidence and an expiry, 15's line; notes only. Never
"we run this": *the model* / *the proposed agreement*; company B, the team
names, `v1.4.0` / `v1.5.0`, `gateway autoscaling`, `ingress-gateway` and the
hostnames are illustrative. Argo CD not drawn (no controller is needed; the
admission check runs in the cluster, said aloud, 15 shows it); no other
engine; no kagent · kmcp · agentgateway. The leader lines are *who decides*
annotations, not the deck's arrows; the only grammar arrow is the dashed
*contribute back (PR)*. Hover optional; print and reduced motion complete.
**Overlap (reported, not edited; still not edited after the build, 4 Nov afternoon: 08d, 14 and 15 untouched)**: 08d's spoken "what must not change is
guarded by policy checks and by who may merge, not by the blueprint" is this
slide's thesis (08d lists it as its first trim); 08d's step 3 (autoscaling →
PR → `merged` · `v1.5.0 next`, "A and B stay on 1.4.0 until they bump") is
route 2 retold as a decision right; the callouts echo on purpose; **08d's
last notes paragraph is a demo bridge that now precedes 08e, not a demo** —
remove or move it (the user's call). 13: "the Trusted Committers that
`CODEOWNERS` names", "Bump — each company raises its ref when ready", spoken
"not a board", "each company decides when to take it" — compatible, nothing
moves. 14: `/policies/** @holding/governance-tc` = 08e's *control owners*;
"Ownership is explicit… the Git host requires a Code Owner review before
merge" = 08e's merge rule; add the branch-protection clause to 14's warn.
15: "A PR, reviewed by Trusted Committers", "the cluster refuses what the
policy forbids, even if the PR slipped", "an exception is a PR with evidence
attached" — route 3 pre-empts the first two; the exception line stays 15's.
Consolidation proposals for approval: 14 opens "Those stamps on the drawing
table are a file: who may approve what is not a policy document, it is
`CODEOWNERS`"; 15 leads in with "On the drawing table a check refused a
waiver; this is where such checks run"; 08d trims "not by the blueprint" and
resolves its demo paragraph; no bullet moves; the four-mechanism strip stays on
13–16.

**Built (4 Nov 2026) — r1, superseded by r2 the same evening (see «r2 · Built» below; kept as history, nothing here is on screen any more).** Fragment `deck/slides/08e-decision-rights.html` (header comment «08e · SHARED FOUNDATIONS, EXPLICIT DECISION RIGHTS»; class `p08e`; builder Opus **with an artist**: figure `deck/figures/08e-decision-rights-table.svg`, `svg.dia` 1184 × 400, ids `f08e-…`, embedded with `<!-- @figure -->`; 0 feedback rounds with the artist; the builder's own touch-ups: the table ends at y 336 on the boundary line, the red tag 3 px up). `content light`, h2 *Part 4 · The platform as a framework* + **Shared foundations, *explicit decision rights*** (`em` on *explicit decision rights*; 44 characters); `data-title` = section title (303 characters); `data-time` **1:15**; voice Oscar ⚠ (proposed, not confirmed); on-screen position **14** (09–23 = 15–29). On screen, one scene on one ground (`--teal-100`, y 336–400): **the drawing table** (x 1.5–796.5, y 44–336, `--teal-700` 3 px, `--surface` fill, ending on the boundary line) holding **the blueprint** (`--teal-900` sheet x 16–392, y 60–334, grid every 24 px in teal-700, identical to 08d's): the yellow hexagon (r 22 at 44, 88; the only yellow) with the InnerSource Commons mark (`<img>` 24 × 28 at 32, 74, `pop` 400), **the shared platform** (20 px) · *kept by Trusted Committers* in white; the **generic building** in `--teal-100` lines (the same silhouette `#f08e-silhouette`: cornice 254 × 6, wall 246 × 198, floor lines at +60 and +136, door 36 × 42; drawn at 60, 126) **without its *agents* floor** — the top floor is left for stamp 2 — with *ingress-gateway* and two outlined windows (16 × 16 at 76 / 98, 216) · `replicas 2` · `*.________.example` · *policies* · *telemetry*; the white **stamp** `v1.4.0` (x 314–390, y 292–326). **Company B's tracing sheet** beside it on the same table (x 430–790, y 64–278; white .92, teal-700 2 px dashed, folded corner at 776–790 / 64–78, the silhouette traced small at `scale(.18)` at 728, 124 in teal-200): **company B** (20 px) · *overlay* (`.txt.i.k`) · small teal ⬡ + `v1.4.0 · base` (mono) · **domain · capacity** on one line (y 144). **The tray** on the right (`--surface`, x 906–1184, y 48–280, `enter` 500): **change requests** (20 px) · *who may change what?*; three white slips 266 × 48 (x 912–1178; y 106–154 · 164–212 · 222–270; `stagger` 650), top to bottom *reusable platform capability* / **gateway autoscaling** (`#f08e-r2-slip`, `data-dim-at="2"`) · *company configuration* / **hostname · gateway capacity** (`#f08e-r1-slip`, dim at 1) · *mandatory control* / **encryption in transit** (`#f08e-r3-slip`, dim at 3); a routed slip dims to .55. **Route 1** (step 1): the leader `.ln.lead` (teal-600, 1.8 px, no arrowhead) `M912,188 H790` `flow`s with `data-to` the docked slip; *local review* (`edge-lab`, centred at 851, 180) at 300; a 16 px tick at x 790 (teal-700, 2.2 px) at 900; the **docked slip** (x 446–712, y 154–202, the same two lines) `pop` 950; **stamp 1**, a double-bordered rubber stamp (outer x 446–776, y 212–270 white, teal-700 2.5 px; inner 1 px 4 px inside): **company B maintainers** · *approve within the shared contract* `pop` 1300; the merge rule under the blueprint on the ground, **every change is a pull request** (16, 362) / *reviews + policy checks govern the merge* (16, 388), `enter` 1700. **Route 2** (step 2): 08d's dashed rail `.ln.d` `M912,130 H890 V12 H418 V160 H394` (`#ar-teal`, the tip stopping at the blueprint's edge) `flow`s with `data-to` stamp 2; *contribute back (PR)* (512, 18) at 300 and *reviewed by Trusted Committers* (italic bold `edge-lab`, 748, 18) at 500; **stamp 2** on the top floor (teal-900 fill, double white border: outer x 40–380, y 136–184): **platform Trusted Committers** · *shared use · maintainability* `pop` 1400; `+ autoscaling` in white (124, 230) `fade` 1650; *optional* (centred at 352, 238) over the second white stamp `v1.5.0` (x 314–390, y 246–280) `pop` 1850; **· stays pinned** (609, 118) after the sheet's pin `enter` 2100. **Route 3** (step 3): the leader `M1045,270 V336` `flow`s (0); a `draw` group at 700 — the **boundary line** `M0,336 H1184` (teal-700, 3 px) and the landing **tick** `#f08e-r3-tick`, a 28 px bar (x 1031–1059) in teal-900, 6 px, on the line; **mandatory controls** with a small teal ⬡ (446, 356) · *checked on the composed result* (460; y 362 / 388) `enter` 1300; **control owners** · *review the versioned policy* (812 / 937, 362) / *a sheet cannot waive it on its own* (812, 388) `enter` 1500; the red tag `.box.bad` `#f08e-r3-tag` (x 490–730, y 288–328, under the sheet with air above and below the sheet's bottom and the boundary) **waive TLS on the sheet?** / **refused by the policy check** `pop` 1900; the callout **Decide locally within the contract; improve the contract together.** `enter` 2500. Steps: 0 the h2 + table, blueprint, header, building, stamp and sheet (`dia`; ISC mark `pop` 400), the tray (`enter` 500), the three slips (`stagger` 650) · 1 route 1 · 2 route 2 · 3 route 3 + callout; three presenter advances, one mechanism (one route at a time, the whole scene readable), no loops; print and reduced motion show the complete final state. **Hover** (brief §7.2, as on 08, 08c and 08d; the deck's fourth hover layer): `data-pick="a" | "b" | "c"` on the three tray slips (keys 1–3 = top · middle · bottom) and on their destinations (stamp 2, stamp 1, the *mandatory controls* group); gated by the step that routed it with `.p08e[data-show="x"]:has(svg.dia [data-step="k"].on)` (a needs step 2, b step 1, c step 3; a route not yet told does nothing): the other two routes (`[id^="f08e-rN-"]`) dim to .42, the picked slip returns to full strength, its leader / rail turns teal-900 3 px at 150 ms; isc-teal 2.5 px outlines (`g.hov`, reached through the sibling combinator) land on the slip at 0 and on its destination at 350 — a: stamp 2 and the `v1.5.0` stamp; b: the docked slip and stamp 1; c: *mandatory controls* and *control owners*; transitions off under `html.reduce-motion` and `body.print-mode`; release instant; never printed, never needed. Yellow only the hexagon; green none; red only the tag; the two leaders teal-600, the tick teal-900; connectors H/V only; the logo as an `<img>` overlay, never `<image>`. AUDIT OK (`01 ok max-bottom=650 limit=654 steps=3`; states `step0=4 step1=8 back=4 all=19/19 active-after-jump=1 animations-after-cancel=0 hidden-inert=true`). Previews `deck/out/08e-decision-rights/08e-decision-rights.s0–s3.png` (+ `.s1.mid500`, `.s1.mid1200`, `.s2.mid900`, `.s3.mid1000`) and the forced hover copies `deck/out/08e-hov-a|b|c/…s3.png`; the live keys 1–3 are to be checked in rehearsal (as 08c and 08d). Words on screen and in the notes as this section (spoken text identical, 206 words by count; the notes end with the brief's demo bridge as their last paragraph; the alternative line towards 09 is in the `warn`). **Deviations declared by the builder and accepted by the reviewer**: (1) the table spans x 1.5–796.5 (card: 1–790) so the whole sheet (x 430–790) sits on it; the sheet ends at y 278 after round 1 (card: 296); *domain · capacity* on one line; (2) the tray widened to x 906–1184 (card: 964–1184) because the 17 px bold labels did not fit in 220 px, and the connectors moved with it: route 1 `M912,188 H790`, the dashed rail `M912,130 H890 V12 H418 V160 H394` (the tip stops at the blueprint's edge), route 3 `M1045,270 V336`; (3) the foundation owners' text on two lines, *control owners · review the versioned policy* / *a sheet cannot waive it on its own*; (4) double-bordered rubber stamps, teal on the sheet, white on the blueprint; (5) a routed slip dims to .55 in the tray (card: .42); the hover dimming of the other routes stays .42; (6) the hover dimming gated with `:has()` on the slide and the outlines reached via the sibling combinator; (7) delays retimed to the dot's arrival (docked slip 950, stamp 1 1300, merge rule 1700; stamp 2 1400, `+ autoscaling` 1650, `v1.5.0` 1850, *stays pinned* 2100; boundary 700, foundation texts 1300 / 1500, red tag 1900, callout 2500). **Rounds**: reviewer r0 fidelity *conforme*, rubric **4/5/5/4/4 approved** with two optional points → round 1 at the manager's request: the red tag `#f08e-r3-tag` at y 288–328 with air above and below; route 3's landing tick `#f08e-r3-tick` as a 28 px bar, stroke 6, teal-900, on the boundary line at x 1031–1059, inside the boundary line's step-3 `draw` group (no longer a `.piece`) → **r1 5/5/5/5/4 approved**, no points remaining. **The user's decisions**: the plan approved the same afternoon with «Apply the changes»; the decisions not answered one by one took the plan's defaults (the user's rule: a go approves only what it names) — voice **Oscar ⚠ proposed, not confirmed**; hover layer **yes** (keys 1–3, optional, non-essential); the brief's demo bridge as the notes' last paragraph with the alternative line towards 09 in the `warn`; **08d, 14 and 15 untouched** — the opening lines proposed for 14 and 15 and the removal of 08d's demo paragraph remain proposals (open items). **Integration** (manager, 4 Nov 2026 afternoon): `presentation.html` **29 slides, 424 307 bytes**, full-deck audit **AUDIT OK on all 29** (max-bottom 650 / 654 on slide 14), 75 steps / 16 figures (11 SVG files + 5 inline); on-screen positions 01–05 = 1–5, 05a = 6, 07 = 7, 08 = 8, 08a = 9, 08a1 = 10, 08c = 11, 08c1 = 12, 08d = 13, **08e = 14**, 09 = 15, 10 = 16, 11 = 17, 12 = 18, 13 = 19, 14 = 20, 15 = 21, 16 = 22, 17 = 23, 18 = 24, 19 = 25, 20 = 26, 21 = 27, 22 = 28, 23 = 29; duration ≈ 32:05 → **≈ 33:20** (≈ 33:35 with 08a's clip; ≈ 33:50 with 08c's optional clip too; the user said on 3 Nov that duration is not a worry; the cut order 16 → 21 unchanged). Tool note from the builder (not fixed): `validateFragment` in `deck/tools/lib.mjs` splits selectors on every comma, so `:is(a, b)` is flagged as lacking the `.pNN` prefix; the fragment writes its selectors one by one.

### r2 · Built (4 Nov 2026, evening)

**Why r2.** The user rejected the built r1 the same afternoon it was approved
(5/5/5/5/4): *"I've been reviewing slide 14. I don't like it. It's a boring
copy of slide 13. I was hoping to see something way different from a managing
perspective. Actually answering RACSI question: 'Who's responsible?', 'Who's
accountable?', 'When an incident happens because of a change from another
company, who should I call?' … the 'oval office' where each person assumes a
role in the table. Every one of them representing someone from Company A, B
or C. Also, from the platform perspective, being known as 'maintainer',
'trusted committer' or 'contributor'. What changes are to be prioritized? And
how to apply feature-flags to show certain features that are critical from
one company that for the other isn't yet."* This replaces the creative
direction of `prompts/14-slide-prompt.md` (drawing table, slips, "prefer …
over a RACI matrix"); its scope / ordering, technical and honesty boundaries
and the 1280×720 / tokens / 17 px / print / reduced-motion / hover-not-
essential line stay in force. The three change paths survive as the *what*
under the *who*. Same fragment, same audience-visible position 14 (08d = 13,
09 = 15); nothing deleted (r1's fragment and figure are kept in
`deck/out/draft-08e-r2/before/`). Time unchanged (1:15, deck ≈ 33:20). The
plan was proposed the same evening and the user said «Go!»; built, reviewed
and installed that night.

**On screen (r2, as built).** `content light`, kicker **Part 4 · The
platform as a framework** (unchanged), h2 **One table, three companies, *who
decides what*** (43 characters; `em` on *who decides what*). Full-width
figure `deck/figures/08e-decision-rights-oval.svg` (artist's, `svg.dia`
1184 × 400, light background, ids `f08e-…`): **the oval office, in plan view
(top-down: every name card lies flat and readable at 17 px; an isometric view
would shrink the far seats), and the minutes of the meeting beside it**.
1. **The room** (teal-700 walls, a door in the left wall, two windows in the
   top wall, a plant in a corner — its leaves the only `--p1-mint` on the
   slide — and a **`--teal-100` rug**, x 118–638 × y 62–338) and **the oval
   table** (a stadium, x 210–630 × y 100–300, r 100, **`--p1-cream` top with
   a teal-700 border**).
2. **Five seats**, each a person in plan view at ≈ 1.5× the plan's first
   size (head r 14, shoulders 56 px wide, a 70 px chair back, arms on the
   table; head and shoulders in the company's pastel: **A `--p1-sky` · B
   `--p1-rose` · C `--p1-lilac`**, brief §2's illustration exception extended
   on 4 Nov) and a white name card (three lines, 17 px: company · role ·
   scope), entering in narrative order (= hover keys 1–5): **head of the
   table ("you")** `Company C` · **maintainer** · `C's sheet` (plus a teal
   **`you`** pill, 17 px, beside the card, visible from step 0: the seat the
   questions are asked from) · **top left** `Company A` · **Trusted
   Committer** · `base/**` · **top right** `Company B` · **contributor** ·
   `gateway autoscaling` · **bottom left** `Company C` · **Trusted
   Committer** · `policies/**` · **bottom right** `Company B` · **maintainer**
   · `B's sheet`. The badges (circles r 16, 20 px bold: the RASCI letter of
   step 1 and the call number of step 2) sit as **place cards on the table's
   edge in front of each person**, not beside the head: on the two top seats
   the number is on the left and the letter on the right (`2 A`, `3 R`); at
   the head of the table the number sits above the letter.
3. **The red tag** (the only red, step 2), under the head chair (x 16–196 ×
   y 254–308): **incident** / **bumped to 1.5.0**, with a short guide to the
   chair without an arrowhead; the orthogonal call path on the table top
   (`flow`, `#ar-teal` tips: head → A · Trusted Committer → B · contributor).
4. **The switchboard** on the table centre (step 4, white box x 262–600 ×
   y 150–250): header **on for whom?** with the **A · B · C** column heads on
   the same row (each with its company dot; the `1.5.0` is only on the red
   tag) · rows **gateway autoscaling** A off · B on · C on · **reviewer
   agent** A on · B off · C off · **encryption in transit** · **required ·
   no switch** (a lock, no toggles). A toggle is a 44 × 22 pill reading `on`
   (teal-700 fill, white word) or `off` (teal-400 outline, teal-700 word), the
   word at 14 px (the shape says on / off).
5. **The minutes** (a sheet with a folded corner, x 676–1184): yellow header
   **the proposed agreement** (the only yellow, with the InnerSource Commons
   mark as an `<img>`), the legend in the user's questions — **R** who changes
   it · **A** who answers for it · **S** who stays to help / **C** who is
   asked · **I** who is told — the matrix (columns **maintainer · Trusted
   Committer · contributor**): **your sheet** → `R A` · `—` · `—` · **the
   base** → `C` · `A` · `R` · **an incident** → `1 · R` · `2 · A` · `3 · S`
   (`who do I call? · in this order`), and the block **what goes first?** ·
   `1 · a mandatory control` · `2 · a capability two or more companies ask
   for` · `3 · one company's need: its own sheet, or optional` · `ranked by
   Trusted Committers · maintainers consulted`.
`callout`: **Decide locally, improve together, and know who to call before
you need to.** Steps (**4 advances**, one question per step, letters landing
on the seats while the whole table stays visible): 0 room, rug, table, the
five people with their cards in narrative order (`stagger` from 650), the
minutes with legend and empty matrix (`enter` 1300), the ISC mark (`pop`
1500) · 1 row *your sheet* (0) and row *the base* (700); the letters `pop`
on the place cards at 1000 / 1150 / 1300 / 1450 (`R` B · contributor, `A` A ·
Trusted Committer, `C` the two maintainers) · 2 the red tag (`pop` 0), row
*an incident* (400), the call path `flow` from 600 with the numbers landing
with the dot: **1** at 700, **2** at 1700, **3** at 2150 · 3 *what goes
first?* and its lines (300 / 600 / 900), C · Trusted Committer gets its `A`
(400), *ranked by …* (1300); the A / C badges pulse once (`data-lit-at="3"`)
· 4 the switchboard (`pop` 0, rows 300 / 450 / 600, the three `on` pills
light with `data-lit-at="4"` at 900 / 1050 / 1200, the lock 1300, the
Kustomize icon 150) + callout (`enter` 1900). **Hover** (brief §7.2, the
deck's fourth hover layer; optional, never essential): `data-pick` on the
five seats, **keys 1–5 = head of table · A · Trusted Committer · B ·
contributor · C · Trusted Committer · B · maintainer**, **active from step
1**; pointing at a seat opens that person's card over the table centre (the
switchboard's footprint, which it covers): `decides:` / `calls:`, two lines,
17 px — head `C's sheet · pins back` / `the Trusted Committer of the path` ·
A · TC `what merges into base/**` / `the contributor, for 30 days` · B ·
contributor `nothing alone · proposes by PR` / `nobody · gets called, stays
30 days` · C · TC `the versioned policy` / `no one waives it · exceptions by
PR` · B · maintainer `B's sheet · its switches` / `the Trusted Committer of
the path` — and dims the other four seats, their badges and the incident tag
to .42; print and reduced motion show the complete final state. Logos
(`<img>` overlays): the InnerSource Commons mark on the minutes' header, the
Kustomize icon beside *on for whom?*; nothing else. Yellow: the minutes'
header only · red: the incident tag only (plus its guide) · green: none ·
connectors H/V only.

**Content (r2).** The responsibility matrix the audience must answer from
the screen, without notes (the proposed agreement, never "we run this"):
- **Who's responsible?** On your own sheet: your maintainer (R, and A: nobody
  else approves within the contract). On the base: the contributor who opens
  the PR (R). Example: B's contributor, `gateway autoscaling`.
- **Who's accountable?** The Trusted Committer of the path (A; `CODEOWNERS`
  names them, the host requires their review); for a control, the Trusted
  Committer of `policies/**`. Your maintainer is consulted (C); the other
  companies are told by the release (I).
- **An incident caused by another company's change: who do I call?** Another
  company's sheet cannot change your building; its change reaches you only
  through a release *you* bumped and a switch *you* turned on (or a shared base
  resource). In order: **1 · your maintainer** (owns your building; pins back
  on your sheet, a PR) → **2 · the Trusted Committer who merged it** (A;
  `CODEOWNERS` by path and the git history name them) → **3 · the
  contributor** who wrote it (S; stays on for thirty days: the 30 Day
  Warranty, 13). Example: C bumps to 1.5.0 with autoscaling switched on and
  its gateway breaks → 1 C's maintainer · 2 A's Trusted Committer `base/**` ·
  3 B's contributor.
- **What changes are prioritized?** The shared backlog is ranked by the
  Trusted Committers (A), maintainers consulted (C), contributors propose (R).
  Proposed order: 1 a mandatory control (its `policies/**` owners) · 2 a
  capability two or more companies ask for · 3 one company's need: it lives
  on its own sheet, or lands in the base as optional.
- **Feature flags per company.** A capability critical for one company and
  not yet for another ships in the base **behind a switch**, and **each
  company flips it on its own sheet** (the overlay enables an optional
  component); nobody is upgraded by surprise (the release is pinned apart,
  12's *Pin* line). A mandatory control has **no switch**. Example rows:
  `gateway autoscaling` A off · B on · C on (08d: B wrote it; C switched it on,
  which is how release 1.5.0 reached C's gateway; A did not) · `reviewer
  agent` A on · B off · C off (08d: A enabled it from the marketplace) ·
  `encryption in transit` required · no switch.
Sources: the user's words (above); `prompts/14-slide-prompt.md` l. 5–15 ·
35–39 · 50–58 · 76; §08d (the two change paths, the pin, the reviewer agent,
"guarded by policy checks and by who may merge"); §13 (review by the Trusted
Committers `CODEOWNERS` names, bump when ready, 30 Day Warranty); §14
(`/policies/** @holding/governance-tc`, required Code Owner review, "becomes a
maintainer", "changing the file is a PR"); §15 (the cluster refuses what the
policy forbids; an exception is a PR with evidence); §03 (Contributor ·
Trusted Committer · Consumer); §12 (*Pin*); `abstract.md` paragraph 3. No
feature flags existed in `slides.md` before r2: new content authorised by the
user; mechanism = 08d / §12's optional component.

**Spoken (r2, planner's draft as installed in the notes, ≈ 205 words + bridge ≈ 1:15–1:20).**
> Now the people. Three companies of the holding at one table, and every seat
> has two names: the company, and the role on the shared platform: maintainer
> of a company's sheet, Trusted Committer of a path, contributor. This seat is
> you. On the right, the minutes: the proposed agreement. Who changes it, who
> answers for it? On your own sheet, your maintainer is both. On the base, the
> contributor changes it, the Trusted Committer of that path answers for it,
> your maintainer is consulted, and the other companies are told by the
> release. Now the question every manager asks. Company C bumps to 1.5.0 and
> its gateway breaks. Who do I call? One: your own maintainer, who pins back
> on your sheet. Two: the Trusted Committer who merged it; CODEOWNERS names
> them. Three: the contributor who wrote it, who stays on for thirty days.
> What goes first on the shared backlog? A mandatory control. Then what two
> or more companies ask for. One company's need lives on its own sheet, or
> lands as optional. Trusted Committers rank it; maintainers are consulted.
> And optional means a switch. Autoscaling is critical for B and not yet for
> A, so it ships in the base behind a switch, and each company flips it on
> its own sheet: B and C did, A did not. Encryption in transit has no switch.
> Decide locally, improve together, and know who to call before you need to.

Bridge to 08f (slide 15), the notes' last paragraph, approved by the user on
5 Nov 2026: *"That is the agreement between people. How would we know it is
working?"* (08f opens "We would know from a review like this one"; until
5 Nov the line was "…Now, what exactly is the platform they share?" and
pointed at 09, a question that now closes 08f). The brief's demo bridge (*"Now let's test
that agreement…"*) is **not** in the notes any more (r1 had it); it returns
only if a demo slide ever follows 08e. Voice: **Oscar ⚠ proposed, not
confirmed** (no one-slide cameo between 08d and 09; the case for Juan David
is in the roadmap fiche).

**Honesty / verify (r2, = the fragment's `warn`).** ⚠ Spoken text is the
planner's draft (4 Nov 2026, evening, r2), voice proposed Oscar, to confirm
with the speakers; ≈ 205 words + the bridge (trim order: "and the other
companies are told by the release" → "Trusted Committers rank it;
maintainers are consulted" → "Encryption in transit has no switch"). Deck
≈ 33:20 unchanged. · **"The proposed agreement", never "we run this"**:
companies A / B / C, the seats, `base/**`, `policies/**`, `gateway
autoscaling`, `reviewer agent`, `1.5.0` are illustrative; RASCI (Responsible
· Accountable · Supportive · Consulted · Informed; the user wrote "RACSI") is
a management vocabulary applied to the InnerSource roles, not a new
committee — the RASCI spelling went in by default with the «Go!» (RACI would
make the incident's third call a C; the user may still change it). ·
**Roles**: the deck's three InnerSource roles are Contributor · Trusted
Committer · Consumer (03, "don't invent a fourth"); **maintainer** here is
the company's own role on its own sheet (14 says it aloud: "a subsidiary
stops being a consumer and becomes a maintainer"), the consumer seen from
inside the company, not a fourth role on the shared platform. · **Who do I
call**: another company's sheet cannot change your building; its change
reaches you only through a release *you* bumped and a switch *you* turned on
(12's *Pin* line; a pin-back is a PR of its own, reconciled after merge, not
an instant rollback) or through a shared base resource, which is the Trusted
Committers' domain anyway. The 1 · 2 · 3 order is the agreement, not an
on-call rota: paging / incident tooling is not drawn. "Thirty days" is the
**30 Day Warranty** pattern ⚠ verify name (13's note). · `CODEOWNERS` names
owners and routes reviews; **the file alone enforces nothing**: required
code-owner reviews need the host's branch protection / rulesets (name the
host). · **The switches are deploy-time**: an optional component the
company's overlay enables (Kustomize `components:` / a Helm value), composed
at the pinned release; **Kustomize composes, it does not enforce**: `required
· no switch` holds because mandatory controls live in protected policy
sources (14's `/policies/**`, 08a's compliance repo) and are **checked on the
result** before merge (OPA / conftest) and at admission (Kyverno /
Gatekeeper), 15's tiles. Runtime feature flags (**OpenFeature**, the CNCF
standard) are a separate option: say it only if asked, never on screen. ·
**Encryption in transit** is a policy that requires TLS / mTLS and a check
that refuses what lacks them; the agreement encrypts nothing and GitOps
encrypts nothing. · GitOps does not remove regulatory approvals, does not
make every proposed change acceptable (the letters are decision rights, not
approvals; nothing here is merged: no green) and does not guarantee
deployment success. · The **priority rule** is a proposal for the group to
adopt; no backlog tool is implied. · **Exceptions**, when necessary, are
explicit, approved, auditable and time-bounded — a PR with evidence and an
expiry (15's line); hover card of C · Trusted Committer and notes only. ·
Argo CD not drawn; no other engine; no kagent · kmcp · agentgateway. ·
**Pastel `--p1-*`** on the people, chair backs and company dots: brief §2's
illustration exception was extended by the manager on 4 Nov (people in plan,
table top, company dots; A sky · B rose · C lilac; mint avoided next to `on`
pills — it reads as "green = on"); the fragment's `warn` still calls it
"provisional … pending the user's OK (otherwise teal-400)", which the «Go!»
covered. · Hover optional (keys 1–5 from step 1); print and reduced motion
show the complete final state. · Logos as `<img>` overlays. **Overlap
(reported, not edited)**: 08d keeps the two change paths and the pin aloud
(08e r2 reuses them as examples; its demo paragraph still precedes 08e: the
user's call); 16 (`13-contribution-flow`) keeps the PR flow and the 30 Day
Warranty as step 6; 17 (`14-codeowners`) is the file behind the letter A
(proposed opening: "Those names at the table are a file: `CODEOWNERS`"); 18
(`15-guardrails`) is where the checks run and where the exception line lives.
Nothing deleted or consolidated without the user. **Manager's review (4 Nov
evening), applied before the build:** `gateway autoscaling` C on (coherent
with the incident), the literal `you` pill at the head of the table from
step 0, seats drawn as people (head + shoulders), not circles.

**Built (r2, 4 Nov 2026 evening).** Fragment `deck/slides/08e-decision-rights.html`
(header comment «08e · ONE TABLE, THREE COMPANIES, WHO DECIDES WHAT»; class
`p08e`; `data-title` = the section title above, 377 characters; `data-time`
**1:15**; builder **with an artist**, figure `deck/figures/08e-decision-rights-oval.svg`
embedded with `<!-- @figure -->`; r1's `08e-decision-rights-table.svg` and
r1's fragment retired to `deck/out/draft-08e-r2/before/`). **Rounds**: two
figure rounds with the artist; reviewer r0 **3/4/5/4/4** iterate → r1
**4/4/5/3/4** iterate → **r2 5/4/5/4/4 approved** (fidelity conforme). What
the rounds changed against the plan (the six deltas, all installed): (1) the
switchboard header is **on for whom?** with the A · B · C heads on the same
row (planned: *on for whom? · release 1.5.0* plus a row of its own; the
1.5.0 is only on the red tag); (2) Company B in **`--p1-rose`** (planned
mint); (3) the table top **`--p1-cream`** with a teal-700 border and the rug
**`--teal-100`** (planned: table teal-100, rug cream); (4) the badges as
**place cards on the table's edge in front of each person**, not at the
sides of the head (number left / letter right on the top seats, number above
letter at the head); people ≈ 1.5× (head r 14, shoulders 56 px, chair back
70 px, arms on the table); the red tag's guide without an arrowhead; (5) the
seats enter in narrative order (keys 1–5), not clockwise; the step-2 numbers
at 700 / 1700 / 2150 ms, landing with the `flow` dot (planned 700 / 1250 /
1800); hover active from step 1; (6) the notes end with the bridge to 09
only (no demo bridge). Known nit, not fixed: the figure's `aria-label` still
reads «a switchboard: on for whom? · release 1.5.0» (the visible header
dropped the version). **Integration** (manager, 4 Nov evening):
`presentation.html` reassembled, **29 slides, 435 682 bytes, AUDIT OK on all
29** (slide 14 max-bottom 650 / 654, 4 steps); `assemble.mjs --check`: 29
slides / **76 steps** (75 − r1's 3 + r2's 4) / 16 figures (11 SVG files + 5
inline; the oval replaces the table); positions unchanged (08d = 13, 08e =
14, 09–23 = 15–29); duration unchanged (≈ 33:20). The live hover keys 1–5
are to be checked in rehearsal (as 08, 08c and 08d). `deck/status.md` is the
manager's.

---

## 08f · shared-value — *Is our InnerSource strategy working? A proposed Grafana strategy review with illustrative data: one row per project (which teams use it, who works on it by role and company); by quarter, Lead time, consumer issues and MTTR; the evidence records behind one cell; one project read across* (1:40 · JD ⚠)

**Why this slide.** 13 shows how companies share a platform (08d), 14 who
decides what (08e); this slide answers: *what should those people measure,
and how should it look to the business?* A Grafana-style strategy review
since 5 Nov 2026 (r2: the user's brief `prompts/15-slide.md` and his
redefinition of panels 1–3; `prompts/17-slide-prompt.md` l. 46–64 still
gives the measurement definitions and honesty boundaries). **Rebuilt on
6 Nov 2026 (r3)** on the user's request (verbatim in
`deck/out/draft-08f-r3/brief.md` §1): the slide should "show the audience
what should be measured and how should it look from a business
perspective", but it held "some gathered information with no correlation
between the data"; he expected "an horizontal bar-graph where y-axis where
the project and x-axis where the people working on the project", grouped by
Maintainers, Trusted Committers and Contributors and classified by company;
Lead time and MTTR rather than the *Management response*; *Are consumers
being heard?* "shouldn't change"; «Improve it!» (read as: install). What it
changed: **every panel shares a key.** The top row reads by project (the
same three, one row each: who uses it | who works on it), the bottom row by
quarter (Lead time · consumers · MTTR); the people panel is that bar graph
(T4b); Lead time (T6) and MTTR (T7, new) replace the response slot and its
yellow card; the consumers panel is untouched; advance 3 reads one project
across. Single takeaway: **what to measure and how it should look to the
business: every panel shares a key, so one project can be read across.**
Still audience-visible slide **15**, between 08e (14) and 09 (16); 30
slides; 1:40. File `deck/slides/08f-shared-value.html` (class `p08f`).
Earlier versions (section, fiche, fragment) are in `deck/removed/`:
`08f-shared-value-r1.*` (4 Nov, the delivery route) and
`08f-shared-value-r2.*` (5 Nov).

**On screen.** `content light`, kicker *Part 4 · The platform as a
framework*, h2 **Is our InnerSource strategy <em>working?</em>**; no `.sub`,
no `.callout`: the body (1184 × 464) holds one figure container of 1184 ×
462. A **dark dashboard surface** (`--night`, 1184 × 398) drawn in Grafana's
style, and under it, on the light canvas, the **collection strip**
(1184 × 76 from y 389).

1. **Chrome.** Title row (36 px, `--teal-900`): the Grafana mark (an
   `<img>`), `InnerSource strategy review`, and the persistent label
   `Proposed dashboard · Illustrative data` (every state, and print). Scope
   chips (24 px, `label | value`, no carets: displayed scope, not controls):
   `◷ Q1–Q3 2026 · quarterly` · `Baseline | Q1 2026` ·
   `Companies | A · B · C` · `Projects | shared platform · reviewer agent ·
   gateway autoscaling`. Two rotated labels in a 20 px gutter name the key
   each row of panels shares: `BY PROJECT` (top) and `BY QUARTER` (bottom);
   they replace r2's `LAGGING` / `LEADING`.
2. **Top row · `BY PROJECT`: one panel (x 36, y 68, 1136 × 160), two halves
   on the same three rows** `shared platform` · `reviewer agent` · `gateway
   autoscaling` (rows of 27 at y 74 · 101 · 128 of the panel; two hairlines
   carry each row across both halves; the title bar splits at x 668).
   - Left, **Is shared work being reused?** (content as in r2). Hero line
     `4 teams` *reuse work contributed by another company*, references
     `▲ Q2: 2 · Q1 baseline: 0`. A matrix: header
     `[H] = holding platform team` · `[A] company A` · `[B] company B` ·
     `[C] company C`; rows `shared platform` `by [H]` → `A1 A2 A3 A4` ·
     `B1 B2 B3` · `C1 C2 C3`; `reviewer agent` `by [H]` → `A3 A4`
     `since Q1` · `evidence pending` · `off`; `gateway autoscaling`
     `by [B]` → `A1 A2` `since Q3` · `B1 B2` `own` · `C1 C2` `since Q2`.
     Cell states, each readable without colour: a filled chip = confirmed in
     use; an outlined chip followed by `own` = the producer's own use
     (visible, not counted); a dashed box `evidence pending` = enabled, no
     operational evidence yet (not counted, not zero); the word `off` =
     eligible, not enabled. The headline is the four filled chips of the
     last row outside B.
   - Right, **Who works on each project?**, title-bar note
     `1 block = 1 person · Q3`. A horizontal bar graph: three role facets
     `Maintainers` · `Trusted Committers` · `Contributors`, each on the same
     scale of 0 to 6 people (axis labelled `0` and `6`, a gridline every two
     people, 20 px per person), and a fourth column `people`. One lettered
     block per person, order A · B · C · H, the total at the bar end:
     `shared platform` A A B B C C `6` · A C H H H H `6` · A B C C `4` ·
     `16`; `reviewer agent` A B `2` · H H `2` · A `1` · `5`;
     `gateway autoscaling` A B C `3` · A `1` · A B B B C `5` · `9`. No hero
     line: `19 people` and the double-count caption are notes-only (no
     total is claimed next to 30 blocks).
3. **Bottom row · `BY QUARTER`: three panels (y 234, 158 high) on the same
   three quarters** (`Q1` · `Q2` · `Q3`, bars from a common zero, the
   consumers figure's grid).
   - **Is Lead time improving?** (x 36, 426 wide), scope tag
     `gateway autoscaling` in its title bar. `17 days` *request → usable* ·
     `▼ 9 days vs Q1 baseline` · three neutral bars, a lettered company tag
     beside each: `Q1` (`baseline` inside the bar) `26 d` `[B] built alone`
     · `Q2` `21 d` `[C] reused` · `Q3` `17 d` `[A] reused` ·
     `○ Q3 guardrail open: day 20 of 30`.
   - **Are consumers being heard?** (x 470, 362 wide; untouched, same
     place). `6 of 18` *issues got a decision* · `raised by 8 of 10 consumer
     teams`. Three stacked bars, the count in every segment and the total at
     the end: `Q1` 6 · 2 · 2 `10`; `Q2` 7 · 3 · 4 `14`; `Q3` 6 · 3 · 9 `18`.
     Legend `decided` · `replied` · `no human reply` (the only red).
   - **Is MTTR improving?** (x 840, 332 wide). `1 h 20 min` *mean time to
     restore* · `▼ 2 h 50 min vs Q1 baseline` · three neutral bars, the
     incident count at the row end: `Q1` (`baseline`) `4 h 10 min`
     `3 incidents` · `Q2` `2 h 30 min` `3 incidents` · `Q3` `1 h 20 min`
     `4 incidents` · footer `incidents attributed to a shared project`.
4. **No response slot and no card**; nothing on the slide is yellow.
5. **The collection strip** (light canvas, deck box vocabulary, orthogonal
   connectors): line 1 `Git-host events` + `release/configuration records` +
   `operational evidence`; a collector; line 2 `scheduled aggregation` →
   `reporting database` → `Grafana` (with the mark), and a return line into
   the dashboard; label `Proposed implementation: nothing is provisioned`.
6. **The evidence drawer** (state 2 only, x 12, y 234, 1160 × 158, over the
   bottom row; it opens from the `gateway autoscaling` × company A cell):
   four record cards, each tied by a vertical line to the source chip
   directly under it (table below).

Colour roles (tokens only): company A `--p1-sky-deep`, B `--p1-rose-deep`,
C `--p1-lilac-deep`, always with the letter or team code on the mark; the
holding platform team is a neutral outlined block or tag (`--teal-200`,
white `H`); `decided` `--teal-100`, `replied` an outline in `--teal-400`,
`no human reply` `--bad`; Lead time's and MTTR's bars are neutral
(`--teal-400`, the measured quarter `--teal-100`), the company a lettered
tag beside the bar; `--ok` only on the tick of the confirmed-use card and of
the evidence crumb; no `--yellow`. Type: 28 hero numbers; 20 the dashboard
title; 17 questions, values, counts, project and role names, team codes,
block letters, totals, references, `built alone` / `reused`, incident
counts; 15 scope and gutter labels, the matrix header, `by` tags, `own`,
`off`, `baseline`, the `people` head, legends, the guardrail line, MTTR's
footer, the crumb; 13 only the window tags. Lead time's and MTTR's bars are
inline `svg.dia`; the consumers bars and the strip are
`deck/figures/08f-shared-value-issues.svg` and `-collect.svg`. The full
pixel budget is in the roadmap fiche (08f).

**Steps (3 advances).** 0 the review is established: chrome, scope, label,
`BY PROJECT` / `BY QUARTER`, the five questions and the words of the four
hero lines, the matrix's header and project names, the bar graph's role
names, axes and `people` head, the unlit scope tag, quarter labels, the
consumers legend, the strip; no numbers, chips, blocks or bars · 1 the data
enter as one dashboard state, in the spoken order reuse → people → Lead time
→ consumers → MTTR; nothing counts up, no bar grows · 2 the `gateway
autoscaling` × A cell is ringed, the people half dims (.42), the drawer
opens from under the cell over the bottom row, its cards in order, tied to
the three lit source chips of the strip · 3 the drawer is gone and the whole
dashboard is back; **one ring across the `gateway autoscaling` row, both
halves**; Lead time's scope tag is lit; a 15 px crumb in the reuse title bar
reads `✓ gateway autoscaling: B → v1.5.0 → A1, A2 in use`. **The consumers
panel is no longer ringed at 3**: it counts all projects per quarter, so a
ring beside one project's row would imply a relation the dataset does not
hold (the one change that touches that panel: the attribute
`data-lit-at="3"` and its rule `.p08f .p3.lit { outline: 2px solid var(--white); outline-offset: 2px; }`, reversible in two lines). MTTR is not lit: no incident is
attributed to that project. Print and reduced motion show the complete final
state (state 3, no drawer).

**Hover (the three project rows; optional, never essential; keys 1–3; from
step 1).** Three hit strips over the whole row (`data-pick`; key 1 `shared
platform` · 2 `reviewer agent` · 3 `gateway autoscaling`): the ring moves to
the project picked, across both halves; Lead time's scope tag lights only
for `gateway autoscaling`. No text lines. Off while the drawer is open; a
pinned project keeps the ring across advances until the same key releases
it; never printed.

**Content.** Kicker · h2 · dashboard chrome and scope · the by-project panel
(matrix | bar graph of people) · three by-quarter panels (Lead time, stacked
issue bars, MTTR) · collection strip · evidence drawer · project hover.
Sources: `prompts/15-slide.md`, the user's redefinition of panels 1–3 (5 Nov
2026) and his request of 6 Nov 2026 (`deck/out/draft-08f-r3/brief.md` §1);
`deck/out/draft-08f-r3/plan/dataset.md` (its last section, the manager's
resolution, overrides the rest); `prompts/17-slide-prompt.md` l. 46–64; §08a
(companies A · B · C); §08c (`reviewer-agent v0.3`, the marketplace); §08d
(B's `+ gateway autoscaling` → PR → `merged` · `v1.5.0`; A enables the
reviewer agent; "A and B stay on 1.4.0 until they bump"); §08e (the seats,
the incident agreement, the *on for whom?* switchboard); `abstract.md`
paragraph 3. Everything numeric comes from the synthetic dataset below.

**Panel definitions.** Window = calendar quarter; period Q1–Q3 2026, as of
30 Sep 2026; baseline = Q1 2026, the first measured window (a reference, not
a target). Units are teams, people, issues, days or minutes; no person is
named and no per-person figure exists. A **project** = one shared artifact
of T2 (the shared platform, or one optional capability shipped with it).
P1 and P3 keep r2's names (the reuse half, the consumers panel); the
fragment's classes are `.p1` the top panel, `.p2` Lead time, `.p3`
consumers, `.p4` MTTR. Full wording of the three new ones: **Definitions**
below.
- **P1 (lagging)** — which companies use each shared artifact, and which
  teams in each. Headline: teams that use a capability contributed by a
  company other than their own = the filled chips of the `gateway
  autoscaling` row outside company B. No denominator: an optional capability
  is not expected of every team. A team *uses* an artifact when operational
  evidence shows its workloads exercising it in the window; the company's
  pin and switch alone do not name a team. Rows 1–2 are distribution (the
  holding platform team builds, companies consume); row 3 is reciprocal
  collaboration (one company builds, others use); only row 3 feeds the
  headline. A team or company for which a capability is not relevant is not
  eligible and gets no chip; mandatory controls (08e's `encryption in
  transit`) have no switch and are not a row. Time to adoption appears per
  cell as `since Qn` and in the drawer in days.
- **People per project (leading)** — people with a recorded event on a
  project in the window, one block each, once per project, in their one role
  of the window (T4's rule: Trusted Committer > maintainer > contributor)
  and only where they exercised that role. **Partition rule**: every event
  belongs to exactly one project: work on an optional capability's own
  paths, switch or values counts on that capability; everything else in
  `holding/platform` on the shared platform. A person on two projects is
  counted on each (30 blocks, 19 people): `people` adds along a row, never
  down the column. An absent letter is a real zero; `H` blocks are counted.
- **Lead time (lagging)** — `usable in production − request accepted`, in
  days, for the same capability at the same scope (`gateway autoscaling` on
  one production ingress gateway), one delivery per quarter (T6).
  Guardrail: no rollback or incident attributed to the capability in the 30
  days after usable; drawn hollow while those days run. Observations, never
  a causal claim; not DORA's change lead time.
- **P3 (leading)** — issues raised on the shared artifacts by people in
  consumer teams, per quarter raised, by status at quarter end: **decided**
  = a recorded human decision (accepted and shipped, accepted and scheduled,
  or declined with a stated reason: declined with a reason is heard);
  **replied** = a human answered, no decision recorded (answered is not
  agreed); **no human reply** = nothing but bot acknowledgements, or nothing.
  Headline: decided / raised. Participation: teams that raised at least one
  issue. Unanswered work sits inside the bar, never behind completed work.
- **MTTR (lagging)** — mean of `service restored − incident opened` for the
  incidents opened in the quarter whose review attributes the cause to a
  shared project (T7). The clock stops at operational evidence that the
  service is serving again, not at merge and not at *synced*. The incident
  count sits on every row (3 · 3 · 4). A subset of each company's incidents,
  not its overall MTTR, not a DORA measure.

**Synthetic dataset (documented; illustrative; every on-screen value derives from it).**

**T0 · Windows.** Q1 2026 = 1 Jan–31 Mar · Q2 = 1 Apr–30 Jun · Q3 = 1 Jul–30 Sep; as of 30 Sep 2026; baseline Q1. Slide 14's switchboard (undated there) is treated as the **Q2 snapshot**: `gateway autoscaling` A off · B on · C on; `reviewer agent` A on · B off · C off.

**T1 · Consumer teams** (codes are placeholders, like the companies' letters): A1, A2, A3, A4 · B1, B2, B3 · C1, C2, C3 (C3 active from Q2). Workloads behind an ingress gateway: A1, A2, B1, B2, C1, C2.

**T2 · Shared artifacts**

| artifact | built by | released | source in the deck |
|---|---|---|---|
| `shared platform` (`holding/platform`) | holding platform team | `v1.4.0` before Q1; `v1.5.0` 10 Mar 2026 | 08d blueprint; 08a `v1.4.0` |
| `reviewer agent` | holding platform team (**assumption**: the deck only says A enabled it from the marketplace) | before Q1 | 08c `reviewer-agent v0.3`; 08d; 08e row |
| `gateway autoscaling` | company B, team B1 · PR #212 merged 24 Feb 2026 | in `v1.5.0`, optional | 08d step 3; 08e row |

**T3 · Use evidence** (artifact × company)

| artifact × company | pinned / enabled | confirmed in use | teams | on the matrix |
|---|---|---|---|---|
| platform × A | `v1.4.0`; `v1.5.0` from 3 Sep | all windows | A1, A2, A3, A4 | four filled chips |
| platform × B | `v1.5.0` from 17 Mar | all windows | B1, B2, B3 | three filled chips |
| platform × C | `v1.5.0` from 12 May | all windows | C1, C2 (+ C3 from Q2) | three filled chips |
| reviewer agent × A | enabled before Q1 | since Q1 | A3, A4 | `[A3][A4] since Q1` |
| reviewer agent × B | off in Q2; enabled 15 Sep | no operational evidence by 30 Sep | — | `evidence pending` |
| reviewer agent × C | off | — | — | `off` |
| autoscaling × B | built alone, usable 9 Feb; on the shared release from 17 Mar | producer's own use | B1, B2 | `(B1)(B2) own` |
| autoscaling × C | enabled 12 May | 19 May (70 days after release) | C1, C2 | `[C1][C2] since Q2` |
| autoscaling × A | enabled 3 Sep (overlay PR #57) | 10 Sep (184 days after release) | A1, A2 | `[A1][A2] since Q3` |

Teams reusing another company's contribution, at quarter end: Q1 none (released 10 Mar; only B's own use) = 0 · Q2 C1, C2 = 2 · Q3 A1, A2, C1, C2 = 4.

**T4 · People active on the shared artifacts** (one person, one role per window; no names)

| role | Q1 | Q2 | Q3 |
|---|---|---|---|
| maintainers | A 2 · B 2 · C 1 = 5 | A 2 · B 2 · C 2 = 6 | A 2 · B 2 · C 2 = **6** |
| Trusted Committers | A 1 · H 4 = 5 | A 1 · C 1 · H 4 = 6 | A 1 · C 1 · H 4 = **6** |
| contributors | A 1 · B 2 · C 1 = 4 | A 2 · B 3 · C 1 = 6 | A 2 · B 3 · C 2 = **7** |
| total | 14 | 18 | **19** |

Agrees with slide 14's seats (Q2): A · Trusted Committer of `base/**`, C · Trusted Committer of `policies/**`, B · contributor, B · maintainer, C · maintainer. Company B has three contributors and no Trusted Committer.

**T4b · The same people by project, Q3 2026** (new in r3; per-project activity is this round's assumption; a person appears on a project when they exercised their one role of T4 on it in Q3)

| project (this order) | Maintainers | Trusted Committers | Contributors | `people` |
|---|---|---|---|---|
| `shared platform` | A 2 · B 2 · C 2 = **6** | A 1 · C 1 · H 4 = **6** | A 1 · B 1 · C 2 = **4** | **16** |
| `reviewer agent` | A 1 · B 1 = **2** | H 2 = **2** | A 1 = **1** | **5** |
| `gateway autoscaling` | A 1 · B 1 · C 1 = **3** | A 1 = **1** | A 1 · B 3 · C 1 = **5** | **9** |

Reconciliation to T4's 19: blocks 16 + 5 + 9 = 30 (by role 11 · 9 · 10). On two projects: 5 of the 6 maintainers (one of A's and one of B's on the platform + `reviewer agent`; the other of A's, the other of B's and one of C's on the platform + `gateway autoscaling`), 3 of the 6 Trusted Committers (two of H's on the platform + `reviewer agent`; A's, owner of `base/**`, on the platform + `gateway autoscaling`), 3 of the 7 contributors (one of A's on the platform + `reviewer agent`; one of B's and one of C's on the platform + `gateway autoscaling`); nobody on three. 5 + 3 + 3 = 11; 30 − 11 = 19.

**T5 · Issues raised by consumer teams on the shared artifacts** (status at the end of the quarter raised; bots excluded)

| quarter | raised (A · B · C) | from teams | decided (shipped · scheduled · declined with a reason) | replied, no decision | no human reply |
|---|---|---|---|---|---|
| Q1 | 10 (4 · 4 · 2) | 6 of 9 | 6 (3 · 2 · 1) | 2 | 2 |
| Q2 | 14 (5 · 5 · 4) | 7 of 10 | 7 (3 · 3 · 1) | 3 | 4 |
| Q3 | 18 (7 · 6 · 5) | 8 of 10 | 6 (2 · 3 · 1) | 3 | 9 |

Every issue left without a human reply at the end of Q1 and Q2 got one in the following quarter, so no unanswered issue is missing from the Q3 bar. Ages of Q3's nine on 30 Sep: 3, 8, 15, 22, 28, 35, 47, 61, 77 days (notes only).

**T6 · Delivery of the same capability** (`gateway autoscaling`, one production ingress gateway)

| delivery | how | request accepted | usable | days | guardrail (30 days after usable) |
|---|---|---|---|---|---|
| company B, Q1 | built alone (baseline) | 14 Jan 2026 | 9 Feb 2026 | 26 | complete: no rollback |
| company C, Q2 | reused `v1.5.0` | 28 Apr 2026 | 19 May 2026 | 21 | complete: no rollback (not on screen) |
| company A, Q3 | reused `v1.5.0` | 24 Aug 2026 | 10 Sep 2026 | 17 | **open**: day 20 of 30, no rollback so far |

**T7 · Incidents attributed to a shared project, and time to restore** (new in r3; this round's assumption; minutes = service restored − incident opened; every restore is a pull request by the affected company's own maintainer on its own sheet; **no pin-back** in Q1–Q3; the fragment's notes carry the minutes and the by-project counts, the company and restore columns are documented here only)

| no. | quarter | attributed project | company affected | minutes | restored by (own sheet, a PR) |
|---|---|---|---|---|---|
| 1 | Q1 | `reviewer agent` | A | 300 | switch off |
| 2 | Q1 | `shared platform` | B | 240 | a value on B's sheet |
| 3 | Q1 | `shared platform` | C | 210 | a value on C's sheet |
| 4 | Q2 | `shared platform` | C | 190 | a value on C's sheet |
| 5 | Q2 | `shared platform` | B | 150 | a value on B's sheet |
| 6 | Q2 | `reviewer agent` | A | 110 | switch off |
| 7 | Q3 | `shared platform` | A | 110 | a value on A's sheet |
| 8 | Q3 | `reviewer agent` | A | 90 | switch off |
| 9 | Q3 | `shared platform` | C | 70 | a value on C's sheet |
| 10 | Q3 | `shared platform` | A | 50 | a value on A's sheet |

MTTR per quarter: Q1 (baseline) 300 + 240 + 210 = 750, / 3 = 250 min = **4 h 10 min** · Q2 190 + 150 + 110 = 450, / 3 = 150 min = **2 h 30 min** · Q3 110 + 90 + 70 + 50 = 320, / 4 = 80 min = **1 h 20 min**. By project: `shared platform` 7 (nos. 2, 3, 4, 5, 7, 9, 10) · `reviewer agent` 3 (nos. 1, 6, 8) · `gateway autoscaling` 0. By company: A 5 · B 2 · C 3. By restore: switch off 3 · a value 7 · pin back 0. Cause of the platform rows: a default of the pinned base that did not hold under that company's load, overridden on the sheet (the base fixes are pull requests not yet in a release on 30 Sep). No incident falls on a bump or inside a guardrail window of T6 (no. 2 outside 9 Feb–11 Mar; no. 4 before 28 Apr; nos. 7, 8 and 10 before 24 Aug), so T3 and T6 stand as written; all three rows of T6 are now on screen (the "(not on screen)" of company C's row applies to its guardrail only). The reviewer agent is switched back on after each incident. Slide 14's example (company C bumps to 1.5.0) is still a question, not a row.

**Derivation table** (on-screen value → rows and arithmetic)

| Where | On screen | From |
|---|---|---|
| scope | `Q1–Q3 2026 · quarterly` · `Baseline Q1 2026` · `A · B · C` | T0 |
| scope chip | `Projects` `shared platform · reviewer agent · gateway autoscaling` | T2's three artifacts, in the matrix's row order |
| P1 hero | `4 teams` | T3: A1, A2, C1, C2 (autoscaling outside B, confirmed) |
| P1 refs | `▲ Q2: 2 · Q1 baseline: 0` | T3: C1, C2 at 30 Jun; none at 31 Mar |
| P1 row 1 | `[A1][A2][A3][A4]` · `[B1][B2][B3]` · `[C1][C2][C3]` | T1, T3 platform rows |
| P1 row 2 | `[A3][A4] since Q1` · `evidence pending` · `off` | T3 reviewer agent rows |
| P1 row 3 | `[A1][A2] since Q3` · `(B1)(B2) own` · `[C1][C2] since Q2` | T3 autoscaling rows |
| P1 producer tags | `by [H]` · `by [H]` · `by [B]` | T2 |
| P1 crumb (state 3) | `✓ gateway autoscaling: B → v1.5.0 → A1, A2 in use` | T2, T3 autoscaling × A |
| P1 header key | `[H] = holding platform team` | T2 (built by) |
| people · `shared platform` | `[A][A][B][B][C][C]` `6` · `[A][C][H][H][H][H]` `6` · `[A][B][C][C]` `4` | T4b row 1: 2 + 2 + 2 · 1 + 1 + 4 · 1 + 1 + 2 |
| people · `reviewer agent` | `[A][B]` `2` · `[H][H]` `2` · `[A]` `1` | T4b row 2: 1 + 1 · 2 · 1 |
| people · `gateway autoscaling` | `[A][B][C]` `3` · `[A]` `1` · `[A][B][B][B][C]` `5` | T4b row 3: 1 + 1 + 1 · 1 · 1 + 3 + 1 |
| people · column `people` | `16` · `5` · `9` | 6 + 6 + 4 · 2 + 2 + 1 · 3 + 1 + 5 (30 blocks; 19 people, T4) |
| people · axis and note | `0` … `6` · `1 block = 1 person · Q3` | T4b's largest bar = 6; 20 px per person |
| Lead time scope tag | `gateway autoscaling` | T6's capability |
| Lead time hero | `17 days` | T6 A: 24 Aug → 10 Sep |
| Lead time ref | `▼ 9 days vs Q1 baseline` | 26 − 17; T6 B: 14 Jan → 9 Feb = 26 |
| Lead time quarters | `Q1` `26 d` (182 px) · `Q2` `21 d` (147 px) · `Q3` `17 d` (119 px) | T6; C: 28 Apr → 19 May = 21; 7 px per day |
| Lead time tags | `baseline` · `[B] built alone` · `[C] reused` · `[A] reused` | T6 columns *delivery* and *how* |
| Lead time guardrail | `Q3 guardrail open: day 20 of 30` | 10 Sep → 30 Sep = 20 |
| P3 hero | `6 of 18` | T5 Q3 |
| P3 caption | `raised by 8 of 10 consumer teams` | T5 Q3 |
| P3 bars | Q1 `6 · 2 · 2` total `10` (125 px) · Q2 `7 · 3 · 4` total `14` (175 px) · Q3 `6 · 3 · 9` total `18` (225 px) | T5; 12.5 px per issue; 6 + 2 + 2 = 10, 7 + 3 + 4 = 14, 6 + 3 + 9 = 18 |
| MTTR hero | `1 h 20 min` | T7 Q3: (110 + 90 + 70 + 50) / 4 = 80 min |
| MTTR ref | `▼ 2 h 50 min vs Q1 baseline` | 250 − 80 = 170 min |
| MTTR quarters | `Q1` `4 h 10 min` (75 px) · `Q2` `2 h 30 min` (45 px) · `Q3` `1 h 20 min` (24 px) | T7: 250 · 150 · 80 min; 0.3 px per minute |
| MTTR incident counts | `3 incidents` · `3 incidents` · `4 incidents` | T7 nos. 1–3 · 4–6 · 7–10 |
| MTTR footer | `incidents attributed to a shared project` | T7's rule |
| drawer note | `off at the table (Q2) → on in Q3 · 184 days after the release` | T0; T3: 10 Mar → 10 Sep = 184 |
| drawer card 1 | `PR #212 · merged 24 Feb` · `team B1 → holding/platform` · `Q1` | T2 |
| drawer card 2 | `v1.5.0 · released 10 Mar` · `includes PR #212 · optional` · `Q1` | T2 |
| drawer card 3 | `company A · merged 3 Sep` · `ref v1.5.0 · on · synced` · `Q3` | T3 autoscaling × A |
| drawer card 4 | `A1, A2 · since 10 Sep` · `autoscaler active, 20 days` · `Q3` | T3; 10 Sep → 30 Sep = 20 |

Cross-checks: Lead time's usable date for A = card 4's date; its guardrail day = card 4's 20 days; the four filled chips of the matrix's last row outside B = the headline; the `gateway autoscaling` row reads one project in both halves (four teams of A and C reuse it; nine people work on it: five contributors from three companies, one Trusted Committer, none from B); each `people` cell adds its row's three bar totals; T7's 7 + 3 + 0 = 10 = 3 + 3 + 4; the people half's company B (no Trusted Committer on any project) and the consumers panel's B issues (6 in Q3) describe the same company; the script's spoken numbers (ten teams, four, seventeen and twenty-six, eighteen, six, nine, one hour twenty, four incidents, four hours ten, two teams, four teams in two other companies, five contributors from three companies, one Trusted Committer, nine issues) are all in these tables.

**Evidence drawer (state 2).**

Opens from the `gateway autoscaling` × company A cell (the matrix's last row, so the tab crosses nothing). Title bar (28 px): **`Inspect: gateway autoscaling · company A`** (17 / 800) and, right-aligned, `off at the table (Q2) → on in Q3 · 184 days after the release` (15, `--teal-100`); the planned subtitle `4 evidence records, illustrative` was dropped in the build for width.

| # | Card title (17 / 800) + window tag (13) | Line 2 (17) | Line 3 (15) | Verdict (17) | Tied to strip chip |
|---|---|---|---|---|---|
| 1 | `1 · Contribution` `Q1` | `PR #212 · merged 24 Feb` | `team B1 → holding/platform` | `○ not adoption yet` | `Git-host events` |
| 2 | `2 · Release` `Q1` | `v1.5.0 · released 10 Mar` | `includes PR #212 · optional` | `○ not adoption yet` | `release/configuration records` |
| 3 | `3 · Configuration` `Q3` | `company A · merged 3 Sep` | `ref v1.5.0 · on · synced` | `○ pinned, not yet in use` | `release/configuration records` |
| 4 | `4 · Confirmed use` `Q3` | `A1, A2 · since 10 Sep` | `autoscaler active, 20 days` | `✓ counts as reuse` | `operational evidence` |

Full record fields (notes and the artist's reference):
1. **Contribution** · git host · `holding/platform` PR #212 *gateway autoscaling* · team B1, company B · opened 10 Feb 2026, merged 24 Feb 2026 after code-owner review of `base/**` · capability id `gateway-autoscaling`.
2. **Shared release** · release record · tag `v1.5.0`, published 10 Mar 2026 · includes PR #212 · ships the capability as an optional component: no pinned consumer is upgraded.
3. **Consumer configuration** · configuration record (company A's overlay, 08d's `company-a` sheet) · overlay PR #57 merged 3 Sep 2026 · base `ref` `v1.4.0` → `v1.5.0`, component `gateway-autoscaling` enabled · Argo CD reports *synced* · this switch was off in the Q2 snapshot (slide 14).
4. **Confirmed use** · operational evidence from company A's cluster · the autoscaler of `ingress-gateway` active from 10 Sep 2026 on every day to 30 Sep (20 days), serving the workloads of teams A1 and A2 · the record that turns the cell's chips on.

Attachment: P1's A cell wears a 2 px `--white` ring and a tab drops from it into the drawer's top edge. Cards read left to right with one `→` per gutter. From each card's bottom centre a vertical tie (no arrowhead) crosses the dashboard's bottom edge onto the source chip under it: card 1 → `Git-host events`; cards 2 and 3 → `release/configuration records`; card 4 → `operational evidence`; the three chips take a heavier stroke while the drawer is open. Only verdict 4 has the `--ok` tick. Verbatim in the notes: *A merge is not adoption. A version pin alone is not active use. Synced alone is not value, health or compliance.*

**Spoken.** (verbatim from the fragment's `aside.notes`: the manager's draft on the planner's r3 plan, 6 Nov 2026; Juan David ⚠; 250 words + the bridge's 14 = 264 ≈ 1:46 at 150 wpm against `data-time` 1:40, as r2; by advance 43 · 80 · 67 · 60; the cues in italics)
> We would know from a review like this one. Success: teams reuse what other companies build, every company works on the shared projects, consumers are heard, delivery and recovery get faster. Every number here is illustrative: a proposed dashboard, not one we run. *(→ 1: the panels fill)* The top row reads by project. Who uses it? All ten teams run the shared platform; four reuse gateway autoscaling. Who works on it? Same row: maintainers of each company's own configuration, Trusted Committers, contributors. The bottom row reads by quarter. Lead time, request to usable: seventeen days, against twenty-six. Are consumers heard? Of eighteen issues, six got a decision; nine have no human reply. MTTR, mean time to restore: one hour twenty over four incidents, against four hours ten. *(→ 2: the drawer opens from company A's cell, tied to the strip)* Where does one cell come from? Gateway autoscaling at company A: company B's pull request, the shared release that carries it, company A's configuration pinned to it with the switch on, and operational evidence that two teams run it. A merge is not adoption, a pin is not use: only the fourth record counts. A scheduled job links those records; Grafana draws that model and infers nothing. *(→ 3: the drawer closes; the gateway autoscaling row is ringed across both halves)* Now read one project across: gateway autoscaling. Company B built it; four teams in two other companies reuse it. Five contributors from three companies work on it; one Trusted Committer reviews it. Across all projects, nine issues still wait for a human reply. To me, that says: broaden Trusted Committer coverage on a capability's paths before sharing the next one.

Bridge to 09 (slide 16, which opens "When we say platform we mean a bundle"), the notes' last spoken paragraph:
> That is how we would know. Now, what exactly is the platform they share?

First trim (the fragment's `warn`): "Success: … get faster." (22 words; 242 left ≈ 1:37).

**Definitions (= the fragment's notes after the script, verbatim; proposed, illustrative).** **Window** = calendar quarter; period Q1–Q3 2026, as of 30 Sep 2026; **baseline** = Q1 2026, the first measured window (a reference, not a target). Units are teams, people, issues, days or minutes; no person is named and no per-person figure exists. · **Project** = one shared artifact: the shared platform, or one optional capability shipped with it (`gateway autoscaling` is a capability inside `holding/platform`, not a repository of its own). The top row of panels is keyed by project (the same three, in the same order, on one row each); the bottom row is keyed by quarter. The row labels *by project* / *by quarter* replace r2's *lagging* / *leading*: reuse, Lead time and MTTR lag; people and consumers lead. · **Is shared work being reused?** (lagging): which companies use each shared artifact, and which teams in each. A team *uses* an artifact when operational evidence shows its workloads exercising it in the window; the company's pin and switch alone do not name a team. Headline: teams that use a capability contributed by a company other than their own (A1, A2, C1, C2 = 4; Q2 2, Q1 0); no denominator, an optional capability is not expected of every team. Cell states: confirmed in use · producer's own use (shown, not counted) · *evidence pending* (enabled, no operational evidence yet: not counted, not zero) · *off* (eligible, not enabled); not eligible = no chip; mandatory controls have no switch and are not a row. · **Distribution and reciprocity**: every team runs the shared platform (distribution); only `gateway autoscaling` was built by one company and is used by others (reciprocal collaboration). · **Who works on each project?** (leading): people with a recorded event on a project in the window, one block each, once per project, in the one role they hold that window, the highest exercised (a person appears on a project only when they exercised that role on it): Trusted Committer (reviewed or merged pull requests on the project's paths) > maintainer (changed their own company's sheet for that project: pin, switch, values; slide 14's sense: maintainers change nothing in the shared project itself) > contributor (opened a pull request on the project); repository membership counts for nothing. Every event belongs to exactly one project: work on an optional capability's own paths, switch or values counts on that capability; everything else in `holding/platform` counts on the shared platform. A person on two projects is counted on each: 30 blocks, 19 people in Q3 (11 on two projects, nobody on three; 14 people in Q1). By project, maintainers · Trusted Committers · contributors = the *people* column: shared platform 6 · 6 · 4 = 16; reviewer agent 2 · 2 · 1 = 5; gateway autoscaling 3 · 1 · 5 = 9. The scale is 0 to 6 people on every role. The holding platform team's four people also write the platform; one role per person shows them as Trusted Committers. · **Lead time** (lagging): usable in production − request accepted, in days, for one capability at one scope (gateway autoscaling on one production ingress gateway), one delivery per quarter: Q1 26 days, company B, built alone (the baseline); Q2 21 days, company C, reusing `v1.5.0`; Q3 17 days, company A, reusing `v1.5.0`. Guardrail: no rollback or incident attributed to the capability in the 30 days after usable; complete for B and C, open for A (on 30 Sep day 20 of 30). Three deliveries: observations, never a causal claim. It is lead time in the request-to-delivery sense, not DORA's change lead time (a commit to that change deployed), which is at most one inner leg of it. · **MTTR**, mean time to restore (lagging): service restored − incident opened, for incidents opened in the quarter whose review attributes the cause to a shared project: Q1 4 h 10 min over 3 incidents (300, 240, 210 min); Q2 2 h 30 min over 3 (190, 150, 110); Q3 1 h 20 min over 4 (110, 90, 70, 50); by project: shared platform 7, reviewer agent 3, gateway autoscaling 0. An incident = a production service or the delivery pipeline of a consumer team degraded or down, with an incident record. The restoring change is a pull request by the affected company's own maintainer on its own sheet (a value overridden, or the capability's switch): slide 14's first call; the clock stops at operational evidence that the service is serving again, not at merge and not at *synced*; time before the record is opened is not counted; restored is not resolved. A subset of each company's incidents, not its overall MTTR, and not DORA's failed deployment recovery time (⚠ verify DORA's current wording before naming it aloud). · **Are consumers being heard?** (leading): issues raised by consumer teams, by status at the end of the quarter raised: decided (shipped, scheduled, or declined with a stated reason) · replied (a human answered, no decision) · no human reply (bots only, or nothing). 6 of 18 in Q3; raised by 8 of 10 consumer teams. · **What aggregation does**: a scheduled job joins git-host events, release and configuration records and operational evidence on capability identifier, team and company identity, release version and timestamp, and writes one reporting model; Grafana visualises that model and does not infer adoption or shared value. · **What the reading suggests** (spoken only): contributors went from 4 to 7 and issues from 10 to 18 while Trusted Committers went from 5 to 6, four of them in the holding platform team and none in company B, which has three contributors and raised six issues; on gateway autoscaling, five contributors from three companies and one Trusted Committer: the review coverage of a path, not an assessment of a person. Issues wait for a Trusted Committer of the path to decide; the consumers panel counts all projects, it has no per-project split. · **Issue detail**: Q3's issues by company A 7 · B 6 · C 5; decisions were 2 shipped, 3 scheduled, 1 declined with a reason; four of the nine without a human reply are older than 30 days (ages 3, 8, 15, 22, 28, 35, 47, 61, 77 days). · **The four records** (drawer): 1 · contribution: `holding/platform` PR #212 *gateway autoscaling*, team B1, opened 10 Feb, merged 24 Feb 2026 after code-owner review of `base/**`; 2 · shared release: `v1.5.0`, 10 Mar 2026, includes PR #212, optional component, no pinned consumer upgraded; 3 · consumer configuration: company A's overlay PR #57 merged 3 Sep 2026, `ref` v1.4.0 → v1.5.0, component enabled, Argo CD reports *synced* (off in slide 14's Q2 snapshot); 4 · confirmed use: company A's `ingress-gateway` autoscaler active from 10 Sep to 30 Sep (20 days), serving teams A1 and A2: the record that turns the cell's chips on. · **Verbatim**: A merge is not adoption. A version pin alone is not active use. Synced alone is not value, health or compliance.

**Honesty / verify (= the fragment's `warn`, verbatim).** ⚠ Spoken text is the manager's draft on the planner's r3 plan (6 Nov 2026, revision 3), voice **Juan David ⚠ proposed, not confirmed**; 250 words + bridge (≈ 1:46 at 150 wpm against a data-time of 1:40, the same length as r2; first trim: "Success: … get faster."). · **All data on this slide is illustrative**: a synthetic dataset written for the talk; no organisation's results, no benchmark, no target. · **Proposed dashboard, proposed implementation: nothing is provisioned**; never "we run this". · A drawing in Grafana's style with the project's official mark, not a screenshot; the scope chips show scope, they are not controls. · Companies A / B / C, team codes A1–C3, `holding/platform`, `gateway autoscaling`, `reviewer agent`, PR #212, `v1.5.0`, dates and counts are illustrative and agree with 08c, 08d and 08e; **slide 14's switchboard is read as the Q2 snapshot (A off); company A's adoption is in Q3**. That the holding platform team built the reviewer agent is this dataset's assumption. **Per-project activity, the ten incidents and the MTTR values are this round's illustrative assumptions** (r3). Slide 14's incident example is still not in the dataset: none of the ten incidents is a company's bump to 1.5.0, none is attributed to gateway autoscaling, and no pin-back occurred in Q1–Q3. · **Team attribution** assumes operational evidence can be mapped to teams (workload or namespace ownership): a proposed input; so is the attribution of an incident to a project, a human judgement recorded on the incident's review. · **People**: counts by project, role and company only; no names, no per-person figures, no rankings, scores or quotas. Cells are small because the example is small (19 people; many cells hold one person): a real deployment sets a minimum cell size before publishing per-company cells. · **Maintainers** here are each company's own configuration keepers (slide 14), not maintainers of the shared project: say it aloud. · **Heard** means a recorded human decision, including a decline with a stated reason; a reply is not a decision; bot acknowledgements count for nothing. · **No causation**: three deliveries of one capability and ten incidents against a stated baseline, company A's guardrail still open; the small samples are visible: one bar per quarter for Lead time, the incident count on every MTTR row. · **Missing evidence** is named and drawn hollow or dashed (`evidence pending`, `Q3 guardrail open: day 20 of 30`), never as zero or as a pass; the outlined `H` blocks are identity, not missing evidence, and are counted. · Optional capabilities are not expected of every team (no denominator on the headline); mandatory controls are not a row. · *Synced* proves neither use, value, health nor compliance. · The talk's proposed scorecard, not a named standard: **Lead time** is request → usable for one capability, not DORA's change lead time; **MTTR** covers incidents attributed to shared projects only; no DORA level is claimed. · **No on-screen management response** since r3 (the user's request, 6 Nov 2026: Lead time and MTTR take its place); what the reading suggests is the speaker's last sentence, spoken only. · **Colour**: company colours are slide 14's three hues in a deeper step for the dark surface (`--p1-*-deep`, palette check passed), identity doubled by the letter on every mark; the holding platform team is a neutral outlined `H`; outcome bars stay neutral, the company is a lettered tag beside them; one red series, the two existing green ticks (the drawer's fourth record, the crumb), no yellow. · Hover on the three project rows (keys 1–3) moves the ring to that project; a pinned project keeps the ring across advances until the same key releases it, and nothing shows while the drawer is open; optional; print and reduced motion show the complete final state. · Sources: `slides.md §08f`; `prompts/15-slide.md`; the user's redefinition of panels 1–3 (5 Nov 2026) and request of 6 Nov 2026 (the bar graph by project, Lead time and MTTR instead of the management response, the consumers panel unchanged); `deck/out/draft-08f-r3/plan/dataset.md`; `prompts/17-slide-prompt.md` l. 46–64.

**Bridges.** **08e → 08f** (approved by the user on 5 Nov 2026; the only
adjacent edit): 08e's closing spoken line changes from *"That is the
agreement between people. Now, what exactly is the platform they share?"* to
*"That is the agreement between people. How would we know it is working?"*
(one line of 08e's notes, fragment l. 63; nothing else on 14). **08f → 09**:
*"That is how we would know. Now, what exactly is the platform they share?"*
(09 unchanged). The latent bridge to a future adoption-roadmap slide
(`prompts/18-slide-prompt.md`) is no longer in this slide's notes.

**Built (r3, 6 Nov 2026).** Fragment `deck/slides/08f-shared-value.html`
(class `p08f`, `content light`, `data-time="1:40"`, 3 advances) = the draft
`deck/out/draft-08f-r3/A/08f-shared-value.html`. Process: the manager's
brief → a data track (planner → `plan/dataset.md`; three verifiers) and a
design panel (five mock families) in parallel; the usage limit cut both
(findings not applied by the planner; three mocks rendered, `mock/rows`,
`mock/column`, `mock/clusters`; no judges), so the manager chose **`rows`**
(one project per row), resolved the findings ("Manager's resolution" in
`plan/dataset.md`) and finished the fragment. `08f-shared-value-delivery.svg`
moved to `deck/removed/`; `-issues.svg` and `-collect.svg` are unchanged.
**Review** (6 Nov 2026): **r0: the user's three points met; every on-screen
figure agrees with T3–T7; the consumers panel identical except the one
attribute; fidelity «no conforme» in the notes only · 4/4/3/4/4 → iterate.**
Applied by the manager: (1) two spoken sentences of advance 3 ("Across all
projects, nine issues…", "broaden Trusted Committer coverage on a
capability's paths…"); (2) the `people` column; (3) axes labelled `0` and
`6` only, row lines in `--teal-700`; (4) `[H] = holding platform team`;
(5) company letters, `built alone` / `reused` and incident counts at 17 px,
MTTR at 0.3 px per minute; (6) hover off while the drawer is open; `warn`
and definitions corrected. Not applied: dropping "or the delivery pipeline"
from the definition of an incident. **r1 (the same reviewer): conforme ·
4/4/4/4/4 → approved**: it recomputed everything that changed (`people`
16 · 5 · 9; MTTR 75 / 45 / 24 px; the script's 250 words), found no
regression in states 0–2 and the hover gate working; not checked by the
reviewer: reduced motion, live hover. One craft polish applied afterwards by
the manager: the matrix's B and C cells 6–8 px to the left (`since Q2` sat
2 px from the divider) and a 1 px rule before the `people` column
(`deck/status.md`).
**Integration** (manager, 6 Nov 2026): `presentation.html` **30 slides,
486 542 bytes** after that polish (486 504 before it); only the 08f section
changes (shell identical); AUDIT OK on all 30 (slide 15 max-bottom 651 /
654, 3 steps; 79 in the deck); 13 SVG files in `deck/figures/`; still
on-screen **15**.
**Deltas against the plan** (`plan/dataset.md` §1–§8; its resolution and the
fragment win): two panels `Is Lead time improving?` · `Is MTTR improving?`,
not one `Is reuse improving delivery?`; no `19 people` hero or caption on
screen, a `people` column instead; the partition rule; T7 without pin-backs;
no reading chip and no hover text, the ring is the only mark; no ring on the
consumers panel; the tags read `reused`, without the resolution's `v1.5.0`
(it is in the aria-label and the notes); the maintainers' gloss is spoken
and in the `warn`, not on screen; the script is 250 words, 43 · 80 · 67 · 60
(the resolution's 249 and 43 · 87 · 67 · 52 are an earlier count).
**Checked and not checked**: print checked
(`deck/out/draft-08f-r3/A/08f-print.png`); hover and pinning checked with
forced copies (`deck/out/draft-08f-r3/A/hov/`) and in the code only, never
with a live mouse; reduced motion not rendered separately; the drawer keeps
r2's mechanism (`data-step="2"` + `data-dim-at="3"`) and `deck/status.md`
records no new navigation check; voice Juan David ⚠ unconfirmed; DORA is
named in the notes only (⚠ verify its wording if it is said aloud); the
nested copy `innersource-summit-2026/` was not touched.
**r2 (5 Nov 2026), superseded**: reviewer r1 conforme · 4/5/5/5/5, 476 196
bytes; its section, fiche and fragment are in
`deck/removed/08f-shared-value-r2.*`.

---

## 09 · platform-concept — *What a "platform" is, and why every company rebuilds it* (1:00 · OL)

**Why this slide.** Before showing the two repos, define the thing being
shared: a platform is a bundle, and a holding owns N slightly different
copies of the same bundle.

**On screen.** `content light`, kicker *Part 3*. `compare` layout. Left
column, pill *A platform is a bundle*: **controllers** (ingress, certs, DNS,
secrets) · **tools** (observability, GitOps engine, policy engine) · **golden
paths** (how you get a database, a queue, a service) · **policies** (what is
allowed by default). Right column, ghost pill *…rebuilt per company*: three
company tiles with version drift (`cert-manager 1.14 / 1.16 / 1.12`), the
same audit finding three times, three onboarding guides. Under both, one
`callout`: *Treat the platform as the framework: one definition, many
instances.*

**Content.** Bundle list · drift tiles · callout.

**Spoken.**
> When we say platform we mean a bundle: the controllers, the tools, the
> golden paths and the default policies that every company in the group
> needs. Nothing in that list is company-specific, yet each company builds
> and maintains its own copy. The reusable framework InnerSource promised for
> code is exactly this bundle. One definition, instantiated per company.

**Honesty / verify.** Version numbers on the tiles are illustrative; mark as
such or replace with real, anonymised drift if available ⚠️.

**Built (26 Oct 2026).** `content light`, h2 *Part 3 · GitOps* + **A platform is a bundle, rebuilt per company**; `data-title` *What a platform is*. Steps: 1 the bundle column («When we say platform we mean a bundle») · 2 the three company tiles («yet each company builds and maintains its own copy») · 3 the callout («One definition, instantiated per company»). Deviations: the company tiles are the bundle in miniature (controllers · tools · golden paths · policies) plus the `cert-manager` drift; *The same audit finding, three times* and *Three onboarding guides* are lines under the tiles; *Versions are illustrative.* is printed on screen. Rubric 5/5/5/4/4.

---

## 10 · two-repos — *Two repos: the InnerSource platform and the company's overlay* (2:00 · OL · hero)

**Why this slide.** The mechanism the talk is named for. One generic repo
owned as an InnerSource project; one repo per company that references it,
pinned, and customizes with Kustomize. Longest slide of the deck.

**On screen.** `content light`, kicker *Part 3*. Figure, **two boxes and a
loop**, pieces in drawing order:
1. Left box, pill *InnerSource repo · the generic platform*: a directory tree
   `base/` (one folder per controller and tool, each a Helm release or plain
   manifests) · `policies/` · `catalog/` (compositions, agents, tools; opened
   on 11) · `CODEOWNERS` · `CONTRIBUTING.md` · tags `v1.3.0 · v1.4.0`.
2. Right box, pill *Internal repo · one per company*: `kustomization.yaml`
   referencing the left box **at a tag**, `patches/` (domain, cluster name,
   VPC id, role ARNs), `components/` (the company's own projects), `overlays/`
   `dev · stg · prod`.
3. Solid arrow right → left: *references, pinned to `v1.4.0`*.
4. Dashed arrow right → left, above it: *contributes: a pull request to the
   base, reviewed by Trusted Committers*.
5. Below the right box: the company's cluster with **Argo CD / Flux** pulling
   the internal repo; a small *merged = deployed* label on that arrow.
Under the figure, one line in the sub style: *Kustomize overlay for the
platform = `values.yaml` for a chart = inputs for a module: customize, never
fork.*

**Content.** Two boxes · three arrows · the "customize, never fork" line.

**Spoken.**
> Here is the whole idea in one picture. On the left, the InnerSource repo:
> the generic platform. It says which tools and packages a platform is made of,
> and it is owned the InnerSource way: Trusted Committers, a contributing
> guide, releases with tags. On the right, each company's repo. It does three
> things: it references the generic platform at a version; it patches what is
> specific to the company, the domain, the cluster name, the IDs of the
> infrastructure that company provisioned; and it adds the company's own
> projects to the architecture. Argo CD or Flux in the company's cluster
> watches the company's repo, so a merge there is a deployment there. And
> when a company needs something the platform doesn't do, the arrow goes the
> other way: a pull request to the base. Same picture as slide 3: publish,
> consume, contribute back.

**Honesty / verify.** This is the design the group is converging on, not a
claim that every subsidiary runs it today ⚠️: say "the model" on stage. The
best case named in the brief, a holding with more than two companies reusing
one platform concept, is the framing sentence; keep it. Kustomize remote
base syntax is shown on 12, not here.

**Built (26 Oct 2026).** `content light`, h2 *Part 3 · GitOps* + **One generic platform, one overlay per company**; `data-title` *Two repos*. Figure `10-two-repos-boxes.svg`. Steps: 0 the InnerSource repo box with the slide («On the left, the InnerSource repo») · 1 the company's repo and the consume arrow («On the right, each company's repo») · 2 the cluster and *merged = deployed* («Argo CD or Flux in the company's cluster») · 3 the dashed contribute-back arrow and the tagline («the arrow goes the other way»). Deviations: the consume arrow runs **platform → company**, labelled *consume · pinned* with a `ref v1.4.0` chip (the section had *references, pinned* right → left); the dashed arrow reads *contribute back (PR) · reviewed by Trusted Committers*; the «customize, never fork» line is a `p.tagline` in ink. No vertical room left for additions. Rubric 5/4/5/4/4.

---

## 11 · innersource-repo — *Inside the InnerSource repo: a project of projects* (1:30 · OL)

**Why this slide.** The generic repo is not one project; it composes other
InnerSource projects: Crossplane artifacts for self-service, compliance repos
for security and risk, and the agentic catalog. Each has its own Trusted
Committers.

**On screen.** `content dark`, kicker *Part 3*. Figure, **hub with three
satellites**: centre hexagon *platform repo `v1.4.0`*; three satellite cards,
each with a pin label (`ref: vX.Y`) and an owner tag:
1. **Self-service · Crossplane** — XRDs + Compositions, published as
   Configuration packages; a developer asks for a database or a bucket with
   a ten-line YAML. Owner: *platform Trusted Committers*.
2. **Compliance · policy repositories** — Kyverno / OPA policies, security
   baselines, risk controls as code. Owner: *security & risk Trusted
   Committers*.
3. **Agentic · agents, skills and tools** — MCP servers, APIs, CLIs, agent
   definitions (opened on 17–18). Owner: *AI platform Trusted Committers*.
`callout`: *Each satellite is an InnerSource project in its own right; the
platform repo is the composition, and the composition is itself versioned.*

**Content.** Hub · three satellites with pins and owners · callout.

**Spoken.**
> Open the InnerSource repo and you find it is a project of projects. It
> connects Crossplane artifacts, so a team can ask for a database by filing a
> short YAML instead of a ticket. It connects compliance repositories, where
> the security and risk teams are the Trusted Committers, so a control is a
> file with an owner, not a slide in an audit deck. And it connects the agentic
> catalog: the agents, skills and tools a company may enable. Every one of
> those is pinned to a version, the way a library pins its dependencies.

**Honesty / verify.** Crossplane wording ⚠️: in Crossplane 2.x composite
resources can be namespaced and "Claims" are the legacy shape; say
"a short YAML request" on the slide and keep "Claim" for the demo repo's
vocabulary. Policy engines: name the one(s) the group uses; Kyverno and OPA
are both fine as examples.

**Built (26 Oct 2026).** `content dark`, h2 *Part 3 · GitOps* + **The platform repo is a project of projects**; `data-title` = section title. Figure `11-innersource-repo-hub.svg`. Steps: 0 the hub hexagon *platform repo v1.4.0* with the slide · 1 the Crossplane satellite and its pin («It connects Crossplane artifacts») · 2 the compliance satellite and its pin («It connects compliance repositories») · 3 the agentic satellite, its pin and the callout («And it connects the agentic catalog»). Deviations: the Crossplane card shows only *ask for a database or a bucket / with a short YAML request* (XRDs, Compositions, Configuration packages moved to the notes); the pins read *consume · pinned · ref: v2.3 / v1.9 / v0.8* (registry grammar); owners as written. Rubric 4/4/5/4/4.

---

## 12 · internal-repo — *Inside the company's repo: the Kustomize overlay* (1:15 · OL)

**Why this slide.** The deepest mechanical slide of Part 3: what "reference
with specific customizations, based on Kustomize" looks like as a file, and
how the IDs from the OpenTofu layers (05) get in.

**On screen.** `content dark`, kicker *Part 3*, the template's **code
layout**: a ≤ 12-line `kustomization.yaml` on the left, three bullets on the
right.

```yaml
# overlays/prod/kustomization.yaml — Company A
resources:
  - github.com/holding/platform//base?ref=v1.4.0   # the InnerSource platform, pinned
  - ../../internal/payments-operator                 # a company-only project
components:
  - github.com/holding/platform//catalog/agents/reviewer?ref=v1.4.0
patches:
  - path: patches/cluster-ids.yaml      # cluster name, VPC id, role ARNs
  - path: patches/domain.yaml           # *.company-a.example
```

Right column:
- **Pin** the base to a tag; bump it on purpose, in a PR, with a diff.
- **Patch**, don't fork: the only company-specific lines are IDs and names,
  and those IDs are the **outputs of the OpenTofu layers** (slide 05).
- **Add**, don't copy: internal projects sit beside the base, in the same
  architecture.

**Content.** The file · three bullets.

**Spoken.**
> This is a company's overlay. Line three references the generic platform at
> a tag. The next line adds a project only this company has. The components
> line enables one agent from the catalog. And the patches carry the IDs:
> the cluster name, the VPC id, the role ARNs, which are exactly the outputs
> of the infrastructure layers we built in part 2. Bumping the platform
> version is a one-line pull request with a visible diff; Argo CD or Flux does
> the rest.

**Honesty / verify.** Kustomize remote resource syntax
(`github.com/org/repo//path?ref=tag`) ⚠️ verify against the Kustomize
version to be shown; Flux users may prefer `OCIRepository` + `Kustomization`
CRDs instead of a remote base. Keep the file under twelve lines; crop with
"…" rather than shrinking the font (template note).

**Built (26 Oct 2026).** `content dark`, h2 *Part 3 · GitOps* + **Kustomize overlay: pin, patch, add, never fork**; `data-title` = section title. Steps: 0 the file tab and the 9-line file with the slide · 1 the pinned reference lights up + the **Pin** bullet («Line three references the generic platform at a tag») · 2 the company project and the `components:` line light up + the **Add** bullet («The next line adds a project only this company has») · 3 the patches light up + the **Patch** bullet («And the patches carry the IDs»). Deviations: bullets and highlights follow the spoken order Pin → Add → Patch (the section lists Pin · Patch · Add); the file is 9 lines with the *pinned* comment on its own line above the reference so the reference is line three; the file name is a tab above the code. Rubric 4/5/5/4/5.

---

## 13 · contribution-flow — *The pull request as the unit of contribution* (1:15 · JD)

**Why this slide.** Mechanism 1 of the abstract. The InnerSource audience
knows contribution flows for code; this shows the same flow for the
platform, including the two steps that make it safe (checks and preview).

**On screen.** `content light`, kicker *Part 4 · Governance, written down*.
Six `steps` in a row (hexagon badges):
1. **Need** — a company engineer needs something the platform doesn't do.
2. **PR to the base** — against the InnerSource repo, never a fork.
3. **Checks** — lint, policy tests, plan / diff, preview on an ephemeral
   cluster.
4. **Review** — the Trusted Committers that `CODEOWNERS` names.
5. **Merge + tag** — a new platform release.
6. **Bump** — each company raises its ref when ready; merged = deployed where
   it is referenced.
Bottom strip: the four-mechanism stepper, dimmed, with **1 · pull request**
lit. `callout`: *Contributing back is cheaper than forking, and the
contributor keeps a stake in the result (30 Day Warranty).*

**Content.** Six steps · lit mechanism · callout.

**Spoken.**
> Governance starts with the unit of contribution. Not a ticket to a central
> team: a pull request to the shared platform. The checks run before any
> human looks, and a preview cluster shows the change for real. The reviewers
> are not a board; they are the Trusted Committers named next to the code.
> After the merge there is a release, and each company decides when to take
> it. The contributor stays around for the first weeks, the way the 30 Day
> Warranty pattern describes.

**Honesty / verify.** "30 Day Warranty" is an InnerSource Commons pattern ⚠️
verify name. Ephemeral preview clusters for platform PRs: say "a preview
environment" if the group has no ephemeral-cluster tooling yet.

**Built (26 Oct 2026).** `content light`, h2 *Part 4 · Governance, written down* + **The pull request is the unit of contribution**; `data-title` = section title. Steps: 0 the four-mechanism strip (mechanism 1 lit) with the slide · 1 Need and PR to the base, a dot runs between them («Not a ticket to a central team») · 2 Checks and Review, the dot runs on («The checks run before any human looks») · 3 Merge + tag, Bump (a PR marker pops on Bump) and the callout («After the merge there is a release»). Deviations: none in wording; the running dot (flow path) along the six hexagons is added. Rubric 4/4/5/4/4.

---

## 14 · codeowners — *Trusted Committers in `CODEOWNERS`* (1:00 · JD)

**Why this slide.** Mechanism 2. The Trusted Committer pattern, literally
written in a file that the Git host enforces.

**On screen.** `content dark`, kicker *Part 4*, code layout: the template's
`CODEOWNERS` sample adapted to the repo tree of slide 10 (network, kubernetes,
data, policies, catalog/agents, an app folder), yellow for the owner teams,
muted comments. Right column, three bullets. Bottom strip: stepper with
**2 · `CODEOWNERS`** lit.

```text
# CODEOWNERS — Trusted Committers, encoded
/base/network/**          @holding/network-tc
/base/kubernetes/**       @holding/k8s-tc
/base/data/**             @holding/data-tc
# guardrails are code too, and have owners
/policies/**              @holding/governance-tc
# the agentic catalog has its own
/catalog/agents/**        @holding/ai-platform-tc
# everything else: the team that lives there
/components/payments/**   @company-a/payments
```

- **Ownership is explicit** and lives next to what it governs; the Git host
  requires a Code Owner review before merge.
- **Trusted Committers are people with names**, from any company in the
  group; the file is how a subsidiary earns a seat.
- **The file is itself reviewed**: changing who owns what is a PR too.

**Content.** The file · three bullets.

**Spoken.**
> Who may approve what is not a policy document; it is a file in the repo.
> Each path has its Trusted Committers, and the security team owns the
> policies folder the same way the network team owns networking. Two things
> matter for a holding: Trusted Committers come from any company, which is how
> a subsidiary stops being a consumer and becomes a maintainer; and changing
> the file is a pull request like any other.

**Honesty / verify.** `CODEOWNERS` with required Code Owner review exists on
GitHub and GitLab ⚠️ name the host the group uses. Team handles are
placeholders.

**Built (26 Oct 2026).** `content dark`, h2 *Part 4 · Governance, written down* + **Trusted Committers, written in CODEOWNERS**; `data-title` = section title. Steps: 0 the file with the slide · 1 the `/policies/**` line lights up + the **Ownership** bullet («it is a file in the repo») · 2 the `/components/payments/**` line lights up + the **Trusted Committers** bullet («Trusted Committers come from any company») · 3 the header comment lights up + the **file is itself reviewed** bullet («changing the file is a pull request like any other»). Deviations: none in wording; a yellow state highlighter marks the current line (handle in white); strip with mechanism 2 lit. Rubric 5/5/5/4/5.

---

## 15 · guardrails — *Policy-as-code guardrails, not approval boards* (1:30 · JD)

**Why this slide.** Mechanism 3, and the sentence the governance audience
came for: the approval board becomes a **reviewer of rules**, not of every
change. Also where the compliance repo of slide 11 pays off.

**On screen.** `content light`, kicker *Part 4*, the template's `compare`
layout: ghost pill **Approval board** (a ticket, a queue, a meeting · rules in
people's heads and slide decks · every company re-learns the lesson ·
"approved" and "deployed" are different days) vs. yellow pill **Policy as
code** (a PR, reviewed by Trusted Committers · rules are files, versioned and
tested · one compliance repo, shared by the group · "merged" **is**
"deployed"). Under it, a three-tile strip **where the rules run**: **before
merge** (CI: OPA / conftest on OpenTofu plans and manifests) · **at
admission** (Kyverno / Gatekeeper in the cluster) · **continuously** (policy
reports, drift). Bottom strip: stepper with **3 · policy-as-code** lit.

**Content.** Compare columns · three tiles · lit mechanism.

**Spoken.**
> Approval boards exist because the rules were never written down anywhere a
> machine could read them. Write them as policies, put them in a repository
> owned by the security and risk teams, and three things happen: every PR is
> checked before a human reads it; the cluster refuses what the policy
> forbids, even if the PR slipped; and the board's job changes. It no longer
> reviews every change; it reviews the rules, and an exception is a PR with
> evidence attached. Governance doesn't get weaker when everyone can
> contribute. It gets written down.

**Honesty / verify.** Name the policy engines the group actually uses ⚠️. Do
not claim the board has been dissolved anywhere; the claim is about the
design. The last two sentences are the quote of slide 22: say them here once,
show them there.

**Built (26 Oct 2026).** `content light`, h2 *Part 4 · Governance, written down* + **Policy-as-code guardrails, not approval boards** (= `data-title`). Steps: 0 the Approval board column and the strip (mechanism 3 lit) with the slide · 1 the Policy as code column («Write them as policies…») · 2 the three *where the rules run* tiles, left to right with chevrons («every PR is checked before a human reads it») · 3 the tagline («and the board's job changes»). Deviations: a `p.tagline` under the tiles is added: **It no longer reviews every change; it reviews the rules.** (its «It» is the Approval board pill; the voice resolves it); four steps instead of the section's static compare. Rubric 4/4/5/4/4.

---

## 16 · four-mechanisms — *The four mechanisms in one row* (0:40 · JD · cut candidate)

**Why this slide.** The abstract's promise, ticked off before the agentic
part: the template's roadmap stepper at full size.

**On screen.** `content light`, kicker *Part 4*. The four-step stepper from
the template: **1 Pull requests as the unit of contribution · 2 Trusted
Committers in `CODEOWNERS` · 3 Policy-as-code guardrails · 4 A control plane
where merged means deployed**, each with its one-line description. `callout`:
*Four files in a repo: `CONTRIBUTING.md`, `CODEOWNERS`, `policies/`, and the
GitOps `Application` / `Kustomization` that points at it.*

**Content.** The stepper · callout.

**Spoken.**
> That is the whole governance model: four mechanisms, and every one of them
> is a file in a repository. If you remember nothing else from this part,
> remember that governance here is readable.

**Honesty / verify.** None; this is a recap. If cut, the stepper still
appears as the dimmed strip on 13–15.

**Built (26 Oct 2026).** `content light`, h2 *Part 4 · Governance, written down* + **Four mechanisms, four files**; `data-title` = section title. Steps: 1 the four stepper items, one after another («four mechanisms») · 2 a file chip under each (`CONTRIBUTING.md` · `CODEOWNERS` · `policies/` · *Application / Kustomization*) («every one of them is a file in a repository») · 3 the callout («governance here is readable»). Deviations: the four file chips under the mechanisms are added (the callout's list made visible); descriptions as written. Rubric 5/4/5/4/4.

---

## 17 · agentic-platform — *Agents as consumers and contributors: AI proposes, GitOps disposes* (1:30 · OL)

**Why this slide.** The third stage of slide 04. Agents don't get a new
governance model; they use the one just described. The agent contributes
through a pull request like anyone else and never touches the cluster.

**On screen.** `content dark`, kicker *Part 5 · Agentic platforms*. Figure,
**path** model, left to right:
1. **A request in chat** — *"I need a service with a Postgres"*.
2. **Agent** — reasons, with the identity of the human who asked.
3. **Tools** — MCP servers, APIs, CLIs the agent may reach, scoped by that
   identity (a GitHub tool, a cloud tool, the platform CLI).
4. **Pull request** — with a Crossplane self-service request inside; CI and
   policies run exactly as on 13 and 15.
5. **Human merge** — a Trusted Committer or the requester's lead.
6. **Argo CD / Flux → Crossplane** — the service and its database come to
   life.
Two labels under the path: *the agent never holds cluster credentials* ·
*every run is archived: workflow + PR + git history*. `callout`: **AI
proposes; GitOps disposes.**

**Content.** Six-step path · two labels · callout.

**Spoken.**
> Now add an agent. Someone asks in chat for a service and a database. The
> agent reasons, uses the tools its identity is allowed to reach, and does the
> most boring thing possible: it opens a pull request. The same checks run,
> the same policies apply, a human merges, and the GitOps loop and Crossplane
> do the rest. The agent never has cluster credentials, and the audit trail is
> the one we already had: a workflow run, a PR, a commit. AI proposes; GitOps
> disposes.

**Honesty / verify.** The path is the EnterpriseClaw demo spine (CLAUDE.md
§4) in generic words. Before saying "we built this", check the
`enterpriseclaw` skill for the build status in November ⚠️: as of October 2026
the agent write path (PR with a Crossplane request) is design, not green. On
stage say "the design" unless it is green; a link to the public repos belongs
on 23.

**Built (26 Oct 2026).** `content dark`, h2 *Part 5 · Agentic platforms* + **AI proposes; GitOps disposes** (the section's callout became the h2); `data-title` = section title. Figure `17-agentic-platform-path.svg`. Steps: 0 the request in chat with the slide («Someone asks in chat…») · 1 Agent and Tools, the request travels («The agent reasons, uses the tools…») · 2 the dashed *contribute back (PR)* arrow, the Pull request and the Human merge («it opens a pull request… a human merges») · 3 Argo CD / Flux → Crossplane with *merged = deployed*, the two labels and the callout («the GitOps loop and Crossplane do the rest»). Deviations: the callout is the section's Why line, **The agent contributes through a pull request like anyone else and never touches the cluster.**; the path is split in two zones (agent side / GitOps side) by a divider; the Tools example (*a GitHub tool, a cloud tool, the platform CLI*) is printed in small italic. Rubric 4/4/5/4/4.

---

## 18 · agentic-marketplace — *The agentic marketplace: agents, skills and tools as artifacts* (1:15 · OL)

**Why this slide.** The registry of slide 03, one last time: agents, skills
and tools are packages too, with versions, owners and an allow-list, and the
two repos of slide 10 are how a company enables them.

**On screen.** `content light`, kicker *Part 5*. A **grid of six cards**
styled like a marketplace listing, each with a pill (type), a name, a version,
an owner and a small *allowed for* line: **Agent** (`reviewer-agent v0.3`) ·
**Skill** (`golden-path-service v1.1`) · **MCP server** (`github-mcp v2.0`,
read-only by default) · **MCP server** (`cloud-mcp v0.9`) · **API**
(`platform-api v3`) · **CLI** (`platform-cli v1.4`). Under the grid, a
two-line strip: *InnerSource repo: `catalog/` holds the listing* →
*Internal repo: `components:` selects what is enabled, and for whom
(identity claims)*. `callout`: *An agent is just another package: published,
versioned, owned, allow-listed.*

**Content.** Six cards · the two-repo strip · callout.

**Spoken.**
> Where do agents, skills and tools come from? From the same registry. Each
> is published with a version and an owner, and, new for this kind of
> artifact, an allow-list: which identities may reach it, and with which
> scope. The platform repo holds the catalog; a company's overlay enables what
> it wants, exactly the way it enables a controller. That is the agentic
> marketplace: not a store, a shelf in the registry you already have.

**Honesty / verify.** Card names and versions are placeholders ⚠️. If the
kagent trio is named (kagent · kmcp · agentgateway, CLAUDE.md §5), name it
in the notes as one implementation, not on the slide: the slide must stay
tool-agnostic for this audience. "Allowed for" maps to the two-identity-rails
idea (human JWT + workload identity); one phrase on stage, not a slide.

**Built (26 Oct 2026).** `content light`, h2 *Part 5 · Agentic platforms* + **An agent is just another package**; `data-title` = section title. Steps: 1 the six cards stagger in («From the same registry») · 2 the *allowed for* lines light up, a state-only step («an allow-list: which identities may reach it») · 3 the two-repo strip and the callout («The platform repo holds the catalog»). Deviations: owners on the cards reuse the `@holding/…` handles of 14 (ai-platform-tc, governance-tc, network-tc, k8s-tc); the strip reads *InnerSource repo · catalog/ holds the listing → consume · pinned → Internal repo · components: selects what is enabled, and for whom (identity claims)*; names, versions, owners and scopes are visible placeholders. Rubric 4/4/4/4/4.

---

## 19 · heart-of-holding — *GitOps as the heart of the holding: not one platform, the whole* (1:30 · OL · hero)

**Why this slide.** The picture to end the argument: registry → one generic
platform → N company overlays → N clusters. Releases flow down, contributions
flow up. "Defining not only one platform, but the whole."

**On screen.** `content dark`, kicker *Part 5*. Figure, **three tiers**,
drawn top to bottom:
1. Top band: **the holding's InnerSource registry** as six small shelves —
   modules · charts & images · compositions · policies · agents & tools ·
   templates.
2. Middle: one hexagon, **the InnerSource platform repo** `v1.4.0`, with its
   `CODEOWNERS` and `policies/` tags, fed by the shelves above.
3. Bottom: four company tiles (A · B · C · D), each with its overlay
   (`ref v1.4.0`, `v1.3.2`, `v1.4.0`, `v1.4.0-rc`) and its cluster with Argo
   CD / Flux.
Arrows: solid downward *releases* (tags) from the hexagon to each company;
dashed upward *contributions* (PRs) from two of the companies back to the
hexagon and to a shelf. Footer line under the figure: **One definition,
many instances, extended by anyone in the group.**

**Content.** Three tiers · two arrow kinds · footer line.

**Spoken.**
> Step back and this is the holding. At the top the registry everyone already
> trusts. In the middle one platform definition, owned as an InnerSource
> project. At the bottom each company, running its own instance at the version
> it chose, with its own IDs and its own projects. Releases go down; pull
> requests come up. GitOps is the heart that pumps both ways. We are not
> defining one platform: we are defining the whole, once, and letting every
> company extend it.

**Honesty / verify.** Four companies on the figure is a drawing choice, not
a count ⚠️ (don't let it read as Credicorp's subsidiaries). Version labels
illustrate "each company chooses when to bump".

**Built (26 Oct 2026).** `content dark`, h2 *Part 5 · Agentic platforms* + **GitOps is the heart of the holding**; `data-title` *Heart of the holding*. Figure `19-heart-of-holding-bands.svg`. Steps: 0 the registry band with its six shelves with the slide («At the top the registry everyone already trusts») · 1 the platform hexagon, fed by the shelves («In the middle one platform definition») · 2 the four companies and the *releases* arrows down («At the bottom each company…») · 3 the *contributions* arrows up and the tagline («pull requests come up»). Deviations: one *publish* label for the shelves → hexagon feed; contributions are dashed white arrows from two companies, one of them back to the *templates* shelf; the footer line is a `p.tagline`; the *Argo CD / Flux* labels on the company tiles are 12.5 px (accepted). Rubric 5/4/5/4/4.

---

## 20 · roadmap — *The roadmap: five stages* (1:30 · JD)

**Why this slide.** The title promises a roadmap. Five stages, each with
what it needs in people, process and technology, so the audience can place
themselves on it.

**On screen.** `content light`, kicker *Part 6 · The roadmap*. Five `steps`
in a row, and under each step three short lines labelled **people · process ·
tech**:
0. **Artifacts in a registry** — owners per module and chart · semver,
   `CONTRIBUTING.md` · module registry, OCI registry.
1. **GitOps per company** — a platform team · merged = deployed · Argo CD or
   Flux, one platform repo.
2. **One shared platform** — Trusted Committers from several companies ·
   PRs to the base, `CODEOWNERS`, releases · InnerSource repo + Kustomize
   overlays.
3. **Self-service + guardrails** — security & risk as Trusted Committers ·
   policy-as-code, exceptions as PRs · Crossplane, Kyverno / OPA, compliance
   repo.
4. **Agentic marketplace** — AI platform Trusted Committers · agents
   contribute via PRs, humans merge · catalog of agents / skills / tools,
   identity-scoped.
A small *you are here?* marker the speaker can point at. `callout`: *Each
stage reuses the previous one's files; nothing is thrown away.*

**Content.** Five steps × three lines · callout.

**Spoken.**
> Here is the roadmap. Stage zero you probably have: artifacts in a registry.
> Stage one is GitOps inside one company. Stage two is the step this talk is
> about: one shared platform repo, with Trusted Committers from more than one
> company. Stage three adds self-service and guardrails as code. Stage four
> puts agents on the same rails. The point of the order is that every stage
> keeps the files of the previous one; you never start over.

**Honesty / verify.** If the group's own position on the roadmap is stated,
agree the wording with Oscar and keep it to one stage number ⚠️; otherwise
leave the marker as a question for the audience.

**Built (26 Oct 2026).** `content light`, h2 *Part 6 · The roadmap* + **Five stages; nothing is thrown away**; `data-title` = section title. Steps: 1 stages 0 and 1 («Stage zero you probably have») · 2 stage 2 enters, framed («Stage two is the step this talk is about») · 3 stages 3 and 4, the callout, then the *you are here?* marker pops («Stage three adds self-service…»). Deviations: stage 2 stays framed (lit) as the talk's step; the marker is deliberately unpinned; people · process · tech lines as written. Rubric 4/4/5/4/4.

---

## 21 · pitfalls — *What breaks: pitfalls to design against* (1:00 · JD · cut candidate)

**Why this slide.** Credibility: the model has failure modes, and most are
governance mistakes dressed as technical ones.

**On screen.** `content light`, kicker *Part 6*. `cols2`, two short lists of
four, each pitfall as **bold lead words** + the fix in plain text.

Left — *the repo side*
- **Forking the platform** instead of overlaying → every fork is a company
  that stopped contributing.
- **Unpinned refs** (`ref=main`) → a base change deploys everywhere at once;
  pin and bump.
- **Secrets in Git** → an external secrets operator; Git holds references,
  never values.
- **Policies without tests** → a policy is code; it gets unit tests and a PR.

Right — *the people side*
- **The board comes back** as a mandatory reviewer on every PR → the board
  reviews rules, `CODEOWNERS` reviews changes.
- **No Trusted Committers from subsidiaries** → then it is a central team,
  not InnerSource.
- **No preview** for platform PRs → reviewers approve blind; give them a
  diff and an environment.
- **Agents with cluster credentials** → agents open PRs; only the GitOps
  controller deploys.

**Content.** Eight pitfalls.

**Spoken.**
> A few things we have seen break, or designed against. Forks: the moment a
> company forks the platform, it has stopped contributing. Unpinned
> references: a change in the base should never deploy everywhere by
> surprise. And the people side: the approval board quietly returning as a
> required reviewer on every pull request, or a shared repo where every
> Trusted Committer works for the holding and none for a subsidiary. That
> last one is the difference between InnerSource and a central team.

**Honesty / verify.** Each pitfall must be either observed in the group or
clearly phrased as "design against" ⚠️; the spoken line says "seen break, or
designed against" on purpose. If cut, the first three move to 20's notes.

**Built (26 Oct 2026).** `content light`, h2 *Part 6 · The roadmap* + **What breaks, and what to design against**; `data-title` = section title. Steps: 0 the two column pills with the slide · 1 the repo side («Forks: the moment a company forks…») · 2 the people side («And the people side»). Deviations: the lead words are in red (red = what breaks) and the → arrows in muted; wording as written. Rubric 4/4/5/4/4.

---

## 22 · takeaways — *Takeaways + the one line to remember* (0:45 · JD)

**Why this slide.** Three sentences to carry out, and the quote that the
LinkedIn post already promised.

**On screen.** The template's `teal quote` layout: the red quotation mark,
the statement **Governance doesn't get weaker when everyone can contribute.
*It finally gets written down.*** (key phrase in yellow). Under it, in the
`who` line, the three takeaways as one row of short phrases:
*Infrastructure is an InnerSource artifact · the platform is the framework,
the overlay is the customization · four mechanisms, four files.*

**Content.** The quote · three takeaways.

**Spoken.**
> Three things to take home. Infrastructure can be an InnerSource artifact,
> not just single components but the whole platform. The platform is the
> framework; the company's overlay is the customization; you never fork.
> And governance is four mechanisms that are four files. Governance doesn't
> get weaker when everyone can contribute. It finally gets written down.

**Honesty / verify.** The quote is the closing line of the LinkedIn post
(draft v3); keep the two surfaces identical.

**Built (26 Oct 2026).** `teal quote`, no h2; `data-title` = section title. Steps: 0 the red quotation mark and the three takeaways (the `who` row) with the slide («Three things to take home») · 1 the quote enters; *It finally gets written down.* lands 0.9 s later in yellow. Deviations: the quote is set in three lines; the takeaways are three short phrases in one uneven row (*Infrastructure is an InnerSource artifact · The platform is the framework, the overlay is the customization · Four mechanisms, four files*). Rubric 5/4/5/4/5.

---

## 23 · closing — *Thank you · Q&A* (0:15 · both)

**On screen.** The template's `night closing`: *Thank you*, the talk title,
two contact blocks (name, role, LinkedIn / GitHub handles ⚠️ fill in), the
registration QR replaced by a **QR to the public reference repos and the
slides** (decision ⚠️: EnterpriseClaw and Session-Broker if their status in
November supports the agentic slide; otherwise a link to the deck only), the
event theme line.

**Spoken.** Thanks; open Q&A. Likely questions to prepare: *how do you start
when subsidiaries already have divergent platforms* (answer: stage 1 per
company, then extract the common base into stage 2 one controller at a
time); *who pays for the Trusted Committers' time* (answer: the Contracted
Contributor pattern, and the saved re-platforming); *Argo CD or Flux* (answer:
either; the governance is in the repo, not the engine).

**Honesty / verify.** "Contracted Contributor" is an InnerSource Commons
pattern ⚠️ verify name.

**Built (26 Oct 2026).** `night closing duo`, no h2; `data-title` *Thank you · Q&A*. One entry step (0: the blocks enter, the QR fades in; nothing stepped while speaking). Deviations: Oscar's block first; placeholders are visible on screen (*Role · Company …*, */in/…*, *@…* for both GitHub handles); the registration QR is dimmed (≈ .35) with the caption *Slides & repos / QR to come* instead of the repos QR; the event theme line in the footer. Rubric 5/4/4/4/4.

---

## Decisions baked in (26 Oct 2026)

- **23 slides, no divider slides** (26 since 29 Oct: 06 out, 05a, 08a, 08b, 08c in; 27 since 2 Nov: 08a1 in): parts are kickers; the deep-teal section
  layout is held in reserve.
- **Basics before depth**: every tool (OpenTofu, Helm, GitOps, Kustomize,
  Crossplane, policy engines, MCP) gets one plain-language introduction before
  it carries an argument; no slide assumes Kubernetes fluency.
- **Tool-agnostic slides, named tools in notes**: Argo CD *and* Flux on every
  GitOps slide (except 08 since 1 Nov 2026: Argo CD alone, user's decision);
  examples written with Argo CD; the kagent trio and
  EnterpriseClaw are notes-level references, not slide content — with one conscious exception
  since 29 Oct: **08c names kagent · kmcp · agentgateway on screen** (user's
  request, that slide only; kept in both 2 Nov rebuilds; 17 and 18 keep them in
  the notes).
- **"The model", not "we run this"**: the talk is a roadmap; status claims
  go through the `enterpriseclaw` skill before November.
- **Three hero figures** (03, 10, 19; 08 joined them on 29 Oct, four heroes) are drawn; everything else uses the
  template's typographic layouts (steps, compare, code, cards, stats).
- **Progress marker**: the four-mechanism stepper, dimmed on 13–15, full on 16.
- **Argo CD alone on 08, 08a and 08c** (1 and 2 Nov 2026; 08c since its 2 Nov
  rebuild): one GitOps engine per slide, Flux in the notes if asked; 08b still
  showed Argo CD + Flux.
- **08c is the agentic marketplace, with GitOps behind it** (2 Nov 2026
  afternoon, v3; the morning's v2 «GitOps is the heart of the agentic strategy
  too» was approved by the reviewer and rejected by the user as «too flat and
  too simple»): white canvas; a **scene** on the neighbourhood street — a
  covered market where teams publish agents, skills and MCP servers to stalls
  kept by Trusted Committers; the platform shops there (the platform repo is
  the shopping bag, every item pinned; the receipt is a pull request approved
  by a Trusted Committer and merged); GitOps is the floor the whole street
  stands on (Argo CD reads the platform repo and reconciles it onto the
  cluster, where the trio runs it, in sync). Three beats: built with
  InnerSource · used by the platform · governed by GitOps. The trio is the
  *how*, the PR is where the approval lives; the artifact names and versions
  are 18's placeholders; the spoken text does not cite 08b. Second hover layer
  of the deck (keys 1–3), after 08.
- **08a shows the compliance repo and the audit, not the provisioning** (2 Nov
  2026): Crossplane and the cloud resources left 08a (08b names "cloud
  resources, through Crossplane"; 11 gives the mechanics); the spokes show
  *tools + apps* — the governance band under each company's own apps.
- **08a1 is the view from one app** (2 Nov 2026): company B's card from 08a, a
  zoom lens, six tools as logos (OpenTelemetry · Prometheus · Jaeger · Grafana;
  Kyverno · Falco); dark after dark (08a · 08a1) accepted because the zoom
  grows out of 08a's dark card. Grafana is not a CNCF project; it stays because
  the user chose it.
- **08d is the drawing table** (3 Nov 2026; on-screen slide 12, after 08c and
  before 09; 08b left on 2 Nov evening, so the deck stays at 27): one shared
  blueprint (the platform, pinned at `v1.4.0`, kept by Trusted Committers), one
  tracing sheet per company (a Kustomize overlay), two buildings of one
  silhouette raised by **one Argo CD per company**, and the dashed pull request
  back to the blueprint. `light` canvas (08c · 08d · 09 · 10 are four light
  canvases in a row, accepted); the Kustomize mark is the kustomize.io icon
  (`assets/logos/kustomize-icon-color.png`); the figure is an artist file
  (`deck/figures/08d-company-overlays-table.svg`); the hover card on B is the
  slide's only configuration excerpt; **08c is not edited** (its closing line
  still jumps to 09; the proposed bridge stays in 08d's `warn`); third hover
  layer of the deck (keys 1–2).
- **08a's step 4 is reserved for a 15-second clip**
  (`prompts/08a-building-code-video.md`; user: «I like the metaphor, let's try
  it out»): not generated nor wired yet; the step stays empty until it is.

## Open items before 12 Nov (updated 4 Nov 2026)

Things only the speakers can settle; each is also flagged ⚠ in the notes of the
slide it touches.

- [ ] **Oscar Lobaton**: role line and company (01, 02, 23 show *Role · Company …*),
  one line of bio (02 shows *⚠ what Oscar owns*), LinkedIn and GitHub handles,
  photo as `assets/oscar.jpg` (800×800; 01 and 02 show a dotted "photo"
  placeholder until then). Agree the speaker split (header).
- [ ] **Juan David**: confirm LinkedIn `/in/jdarp` (taken from the Istio Day deck)
  and give the GitHub handle (23 shows `@…`).
- [ ] **Closing QR** (23): the public repos if the agentic write path is green by
  November, otherwise a link to the deck; replace `assets/qr-isc-2026.png` and
  the caption *QR to come*.
- [ ] Slot length and Q&A format from the committee; apply the cut order
  (16 → 21) if under 30 min; set the shell timer (`TALK_MS`) accordingly.
- [ ] Argo CD vs. Flux: both are named on every GitOps slide except 08 (Argo CD
  alone since 1 Nov 2026); the examples on 10–12 use Argo CD. Switch if
  Oscar's teams run Flux.
- [ ] Kustomize remote-base syntax on 12 (`github.com/org/repo//path?ref=tag`)
  checked against the version shown; Flux users may prefer `OCIRepository` +
  `Kustomization`. Same check on **08d's hover card** (company B's
  `kustomization.yaml`: the `replicas:` field with `name` + `count`, and
  `patches:` with `path:` — the modern form; `patchesStrategicMerge` is
  deprecated).
- [ ] Policy engines named on 11, 15 and 20 (Kyverno / OPA / conftest /
  Gatekeeper) match what the group runs or plans.
- [ ] InnerSource Commons pattern names used on 03, 13 and 23 (Trusted Committer,
  InnerSource Portal, 30 Day Warranty, Contracted Contributor) verified at
  patterns.innersourcecommons.org.
- [ ] **Mural photo rights (08c1, slide 12)**: the *product* building's mural is a
  third-party street-mural photo the user supplied as a web thumbnail on 4 Nov
  (`assets/jaguar-mural.png` → `assets/jaguar-mural-wall.png`); confirm its
  origin and usage rights before the public talk, or replace it with an owned or
  licensed image (the slide's `warn` flags it).
- [ ] OpenGitOps v1.0 principle wording on 08 (since 29 Oct the four principles
  are notes-only on 08; verify only if quoted aloud).
- [ ] **Time after 4 Nov (08a rebuilt, 08a1 added, 08c v3 at 1:20, 08b removed,
  08d added at 1:20, 08c1 added at 0:45, 08e added at 1:15 on 4 Nov
  afternoon, 08f added at 1:40 on 4 Nov night)**: ≈ 35:00 with 30 slides
  (≈ 35:15 once 08a's clip is wired; ≈ 35:30 with 08c's optional clip too),
  over a 30-min slot with no room for Q&A (it was ≈ 29:40 with 26 slides
  after wave 9 on 29 Oct, ≈ 30:50 on 2 Nov afternoon, ≈ 30:00 after 08b
  left, ≈ 31:20 with 27 slides on 3 Nov morning, ≈ 32:05 with 28 slides on
  3 Nov afternoon, ≈ 33:20 with 29 slides on 4 Nov afternoon); the user said
  on 3 Nov that the duration is not a worry; if it becomes one, the cut order
  (16 → 21: 28 slides, ≈ 33:20 / 33:35 with 08a's clip) or trimming Part 3 spoken time
  (11, 12; after 08d, the lines on 10 and 12 that 08d already draws). The
  shell timer stays at 30:00.
- [ ] **08a's step-4 clip**: generate `assets/neighbourhood-code.mp4` (15 s,
  silent) and `assets/neighbourhood-code-last.png` from
  `prompts/08a-building-code-video.md`, then wire them into step 4 of
  `deck/slides/08a-hub-and-spoke.html` (reserved, not built); 08a becomes 1:30.
- [x] **Argo CD alone on 08c**: resolved 2 Nov 2026 with the rebuild (Argo CD
  alone on screen, as 08 and 08a; Flux in the notes if asked). The 08b half of
  this item is not 08c's to close.
- [x] **08b repeats 08a**: moot since 2 Nov 2026 — the user removed 08b («Let's
  remove slide 11»); fragment and figure in `deck/removed/`.
- [ ] **Grafana on 08a1 is not a CNCF project** (OpenTelemetry incubating;
  Prometheus, Jaeger, Falco graduated): keep it as the user's choice, say
  nothing on stage that implies otherwise.
- [ ] **Spoken words of 08, 08a, 08a1, 08c and 08d** are drafts (08 redrafted
  by the manager on 1 Nov 2026: ≈ 175 words ≈ 1:10; 08a redrafted by the
  manager on 2 Nov: ≈ 190 words ≈ 1:16; 08a1 the planner's, 2 Nov: ≈ 120
  words ≈ 0:48; 08b the planner's, 29 Oct: ≈ 105 words ≈ 0:43; **08c redrafted
  by the planner on 2 Nov afternoon with v3 «the agentic marketplace»: ≈ 193
  words ≈ 1:17 against 1:20**, trim «through the back door» first, then «an
  InnerSource project» — the sign already says it; **08d the planner's, 2 Nov
  afternoon, built 3 Nov: ≈ 204 words ≈ 1:22 against 1:20**, trim «not by the
  blueprint» first, then «from the marketplace», then «on purpose»), to be read
  and validated by Oscar; trims suggested in each slide's `warn`.
- [ ] **08e's spoken text** (slide 14, r2 «oval office», built 4 Nov evening) is
  the planner's draft (≈ 205 words + the bridge ≈ 1:15–1:20 against 1:15; trim
  order in its `warn`); voice **Oscar ⚠ proposed, not confirmed** (the case for
  Juan David is in the roadmap fiche): to be read and validated by the speakers.
- [ ] **08e's RASCI spelling** went in by default with the «Go!» (the user wrote
  «RACSI»): RASCI — Responsible · Accountable · Supportive · Consulted ·
  Informed — because the S is the contributor under the 30 Day Warranty in the
  incident row; with RACI the third call would read `3 · C`. The user may still
  change it (legend, matrix and the badges).
- [ ] **OpenFeature stays notes-only on 08e**: the switches on screen are
  deploy-time (an optional component the company's overlay enables); runtime
  feature flags (OpenFeature, CNCF) are named aloud only if asked, never on
  screen.
- [ ] **08d's last notes paragraph** («Now let's change one company's
  configuration…») is a demo bridge that now precedes 08e, not a demo: remove it
  or move it — the user's call; 08d not edited (still pending after 08e's r2,
  which opens «Now the people.»).
- [ ] **Opening lines proposed for 14 and 15** (from §08e's overlap paragraph),
  not applied: 14 opens «Those stamps on the drawing table are a file: who may
  approve what is not a policy document, it is `CODEOWNERS`»; 15 leads in with
  «On the drawing table a check refused a waiver; this is where such checks
  run»; plus the branch-protection clause for 14's `warn` and 08d's trim of «not
  by the blueprint». 08d, 14 and 15 untouched on 4 Nov; still pending after
  08e's r2 (its roadmap fiche reformulates 17's opening as «Those names at the
  table are a file: `CODEOWNERS`»).
- [ ] **08e's hover layer live in Chrome** (r2): validated only on forced copies
  (`deck/out/draft-08e-r2/A/`, `deck/out/f08e/`); in rehearsal, point at each
  seat or its name card and press 1–5 (head of table · A · Trusted Committer ·
  B · contributor · C · Trusted Committer · B · maintainer), check that nothing
  opens before step 1, that the *decides / calls* card covers the switchboard's
  footprint, that the other four seats and the incident tag dim to .42 and that
  the release is instant.
- [x] **08e's closing bridge**: resolved by r2 (4 Nov evening) — the notes end
  with the bridge to 09 only («That is the agreement between people. Now, what
  exactly is the platform they share?»); the brief's demo bridge is no longer in
  the notes and returns only if a demo slide ever follows 08e.
- [x] **Pastel `--p1-*` on 08e's people and company dots**: brief §2 extended by
  the manager on 4 Nov (people in plan, table top, company dots; A sky · B rose
  · C lilac; mint avoided next to `on` pills). The fragment's `warn` still calls
  it «provisional … pending the user's OK»; the «Go!» covered it — reword the
  `warn` at the next touch of 08e.
- [ ] **08e figure nit** (not fixed): the `aria-label` of
  `deck/figures/08e-decision-rights-oval.svg` still reads «a switchboard: on for
  whom? · release 1.5.0»; the visible header dropped the version (it is only on
  the red tag). Fix at the next touch of the figure.
- [ ] **Tool note (builder, 4 Nov; not fixed)**: `validateFragment` in
  `deck/tools/lib.mjs` splits selectors on every comma, so `:is(a, b)` is
  flagged as lacking the `.pNN` prefix; 08e writes its selectors one by one.
- [x] **08f r3 built and integrated** (6 Nov 2026): one row per project
  (reuse matrix | people by role and company), Lead time · consumers · MTTR
  by quarter, no management response; reviewer r0 4/4/3/4/4 → six points
  applied by the manager → **r1 conforme · 4/4/4/4/4, approved**, then one
  craft polish (`deck/status.md`); AUDIT OK on all 30 (slide 15 max-bottom
  651 / 654), `presentation.html` 486 542 bytes;
  §08f's **Built** block lists the deltas. r2 (5 Nov, 4/5/5/5/5) is in
  `deck/removed/08f-shared-value-r2.*`, the 4 Nov version in `-r1.*`.
- [ ] **08f's spoken text and voice** (r3): the manager's draft on the
  planner's r3 plan, 250 words + a 14-word bridge = 264 ≈ 1:46 against
  `data-time` 1:40 (first trim in §08f: «Success: … get faster.», 22 words,
  ≈ 1:37); voice **Juan David ⚠ proposed, not confirmed**: to be read and
  validated by the speakers.
- [x] **08f's adopter**: decided 5 Nov 2026 with the r2 plan: company A, in
  Q3; slide 14's undated switchboard is read as the Q2 snapshot (A off) and
  the drawer says so («off at the table (Q2) → on in Q3»).
- [x] **08f's canvas**: decided 5 Nov 2026 with the r2 plan: `content light`
  with a dark (`--night`) dashboard surface.
- [x] **Bridge 08e → 08f**: approved by the user and applied on 5 Nov 2026:
  08e's last spoken line is «That is the agreement between people. How would
  we know it is working?» (fragment l. 63 and §08e); 08f closes «That is how
  we would know. Now, what exactly is the platform they share?».
- [x] **08f's hover on panel 2's role rows** (r2): gone with r3; the hover
  is now on the three project rows (next item).
- [ ] **08f's hover live in Chrome** (r3): `data-pick` on three hit strips
  over the project rows (keys 1–3 = `shared platform` · `reviewer agent` ·
  `gateway autoscaling`), from step 1. Verified with forced copies
  (`deck/out/draft-08f-r3/A/hov/`) and in the code only; **a live mouse was
  never tried**. In rehearsal: press 1–3 and point at each row; check that
  nothing shows before step 1 or while the drawer is open, that the ring
  moves to the row across both halves, that Lead time's tag lights only for
  `gateway autoscaling`, and that a pinned project is released by the same
  key.
- [ ] **08f's navigation and transitions, to rehearse** (r2 mechanism, kept
  in r3): back, jump, rapid advance and replay around the drawer (step 2)
  were checked in r2 through key-dispatch DOM dumps, the audit line and the
  code, not interactively, and `deck/status.md` records no new check for r3;
  the CSS transitions (chip stroke, the people half's dimming) are not
  frozen by `render.mjs --mid`; reduced motion was not rendered separately.
- [ ] **08f's consumers ring removed at advance 3** (r3; a reversible
  choice, to confirm with the user, who asked that panel not to change): the
  panel counts all projects per quarter, so a ring beside one project's row
  implied a relation the dataset does not hold. Nothing inside the panel
  changed; restoring the attribute `data-lit-at="3"` on the panel together with the rule
  `.p08f .p3.lit { outline: 2px solid var(--white); outline-offset: 2px; }` brings it
  back (two lines). **Needs the user's confirmation.**
- [ ] **08f: the maintainers' gloss is spoken only** (r3): «maintainers of
  each company's own configuration» is said at advance 1 and written in the
  `warn`; on screen the facet reads `Maintainers` with no gloss, so the
  speaker must say that they are each company's configuration keepers (slide
  14's sense), not maintainers of the shared project.
- [ ] **08f's dataset assumptions, to keep saying** (r3): everything is
  illustrative and nothing is provisioned (no Grafana, no aggregation job,
  no reporting database); that the holding platform team built the reviewer
  agent is this dataset's assumption (the deck only says company A enabled
  it from the marketplace); per-project activity (T4b), the ten incidents
  and the MTTR values (T7) are r3's assumptions, and attributing an incident
  to a project is a human judgement; Lead time and MTTR are not DORA's
  measures (DORA is named in the notes only: ⚠ verify its wording before
  naming it aloud).
- [ ] **08f → the future 18** (`prompts/18-slide-prompt.md`, adoption roadmap,
  not built): the latent bridge «We do not need every company on the platform
  to start learning. We need one capability, two teams, and one complete
  contribution-and-reuse cycle.» is no longer in 08f's notes (r2); it is
  available if 18 is ever built.
- [ ] **Tool notes (08f, 4 Nov night; not fixed)**: `render.mjs --mid` does not
  freeze CSS animations (paused copies were used to review the crate);
  `render.mjs --figure` keeps `data-lit-at` and the validator stops at «falta
  data-step» (the artist validated a copy without it).
- [x] **07's `warn`** bridge note: fixed 1 Nov 2026 with the rewrite (it now
  says 08 opens with *Here is that layer*).
- [ ] **08 rewritten 1 Nov 2026 without a reviewer round**: launch one if a
  formal rubric is wanted.
- [x] **Desired-state glyph and applications tile on 08** (1 Nov 2026): the
  glyph is now a git fork drawn after `assets/branches-logo.jpeg`; the
  applications tile shows Helm and Crossplane.
- [x] **Coding-agents image on 08**: the user supplied
  `assets/coding-agents-logo.jpeg` on 1 Nov 2026; its icon is cropped to
  `assets/coding-agents-logo-crop.png` and replaces the drawn robot.
- [ ] **07 rewritten 1 Nov 2026 without a reviewer round**: launch one if a
  formal rubric is wanted. The idea «again per company» now appears on 04, 07
  and 09; if rehearsal finds it repetitive, trim 09's drift tiles, not 07.
- [ ] **09's opening** *When we say platform we mean a bundle* is already
  announced by 08c's last sentence («First, what exactly goes into a platform,
  and why every company builds its own»); 09 may open without «When we say
  platform». Not edited.
- [x] **08c optional polish** (kmcp room role *tool servers*): superseded 2 Nov
  2026 by the rebuild; the kmcp room now reads *runs the MCP servers* with its
  two pins; the 29 Oct version is in `deck/removed/`.
- [ ] **08c ↔ 18 wording** (still open after v3, 2 Nov afternoon): 08c now
  *draws* the marketplace and its spoken text resolves it («A marketplace
  which, in InnerSource terms, is a shelf in the registry you already have»),
  while 18's spoken text says «not a store, a shelf in the registry you already
  have» and shows the same items as cards. Compatible; if it jars in rehearsal,
  18 may open «the marketplace you saw in Part 3» (or «From the same registry,
  pinned as 08c showed»). 18 not edited.
- [ ] **08c's optional step-4 clip**: `prompts/08c-agentic-market-video.md`
  (15 s, silent, the market at dusk as the slide's last beat, as 08a's clip)
  awaits the user's decision; if approved, generate `assets/agentic-market.mp4`
  + `assets/agentic-market-last.png`, wire them as step 4 of
  `deck/slides/08c-agentic-control-plane.html` (`fade` + `data-play-at`) and
  set `data-time` 1:35. Not generated, not wired.
- [ ] **08c's hover layer live in Chrome**: validated only on forced copies
  (`deck/out/draft-08c/hov/`); in rehearsal, point at each stall and press
  1–3 (click pins, the same key releases), check the ≈ 1.5 s cascade reaches
  the room's *in sync · vX.Y* at every step and that the release is instant.
- [ ] **Long `data-title`s** on 08a / 08a1 / 08b / 08c (105–200 characters; 08c's
  grew to 272 with the morning's v2 and came back to 196 with v3) show in the
  presenter-notes header; shorten if the counter truncates them.
- [ ] Build status of the agentic write path (17): say "the design" unless it is
  green; check the `enterpriseclaw` skill before November.
- [ ] One real, anonymised holding example for 04 or 09, agreed with Oscar; the
  versions and incidents shown are illustrative (said on screen on 09).
- [ ] Rehearsal: 07's spoken draft (1 Nov) is ≈ 165 words ≈ 1:05 against 1:00
  (ceiling 1:15): trim "to process what users do" and "the developer portal"
  first; its red verdict chips enter 1.2–1.3 s into steps 1 and 2 (fine
  live); 13's step timings vary ±150 ms between renders (fine live).
- [ ] **Slide 20 ↔ 04**: slide 20 must adopt the same five names and the new
  order of 04 (28 Oct: 0 DevOps & DORA · 1 InnerSource · 2 GitOps & releases ·
  3 Platform Engineering · 4 Agentic Platforms) so that its stage 1 becomes
  "the step this talk is about"; not done yet.
- [ ] **Clip on 05**: regenerate `assets/IaC-building.mp4` from
  `prompts/05-module-building-video.md` (same file name; the final frame is
  missing the Identity floor and shows an illegible word next to DNS),
  re-extract `assets/IaC-building-last.png`, and drop the `object-view-box`
  crop on 05 if it is no longer needed.
- [ ] **Logos on 04**: real brand logos on towers of different heights read as a
  maturity ranking (Credicorp highest, Yape lowest): confirm with Oscar before
  rehearsal, or equalise the heights.
- [x] Two-speaker variants of the title and closing layouts (in the shell).
