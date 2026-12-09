# Slide 15 (`08f-shared-value`) · r3 · data, semantics, copy and script · planner · 6 Nov 2026

Layout-independent. Sources: `deck/out/draft-08f-r3/brief.md`; `slides.md §08f` (l. 2441–2798: T0–T6, the drawer, the notes); `slides.md §08e` (the seats, the incident agreement, the switchboard); `prompts/15-slide.md` §4–§8; `prompts/17-slide-prompt.md` l. 46–64; `deck/design-brief.md` §8. Everything numeric is an illustrative synthetic dataset written for the talk.

## 1. Decisions

1. **On-screen term: `project`.** It is the user's word and InnerSource Commons' own word for a thing people contribute to; a business reader knows it. Used for the y-axis, the people panel's title and the scope chip label. The notes define it once: *a project here is one shared artifact of T2: the shared platform, or one optional capability shipped with it (`gateway autoscaling` is a capability inside `holding/platform`, not a repository of its own)*. Elsewhere the notes may keep "shared artifact" until the closing sync.
2. **The holding platform team stays, as a neutral fourth class (`H`).** Without it `reviewer agent` would show no Trusted Committer at all and 4 of the 19 people would vanish. It is not a fourth company: unfilled, `--teal-200` outline, white `H`, always last in the order A · B · C · H, named in the legend.
3. **Counting rule.** A person carries one role in the window (T4's rule, unchanged: the highest exercised) and appears on a project when they exercised **that** role on it in Q3. A person on two projects is counted on each; within a project, once. So the bars do not add up to the hero: 30 appearances, 19 people (the caption says so).
4. **Roles per project** (slide 14's vocabulary; slide 03's three roles stand): **Maintainers** keep their own company's sheet for that project (pin, switch, values): the consumer seen from inside the company, not a fourth InnerSource role on the shared platform · **Trusted Committers** reviewed or merged pull requests on the project's paths · **Contributors** opened pull requests on the project. Order on screen as the user wrote it: Maintainers · Trusted Committers · Contributors.
5. **Panel title for Lead time and MTTR.** One panel holding both: keep **`Is reuse improving delivery?`** (not criticised; lead time and time to restore are both delivery measures; it is a question, not a finding). If the layout splits them: **`How fast do we deliver?`** (Lead time) and **`How fast do we recover?`** (MTTR). In both cases the metric names `Lead time` and `MTTR` are on screen as written. Both are lagging outcomes; the people and consumers panels lead.
6. **Lead time shows three quarters, one delivery each** (T6's Q2 row comes on screen), tagged `built alone` / `reused` and with the delivering company's letter, so it reads against the matrix's last row (`own` · `since Q2` · `since Q3`).
7. **MTTR counts incidents whose review attributes the cause to a shared project** as the affected company received it (the release it pinned, a capability it switched on). The brief's "a change in a shared artifact" would need a dated change behind every incident and only three bumps exist in T3.
8. **Slide 14's example stays a question, not a record** (as in r2's `warn`): none of T7's incidents is company C's bump to 1.5.0, and none is attributed to `gateway autoscaling` in Q1–Q3 at all. That keeps T6's three guardrails true without date arguments.
9. **Advance 3 = read one project across the panels.** `gateway autoscaling` is lit wherever a panel is keyed by project (its matrix row, its bars in the people chart) and in Lead time (which measures that capability); the consumers panel keeps its existing ring; the existing evidence crumb stays; one reading chip appears. No card, no verdict, nothing yellow required. What the reading suggests is spoken, in one sentence.
10. **Hover (keys 1–3) moves from the three roles to the three projects**, two lines each; never essential.

## 2. Dataset

**Unchanged, cited not restated:** T0 windows · T1 teams · T2 shared artifacts · T3 use evidence · T4 people by role (Q3: 6 · 6 · 7 = 19; Q1: 14) · T5 issues · T6 delivery — `slides.md` l. 2613–2668 (`sed -n '2611,2700p' slides.md`).

### T4b (new) · People by project × role × company, Q3 2026

| project (this order) | Maintainers | Trusted Committers | Contributors | people on the project |
|---|---|---|---|---|
| `shared platform` | A 2 · B 2 · C 2 = **6** | A 1 · C 1 · H 4 = **6** | A 1 · B 1 · C 2 = **4** | **16** |
| `reviewer agent` | A 1 · B 1 = **2** | H 2 = **2** | A 1 = **1** | **5** |
| `gateway autoscaling` | A 1 · B 1 · C 1 = **3** | A 1 = **1** | A 1 · B 3 · C 1 = **5** | **9** |

Checked against the provisional table: **numbers unchanged** (they hold). What I added or tightened:
- the rule of §1.3 (the provisional "in their role" did not say what puts a person on a second project);
- the reconciliation for all three roles (the provisional one covered contributors only);
- the per-project activity behind each cell, marked as this round's assumptions.

**Reconciliation to T4's 19.** Appearances: 16 + 5 + 9 = 30 (by role: 6 + 2 + 3 = 11 · 6 + 2 + 1 = 9 · 4 + 1 + 5 = 10; 11 + 9 + 10 = 30).

| role | distinct (T4, Q3) | on two projects | on one project | appearances |
|---|---|---|---|---|
| Maintainers | 6 | 5: one of A's and one of B's on platform + `reviewer agent`; the other of A's, the other of B's and one of C's on platform + `gateway autoscaling` | 1: C's second, platform only | 5 × 2 + 1 = 11 |
| Trusted Committers | 6 | 3: two of H's on platform + `reviewer agent`; A's (`base/**`) on platform + `gateway autoscaling` | 3: C's (`policies/**`) and two of H's, platform only | 3 × 2 + 3 = 9 |
| Contributors | 7 | 3: one of A's on platform + `reviewer agent`; one of B's and one of C's on platform + `gateway autoscaling` | 4: A's second and two of B's on `gateway autoscaling` only; C's second on platform only | 3 × 2 + 4 = 10 |
| total | **19** | 11 | 8 | 11 × 2 + 8 = **30** |

Nobody is on three projects. 30 − 11 = 19. Per company, distinct: maintainers A 2 · B 2 · C 2; Trusted Committers A 1 · C 1 · H 4; contributors A 2 · B 3 · C 2 (= T4).

**Why each cell is plausible** (all Q3 events; assumptions unless T3 dates them): maintainers on `reviewer agent`: A's (switched it off and on again, T7 no. 8), B's (enabled it on 15 Sep, T3); none at C (off) · maintainers on `gateway autoscaling`: A's (overlay PR #57, 3 Sep, T3), B's and C's (changed its values on their sheets: assumption) · the one Trusted Committer on `gateway autoscaling` is company A's, owner of `base/**`, where the capability lives (slide 14's second call); the four of the holding team own other paths · company B, which built it, has three contributors on it and no Trusted Committer anywhere (T4).

**What a reader can see.** `gateway autoscaling`: contributors from all three companies (5), one Trusted Committer, none from B · `reviewer agent`: both Trusted Committers from the holding team, people from A and B only · `shared platform`: every company in every role except B among the Trusted Committers. An absent letter is a real zero (no active person), not missing evidence: nothing is hollow in this panel.

**x-axis.** One bar per role per project (the brief's default): maximum 6, axis **0 to 6**, ticks 0 · 2 · 4 · 6. If the panel draws one bar per project with the three role groups along it: maximum 16, axis **0 to 16**, ticks 0 · 4 · 8 · 12 · 16.

### T7 (new) · Incidents attributed to a shared project, and time to restore

Minutes = service restored − incident opened. Every restore is a pull request by the affected company's own maintainer on its own sheet, reconciled by Argo CD: step 1 of slide 14's agreement. Steps 2 and 3 (the Trusted Committer who merged it, the contributor who wrote it) work on the cause afterwards; that time is not in MTTR.

| no. | quarter | attributed project | company affected | minutes | restored by (own sheet, a PR) |
|---|---|---|---|---|---|
| 1 | Q1 | `reviewer agent` | A | 300 | switch off |
| 2 | Q1 | `shared platform` | B | 240 | pin back to `v1.4.0` (first bump to `v1.5.0`, 16 Mar; the bump of 17 Mar held) |
| 3 | Q1 | `shared platform` | C | 210 | a value on C's sheet |
| 4 | Q2 | `shared platform` | C | 190 | a value on C's sheet |
| 5 | Q2 | `shared platform` | B | 150 | a value on B's sheet |
| 6 | Q2 | `reviewer agent` | A | 110 | switch off |
| 7 | Q3 | `shared platform` | A | 110 | a value on A's sheet |
| 8 | Q3 | `reviewer agent` | A | 90 | switch off |
| 9 | Q3 | `shared platform` | C | 70 | a value on C's sheet |
| 10 | Q3 | `shared platform` | A | 50 | pin back to `v1.4.0` (first bump, 27 Aug, without the switch; PR #57 of 3 Sep held) |

| quarter | incidents | sum (min) | MTTR |
|---|---|---|---|
| Q1 (baseline) | 3 | 300 + 240 + 210 = 750 | 750 / 3 = 250 min = **4 h 10 min** |
| Q2 | 3 | 190 + 150 + 110 = 450 | 450 / 3 = 150 min = **2 h 30 min** |
| Q3 | 4 | 110 + 90 + 70 + 50 = 320 | 320 / 4 = 80 min = **1 h 20 min** |

By project: `shared platform` 7 (nos. 2, 3, 4, 5, 7, 9, 10) · `reviewer agent` 3 (nos. 1, 6, 8) · `gateway autoscaling` 0. By company: A 5 · B 2 · C 3. By restore: switch off 3 · a value 5 · pin back 2. Total 10.

Checked against the provisional T7: **quarter values, counts and hero unchanged** (the arithmetic holds). What I changed or added:
- **the counting rule** (§1.7): attributed to a shared project, not "to a change";
- **the ten rows** (project, company, restore), which the provisional did not have;
- **no incident attributed to `gateway autoscaling` in Q1–Q3**, stronger than the brief's "not in the 30 days after a delivery";
- **restores are only the three moves a sheet allows**: an optional capability by its switch; the base by a value on the sheet, or by pinning back when the company has just bumped. No restore waits for a base fix (T2 has no release between `v1.4.0` and `v1.5.0`, none after).

**Consistency checks.**
- **T6 guardrails** (no rollback or incident attributed to the capability in the 30 days after usable): B 9 Feb → 11 Mar · C 19 May → 18 Jun · A 10 Sep → 10 Oct (day 20 on 30 Sep). No row is attributed to `gateway autoscaling`. The two pin-backs are attributed to the `shared platform`, and both fall outside the windows anyway: 16 Mar is after 11 Mar; 27 Aug is before A's capability was switched on (3 Sep) or usable (10 Sep), and sits inside A's 17 days of lead time (24 Aug → 10 Sep).
- **T3 pins.** T3's bump dates are the bump that held: B `v1.5.0` from 17 Mar, A from 3 Sep; PR #57 still reads `v1.4.0 → v1.5.0` because A had pinned back. No company that takes `gateway autoscaling` from the release pins back after adopting it (it would lose the capability): rows 4, 5, 7 and 9 are value fixes.
- **T3 use.** `reviewer agent` is in use at company A only (rows 1, 6, 8); switched back on after each incident, so A3 and A4 stay confirmed in every quarter. Company B's switch of 15 Sep has no incident: its cell stays `evidence pending`.
- **Slide 14.** Who restores = "your own maintainer … on your sheet"; "a pin-back is a PR of its own, reconciled after merge, not an instant rollback" (the fastest restore is 50 min, not seconds). Slide 14's example (C bumps to 1.5.0, its gateway breaks) is not a row.
- **T4.** Company C had one maintainer in Q1 (row 3) and two from Q2.
- **Slide 13.** "A and B stay on 1.4.0 until they bump": B's bumps are 16 and 17 Mar, A's 27 Aug and 3 Sep, each a PR on its own sheet.

## 3. Metric definitions for the notes (proposed, illustrative)

- **People per project, by role and company** (leading). People with a recorded event on a shared project in the window, counted once per project, in the one role they hold that window: Maintainers changed their own company's sheet for that project (pin, switch, values); Trusted Committers reviewed or merged pull requests on the project's paths; Contributors opened pull requests on it. A person on two projects is counted on each: 30 appearances, 19 people in Q3 (14 in Q1). Repository membership counts for nothing. A project is one shared artifact: the shared platform, or one optional capability shipped with it.
- **Lead time** (lagging). Usable in production − request accepted, in days, for one capability at one scope (`gateway autoscaling` on one production ingress gateway); *usable* = confirmed in use by operational evidence, not the merge and not *synced*. One delivery per quarter: Q1 26 days, company B, built alone (the baseline) · Q2 21 days, company C, reused `v1.5.0` · Q3 17 days, company A, reused `v1.5.0`. Guardrail: no rollback or incident attributed to the capability in the 30 days after usable; complete for B and C, open for A (day 20 of 30 on 30 Sep). **Relation to DORA:** DORA's *lead time for changes* runs from a code commit to that change running in production, per change. This one starts earlier (the accepted request), ends later (confirmed use) and its unit is a capability; DORA's measure is at most its last leg. It is lead time in the request-to-delivery sense; do not compare it with DORA figures or performance levels.
- **MTTR**, mean time to restore (lagging). For incidents opened in the quarter whose review attributes the cause to a shared project: the mean of (service restored − incident opened). An *incident* = a production service of a consumer team degraded or down, with an incident record. *Restored* = the service is serving again, shown by operational evidence, after the restoring pull request was merged and reconciled. **Synced alone is not health**: Argo CD reporting *synced* does not close an incident. Q1 4 h 10 min over 3 · Q2 2 h 30 min over 3 · Q3 1 h 20 min over 4. It is a subset of a company's incidents, not its overall MTTR, and not DORA's *time to restore service* / *failed deployment recovery time* (⚠ verify DORA's current wording before naming it aloud).
- **What none of them is.** Not a ranking of people, teams, companies or projects. No per-person figure exists (a real deployment must aggregate or suppress cells of one person; several cells here hold one). No causal claim: three deliveries and ten incidents are observations against a stated baseline, not proof that reuse shortens delivery or restores. Small n: one delivery per quarter, three or four incidents per quarter; one long incident moves the mean, so the count is always shown beside it. No target, no benchmark, no money. Attribution of an incident to a project is a human judgement recorded on the incident's review: a proposed input.

## 4. On-screen copy (exact strings)

E = essential (≥ 17 px) · S = secondary (15 px). "from" = the state at which the string is first visible (0 = frame and words, 1 = data, 3 = reading).

### 4.1 People chart

| piece | string | level | from |
|---|---|---|---|
| panel title | `Who works on each project?` | E | 0 |
| hero number | `19` | E | 1 |
| hero words | `people in Q3` | E | 0 |
| reference | `Q1 baseline: 14` | E | 1 |
| y-axis labels, in this order | `shared platform` · `reviewer agent` · `gateway autoscaling` | E | 0 |
| y-axis title (optional if the title carries it) | `project` | S | 0 |
| x-axis title | `people` | S | 0 |
| x-axis ticks | `0` · `2` · `4` · `6` (one bar per role) — or `0` · `4` · `8` · `12` · `16` (one bar per project) | E | 0 |
| role labels, the user's order | `Maintainers` · `Trusted Committers` · `Contributors` | E | 0 |
| role gloss (optional, one per role) | `own company's sheet` · `review and merge` · `open pull requests` | S | 0 |
| legend | `A` `company A` · `B` `company B` · `C` `company C` · `H` `holding platform team` | letters E, words S | 0 |
| caption | `a person on two projects counts on both` | S | 0 |

Values (state 1), segments always in the order A · B · C · H, the letter on every mark:

| project | `Maintainers` | total | `Trusted Committers` | total | `Contributors` | total | project total |
|---|---|---|---|---|---|---|---|
| `shared platform` | A 2 · B 2 · C 2 | `6` | A 1 · C 1 · H 4 | `6` | A 1 · B 1 · C 2 | `4` | `16` |
| `reviewer agent` | A 1 · B 1 | `2` | H 2 | `2` | A 1 | `1` | `5` |
| `gateway autoscaling` | A 1 · B 1 · C 1 | `3` | A 1 | `1` | A 1 · B 3 · C 1 | `5` | `9` |

Per-bar totals are E. The project total is E if the bar is the project (one bar per project), S and optional otherwise (unit once: `16 people`). One block per person with its letter (r2's unit blocks) or one segment per company with letter and count (`B 3`): the designers' choice; the numbers are the same.

### 4.2 Lead time and MTTR

| piece | string | level | from |
|---|---|---|---|
| panel title (one panel) | `Is reuse improving delivery?` | E | 0 |
| panel titles (if split) | `How fast do we deliver?` · `How fast do we recover?` | E | 0 |
| metric name | `Lead time` | E | 0 |
| hero value | `17 days` | E | 1 |
| hero words | `request → usable` | S | 0 |
| reference | `▼ 9 days vs Q1 baseline` | E | 1 |
| quarter labels with values | `Q1` `26 d` · `Q2` `21 d` · `Q3` `17 d` | E | labels 0, values 1 |
| how, per quarter | `built alone` · `reused` · `reused` | S | 1 |
| company on each quarter mark (recommended) | `B` · `C` · `A` | E | 1 |
| scope line | `gateway autoscaling · one delivery per quarter` | S | 0 |
| guardrail (hollow mark; keep if there is room, else notes) | `guardrail: day 20 of 30` | S | 1 |
| metric name | `MTTR` | E | 0 |
| expansion (optional) | `mean time to restore` | S | 0 |
| hero value | `1 h 20 min` | E | 1 |
| hero words | `incident → restored` | S | 0 |
| reference | `▼ 2 h 50 min vs Q1 baseline` | E | 1 |
| quarter labels with values | `Q1` `4 h 10 min` · `Q2` `2 h 30 min` · `Q3` `1 h 20 min` | E | labels 0, values 1 |
| incident count line | `incidents: Q1 3 · Q2 3 · Q3 4` (or, beside the hero only, `4 incidents in Q3`) | E | 1 |

`▼` is a direction, not a verdict: neutral ink, never `--ok`. Bar lengths, if bars are drawn: lead time 26 : 21 : 17 from a common zero; MTTR 250 : 150 : 80 (minutes) from a common zero. Q1 is the baseline in both.

### 4.3 Scope chip (one change)

`Artifacts | shared platform + optional capabilities` → **`Projects | shared platform + optional capabilities`** (S, state 0). The other three chips are unchanged.

### 4.4 Advance 3

| piece | string | level |
|---|---|---|
| evidence crumb (exists today, unchanged) | `✓ gateway autoscaling: B → v1.5.0 → A1, A2 in use` | S |
| reading chip (new; label and value, like a scope chip) | `Reading | gateway autoscaling` | E |

Lit at 3: the matrix's `gateway autoscaling` row, that project's bars in the people chart, the Lead time block (it measures that capability); the consumers panel's existing ring. MTTR is not lit: no incident is attributed to that project.

### 4.5 Hover per project (keys 1–3; optional; from step 1)

| key | project | line 1 (E) | line 2 (S) |
|---|---|---|---|
| 1 | `shared platform` | `by the holding team · 10 teams use it` | `16 people · 7 of 10 incidents` |
| 2 | `reviewer agent` | `by the holding team · 2 teams use it` | `5 people · 3 of 10 incidents` |
| 3 | `gateway autoscaling` | `by company B · 4 teams reuse it` | `9 people · 0 of 10 incidents` |

### 4.6 Not to change

The matrix (`Is shared work being reused?`, every value), the consumers panel (`Are consumers being heard?`, everything), the drawer's four records and its title, the collection strip, the chrome title and the label `Proposed dashboard · Illustrative data`.

## 5. Derivation table (new or changed on-screen values)

| Where | On screen | From |
|---|---|---|
| scope chip | `Projects` | T2's three artifacts, renamed (§1.1) |
| people hero | `19` · `Q1 baseline: 14` | T4 totals (unchanged values) |
| people · `shared platform` | `6` · `6` · `4` (`16`) | T4b: 2 + 2 + 2 · 1 + 1 + 4 · 1 + 1 + 2; 6 + 6 + 4 = 16 |
| people · `reviewer agent` | `2` · `2` · `1` (`5`) | T4b: 1 + 1 · 2 · 1; 2 + 2 + 1 = 5 |
| people · `gateway autoscaling` | `3` · `1` · `5` (`9`) | T4b: 1 + 1 + 1 · 1 · 1 + 3 + 1; 3 + 1 + 5 = 9 |
| people x-axis | `0`–`6` (or `0`–`16`) | largest role bar 6; largest project 16 |
| people caption | `a person on two projects counts on both` | 16 + 5 + 9 = 30 appearances; 11 people on two projects; 30 − 11 = 19 |
| Lead time hero | `17 days` | T6 A: 24 Aug → 10 Sep (unchanged) |
| Lead time ref | `▼ 9 days vs Q1 baseline` | 26 − 17 (unchanged) |
| Lead time quarters | `26 d` · `21 d` · `17 d` | T6: 14 Jan → 9 Feb = 26 · 28 Apr → 19 May = 21 · 24 Aug → 10 Sep = 17 |
| Lead time how / company | `built alone` `B` · `reused` `C` · `reused` `A` | T6 column *how* |
| Lead time scope | `one delivery per quarter` | T6: three rows |
| guardrail | `day 20 of 30` | 10 Sep → 30 Sep = 20 (unchanged) |
| MTTR hero | `1 h 20 min` | T7 Q3: (110 + 90 + 70 + 50) / 4 = 80 min |
| MTTR ref | `▼ 2 h 50 min vs Q1 baseline` | 250 − 80 = 170 min |
| MTTR quarters | `4 h 10 min` · `2 h 30 min` · `1 h 20 min` | T7: 750 / 3 = 250 · 450 / 3 = 150 · 320 / 4 = 80 |
| incident counts | `Q1 3 · Q2 3 · Q3 4` | T7 rows 1–3 · 4–6 · 7–10 |
| reading chip | `gateway autoscaling` | the drawer's capability; T3 row 3 |
| hover 1 | `10 teams` · `16 people` · `7 of 10` | T3: 4 + 3 + 3 · T4b · T7 rows 2, 3, 4, 5, 7, 9, 10 |
| hover 2 | `2 teams` · `5 people` · `3 of 10` | T3: A3, A4 · T4b · T7 rows 1, 6, 8 |
| hover 3 | `4 teams` · `9 people` · `0 of 10` | T3: A1, A2, C1, C2 · T4b · T7: none; 7 + 3 + 0 = 10 |

Spoken numbers, all in the tables: ten teams (T3) · four teams in two companies (T3) · nineteen (T4) · eighteen, six, nine (T5) · seventeen and twenty-six (T6) · one hour twenty, four incidents, four hours ten (T7) · two teams (T3, drawer card 4) · four teams in two other companies (T3) · all three companies, one Trusted Committer, none from company B (T4b) · seventeen days (T6) · nine issues (T5).

## 6. Spoken text (r3)

First line of the notes, unchanged: `1:40 · Is our InnerSource strategy working? · Juan David ⚠`

<!-- script:start -->
We would know from a review like this one. Success: teams reuse what other companies build, every company works on the shared projects, consumers are heard, and delivery and recovery get faster. Every number here is illustrative: a proposed dashboard, not one we run. *(→ 1: the panels fill)* Who uses it? All ten teams run the shared platform; four in two companies reuse gateway autoscaling. Who works on each project? Nineteen people, by role and company: maintainers, Trusted Committers, contributors. Are consumers heard? Eighteen issues raised: six got a decision, nine have no human reply. Lead time, from request to usable: seventeen days, against twenty-six. MTTR, mean time to restore: one hour twenty over four incidents, against four hours ten. *(→ 2: the drawer opens from company A's cell, tied to the strip)* Where does one cell come from? Open gateway autoscaling at company A. Company B's pull request. The shared release that carries it. Company A's configuration, pinned to that release with the switch on. Operational evidence that two teams run it. A merge is not adoption, a pin is not use: only the fourth record counts. A scheduled job links those records by capability, team and company, version and timestamp into a reporting database. Grafana draws that model; it infers nothing. *(→ 3: the drawer closes; gateway autoscaling is lit across the panels)* Now read one project across: gateway autoscaling. Four teams in two other companies use it. Contributors from all three companies work on it, with one Trusted Committer, none from company B, which built it. It reached company A in seventeen days. Across all projects, nine issues wait for a human reply. To me, that suggests broadening Trusted Committer review coverage before onboarding more teams.
<!-- script:end -->

Bridge to slide 16 (unchanged, its own paragraph):
> That is how we would know. Now, what exactly is the platform they share?

Word count: 260 words without the cues + the bridge's 14.
Trim order: "It reached company A in seventeen days." → "from request to usable" (it is on screen) → "Company B's pull request." merged into the next sentence ("Company B's pull request, in the shared release that carries it."). Already cut against r2: "with the reliability check still open", "a quarter after the table you saw", "company B's contribution", "Those are outcomes; they lag. These lead."
The reveal order of the panels at advance 1 should follow the spoken order: reuse → people → consumers → Lead time and MTTR. The last sentence is the speaker's reading, not an on-screen verdict; the fiche's takeaway (*Measure shared value, then act on the bottleneck*) stays the slide's idea and may close the paragraph if the speaker prefers it to the bridge's first sentence.

## 7. Notes deltas (the fragment's `aside.notes`)

**Definitions paragraph.**
- Replace the definition headed **Who works on the shared artifacts?** by **Who works on each project?** = §3's first bullet, plus the per-project rows of T4b in one line each and "nobody is on three projects".
- Extend **Is reuse improving delivery?** into two definitions, **Lead time** and **MTTR** = §3's second and third bullets (with the DORA sentence and "synced alone is not health").
- Add **What none of them is** = §3's last bullet.
- Add **Incidents (T7)**: the ten rows in one line (quarter · project · company · minutes · restore), "every restore is a pull request by the affected company's own maintainer on its own sheet: slide 14's first call; the second and third calls work on the cause afterwards", and the by-project count 7 · 3 · 0.
- Rename **Why the response follows** to **What the reading suggests (spoken only)** and keep its facts (contributors 4 → 7, issues 10 → 18, Trusted Committers 5 → 6, four in the holding team, none in company B), adding: on `gateway autoscaling`, five contributors from three companies and one Trusted Committer.
- Add one line: **project** = one shared artifact (§1.1).
- Remove: "one bar per role, segmented by company" and the Q1 tick positions (5 · 5 · 4), which are no longer drawn; keep T4's Q1 figures as a sentence (14 people in Q1: 5 maintainers, 5 Trusted Committers, 4 contributors).
- Keep unchanged: window and baseline, the reuse definition, distribution and reciprocity, the consumers definition, what aggregation does, issue detail, the four records, the verbatim line.

**`warn` paragraph.**
- First item: "planner's draft (6 Nov 2026, revision 3) … 260 words + bridge".
- Add: **per-project activity (T4b), the ten incidents and the MTTR values (T7) are this round's illustrative assumptions**; the two first bumps that were pinned back (16 Mar, 27 Aug) are assumptions that T3's dates allow.
- Add: incident records are assumed to arrive with the *operational evidence* source of the strip; **attribution to a project is a human judgement** on the incident review: a proposed input.
- Add: **small n**: one delivery per quarter, 3 · 3 · 4 incidents; the counts are on screen beside the means.
- Add: `Lead time` is request → usable for one capability, **not DORA's lead time for changes**; `MTTR` here covers incidents attributed to shared projects only; no DORA level is claimed (⚠ verify DORA's wording if it is named).
- Add: a person on two projects is counted on each (30 appearances, 19 people); several cells hold one person, which a real deployment must aggregate or suppress.
- Change "No causation: one like-for-like delivery pair …" to "No causation: three deliveries of one capability and ten incidents against a stated baseline; A's guardrail still open".
- Change "Slide 14's incident example is not in the dataset" to "Slide 14's incident example is still not in the dataset: none of T7's ten incidents is company C's bump to 1.5.0, and none is attributed to `gateway autoscaling`".
- Change the colour item: "one red series, one green tick, one yellow element" → "one red series, the two existing green ticks, no yellow" (or name the single yellow element if the chosen layout uses one).
- Change "Hover on the role bars only (keys 1–3)" → "Hover on the three projects (keys 1–3)".
- Remove every mention of the response card and the dashed response slot; if the guardrail line leaves the screen, change "drawn hollow or dashed (`evidence pending`, `guardrail: day 20 of 30`)" to "(`evidence pending`); the open guardrail, day 20 of 30, is in the notes".
- Add to Sources: `deck/out/draft-08f-r3/brief.md` and the user's request of 6 Nov 2026.

## 8. What leaves the screen, and where its content lives now

| Leaves | Lives now |
|---|---|
| The dashed slot `Management response` / `to be decided in this review` | nowhere: the review no longer announces a decision |
| The yellow card: `Broaden Trusted Committer review coverage before accelerating onboarding.` and its pointer into the Q3 bar | the last spoken sentence (the speaker's reading) and the notes' *What the reading suggests* |
| The card's tagline `Measure shared value, then act on the bottleneck.` | the fiche's idea and the notes; optional spoken close |
| The role chart over all artifacts (three bars, totals `6` · `6` · `7`, unit blocks) | T4 in `slides.md`; the totals in the notes' definition; on screen the same 19 people, by project |
| The white Q1 ticks (5 · 5 · 4) and the legend entry `Q1 baseline` | T4 in `slides.md`, one sentence in the notes; on screen only `Q1 baseline: 14` (no per-project Q1 exists, none is invented) |
| The role hover (three pairs of lines, with `A 1 base/** · C 1 policies/** · H 4 · B none`) | §1.4 and T4b's notes; replaced by the project hover |
| Panel title `Who works on the shared artifacts?` and chip label `Artifacts` | `Who works on each project?` · `Projects` |
| The two-bar delivery chart (`built alone · Q1` · `reused · Q3`) | the three-quarter Lead time block, same 26 and 17, plus 21 |
| The step-3 ring on the Trusted Committer row | the lit `gateway autoscaling` bars, whose Trusted Committer bar reads `1` |
| `guardrail: day 20 of 30`, only if the layout drops it | the notes' Lead time definition and the `warn` |
| The script's "Those are outcomes; they lag. These lead." | the row labels or tags `LAGGING` / `LEADING` if they survive; the notes' definitions say which is which |

## Manager's resolution (6 Nov 2026) · what was built, and what overrides the sections above

The three verifiers' findings (arithmetic · continuity and honesty · reader) are in the workflow journal; the planner's fix pass did not run (usage limit), so the manager resolved them here. **Where this section differs from §1–§8, this section wins.** The built draft is `deck/out/draft-08f-r3/A/08f-shared-value.html` (layout family *one project per row*, from `deck/out/draft-08f-r3/mock/rows/`).

**Layout.** Top row `BY PROJECT`: one panel, two halves on the same three rows: `Is shared work being reused?` (the matrix, unchanged content) | `Who works on each project?` (three role facets `Maintainers` · `Trusted Committers` · `Contributors`, each on a 0–6 people scale, one lettered block per person, total at the bar end; title-bar note `1 block = 1 person · Q3`). Bottom row `BY QUARTER`: `Is Lead time improving?` (scope tag `gateway autoscaling`) · `Are consumers being heard?` (untouched, same place) · `Is MTTR improving?`. The rotated labels `BY PROJECT` / `BY QUARTER` replace `LAGGING` / `LEADING` (the notes keep which measure lags and which leads).

**Dataset.**
- T4b stands (6 · 6 · 4 = 16 | 2 · 2 · 1 = 5 | 3 · 1 · 5 = 9; 30 blocks, 19 people). **Partition rule added**: every event belongs to exactly one project; work on an optional capability's own paths, switch or values counts on that capability, everything else in `holding/platform` on the shared platform.
- T7 stands in values (Q1 4 h 10 min over 3 · Q2 2 h 30 min over 3 · Q3 1 h 20 min over 4; by project 7 · 3 · 0). **No pin-back**: rows 2 and 10 are restored by a value on the company's sheet (by restore: switch off 3 · a value 7 · pin back 0); the two "first bumps" of 16 Mar and 27 Aug are deleted; T3 and T6 are unchanged as cited. No incident falls on a bump or inside a guardrail window (row 4 before 28 Apr; rows 7, 8, 10 before 24 Aug; row 2 outside 9 Feb–11 Mar). Cause of the platform rows: a default of the pinned base that did not hold under that company's load, overridden on the sheet; base fixes are pull requests not yet in a release on 30 Sep.
- The hero `19 people in Q3 · Q1 baseline: 14` and the caption about two projects are **not on screen** (no total is claimed next to 30 blocks); both are in the notes.

**Copy changes against §4.** Panel titles `Is Lead time improving?` and `Is MTTR improving?` (metric names in the user's words inside a question; no "we", no "reuse" over MTTR). MTTR: hero words `mean time to restore`, incident counts on the quarter rows (`3 incidents` · `3 incidents` · `4 incidents`), footer `incidents attributed to a shared project`. Lead time: `Q3 guardrail open: day 20 of 30` stays on screen; company tags `[B] built alone` · `[C] reused` · `[A] reused` (17 px; the release is named in the drawer) beside neutral bars. Scope chip `Projects | shared platform · reviewer agent · gateway autoscaling`. No reading chip. Maintainers' gloss is spoken ("maintainers of each company's own configuration") and in the `warn`, not on screen.

**Advance 3.** One ring across the whole `gateway autoscaling` row (both halves), the Lead time scope tag lit, the existing crumb. **The consumers panel is not ringed any more**: it is keyed by quarter over all projects and has no per-project split, so a ring next to one project's row would imply a relation the data does not hold. Nothing inside that panel changed.

**Hover.** Keys 1–3 / pointer on the three project rows: the ring moves to that project (no text lines); the Lead time tag lights only for `gateway autoscaling`.

**Spoken text (as built).** 250 words + the 14-word bridge ≈ 1:46 at 150 wpm (r2 was 251 + 14); by advance 43 · 80 · 67 · 60. The text is in the fragment's `aside.notes`.

**Incident definition (added after the reviewer's round 0).** An incident = a production service **or the delivery pipeline** of a consumer team degraded or down, with an incident record: the three `reviewer agent` incidents (T7 nos. 1, 6, 8) degrade a pipeline, not a served workload. **Reviewer round 1 (6 Nov 2026): conforme · 4/4/4/4/4, approved**; its one craft point (the C column's `since Q2` 2 px from the divider) and the optional rule in front of the `people` column were applied after it.
