# Slide 15 (fragment `08f-shared-value`) · redesign r3 · manager's brief · 6 Nov 2026

Root for every path and command: `/Users/juandavidarguello/Documents/Presentaciones/Eventos/InnerSource Summit 2026/`
(the top-level event folder; never its nested copy `innersource-summit-2026/`).

## 1. The user's request (verbatim, 6 Nov 2026)

> In slide 15, there's an interesting result, but it can be improved.
> * First, the idea is to show the audience what should be measured and how should it look from a business perspective. But there are some gathered information with no correlation between the data. For example, I was expecting to see an horizontal bar-graph where y-axis where the project and x-axis where the people working on the project, with clear labels and grouping between different categories, like "Mantainers", "Trusted Committers" and "Contributors"; classified by companies: A, B or C.
> * Similarly, metrics like MTTR or Lead Time are important to show. I'd prefer to have them rather than "Management resposne (...)"
> * The "Consumers being heard" that's fine, I like it. You shouldn't change it. But, "Who work on shared artifacts?" can be improved.
>
> Improve it!

## 2. What it means (manager's reading; these are decisions unless marked open)

1. **Purpose of the slide**: teach the audience *what to measure* in an InnerSource strategy and *how it should look* to a business reader (a manager of the holding): a model dashboard, read in ten seconds, with conventional, clearly labelled charts.
2. **Correlation is the complaint.** Today each panel has its own key (P1 by artifact, P2 by role, P3 by quarter, P4 one capability), so nothing can be read across. The fix: panels share dimensions. Every project-keyed panel lists **the same three projects, same names, same order** (`shared platform` · `reviewer agent` · `gateway autoscaling`); every time-keyed panel uses **the same three quarters** (Q1 · Q2 · Q3); company identity is the same colour and letter everywhere.
3. **The new chart (the headline of this round)** replaces the panel *Who works on the shared artifacts?*: a **horizontal bar graph, y-axis = project, x-axis = people working on that project**, with clear labels, **grouped by role** (Maintainers · Trusted Committers · Contributors, in that order), **classified by company** (A, B, C). It must look like a chart a business person recognises: axis, scale, labels, legend, totals.
4. **Lead time and MTTR replace the *Management response*** placeholder and its yellow card. Both names must be on screen as such (`Lead time`, `MTTR`). The existing delivery panel (*Is reuse improving delivery?*, 26 d → 17 d, request → usable) already *is* a lead time: it becomes the Lead time measure, so the dashboard does not carry two lead-time-like numbers.
5. **`Are consumers being heard?` must not change**: same markup, same figure (`deck/figures/08f-shared-value-issues.svg`), same size (362 × 158), same hero, caption, bars, legend, same step-1 entrance and its existing step-3 ring. Keep it exactly where it is (left 470, top 234 inside the dashboard) unless a layout clearly needs to move it; a move must be declared and justified, and nothing inside the panel may change.
6. The matrix *Is shared work being reused?* was not criticised: keep its content and reading (it may be resized or moved).
7. The on-screen *Management response* is gone. The spoken conclusion may still name what the reading suggests (spoken only).

**Open to the designers / planner** (propose, justify in one line):
- the exact form of the bar graph (three role bars per project cluster, or three role facets sharing the project axis, or another honest form of "grouped by role, classified by company");
- whether the holding platform team (`H`, neutral outlined, today four of the six Trusted Committers) stays as a fourth, visually subordinate class. The user said "classified by companies: A, B or C"; the matrix (unchanged) tags two projects `by [H]`. Default: keep `H` neutral and secondary, A · B · C dominant;
- the panel title(s) for Lead time and MTTR (the other panels are management questions);
- what advance 3 does now that no response card lands (recommended: *read one project across the panels*, see §6);
- whether `LAGGING` / `LEADING` survive as row labels or become small tags in panel title bars.

## 3. Scope and hard limits

- **One slide**: audience-visible slide 15 = `deck/slides/08f-shared-value.html`, class `p08f`, between `08e-decision-rights.html` (14) and `09-platform-concept.html` (16). 30 slides stay 30.
- **Nobody but the manager touches**: `deck/slides/**`, `deck/figures/**`, `deck/shell.html`, `deck/design-brief.md`, `deck/roadmap.md`, `deck/status.md`, `slides.md`, `presentation.html`, `innersource-summit-2026/`. Work only inside the folder your task names under `deck/out/draft-08f-r3/`.
- **Never run `node deck/tools/assemble.mjs`** (any flag other than `--check` rewrites `presentation.html`). Use only `node deck/tools/render.mjs --slide <your file> …`.
- Stays: `slide content light p08f`, kicker `Part 4 · The platform as a framework`, h2 `Is our InnerSource strategy <em>working?</em>`, `data-time="1:40"`, **at most 3 advances**, dark `--night` Grafana-style dashboard surface on the light canvas, the persistent label `Proposed dashboard · Illustrative data`, the collection strip under the dashboard (`deck/figures/08f-shared-value-collect.svg`, label `Proposed implementation: nothing is provisioned`), the evidence drawer of advance 2 with its four records and its ties to the strip.
- Visual contract: `deck/design-brief.md` (read §1–§4, §6, §7.2, §8). Tokens only (no hex / rgb / hsl; the validator even reads `#212 ` as a colour: write `&#35;212`); every selector starts with `.p08f`; one `<style>`; no `<script>`, `<link>`, `on*=`; no `<image>` / `<foreignObject>` in SVG; selectors one by one (`:is(a, b)` with a comma trips the validator).
- Body box: x 48–1232, y 186–650 of the 1280 × 720 stage; audit floor y = 654 (today max-bottom 651). The figure container is `.fig` 1184 × 462.
- Type: this is a compressed video stream. **Essential labels ≥ 17 px** (values, counts, project names, role names, company letters, metric names, axis values); secondary 15; nothing below 13; absolute floor 12.5.
- Colour (brief §2): company A `--p1-sky-deep` · B `--p1-rose-deep` · C `--p1-lilac-deep`, **always with the company letter on the mark in `--night` ink**; holding platform team = unfilled block, `--teal-200` outline, white `H`; outcomes and states never reuse a company colour; `--bad` is only the *no human reply* series of the consumers panel; `--ok` only the two existing ticks; `--yellow` marks at most one thing (the response card that used it is gone, so yellow is free for the single element the slide wants remembered, or for nothing).
- Honesty (from `prompts/15-slide.md` §6 and `prompts/17-slide-prompt.md` l. 46–64, still in force): all data illustrative and labelled so; a proposed dashboard, nothing provisioned; no employee rankings, productivity scores or quotas; no names; no benchmarks, targets, money or causal claims; missing evidence is drawn hollow / dashed, never as zero or as a pass; no all-green success badge; no decorative gauges, counters or perpetual motion.

## 4. Current geometry (figure coordinates, 1 unit = 1 px; from the live fragment)

`.fig` 1184 × 462 · dashboard surface `.dash` 0,0 1184 × 398 (`--night`, radius 12) · title bar y 0–36 (Grafana mark, `InnerSource strategy review`, the persistent label at right) · scope chips y 39–63 (`Q1–Q3 2026 · quarterly` · `Baseline | Q1 2026` · `Companies | A · B · C` · `Artifacts | shared platform + optional capabilities`) · rotated row labels `LAGGING` / `LEADING` in a gutter x 12–32 · **P1** matrix x 36, y 68, 796 × 160 · **P4** delivery x 840, y 68, 332 × 160 · **P2** people x 36, y 234, 426 × 158 · **P3** consumers x 470, y 234, 362 × 158 · **response slot** x 840, y 234, 332 × 158 · **drawer** (advance 2 only) x 12, y 234, 1160 × 158, four cards 267 × 120, tab up to the `gateway autoscaling` × A cell · **strip** x 0, y 389, 1184 × 76 (source chips at x 60 · 427 · 910; ties from the drawer cards at x 155 · 446 · 737 · 1028).
Panel anatomy: title bar 26 (`--teal-800`, question 17 / 800), 1 px `--teal-700` border, a hero line of 28 (number 28 / 800 display font, words 17, reference right).
Renders of the four current states: `deck/out/draft-08f-r3/before/08f-shared-value.s{0,1,2,3}.png`; the fragment and figures as they were: same folder.

## 5. Provisional dataset for this round (illustrative; the planner track verifies and may correct it)

Existing tables T0–T6 are in `slides.md` l. 2611–2700 (`sed -n '2611,2700p' slides.md`). Unchanged: T0 windows, T1 teams, T2 artifacts, T3 use evidence (the matrix), T5 issues (the consumers panel), T6 delivery.

**T4 (unchanged totals, Q3 2026)**: 19 distinct people, one role each: maintainers A 2 · B 2 · C 2 = 6 · Trusted Committers A 1 · C 1 · H 4 = 6 · contributors A 2 · B 3 · C 2 = 7. Q1 baseline 14.

**T4b (new) · the same 19 people by project, Q3 2026.** A person active on two projects is counted on each; within a project a person appears once, in their role.
Roles per project: *Maintainers* keep their own company's sheet (overlay) for that project: pin, switch, values (slide 14's sense) · *Trusted Committers* reviewed or merged pull requests on the project's paths · *Contributors* opened pull requests on the project.

| project (y-axis, this order) | Maintainers | Trusted Committers | Contributors | people on the project |
|---|---|---|---|---|
| `shared platform` | A 2 · B 2 · C 2 = **6** | A 1 · C 1 · H 4 = **6** | A 1 · B 1 · C 2 = **4** | 16 |
| `reviewer agent` | A 1 · B 1 = **2** | H 2 = **2** | A 1 = **1** | 5 |
| `gateway autoscaling` | A 1 · B 1 · C 1 = **3** | A 1 = **1** | A 1 · B 3 · C 1 = **5** | 9 |

x-axis: people, 0 to 6. Distinct check: maintainers 6 (all on the platform), Trusted Committers 6 (all on the platform), contributors 7 (A: one on platform + reviewer agent, one on autoscaling; B: three on autoscaling, one of them also on the platform; C: two on the platform, one of them also on autoscaling).
What a reader can see: `gateway autoscaling`, the capability two other companies reuse, has contributors from all three companies and **one** Trusted Committer (none from company B, which built it); `reviewer agent` is staffed by the holding team and used by one company.

**Lead time (T6, numbers unchanged)**: request accepted → usable in production, same capability, same scope: **Q1 26 d** (company B, built alone; baseline) · **Q2 21 d** (company C, reused `v1.5.0`) · **Q3 17 d** (company A, reused `v1.5.0`). Hero `17 days`, reference `▼ 9 days vs Q1 baseline`.

**T7 (new) · MTTR**: mean time to restore = service restored − incident opened, for incidents attributed to a change in a shared artifact, per quarter: **Q1 4 h 10 min** (3 incidents: 300, 240, 210 min; baseline) · **Q2 2 h 30 min** (3 incidents: 190, 150, 110 min) · **Q3 1 h 20 min** (4 incidents: 110, 90, 70, 50 min). Hero `1 h 20 min`, reference `▼ 2 h 50 min vs Q1 baseline`, and the incident count on screen (`4 incidents in Q3`) so that nobody reads "no incidents". None of them is attributed to `gateway autoscaling` in the 30 days after a delivery (T6's guardrails stay true).

Unchanged on screen: the matrix values (`4 teams` …), the consumers panel (`6 of 18` …), the drawer's four records, the strip.

## 6. Choreography (3 advances, as today)

- **0** the review is established: chrome, scope, the persistent label, panel frames with their questions, axes and labels; no data.
- **1** read the evidence: every panel fills, as one coordinated state.
- **2** inspect the measurement: the evidence drawer opens from the `gateway autoscaling` × company A cell (four records; only the fourth counts), tied to the strip. Unchanged content.
- **3** the drawer closes, the complete dashboard returns, and the audience is shown **how to read it across**: one project (`gateway autoscaling`) lit in every project-keyed panel at once (who uses it · who works on it), next to the consumers panel's existing ring. No response card. Essential content never depends on hover.
- Optional hover (keys 1–3): today it is on the three role rows; the natural replacement is **the three projects** (point at a project → its row in the matrix and its bars light, the rest dim).
- Reduced motion and print show the complete final state; the drawer exists only in state 2 whatever the navigation path.

## 7. What this user has liked and rejected (taste notes from earlier rounds)

- On a metrics slide they want to **see the entities**: which companies and which teams use what, people by role and company as "a bar-graph segregated by tags of different colors", the issues consumers raise and whether they were heard. Abstract KPI ratios got "Hmm... Look".
- It must be **recognisably a Grafana-style dashboard**, not presentation cards with a logo attached.
- Clear labels over clever encodings. If a mark needs a paragraph to decode, it is wrong.
- A correct but flat boxes-and-labels answer is not enough; equally, an overwhelming inventory was rejected. One job per panel, air between them.
- No decorative connectors; orthogonal lines only where something really flows.
- Company hues are slide 14's (A sky, B rose, C lilac); green means "on / merged" to them, so no mint next to states.

## 8. Tools

```
node deck/tools/render.mjs --slide <fragment.html> --audit-only                 # validation + overflow / small-text audit, no PNG
node deck/tools/render.mjs --slide <fragment.html> --step all --scale 0.5 --out <dir>   # final state, 640 × 360
node deck/tools/render.mjs --slide <fragment.html> --step each --out <dir>      # one PNG per state at 1280 × 720
```
Run from the root. A fragment file must be named `08f-<something>.html` (the prefix gives the required class `p08f`); give each draft its own `<something>` so temporary decks do not collide. Read PNGs with the Read tool. Figures included with `<!-- @figure: name.svg -->` resolve only from `deck/figures/` (the three existing 08f figures can be included as they are); new chart drawing in a draft goes inline in the fragment (inline `<svg class="dia" …>` or HTML + CSS).
