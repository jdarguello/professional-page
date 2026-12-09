## 08f · shared-value — *Is our InnerSource strategy working? A proposed Grafana strategy review with illustrative data: which teams use what is shared, who works on it, whether consumers are heard, whether delivery improves; the evidence records behind one cell; and the management response* (1:40 · JD ⚠)

**Why this slide.** Redesigned on 5 Nov 2026 (r2) on the user's brief in
`prompts/15-slide.md`, which supersedes the neighbourhood direction and the
ban on illustrative charts of `prompts/17-slide-prompt.md` (that file's
measurement definitions and honesty boundaries, l. 46–64, still apply). The
user then redefined panels 1–3 the same day: panel 1 shows which companies
and which specific teams use an artifact or the platform; panel 2 shows
which people work together on the same artifacts (maintainers, Trusted
Committers, contributors, and from which companies) as a bar graph of
coloured tags, with a hover; panel 3 shows the issues that the people who
consume the products raise, their participation and whether their opinion
was taken into account. The plan was approved by the user on 5 Nov 2026
(«Great! Ok, we may reuse the colors. Go!»). 13 shows how companies share a
platform (08d), 14 who decides what (08e); this slide answers: *what
evidence tells those people whether their strategy is working, and what
should they do next?* Single takeaway: **Measure shared value, then act on
the bottleneck.** The previous version (4 Nov night) explained how reuse
happens; this one lets the audience read evidence, understand its collection
and make a management decision. Position unchanged: audience-visible slide
**15**, between 08e (14) and 09 (16); 30 slides; 1:40. File
`deck/slides/08f-shared-value.html` (class `p08f`). The 4 Nov version of this
section and of the roadmap fiche is kept in
`deck/removed/08f-shared-value-r1.slides-section.md` and
`deck/removed/08f-shared-value-r1.roadmap-fiche.md`.

**On screen.** `content light`, kicker *Part 4 · The platform as a
framework*, h2 **Is our InnerSource strategy <em>working?</em>**; no `.sub`,
no `.callout`: the body (1184 × 464) holds one figure container of 1184 ×
462. A **dark dashboard surface** (`--night`, 1184 × 398) drawn in Grafana's
style, and under it, on the light canvas, the **collection strip**
(1184 × 60).

1. **Chrome.** Title row (36 px, `--teal-900`): the Grafana mark (an
   `<img>`), `InnerSource strategy review`, and the persistent label
   `Proposed dashboard · Illustrative data` (every state, and print). Scope
   bar (28 px) of `label | value` chips with no dropdown carets (displayed
   scope, not controls): `◷ Q1–Q3 2026 · quarterly` · `Baseline | Q1 2026` ·
   `Companies | A · B · C` · `Artifacts | shared platform + optional
   capabilities`. Two rotated row labels in a 20 px gutter: `LAGGING` (top
   row) and `LEADING` (bottom row).
2. **P1 · Is shared work being reused?** (top left, 796 × 160). Hero line
   `4 teams` *reuse work contributed by another company*, references
   `▲ Q2: 2 · Q1 baseline: 0`. A matrix: header `[A] company A` ·
   `[B] company B` · `[C] company C`; rows `shared platform` `by [H]` →
   `A1 A2 A3 A4` · `B1 B2 B3` · `C1 C2 C3`; `reviewer agent` `by [H]` →
   `A3 A4` `since Q1` · `evidence pending` · `off`; `gateway autoscaling`
   `by [B]` → `A1 A2` `since Q3` · `B1 B2` `own` · `C1 C2` `since Q2`. Cell
   states, each readable without colour: a filled chip = confirmed in use;
   an outlined chip followed by `own` = the producer's own use (visible, not
   counted); a dashed box `evidence pending` = enabled, no operational
   evidence yet (not counted, not zero); the word `off` = eligible, not
   enabled. The headline is the four filled chips of the last row outside B.
3. **P4 · Is reuse improving delivery?** (top right, 332 × 160). `17 days`
   *request → usable* · `▼ 9 days vs Q1 baseline` · two bars from a common
   zero, `built alone · Q1` `26 d` and `reused · Q3` `17 d` ·
   `◌ guardrail: day 20 of 30`.
4. **P2 · Who works on the shared artifacts?** (bottom left, 426 × 158).
   `19 people in Q3 · Q1 baseline: 14`. Three bars of unit blocks, one block
   per person with its company letter, fixed order A · B · C · H, the total
   at the row end and a white tick at the Q1 count: `maintainers` A A · B B
   · C C `6`; `Trusted Committers` A · C · H H H H `6`; `contributors` A A ·
   B B B · C C `7`. Legend `[H] holding platform team` · `┃ Q1 baseline`.
5. **P3 · Are consumers being heard?** (bottom middle, 362 × 158). `6 of 18`
   *issues got a decision* · `raised by 8 of 10 consumer teams`. Three
   stacked bars, the count in every segment and the total at the end: `Q1`
   6 · 2 · 2 `10`; `Q2` 7 · 3 · 4 `14`; `Q3` 6 · 3 · 9 `18`. Legend
   `decided` · `replied` · `no human reply` (the only red).
6. **The response slot** (bottom right, 332 × 158, at the end of the leading
   row, next to P3). States 0–2: a dashed placeholder, `Management response`
   / `to be decided in this review`. State 3: a yellow card (the only
   yellow), `Management response` / **Broaden Trusted Committer review
   coverage before accelerating onboarding.** / *Measure shared value, then
   act on the bottleneck.*, with a pointer into P3's Q3 bar.
7. **The collection strip** (light canvas, deck box vocabulary, orthogonal
   connectors): line 1 `Git-host events` + `release/configuration records` +
   `operational evidence`; a collector; line 2 `scheduled aggregation` →
   `reporting database` → `Grafana` (with the mark), and a return line into
   the dashboard; label `Proposed implementation: nothing is provisioned`.
8. **The evidence drawer** (state 2 only, 1160 × 158, over the leading row;
   it opens from the `gateway autoscaling` × company A cell, the matrix's
   last row): four record cards, each tied by a vertical line to the source
   chip directly under it (table below).

Colour roles (tokens only): company A `--p1-sky-deep`, B `--p1-rose-deep`,
C `--p1-lilac-deep` (slide 14's three hues in a deeper step for the dark
surface; palette check passed on `--night`), always with the letter or team
code on the mark; the holding platform team is a neutral outlined block or
tag with the letter `H`; `decided` `--teal-100`, `replied` an outline in
`--teal-400`, `no human reply` `--bad`; the baseline bar `--teal-400`, the
measured bar `--teal-100`; `--ok` only on the tick of the confirmed-use card
and of P1's evidence crumb; `--yellow` only on the response. Type floor: 17
px for questions, values, counts, team codes and baselines; 15 for ticks,
tags and legends; 13 only for the window tags. Pixel budget, panel anatomy
and the motion score are in the roadmap fiche (08f).

**Steps (3 advances).** 0 the review is established: chrome, scope, label,
row labels, the four questions with the words of each hero line, the
matrix's row and column heads, role labels, quarter ticks, legends, the
dashed response slot, the strip; no numbers, chips, blocks or bars · 1 the
four panels' data enter as one dashboard state, in the spoken order P1 → P4
→ P2 → P3; numbers at their final value, nothing counts up, no bar grows ·
2 the `gateway autoscaling` × A cell is ringed, P4 dims, the drawer opens
from under the cell over the leading row, its cards in order, tied to the
three lit source chips of the strip · 3 the drawer is gone and the whole
dashboard is back; P3 and P2's Trusted Committer row are ringed; a 15 px
crumb in P1's title bar reads `✓ gateway autoscaling: B → v1.5.0 → A1, A2
in use`; the response card lands. Print and reduced motion show the
complete final state (state 3, no drawer).

**Hover (panel 2 only; optional, never essential; keys 1–3; from step 1).**
Picking a role row dims the other two and swaps P2's hero line and legend
for two lines: maintainers — `keep their own company's overlay` /
`A 2 · B 2 · C 2 · on: each company's sheet`; Trusted Committers — `review
and merge on the paths they own` / `A 1 base/** · C 1 policies/** · H 4 ·
B none`; contributors — `open pull requests on shared artifacts` /
`A 2 · B 3 · C 2 · platform, gateway autoscaling`.

**Content.** Kicker · h2 · dashboard chrome and scope · four panels (matrix,
two bars, unit-block bars, stacked bars) · response slot and card ·
collection strip · evidence drawer · hover lines. Sources: the user's brief
`prompts/15-slide.md` and the redefinition of panels 1–3 (5 Nov 2026);
`prompts/17-slide-prompt.md` l. 46–64; §08a (companies A · B · C); §08c
(`reviewer-agent v0.3`, the marketplace); §08d (B's `+ gateway autoscaling`
→ PR → `merged` · `v1.5.0`; A enables the reviewer agent; "A and B stay on
1.4.0 until they bump"); §08e (the seats and the *on for whom?*
switchboard); `abstract.md` paragraph 3. Everything numeric comes from the
synthetic dataset below.

**Panel definitions.** Window = calendar quarter; period Q1–Q3 2026, as of
30 Sep 2026; baseline = Q1 2026, the first measured window (a reference, not
a target). Units are teams, people or issues; no person is named and no
per-person figure exists.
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
- **P4 (lagging)** — `usable in production − request accepted`, in days, for
  the same capability at the same scope (`gateway autoscaling` on one
  production ingress gateway): reused in Q3 against the stated baseline,
  built alone in Q1. Guardrail in the interpretation: no rollback or
  incident attributed to the capability in the 30 days after usable; while
  those days run it reads *open* and is drawn hollow. One comparable pair:
  an observation, never a causal claim, no hours or money.
- **P2 (leading)** — people active on the shared artifacts in the window, by
  role and company; one person, one role per window, the highest exercised:
  Trusted Committer (reviewed or merged on a path they own) > maintainer
  (changed their own company's overlay of the shared platform; slide 14's
  sense) > contributor (opened a pull request on a shared artifact). Active
  = a recorded event in the window; repository membership counts for
  nothing. One bar per role, segmented by company, because the response acts
  on one role and its bar must be readable on its own.
- **P3 (leading)** — issues raised on the shared artifacts by people in
  consumer teams, per quarter raised, by status at quarter end: **decided**
  = a recorded human decision (accepted and shipped, accepted and scheduled,
  or declined with a stated reason: declined with a reason is heard);
  **replied** = a human answered, no decision recorded (answered is not
  agreed); **no human reply** = nothing but bot acknowledgements, or nothing.
  Headline: decided / raised. Participation: teams that raised at least one
  issue. Unanswered work sits inside the bar, never behind completed work.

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

**Derivation table** (on-screen value → rows and arithmetic)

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

**Spoken.** (planner's draft, r2, 5 Nov 2026; Juan David ⚠; 251 words + the bridge's 14 ≈ 1:45; the cues in italics)
> We would know from a review like this one. Success: teams reuse what other companies build, every company works on the shared artifacts, consumers are heard, and delivery gets shorter. Every number here is illustrative: a proposed dashboard, not one we run. *(→ 1: the four panels fill)* Who uses it? All ten teams run the shared platform; four teams in two companies reuse gateway autoscaling, company B's contribution. The same capability took seventeen days against a baseline of twenty-six, with the reliability check still open. Those are outcomes; they lag. These lead. Who works on it? Nineteen people. Contributors are growing; Trusted Committers are six, four in one team, none in company B. Are consumers heard? Eighteen issues raised: six got a decision, nine have no human reply. *(→ 2: the drawer opens from company A's cell, tied to the strip)* Where does one cell come from? Open gateway autoscaling at company A. Company B's pull request. The shared release that carries it. Company A's configuration, pinned to that release with the switch on, a quarter after the table you saw. Operational evidence that two teams run it. A merge is not adoption, a pin is not use: only the fourth record counts. A scheduled job links those records by capability, team and company, version and timestamp into a reporting database. Grafana draws that model; it infers nothing. *(→ 3: the drawer closes; the issues panel and the Trusted Committer bar are ringed; the response lands)* Mixed signals do not average out; they point at a bottleneck. Reuse is growing, the people who decide are not, and consumers are waiting. So: broaden Trusted Committer review coverage before accelerating onboarding. Measure shared value, then act on the bottleneck.

Bridge to 09 (slide 16, which opens "When we say platform we mean a bundle"), the notes' last spoken paragraph:
> That is how we would know. Now, what exactly is the platform they share?

Trim order: "with the reliability check still open" (it stays on screen) → "These lead." → "Company B's pull request." merged into the next sentence.

**Definitions (for the notes, after the script).** The panel definitions above in prose, plus: **what aggregation does**: a scheduled job joins git-host events, release and configuration records and operational evidence on capability identifier, team and company identity, release version and timestamp, and writes one reporting model; Grafana visualises that model and does not infer adoption or shared value. **Distribution and reciprocity**: every team runs the shared platform (distribution); only `gateway autoscaling` was built by one company and is used by others (reciprocal collaboration). **Why the response follows**: contributors went from 4 to 7 and issues from 10 to 18 while Trusted Committers went from 5 to 6, four of them in the holding platform team and none in company B, which has three contributors and raised six issues; issues wait for a Trusted Committer of the path to decide. **Issue detail**: Q3's issues by company A 7 · B 6 · C 5; decisions were 2 shipped, 3 scheduled, 1 declined with a reason; four of the nine without a human reply are older than 30 days. **Verbatim**: A merge is not adoption. A version pin alone is not active use. Synced alone is not value, health or compliance.

**Honesty / verify (= the fragment's `warn`).** ⚠ Spoken text is the planner's draft (5 Nov 2026, revision 2), voice **Juan David ⚠ proposed, not confirmed**; 251 words + bridge. · **All data on this slide is illustrative**: a synthetic dataset written for the talk; no organisation's results, no benchmark, no target. · **Proposed dashboard, proposed implementation: nothing is provisioned**; never "we run this". · A drawing in Grafana's style with the project's official mark, not a screenshot; the scope chips show scope, they are not controls. · Companies A / B / C, team codes A1–C3, `holding/platform`, `gateway autoscaling`, `reviewer agent`, PR #212, `v1.5.0`, dates and counts are illustrative and agree with 08c, 08d and 08e; **slide 14's switchboard is read as the Q2 snapshot (A off); company A's adoption is in Q3**. That the holding platform team built the reviewer agent is this dataset's assumption. Slide 14's incident example is not in the dataset. · **Team attribution** assumes operational evidence can be mapped to teams (workload or namespace ownership): a proposed input. · **People**: counts by role and company only; no names, no per-person figures, no rankings, scores or quotas; a real deployment must aggregate or suppress cells of one person. · **Heard** means a recorded human decision, including a decline with a stated reason; a reply is not a decision; bot acknowledgements count for nothing. · **No causation**: one like-for-like delivery pair against a stated baseline, guardrail still open. · **Missing evidence** is named and drawn hollow or dashed (`evidence pending`, `guardrail: day 20 of 30`), never as zero or as a pass. · Optional capabilities are not expected of every team (no denominator on the headline); mandatory controls are not a row. · *Synced* proves neither use, value, health nor compliance. · The talk's proposed scorecard, not a named standard. · **Colour**: company colours are slide 14's three hues in a deeper step for the dark surface (`--p1-*-deep`, palette check passed), identity doubled by the letter on every mark; the holding platform team is a neutral outlined `H`; one red series, one green tick, one yellow element. · Hover on the role bars only (keys 1–3); print and reduced motion show the complete final state. · Sources: `slides.md §08f`; `prompts/15-slide.md` and the user's redefinition of panels 1–3 (5 Nov 2026); `prompts/17-slide-prompt.md` l. 46–64.

**Bridges.** **08e → 08f** (approved by the user on 5 Nov 2026; the only
adjacent edit): 08e's closing spoken line changes from *"That is the
agreement between people. Now, what exactly is the platform they share?"* to
*"That is the agreement between people. How would we know it is working?"*
(one line of 08e's notes, fragment l. 63; nothing else on 14). **08f → 09**:
*"That is how we would know. Now, what exactly is the platform they share?"*
(09 unchanged). The latent bridge to a future adoption-roadmap slide
(`prompts/18-slide-prompt.md`) is no longer in this slide's notes.

**Built (r2, 5 Nov 2026).** Fragment `deck/slides/08f-shared-value.html`
(class `p08f`, `content light`, `data-time="1:40"`, 3 advances), built in
place by the builder, with three figures by the artist from one brief and no
figure round: `deck/figures/08f-shared-value-issues.svg`,
`08f-shared-value-delivery.svg`, `08f-shared-value-collect.svg`. The old
`08f-shared-value-route.svg` is in `deck/removed/`.
**Review** (the same reviewer, two rounds): r0 conforme · 4/5/5/4/4, approved
with five polish points → builder round 1 → **r1 conforme · 4/5/5/5/5,
approved**, nothing pending. The reviewer recomputed every on-screen and
spoken number from T0–T6: all agree.
**Integration** (manager, 5 Nov 2026): `presentation.html` 30 slides,
476 196 bytes, AUDIT OK on all 30 (slide 15 max-bottom 651 / 654, 3 steps);
still on-screen **15**, between 08e (14) and 09 (16). 08e's closing spoken
line is applied in its fragment (l. 63). The shell and brief §2 gained
`--p1-sky-deep` · `--p1-rose-deep` · `--p1-lilac-deep` (the user's «Ok, we
may reuse the colors», read by the manager as approval of slide 14's hues
in a deeper step, and said so to the user).
**Deltas of the build against the approved plan** (the plan above stands for
content; these correct its geometry and mechanics): (1) the drawer's title
bar has no `4 evidence records, illustrative` subtitle (the manager's cut
for width); (2) the holding team's `H` blocks and tags are outlined in
`--teal-200`, white letter, no fill; (3) state 0: the dashboard enters as
one piece and the strip fades at 500 ms, with no separate stagger of panel
frames; (4) step 1: one overlay group per panel (`div.dat`,
`data-step="1"`: the hero number, its reference and the panel's chart
content) over a base layer that holds the words visible at state 0, with
invisible spacer copies; six pieces plus the two SVG bar groups, panels
140 ms apart in the order P1 → P4 → P2 → P3, the reveal complete at about
1.04 s; (5) the drawer as built: `data-step="2"` + `data-dim-at="3"` with
`.p08f .dw.dim { display: none }` (absent in print); the A-cell ring and
panel 4's dimming on a `data-lit-at="2"` / `data-dim-at="3"` pair; the ties
hidden with `:has(.dw.dim)`; the source chips thicken with
`:has(.dw.on:not(.dim))`; (6) step 3: rings on panel 3 and on panel 2's
Trusted Committer row (`data-lit-at="3"`), the evidence crumb fades into
panel 1's title bar, the response pops at 700 ms over the dashed slot, its
pointer at top 121.5 (the centre of the Q3 bar); (7) the collection strip
sits 3 px lower than planned (top 389), with about 7 px of air under the
dashboard; the arrow into `scheduled aggregation` leaves the bus at x 456
and enters from the left; ties in `--teal-200`; panel 4's zero line in
`--teal-400`; (8) `PR #212` is written `PR &#35;212` in the source (the
validator reads `#212` as a hex colour); (9) the hollow marks before
`guardrail: day 20 of 30`, `not adoption yet` and `pinned, not yet in use`
are drawn shapes (`span.hol`), not the text glyphs `◌` / `○`, and panel 3's
legend is HTML beside the SVG bars; (10) an optional polish point was not
taken: at state 0 panel 2's hero words sit after the reserved gap.
**Checked and not checked**: print (`?print=1`) shows state 3 without the
drawer; the hover on panel 2 (keys 1–3, gated from step 1, hidden in print)
was verified by key pins and forced copies only; back, jump, rapid advance
and replay were driven by the builder through key-dispatch DOM dumps and
checked by the reviewer through the audit line and the code, not
interactively; CSS transitions (chip stroke, row dimming) are not frozen by
`render.mjs --mid`, so only stable states and the shell's entrances were
photographed. The 4 Nov build is described in
`deck/removed/08f-shared-value-r1.slides-section.md`.

