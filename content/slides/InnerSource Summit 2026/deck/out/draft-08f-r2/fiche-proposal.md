# 08f · shared-value — r2 proposal, revision 2 (5 Nov 2026) · PROPOSAL ONLY, nothing canonical

Audience-visible slide **15** (`deck/slides/08f-shared-value.html`; 14 = `08e-decision-rights`, 16 = `09-platform-concept`; 30 slides).
Contract: `prompts/15-slide.md`, as amended by the user's three redefinitions of 5 Nov (below). Still binding from `prompts/17-slide-prompt.md`: l. 46–64.
Nothing in `deck/roadmap.md`, `slides.md`, `deck/status.md`, fragments, figures, shell or tools was edited.
Coordinates are **figure coordinates** (origin = top-left of `.body`; slide x = +48, slide y = +186). 1 unit = 1 px at native 1280 × 720.

## What changed in this revision

The user redefined panels 1–3 (verbatim): *"Question 1 should show data regarding about which companies are using an artifact/platform and which specific teams, from companies A, B and C are using them. Question 2 should explain which people are working together on the same artifacts. How many maintainers, trusted committers and contributors? And from which companies? It should look like a bar-graph segregated by tags of different colors. (You may add a hover effect to understand better its meaning). Question 3 should be about issues that people who consume the products are raising. Their participation and whether their opinion has been taken into account."*

- **Panel 1** is now an adoption matrix: three shared artifacts × companies A, B, C, each cell naming the teams that use it. Headline `4 teams`. The count of improvements, the stacked columns and the median time to adoption are gone from the panel.
- **Panel 2** is now three bars of people (maintainers, Trusted Committers, contributors), one unit block per person, coloured and lettered by company. Headline `19 people`. The contributing-teams ratio and the returning-teams line are gone. It has the slide's only hover layer.
- **Panel 3** is now consumer issues by outcome (decided · replied · no human reply), one bar per quarter. Headline `6 of 18`. The median time to first response is gone.
- **Panel 4** keeps its numbers (17 days against 26; guardrail day 20 of 30).
- **Grid** re-budgeted: top row = lagging outcomes (panel 1 wide, panel 4), bottom row = leading signals (panel 2, panel 3) and the response slot at their right.
- The separate state-3 line about review distribution is **dropped**: panel 2's Trusted Committer bar now carries that evidence.
- **Dataset** rewritten and smaller: one contributed capability (`gateway autoscaling`), one release (`v1.5.0`), ten teams, people by role, issues by outcome.
- Coordinator's amendments applied: type floor (17 for values, counts, team labels and baselines; ≥ 15 for ticks and secondary chips; 13 only for window tags), drawer on `data-step="2"` + `data-dim-at="3"`, scope bar as `label | value` chips with a clock on the period.
- **Palette check run: the company pastels FAIL** as a categorical palette on `--night` (§3.5). Identity is carried by a letter on every block and chip; colour is redundant.
- Script rewritten to the new panels: 251 words + the same 14-word bridge.

---

## 1. Fiche

## 08f · shared-value
- estado: **rehacer** (same position, file and class `p08f`; the delivery-route scene is replaced).
- título (h2): `Part 4 · The platform as a framework` + **Is our InnerSource strategy <em>working?</em>** (36 characters, one line). No `.sub`, no `.callout` under the figure.
- data-title: Is our InnerSource strategy working? A proposed Grafana strategy review with illustrative data: which teams use what is shared, who works on it, whether consumers are heard, whether delivery improves; the evidence records behind one cell; and the management response · tiempo: **1:40** (`data-time="1:40"`; script 251 words + 14-word bridge ≈ 1:45 at 150 wpm) · voz: **Juan David ⚠** (kept; still unconfirmed) · lienzo: **`content light`** with a dark dashboard surface · fuente: `prompts/15-slide.md` §2–§8 + the user's redefinition of panels 1–3 (5 Nov) · `prompts/17-slide-prompt.md` l. 46–64 · `abstract.md` ¶3 · §08a (companies A, B, C; governance package) · §08c (`reviewer-agent v0.3`, the marketplace) · §08d (B's `+ gateway autoscaling` → PR → `merged` · `v1.5.0`; A enables the reviewer agent; "A and B stay on 1.4.0 until they bump") · §08e (seats and switchboard) · §09 (opening line).
- idea: **Measure shared value, then act on the bottleneck.** The people at slide 14's table read who uses what they share, who works on it, whether consumers are heard and whether delivery improves; each cell is assembled from linked evidence records; and when reuse grows while the people who decide do not, the review ends in a management response.
- contenido (literal copy in §2; definitions in §3; every figure from §4; all illustrative):
  · dashboard title `InnerSource strategy review` · persistent label `Proposed dashboard · Illustrative data` · scope chips `◷ Q1–Q3 2026 · quarterly` · `Baseline | Q1 2026` · `Companies | A · B · C` · `Artifacts | shared platform + optional capabilities`
  · **P1 Is shared work being reused?** `4 teams` reuse work contributed by another company · matrix of `shared platform`, `reviewer agent`, `gateway autoscaling` × A, B, C with team chips
  · **P4 Is reuse improving delivery?** `17 days` request → usable against the 26-day Q1 baseline · guardrail open (day 20 of 30)
  · **P2 Who works on the shared artifacts?** `19 people` in Q3 · maintainers 6 · Trusted Committers 6 · contributors 7, by company
  · **P3 Are consumers being heard?** `6 of 18` issues got a decision · 3 replied · 9 no human reply · raised by 8 of 10 consumer teams
  · collection strip, verbatim: `Git-host events + release/configuration records + operational evidence → scheduled aggregation → reporting database → Grafana`, labelled `Proposed implementation: nothing is provisioned`
  · evidence drawer on `gateway autoscaling` × company A (state 2 only), §5
  · management response (state 3), verbatim: **Broaden Trusted Committer review coverage before accelerating onboarding.** with *Measure shared value, then act on the bottleneck.*
- concepto visual: **figure, model = a Grafana-style dashboard over the pipeline that feeds it**. Dark surface, title row, scope bar, two labelled rows: `LAGGING` (who uses what, as a matrix; delivery, as two bars) and `LEADING` (who works on it, as unit-block bars; consumer issues, as outcome bars) with the response slot at the end of the leading row. Under the dashboard, on the light slide, the two-line collection strip ending in `Grafana`. The drill-down drawer opens from one matrix cell over the leading row, its four cards directly above the strip's source chips. *Why this form*: the user asked to see the entities (teams, people, issues), so each panel draws the things themselves, countable and lettered; the decision sits at the end of the row whose two panels justify it.
  Pieces in narrative order: chrome · P1 matrix · P4 bars · P2 people bars · P3 issue bars · strip · drawer (cards 1–4, ties) · P3 and P2 focus + response.
- pasos (3 advances; score in §6): **0** chrome, scope, label, four questions with what each measures, empty response slot, strip · **1** the four panels' data as one state · **2** the evidence drawer opens from the `gateway autoscaling` × A cell, tied to the strip · **3** the drawer is gone, the full dashboard is back, the no-reply issues and the Trusted Committer bar are in focus, the response fills its slot.
- notas: §7.
- vecinas: **08e** One table, three companies, who decides what (slide 14; only its closing spoken line changes, §7.2) · **09** A platform is a bundle, rebuilt per company (slide 16; untouched).
- criterio de éxito: in ten seconds the audience reads "a Grafana strategy dashboard, illustrative data: teams per company in a matrix, people per role in coloured blocks, issues with a red end"; by the end it can say where a cell comes from (four linked records, only the fourth counts) and why the response is about Trusted Committers. Checks: every on-screen value recomputes from §4; identity never depends on colour; no green badge, one red series, one yellow element; values, counts, team labels and baselines at 17 px, nothing below 13; the drawer exists only in state 2 after any navigation path; `?print=1` shows panels, strip, label and decision; AUDIT OK with max-bottom ≤ 654; reviewer ≥ 4/5 on the five criteria.

---

## 2. Composition

### 2.1 Canvas
`content light` with the dashboard as a dark object: both neighbours are light; a `--night` surface inside a light slide has precedent (08, 08d); and the collection strip can sit outside the dashboard, which is the honest picture (the pipeline ends in Grafana, it is not Grafana).

### 2.2 Pixel budget (`.fig` = 1184 × 462 of the body's 1184 × 464)

| Zone | x | y | w | h | Content, type |
|---|---|---|---|---|---|
| Dashboard surface | 0 | 0 | 1184 | 398 | `--night`, radius 12, inner margin 12 |
| Title row | 0 | 0 | 1184 | 36 | band `--teal-900`; Grafana mark 24 at (12, 6); title 20 / 800 |
| · **persistent label** | 760 | 5 | 412 | 26 | 17 / 800 `--white`, 1.5 px outline `--teal-100`; all states and print |
| Scope bar | 12 | 36 | 1160 | 28 | four `label | value` chips (label 15 `--teal-200`, value 17 `--white`), clock glyph on the period, no carets |
| Row labels (gutter) | 12 | 68 · 234 | 20 | 160 · 158 | `LAGGING` · `LEADING`, 15 / 800 caps, rotated |
| **P1 · who uses what** | 36 | 68 | 796 | 160 | matrix |
| **P4 · delivery** | 840 | 68 | 332 | 160 | two bars |
| **P2 · who works on it** | 36 | 234 | 426 | 158 | three unit-block bars; hover |
| **P3 · consumers heard** | 470 | 234 | 362 | 158 | three outcome bars |
| **R · response slot** | 840 | 234 | 332 | 158 | dashed placeholder in states 0–2; yellow card in state 3 |
| · pointer of the response | 832 | 352 | 8 | 16 | yellow notch across the gutter into P3's Q3 bar, state 3 |
| **Evidence drawer** (state 2) | 12 | 234 | 1160 | 158 | covers the leading row; title bar 28 + four cards |
| · tab into P1 | 370 | 225 | 16 | 9 | rises into the `gateway autoscaling` × A cell (the matrix's last row) |
| · cards 1–4 | 22 · 313 · 604 · 895 | 266 | 267 | 120 | gutters 24 px with one `→` each |
| Collection strip (light canvas) | 0 | 402 | 1184 | 60 | unchanged from revision 1: source chips at x 60 · 427 · 910 (line 1), bus, `scheduled aggregation` → `reporting database` → `Grafana` at x 480 · 730 · 951 (line 2), label at x 22, return line into the dashboard at x 1164 |
| · ties (state 2) | 155 · 446 · 737 · 1028 | 386 → 402 | — | 16 | card → source chip, no arrowheads |

Strip bottom in slide coordinates: 648 (audit floor 654). Rows: 36 + 28 + 4 + 160 + 6 + 158 + 6 = 398.

**Panel anatomy.** Title bar 26 (`--teal-800`, question 17 / 800 `--white`); interior on `--night` with a 1 px `--teal-700` border. Every panel opens with a **hero line** (28 px): the number at 28 / 800, its words at 17, the references right-aligned at 17.
- **P1** (interior 768 × 134): hero line · matrix header 22 · three rows of 27. Columns: artifact 240 · A 176 · B 176 · C 176. Chips 34 × 22 with a 17 / 800 team code.
- **P4** (304 × 134): hero line 30 · reference line 21 · two bars at 22 · guardrail line 21.
- **P2** (398 × 132): hero line · three rows of 26 (label column 172, blocks 21 × 21 at 23 px pitch, 6 px between companies, total at the row end) · legend line 20.
- **P3** (334 × 132): hero line · caption 20 · three bars at 21 (12.5 px per issue, count inside each segment) · legend line 19.
- **R** (304 × 132): response 20 / 800 in three lines, takeaway 17 italic in two.

**Type floor (as amended).** 28 hero numbers · 20 dashboard title, response · 17 questions, hero words, references and baselines, team codes, block letters, row totals, segment counts, bar values, artifact names, role labels, card titles, card id lines, verdicts, strip chips, scope values · 15 scope labels, row labels, quarter ticks, producer tags, `own`, legends, card detail line, hover second line, strip label · 13 only the window tags (`since Q3`, `Q1`, `Q3`).

### 2.3 Wireframes (literal copy; `░` = not yet revealed)

**State 0 — establish the review**
```
 PART 4 · THE PLATFORM AS A FRAMEWORK
 Is our InnerSource strategy working?
 ▬▬
┌────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ (G) InnerSource strategy review                                       [ Proposed dashboard · Illustrative data ]   │
│ [◷ Q1–Q3 2026 · quarterly] [Baseline | Q1 2026] [Companies | A · B · C] [Artifacts | shared platform + optional capabilities] │
│ L ┌ Is shared work being reused? ──────────────────────────────────────────────┐ ┌ Is reuse improving delivery? ──┐ │
│ A │ ░░░░░░░ reuse work contributed by another company                          │ │ ░░░░░░░ request → usable       │ │
│ G │                          [A] company A     [B] company B     [C] company C │ │ ░░░░░░░░░░░░░░░░░░░░░░░        │ │
│ G │ shared platform      by [H]  ░░░░░░░░░░░░   ░░░░░░░░░░░░      ░░░░░░░░░░░░ │ │ ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  │ │
│ I │ reviewer agent       by [H]  ░░░░░░░░░░░░   ░░░░░░░░░░░░      ░░░░░░░░░░░░ │ │ ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  │ │
│ N │ gateway autoscaling  by [B]  ░░░░░░░░░░░░   ░░░░░░░░░░░░      ░░░░░░░░░░░░ │ │ ░░░░░░░░░░░░░░░░░░░░░░░░░      │ │
│ G └────────────────────────────────────────────────────────────────────────────┘ └────────────────────────────────┘ │
│ L ┌ Who works on the shared artifacts? ──────┐ ┌ Are consumers being heard? ───────┐ ┌ Management response ─ ─ ─ ─ ─┐ │
│ E │ ░░░░░ people in Q3                       │ │ ░░░░░░░ issues got a decision     │ ╎                              ╎ │
│ A │ maintainers         ░░░░░░░░░░░░░░░░░░░  │ │ ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  │ ╎ to be decided in this review ╎ │
│ D │ Trusted Committers  ░░░░░░░░░░░░░░░░░░░  │ │ Q1 ░░░░░░░░░░░░░░                 │ ╎                              ╎ │
│ I │ contributors        ░░░░░░░░░░░░░░░░░░░  │ │ Q2 ░░░░░░░░░░░░░░░░░░░            │ ╎                              ╎ │
│ N │ [H] holding platform team  ┃ Q1 baseline │ │ Q3 ░░░░░░░░░░░░░░░░░░░░░░░░       │ ╎                              ╎ │
│ G │                                          │ │ ■ decided  ▢ replied  ■ no human reply│ ╎                           ╎ │
│   └──────────────────────────────────────────┘ └───────────────────────────────────┘ └ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─┘ │
└────────────────────────────────────────────────────────────────────────────────────────────────────────────────┬───┘
      [ Git-host events ]    +     [ release/configuration records ]     +        [ operational evidence ]       │
            └───────────────────────────────────┬───────────────────────────────────────┘                       │
 Proposed implementation: nothing is provisioned ▼ [ scheduled aggregation ] → [ reporting database ] → [ (G) Grafana ]─┘
```

**State 1 — read the evidence** (strip unchanged, omitted)
```
│ L ┌ Is shared work being reused? ──────────────────────────────────────────────┐ ┌ Is reuse improving delivery? ──┐ │
│ A │ 4 teams reuse work contributed by another company  ▲ Q2: 2 · Q1 baseline: 0│ │ 17 days request → usable       │ │
│ G │                          [A] company A     [B] company B     [C] company C │ │ ▼ 9 days vs Q1 baseline        │ │
│ G │ shared platform      by [H]  [A1][A2][A3][A4]  [B1][B2][B3]   [C1][C2][C3]  │ │ built alone · Q1 ████████ 26 d │ │
│ I │ reviewer agent       by [H]  [A3][A4] since Q1 ┆evidence pending┆ off       │ │ reused · Q3      █████ 17 d    │ │
│ N │ gateway autoscaling  by [B]  [A1][A2] since Q3 (B1)(B2) own  [C1][C2] since Q2│ │ ◌ guardrail: day 20 of 30    │ │
│ G └────────────────────────────────────────────────────────────────────────────┘ └────────────────────────────────┘ │
│ L ┌ Who works on the shared artifacts? ──────┐ ┌ Are consumers being heard? ───────┐ ┌ Management response ─ ─ ─ ─ ─┐ │
│ E │ 19 people in Q3 · Q1 baseline: 14        │ │ 6 of 18 issues got a decision     │ ╎                              ╎ │
│ A │ maintainers        [A][A] [B][B] [C]┃[C] 6│ │ raised by 8 of 10 consumer teams  │ ╎ to be decided in this review ╎ │
│ D │ Trusted Committers [A] [C] [H][H][H]┃[H] 6│ │ Q1 [ 6    | 2 | 2 ]            10 │ ╎                              ╎ │
│ I │ contributors       [A][A] [B][B]┃[B] [C][C] 7│ │ Q2 [ 7     | 3  | 4   ]       14 │ ╎                              ╎ │
│ N │ [H] holding platform team  ┃ Q1 baseline │ │ Q3 [ 6    | 3  | 9  (red)   ]  18 │ ╎                              ╎ │
│ G │                                          │ │ ■ decided  ▢ replied  ■ no human reply│ ╎                           ╎ │
│   └──────────────────────────────────────────┘ └───────────────────────────────────┘ └ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─┘ │
```
Chip states in P1, each readable without colour: `[A1]` filled chip = confirmed in use · `(B1)` outlined chip followed by the word `own` = the producer's own use, visible and not counted · `┆evidence pending┆` dashed box with words = enabled, no operational evidence yet (no team can be named without it) · the word `off` = eligible, not enabled.

**State 2 — inspect the measurement** (the A cell of the last matrix row ringed; P4 at .42; the leading row covered by the drawer; the three source chips lit)
```
│ G │ gateway autoscaling  by [B] ╔[A1][A2] since Q3╗ (B1)(B2) own  [C1][C2] since Q2│ │ (dimmed .42)                 │ │
│ G └─────────────────────────────╚════════╤════════╝───────────────────────────────┘ └────────────────────────────────┘ │
│ ┌────────────────────────────────────────┴ Inspect: gateway autoscaling · company A   4 evidence records, illustrative │
│ │                                           off at the table (Q2) → on in Q3 · 184 days after the release            │ │
│ │ ┌ 1 · Contribution     [Q1] ┐   ┌ 2 · Release          [Q1] ┐   ┌ 3 · Configuration    [Q3] ┐   ┌ 4 · Confirmed use    [Q3] ┐ │
│ │ │ PR #212 · merged 24 Feb   │ → │ v1.5.0 · released 10 Mar  │ → │ company A · merged 3 Sep  │ → │ A1, A2 · since 10 Sep     │ │
│ │ │ team B1 → holding/platform│   │ includes PR #212 · optional│  │ ref v1.5.0 · on · synced  │   │ autoscaler active, 20 days│ │
│ │ │ ○ not adoption yet        │   │ ○ not adoption yet        │   │ ○ pinned, not yet in use  │   │ ✓ counts as reuse         │ │
│ │ └────────────┬──────────────┘   └────────────┬──────────────┘   └────────────┬──────────────┘   └────────────┬────────────┘ │
└────────────────┼───────────────────────────────┼─────────────────────────────────┼──────────────────────────────┼────────┬───┘
      [ Git-host events ]    +     [ release/configuration records ]     +        [ operational evidence ]       │  (all three lit)
```
(Drawer title bar is one 28 px line: title left, subtitle after it, the `off at the table…` note right-aligned.)

**State 3 — make the decision** (drawer gone; P3 and P2's Trusted Committer row ringed; a 15 px evidence crumb in P1's title bar; the response in yellow)
```
│ L ┌ Is shared work being reused? ───── ✓ gateway autoscaling: B → v1.5.0 → A1, A2 in use ┐ ┌ Is reuse improving … ┐ │
│   │ … as state 1 …                                                                      │ │ … as state 1 …       │ │
│ L ┌ Who works on the shared artifacts? ──────┐ ╔ Are consumers being heard? ═══════╗ ┏ Management response ━━━━━━━━━━┓ │
│ E │ 19 people in Q3 · Q1 baseline: 14        │ ║ 6 of 18 issues got a decision     ║ ┃ Broaden Trusted Committer     ┃ │
│ A │ maintainers        [A][A] [B][B] [C]┃[C] 6│ ║ raised by 8 of 10 consumer teams  ║ ┃ review coverage before        ┃ │
│ D │╔Trusted Committers [A] [C] [H][H][H]┃[H] 6╗│ ║ Q1 [ 6    | 2 | 2 ]            10 ║ ┃ accelerating onboarding.      ┃ │
│ I │ contributors       [A][A] [B][B]┃[B] [C][C] 7│ ║ Q2 [ 7     | 3  | 4   ]       14 ║ ┃ Measure shared value,         ┃ │
│ N │ [H] holding platform team  ┃ Q1 baseline │ ║ Q3 [ 6    | 3  | 9  (red)   ]  18 ◄┫ then act on the bottleneck.   ┃ │
│ G │                                          │ ║ ■ decided  ▢ replied  ■ no human reply║ ┃                            ┃ │
│   └──────────────────────────────────────────┘ ╚═══════════════════════════════════╝ ┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛ │
```
Response card: fill `--yellow`, ink `--teal-900`; `Management response` 17 / 800; the response 20 / 800; the takeaway 17 italic.

### 2.4 What was cut to keep the type
1. `.sub` and `.callout` (the takeaway is in the response card).
2. From P1: any denominator on the headline (no "of 10": optional work is not owed by every team), a diagnostic line (time to adoption lives in the drawer: `184 days after the release`, and in the `since Qn` tags), and a fourth matrix row.
3. From P2: a diagnostic line (the Trusted Committer bar *is* the diagnostic), per-row baselines in words (a tick on each bar instead), company names in the legend (P1's header already defines A, B, C; only `H` is new).
4. From P3: the split of issues by company (notes), the age of the no-reply issues (notes), the kinds of decision (shipped, scheduled, declined with a reason: notes).
5. From P4: the caption `same capability` (notes; the bar labels say built alone and reused).
6. Leading and lagging as horizontal Grafana row headers (40 px): they are rotated 15 px row labels.

---

## 3. Panel definitions

Common: **window** = calendar quarter; **period** Q1–Q3 2026, as of 30 Sep 2026; **baseline** = Q1 2026, the first measured window (a reference, not a target). Units are teams, people or issues; no person is named and no per-person figure exists anywhere.

### 3.1 P1 — Is shared work being reused? (lagging)
- **What it shows**: which companies use each shared artifact, and which teams in each. Rows: `shared platform` (built by the holding platform team; 08d's blueprint), `reviewer agent` (08c's `reviewer-agent`, the row on 08e's switchboard), `gateway autoscaling` (contributed by company B on 08d; the row on 08e's switchboard).
- **Headline**: teams that use a capability contributed by a company other than their own = the filled chips of the `gateway autoscaling` row outside company B = `4 teams` (A1, A2, C1, C2). Unit: teams. As of quarter end. References: Q2 `2`, Q1 baseline `0`. No denominator: an optional capability is not expected of every team.
- **A team "uses" an artifact** when operational evidence shows its workloads exercising it in the window; the company's pin and switch alone do not name a team. Rows 1–2 are *distribution* (the holding team builds, companies consume); row 3 is *reciprocal collaboration* (one company builds, others use). Only row 3 feeds the headline.
- **Cell states**: confirmed in use · producer's own use (shown, not counted) · enabled without operational evidence = `evidence pending` (not counted, not zero) · `off` (eligible, not enabled). A team or company for which a capability is not relevant is *not eligible* and gets no chip (teams with nothing behind an ingress gateway are simply absent from the last row); mandatory controls such as 08e's `encryption in transit` have no switch and are not a row.
- **Diagnostic**: none on the panel; time to adoption appears per cell as `since Qn` and in the drawer in days.
- **Form**: a 3 × 3 matrix of team chips. *Why*: the question is "who uses what", two categorical dimensions with named members; a matrix shows the members themselves, and the headline is countable on it.

### 3.2 P4 — Is reuse improving delivery? (lagging)
Unchanged. `usable in production − request accepted`, in days, for the same capability at the same scope (`gateway autoscaling` on one production ingress gateway): 17 days reusing the shared release in Q3 against the stated baseline of 26 days built alone in Q1. Guardrail in the interpretation: no rollback or incident attributed to the capability in the 30 days after usable; on 30 Sep it is day 20 of 30, so it reads **open**, drawn hollow. One comparable pair: an observation, never a causal claim, no hours or money. Form: two bars from a common zero (3.5 px per day).

### 3.3 P2 — Who works on the shared artifacts? (leading)
- **What it shows**: people active on the shared artifacts in the window, by role and by company. A person is counted once per window, in the highest role exercised: **Trusted Committer** (reviewed or merged on a path they own) > **maintainer** (changed their own company's overlay of the shared platform; slide 14's sense of the word) > **contributor** (opened a pull request on a shared artifact). Active means a recorded event in the window; repository membership counts for nothing.
- **Headline**: `19 people` in Q3; baseline `14` (Q1).
- **Chosen axis: one bar per role, segmented by company.** *Why*: the management response acts on one role; with a bar per role the Trusted Committer bar can be read on its own from the back of the room (six blocks, four of them `H`, no `B`) right under and above bars that show where the maintainers and contributors are. One bar per artifact would scatter the same six people over three bars and hide that.
- **Form**: unit blocks, one per person, on a common count axis; each block carries its company letter; blocks are grouped A · B · C · H in that fixed order; the row total at the end; a white tick marks the Q1 count. *Why blocks and not segments*: a one-person segment cannot hold a letter and a count at 17 px, a block can hold the letter and the count is the number of blocks.
- **Diagnostic**: none in words; the Trusted Committer row is it.
- **Exclusions**: names, per-person counts, rankings, quotas. In a real deployment a cell of one person identifies that person: aggregate or suppress small cells (notes).

### 3.4 P3 — Are consumers being heard? (leading)
- **What it shows**: issues raised on the shared artifacts by people in consumer teams, per quarter raised, by status at quarter end.
- **Statuses**: **decided** = a recorded human decision: accepted and shipped, accepted and scheduled, or declined with a stated reason (declined with a reason is heard) · **replied** = a human answered, no decision recorded (answered is not agreed) · **no human reply** = nothing but bot acknowledgements or nothing at all.
- **Headline**: issues with a recorded decision / issues raised = `6 of 18` in Q3. Baseline: the Q1 bar, `6` of `10`.
- **Participation** (caption): `raised by 8 of 10 consumer teams`.
- **Diagnostic**: the no-human-reply segment, `2 · 4 · 9`: the scenario.
- **Form**: three horizontal stacked bars from a common zero, one per quarter, 12.5 px per issue, the count printed in every segment, the total at the bar end. *Why*: three ordered statuses of one whole, compared over three periods on one axis; the red end grows where the eye lands. Unanswered work is inside the bar, never hidden behind completed work.

### 3.5 Colour roles and the palette check (decided 5 Nov 2026)
| Role | Token | Where | Never colour alone because |
|---|---|---|---|
| company A | `--p1-sky-deep` | P1 header tag and team chips, P2 blocks | letter `A` / code `A1` on every mark |
| company B | `--p1-rose-deep` | idem, and the `by [B]` producer tag | letter `B` |
| company C | `--p1-lilac-deep` | idem | letter `C` |
| holding platform team | no fill: outline `--teal-100`, letter `--white` | P2 blocks, `by [H]` producer tags, legend | letter `H` |
| decided | `--teal-100` fill | P3 | count + legend word |
| replied | `--teal-400` outline, no fill | P3 | count + legend word |
| no human reply | `--bad` | P3 only | count + legend word |
| baseline / context | `--teal-400` | P4 baseline bar | bar label |
| measured | `--teal-100` | P4 reused bar | bar label |
| confirmed | `--ok` | the tick of drawer card 4 and of P1's crumb | the word |
| the decision | `--yellow` | the response card only | — |

Company colours are slide 14's three hues (A sky, B rose, C lilac) in a deeper step made for the dark surface: `--p1-sky-deep`, `--p1-rose-deep`, `--p1-lilac-deep` (added to `deck/shell.html` and to brief §2 by the manager, with the user's OK). The holding platform team is a neutral outlined block or tag with the letter `H`; `--p1-cream` and the light pastels are not used on this slide. Outcome and status never reuse a company colour. Text on a company fill is `--night`; on the yellow card `--teal-900`; elsewhere `--white`, `--teal-100`, `--teal-200`. The letter stays on every mark.

**Validator** (`validate_palette.js "#419BD4,#C9729A,#9464EE" --mode dark --surface "#0C1210" --pairs all`, re-run by the planner on 5 Nov): **all checks pass, exit 0**. Lightness band and chroma floor pass; CVD separation worst pair lilac↔sky ΔE 8.6 (deutan); normal-vision floor worst pair lilac↔rose ΔE 17.0; contrast against the surface ≥ 3:1 for all three. Manager's additional checks: `--night` ink ≥ 4.5:1 on each fill; company B is ΔE 15.3 from the status red.

History: revision 2 tested slide 14's light pastels plus cream (`#9CC7E6, #ECB9C4, #BFA7DB, #F2E6CF`) on the same surface and they failed four of five checks (lightness band, chroma floor, CVD separation ΔE 4.1–4.7, normal-vision floor ΔE 8.8–9.7); that is why the deeper tokens exist.

---

## 4. Synthetic dataset (illustrative; every on-screen value derives from it)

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

### Derivation table

| Where | On screen | From |
|---|---|---|
| scope | `Q1–Q3 2026 · quarterly` · `Baseline Q1 2026` · `A · B · C` | T0 |
| P1 hero | `4 teams` | T3: A1, A2, C1, C2 (autoscaling outside B, confirmed) |
| P1 refs | `▲ Q2: 2 · Q1 baseline: 0` | T3: C1, C2 at 30 Jun; none at 31 Mar |
| P1 row 1 | `[A1][A2][A3][A4]` · `[B1][B2][B3]` · `[C1][C2][C3]` | T1, T3 platform rows |
| P1 row 2 | `[A3][A4] since Q1` · `evidence pending` · `off` | T3 reviewer agent rows |
| P1 row 3 | `[A1][A2] since Q3` · `(B1)(B2) own` · `[C1][C2] since Q2` | T3 autoscaling rows |
| P1 producer tags | `by [H]` · `by [H]` · `by [B]` | T2 |
| P1 crumb (state 3) | `✓ gateway autoscaling: B → v1.5.0 → A1, A2 in use` | T2, T3 autoscaling × A |
| P4 hero | `17 days` | T6 A: 24 Aug → 10 Sep |
| P4 ref | `▼ 9 days vs Q1 baseline` | 26 − 17; T6 B: 14 Jan → 9 Feb = 26 |
| P4 bars | `26 d` (91 px) · `17 d` (59.5 px) | T6; 3.5 px per day |
| P4 guardrail | `day 20 of 30` | 10 Sep → 30 Sep = 20 |
| P2 hero | `19 people in Q3 · Q1 baseline: 14` | T4 totals |
| P2 maintainers | `[A][A] [B][B] [C][C]` `6`, tick at 5 | T4 Q3; Q1 = 5 |
| P2 Trusted Committers | `[A] [C] [H][H][H][H]` `6`, tick at 5 | T4 Q3; Q1 = 5 |
| P2 contributors | `[A][A] [B][B][B] [C][C]` `7`, tick at 4 | T4 Q3; Q1 = 4 |
| P2 hover | `A 2 · B 2 · C 2` / `A 1 · C 1 · H 4 · B none` / `A 2 · B 3 · C 2` | T4 Q3 |
| P3 hero | `6 of 18` | T5 Q3 |
| P3 caption | `raised by 8 of 10 consumer teams` | T5 Q3 |
| P3 bars | Q1 `6 · 2 · 2` total `10` (125 px) · Q2 `7 · 3 · 4` total `14` (175 px) · Q3 `6 · 3 · 9` total `18` (225 px) | T5; 12.5 px per issue; 6 + 2 + 2 = 10, 7 + 3 + 4 = 14, 6 + 3 + 9 = 18 |
| drawer note | `off at the table (Q2) → on in Q3 · 184 days after the release` | T0; T3: 10 Mar → 10 Sep = 184 |
| drawer card 1 | `PR #212 · merged 24 Feb` · `team B1 → holding/platform` · `Q1` | T2 |
| drawer card 2 | `v1.5.0 · released 10 Mar` · `includes PR #212 · optional` · `Q1` | T2 |
| drawer card 3 | `company A · merged 3 Sep` · `ref v1.5.0 · on · synced` · `Q3` | T3 autoscaling × A |
| drawer card 4 | `A1, A2 · since 10 Sep` · `autoscaler active, 20 days` · `Q3` | T3; 10 Sep → 30 Sep = 20 |

Cross-checks: P4's usable date for A = card 4's date; P4's guardrail day = card 4's 20 days; the four filled chips of the matrix's last row outside B = the headline; P2's B column (2 maintainers, 3 contributors, no Trusted Committer) and P3's B issues (6 in Q3) describe the same company; the script's spoken numbers (ten teams, four teams in two companies, seventeen and twenty-six, nineteen, six, four, eighteen, six, nine, two teams) are all in this table.

---

## 5. Evidence drawer

Opens from the `gateway autoscaling` × company A cell (the matrix's last row, so the tab crosses nothing). Title bar (28 px): **`Inspect: gateway autoscaling · company A`** (17 / 800) · `4 evidence records, illustrative` (15, `--teal-200`) · right-aligned `off at the table (Q2) → on in Q3 · 184 days after the release` (15, `--teal-100`).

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

---

## 6. Motion score

Dominant mechanism: **reveal by state**; the drawer is the one overlay. Nothing counts up, nothing loops, no bar grows.

| State | Message | Focus | Presenter action | Movement | Timing | Final state |
|---|---|---|---|---|---|---|
| 0 (entry) | A strategy review: four questions, illustrative data | the dashboard as one object | "We would know from a review like this one" | dashboard `enter` as one piece; panel frames `stagger` 90 ms; strip `fade` at 500 ms | ≈ 1.2 s | chrome, scope, label, row labels, four questions with the words of each hero line, matrix row and column heads, role labels, quarter ticks, legends, dashed response slot, strip; no numbers, chips, blocks or bars |
| 1 (→ 1) | The evidence, read as one state | P1's matrix first | "Who uses it?" | each panel's data group `enter`, 140 ms apart, in the spoken order P1 → P4 → P2 → P3; matrix rows, block rows and bars arrive whole, in row order | ≈ 1.2 s | four panels complete; one red series (P3's no human reply) |
| 2 (→ 2) | One cell is four linked records; only the fourth counts | the drawer | "Where does one cell come from?" | P1's A cell ringed, P4 to .42; drawer `enter` from under the cell; cards `stagger` 120 ms; ties drawn and the three source chips lit at 700 ms | ≈ 1.2 s | title row, scope, P1 with its cell ringed, P4 dimmed, drawer with four cards, strip tied |
| 3 (→ 3) | Mixed signals point at a bottleneck: decide | P3's red segment, P2's Trusted Committer row, then the response | "Mixed signals do not average out" | drawer, ties and chip emphasis gone at once; P4 back to full; rings on P3 and on P2's Trusted Committer row (300 ms); P1's title-bar crumb `fade`; response card `pop` at 700 ms with its pointer | ≈ 1.3 s | complete dashboard, two rings, yellow response with the takeaway, P1's evidence crumb, neutral strip |

**Drawer open / close (coordinator's mechanism, preferred).** The drawer and its cards carry `data-step="2"` (shell entrance, so R replays it) and `data-dim-at="3"`; the slide's rule `.p08f .dw.dim { display: none; }` removes it from step 3 on. `applyState` (shell.html l. 969–974) recomputes `.on` and `.dim` on every navigation, so back from 3 shows it again, a jump to 1 or 3 never does, and nothing queues. The ties in the strip SVG use the same pair with `.p08f svg.dia g.tie.dim { display: none; }`. P1's cell ring and P4's dimming use `data-lit-at="2" data-dim-at="3"` with slide rules for `.lit:not(.dim)` (and a rule restoring P4 from the shell's `.dim { opacity: .42 }`). Fallback for the drawer: `data-lit-at="2" data-dim-at="3"` as in revision 1.
**First checks for the builder**: (1) the three paths in and out of state 2, with `render.mjs --step each`; (2) `?print=1`: the shell forces `[data-step]` visible in print (l. 890), so confirm `display: none` still removes the drawer there; (3) several `@figure` includes in one fragment (`lib.mjs` l. 38 replaces globally; no fragment has done it yet).

**Hover (P2 only; optional, never essential).** `data-pick` on the three role rows, in DOM order: key **1** maintainers, **2** Trusted Committers, **3** contributors; active from step 1; hidden in print. Picking a row dims the other two to .42 and swaps P2's hero line and legend line for two lines about that role:

| Pick | Line 1 (17) | Line 2 (15) |
|---|---|---|
| maintainers | `keep their own company's overlay` | `A 2 · B 2 · C 2 · on: each company's sheet` |
| Trusted Committers | `review and merge on the paths they own` | `A 1 base/** · C 1 policies/** · H 4 · B none` |
| contributors | `open pull requests on shared artifacts` | `A 2 · B 3 · C 2 · platform, gateway autoscaling` |

Everything the hover says is derivable from the bars and the notes. Recommendation: **keep it on P2 only.** On the other panels the hero line the pattern would replace is the primary number, their words already define them, and more pick targets on a dense dashboard mean more accidental triggers.

**Reduced motion**: every state appears whole. **Print**: state 3 without the drawer and without hover lines: panels, strip, label, P1's crumb, response and takeaway.

---

## 7. Notes

### 7.1 Script (Juan David ⚠ · 251 words + bridge 14 = 265 · ≈ 1:45)
> We would know from a review like this one. Success: teams reuse what other companies build, every company works on the shared artifacts, consumers are heard, and delivery gets shorter. Every number here is illustrative: a proposed dashboard, not one we run. *(→ 1: the four panels fill)* Who uses it? All ten teams run the shared platform; four teams in two companies reuse gateway autoscaling, company B's contribution. The same capability took seventeen days against a baseline of twenty-six, with the reliability check still open. Those are outcomes; they lag. These lead. Who works on it? Nineteen people. Contributors are growing; Trusted Committers are six, four in one team, none in company B. Are consumers heard? Eighteen issues raised: six got a decision, nine have no human reply. *(→ 2: the drawer opens from company A's cell, tied to the strip)* Where does one cell come from? Open gateway autoscaling at company A. Company B's pull request. The shared release that carries it. Company A's configuration, pinned to that release with the switch on, a quarter after the table you saw. Operational evidence that two teams run it. A merge is not adoption, a pin is not use: only the fourth record counts. A scheduled job links those records by capability, team and company, version and timestamp into a reporting database. Grafana draws that model; it infers nothing. *(→ 3: the drawer closes; the issues panel and the Trusted Committer bar are ringed; the response lands)* Mixed signals do not average out; they point at a bottleneck. Reuse is growing, the people who decide are not, and consumers are waiting. So: broaden Trusted Committer review coverage before accelerating onboarding. Measure shared value, then act on the bottleneck.

Bridge to 16 (`09-platform-concept`, which opens "When we say platform we mean a bundle"):
> That is how we would know. Now, what exactly is the platform they share?

Trim order: "with the reliability check still open" (it stays on screen) → "These lead." → "Company B's pull request." merged into the next sentence.

### 7.2 The only adjacent edit (slide 14, spoken bridge) — unchanged
- `deck/slides/08e-decision-rights.html`, l. 63, last `<p>` of `aside.notes`: `That is the agreement between people. Now, what exactly is the platform they share?` → **`That is the agreement between people. How would we know it is working?`**
- `slides.md §08e`, l. 2335–2337 ("Bridge to 09, the notes' last paragraph"): same replacement, retitled "Bridge to 08f". The older "How would **you** know…" proposal in `slides.md §08f` l. 2710–2716 is superseded.
- Nothing else on 14; nothing on 16.

### 7.3 Definitions paragraph for the notes
§3 in prose, plus: **what aggregation does**: a scheduled job joins git-host events, release and configuration records and operational evidence on capability identifier, team and company identity, release version and timestamp, and writes one reporting model; Grafana visualises that model and does not infer adoption or shared value. **Distribution and reciprocity**: every team runs the shared platform (distribution); only `gateway autoscaling` was built by one company and is used by others (reciprocal collaboration). **Why the response follows**: contributors went from 4 to 7 and issues from 10 to 18 while Trusted Committers went from 5 to 6, four of them in the holding platform team and none in company B, which has three contributors and raised six issues; issues wait for a Trusted Committer of the path to decide. **Issue detail**: Q3's issues by company A 7 · B 6 · C 5; decisions were 2 shipped, 3 scheduled, 1 declined with a reason; four of the nine without a human reply are older than 30 days. **Verbatim**: A merge is not adoption. A version pin alone is not active use. Synced alone is not value, health or compliance.

### 7.4 `warn` (literal for the fragment)
⚠ Spoken text is the planner's draft (5 Nov 2026, revision 2), voice **Juan David ⚠ proposed, not confirmed**; 251 words + bridge. · **All data on this slide is illustrative**: a synthetic dataset written for the talk; no organisation's results, no benchmark, no target. · **Proposed dashboard, proposed implementation: nothing is provisioned**; never "we run this". · A drawing in Grafana's style with the project's official mark, not a screenshot; the scope chips show scope, they are not controls. · Companies A / B / C, team codes A1–C3, `holding/platform`, `gateway autoscaling`, `reviewer agent`, PR #212, `v1.5.0`, dates and counts are illustrative and agree with 08c, 08d and 08e; **slide 14's switchboard is read as the Q2 snapshot (A off); company A's adoption is in Q3**. That the holding platform team built the reviewer agent is this dataset's assumption. Slide 14's incident example is not in the dataset. · **Team attribution** assumes operational evidence can be mapped to teams (workload or namespace ownership): a proposed input. · **People**: counts by role and company only; no names, no per-person figures, no rankings, scores or quotas; a real deployment must aggregate or suppress cells of one person. · **Heard** means a recorded human decision, including a decline with a stated reason; a reply is not a decision; bot acknowledgements count for nothing. · **No causation**: one like-for-like delivery pair against a stated baseline, guardrail still open. · **Missing evidence** is named and drawn hollow or dashed (`evidence pending`, `guardrail: day 20 of 30`), never as zero or as a pass. · Optional capabilities are not expected of every team (no denominator on the headline); mandatory controls are not a row. · *Synced* proves neither use, value, health nor compliance. · The talk's proposed scorecard, not a named standard. · **Colour**: company colours are slide 14's three hues in a deeper step for the dark surface (`--p1-*-deep`, palette check passed), identity doubled by the letter on every mark; the holding platform team is a neutral outlined `H`; one red series, one green tick, one yellow element. · Hover on the role bars only (keys 1–3); print and reduced motion show the complete final state. · Sources: `slides.md §08f`; `prompts/15-slide.md` and the user's redefinition of panels 1–3 (5 Nov 2026); `prompts/17-slide-prompt.md` l. 46–64.

---

## 8. Figure plan

| Piece | Medium | Owner | Why |
|---|---|---|---|
| Chrome, scope chips, row labels, hero lines, **P1 matrix** (grid of chips), **P2 unit-block bars**, legend and hover lines, response slot and card, drawer and cards | **HTML + scoped CSS** (`.p08f`, tokens only) | builder | every mark is a labelled box; P2's rows are the `data-pick` cells; state classes live here; real text for print |
| Grafana mark | `<img>`, `assets/logos/grafana-icon-color.svg` (title row; strip's `Grafana` chip) | builder | logos are never SVG `<image>` |
| P3 outcome bars | `deck/figures/08f-shared-value-issues.svg` (viewBox 0 0 334 63) | artist | lengths and counts from §4 |
| P4 delivery bars | `deck/figures/08f-shared-value-delivery.svg` (0 0 304 44) | artist | lengths and values from §4 |
| Collection strip, bus, return line, four ties | `deck/figures/08f-shared-value-collect.svg` (0 0 1184 76; its top 16 px overlap the dashboard's bottom edge) | artist | deck box and connector vocabulary, orthogonal only |

The three SVGs are editable `svg.dia` files embedded with `<!-- @figure: … -->`. On the dark surface the chart text uses the `.w` text classes or the builder re-scopes the theme variables on the dashboard container, tokens only. The artist gets §4's numbers and the literal labels and invents nothing.
`deck/figures/08f-shared-value-route.svg`: proposed move to `deck/removed/` at integration; the copy in `deck/out/draft-08f-r2/before/` stays as the record.

---

## 9. Decisions taken (5 Nov 2026, user: "Great! Ok, we may reuse the colors. Go!") and conflicts

1. **Panel titles — taken.** Panel 1 `Is shared work being reused?` · panel 4 `Is reuse improving delivery?` (the brief's) · panel 2 **`Who works on the shared artifacts?`** · panel 3 **`Are consumers being heard?`**.
2. **Team labels — taken.** Codes `A1 … C3`.
3. **Company colours — taken.** Slide 14's hues in a deeper step (`--p1-sky-deep` A · `--p1-rose-deep` B · `--p1-lilac-deep` C), palette check passed; the holding platform team is a neutral outlined `H`; the letter stays on every mark (§3.5).
4. **"Not eligible" — taken.** Three matrix rows; no not-eligible cell; the definition is in the notes.
5. **Hover — taken.** Panel 2 only, keys 1–3.
6. **Leading and lagging — taken.** Rotated row labels `LAGGING` / `LEADING`, 15 px.
7. **Adopter in the drill-down — taken.** Company A, in Q3.
8. **Takeaway inside the response card** and **one green tick — taken.**
9. **Slide 14's incident example — taken.** Out of the dataset.
10. **Voice — still open with the speakers.** Juan David ⚠ proposed.

**Conflicts with the brief or the space**
- The user's redefinition replaces the brief's primary signals for panels 1–3 (improvements reused, contributing teams over active teams, time to first human response) and drops their diagnostics (time to adoption as a panel line, returning teams, age of unanswered work). They survive in the drawer or the notes only.
- Brief §1 says never collect employee data, and §6 forbids rankings and scores. Panel 2 counts people by role and company, with no names; a block of one (company A's or C's Trusted Committer) is the person on slide 14. Illustrative here; the `warn` says a real deployment must aggregate small cells.
- The reviewer agent's builder is not stated anywhere in the deck; the dataset assigns it to the holding platform team.
- Every panel is at its height limit (0–6 px of slack) and panel 2's widest row and the scope bar are within about 25 px of their width. Width estimates use 0.56 em per character. First cuts if the render overflows: `· quarterly` in the scope bar; P3's caption to 15 px; the response to 19 px.
- The verbatim collection chain still needs two lines (unchanged).
