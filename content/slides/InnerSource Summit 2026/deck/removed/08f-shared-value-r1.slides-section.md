## 08f · shared-value — *Measure shared value, not repo activity: one improvement travels from company B to the shared platform and on to company A — contribution, release, adoption evidence — and the four questions of the proposed scorecard are posted where that evidence would be observed: is it reused, do consumers contribute, can collaboration last, does reuse help delivery* (1:40 · JD ⚠)

**Why this slide.** New on 4 Nov 2026 (night), on the user's brief in
`prompts/17-slide-prompt.md`; the plan (roadmap fiche 08f) was approved by
the user with «Go!» the same night. 13 shows how companies share a platform
(08d), 14 who decides what (08e); this slide answers the program lead's
question: *"How would an InnerSource program lead know that the strategy is
creating shared value?"* Single takeaway: **measure whether improvements
travel, not just whether repositories grow.** It separates successful
platform distribution (every company consumes it) from reciprocal
collaboration (improvements travel both ways): both matter, they are not the
same outcome. Position: audience-visible slide **15**, inserted behind 08e
(14) and before 09 (15 → **16**); 09–23 move from 15–29 to **16–30**; **30
slides**. It is the «17» of the brief's proposed continuation (14 decision
rights · 15 demo · 16 community · 17 metrics · 18 roadmap · 19 closing ·
20 Q&A): only 14 (08e) exists today; there is no fragment and no brief for a
demo or a community slide (`prompts/` has 12, 14, 17, 18, 19, 20); if they
ever arrive they sort as `08e1-` / `08e2-`, between `08e-` and `08f-`, with
nothing renamed. Real neighbours: 08e before, 09 after; the slide leans on no
demo ("as you just saw" is forbidden). File `deck/slides/08f-shared-value.html`
(class `p08f`), figure `deck/figures/08f-shared-value-route.svg` (ids `f08f-…`,
1184 × 400, `@figure`). Deck ≈ 33:20 → **≈ 35:00** at 1:40 (the user said on
3 Nov that the length does not worry him; nothing is cut).

**On screen.** `content light` (the same white street as 13 and 14 in
daylight; the pastel façades, the one yellow sign and the one red warning
read on white; cost: 13 · 14 · 15 · 16 · 17 are five light canvases in a row
until 18 = 11, dark; `content dark` as on 12 was the alternative — went with
the planner's recommendation, unanswered). Kicker **Part 4 · The platform as
a framework** (closes the framework trio: 13 share it · 14 decide · 15
measure; non-sequential kickers 3 → 4 → 3 → 4 were already accepted by the
user, so 16 (09) returns to *Part 3 · GitOps*). h2 **Measure shared value,
*not repo activity*** (40 characters, the brief's suggested title as is;
`em` on the second half as on 08d / 08e). `.sub` (20 px, muted, one line,
step 0): **How would an InnerSource program lead know the strategy is
creating shared value?**

*The scene* — full-width figure `deck/figures/08f-shared-value-route.svg`
(artist's, `svg.dia` 1184 × 400, light background), model **a path with
three stations: the delivery route of one improvement**. The *world* is the
neighbourhood of 12 · 13 · 14 (the same street, the companies' buildings
with glass windows and mullions as on 12, pastel façades A `--p1-sky` · B
`--p1-rose`), but the scene is new: no drawing table, no blueprint, no oval
table — a street with three buildings and a crate that travels. Centre-left,
**the shared platform** as a depot (façade `--p1-cream`; the one yellow on
its sign, **the shared platform** · *kept by Trusted Committers*, with the
InnerSource Commons mark as an `<img>`), with a **reception** on the left
(a window with a tray of envelopes: contributions come in here, and here is
where one measures how long they wait for a human reply) and a **loading
dock** on the right (releases leave here; plate `release v1.5.0`). To the
right, **company A** (`*.company-a.example`) and, further right, **company B**
(`*.company-b.example`), the same silhouette as 08d's buildings. The crate
**`gateway autoscaling`** (08d's / 08e's improvement, illustrative) leaves
B's door, climbs to the **high dashed rail** (*contribute back (PR)*, an
orthogonal path `M1024,250 V72 H176 V230`), reaches the depot's reception
(**post 1: contribution**), leaves the dock as `release v1.5.0` (**post 2:
release**, with a deliberate pause: a release is not yet anyone's result)
and rides the street along a **solid route** (`M336,372 H520 V300`,
`#ar-teal`; *consume · pinned* above the segment, *time to adoption* in
italics under it) to A's door, where `ref v1.5.0 · confirmed in use` appears
(**post 3: adoption evidence**). The three **observation posts** are poles
with a white board (`.ttl` 17): **contribution** · **release** · **adoption
evidence** — what would be observed, not proof stamps. On the street,
between the depot and A, **`you · program lead`** (a person in elevation,
head and torso in teal-700, a clipboard in hand; label 17 px): the spot one
counts from. The **headline indicator** is a white plate with a teal-700
border, 440 × 56, centred over A's roof (y ≈ 4–60; the high rail passes at
y 72), `.ttl.lg` 20 in two lines: **Improvements contributed by one company
and reused by another** (step 1). The **four question boards** (`.box.w`
280 × 72; question `.ttl` 20 bold + one evidence line `.txt.lg` 17, two
rows at most) hang on the façade where their evidence would be observed:

| # | question (literal) | evidence line (literal) | where | step |
|---|---|---|---|---|
| Q1 | **Is it reused?** | *active consumers · improvements adopted across companies* | company A's façade, top (beside `ref v1.5.0 · confirmed in use`) | 1 |
| Q2 | **Do consumers contribute?** | *contributing teams outside the owning team · teams that return* | company B's façade (where the crate left from) | 2 |
| Q3 | **Can collaboration last?** | *time to a first human reply* | the depot's façade, over the reception | 2 |
| Q4 | **Does reuse help delivery?** | *time to deliver a comparable capability, against a baseline* | company A's façade, bottom | 3 |

The **warning** (the only red, step 3, 17 px, hung under the reception, the
tray's envelopes turning to a red outline): **`watch for: unanswered work ·
review resting on one or two people`**. `callout` (step 3): **Measure
whether improvements travel, not just whether repositories grow.** Other
literal labels: *reception* (`.lab.lg` 15, the only text under 17 px,
secondary) · *loading dock* · `release v1.5.0` · `ref v1.5.0 · confirmed in
use` · *contribute back (PR)* · *consume · pinned* · *time to adoption*.
Nothing under each site on the ground (no *Argo CD · reconciles*: deployment
is not what is measured here). Not on screen: numbers, percentages, targets,
counts, returns, a success story, proof stamps or check marks, a leaderboard,
gauges, a separate table (the four boards *are* the scorecard, posted in
place; a table would duplicate them), green (the merge is the crate entering
the depot, not a `merged` pill: a merge must not instantly produce a
consumer-success marker), Argo CD or *in sync* ("synced" does not prove
adoption). Colours: yellow = the depot's sign only; red = the warning only
(plus the unanswered envelopes); no green; pastel A sky · B rose · depot
cream (mint avoided). Logos as `<img>` overlays: the InnerSource Commons
mark only. Sizes: questions 20 · evidence lines, posts, pins, rail labels,
plates, warning, `you · program lead` 17 · *reception* 15 · nothing under
12.5. Connectors: dashed = contribution (PR), solid with its pin = a release
consumed; only those two, orthogonal (H / V), and an arrowhead only where
something really travels (the crate).

*Steps* (**3 presenter advances**, the brief's states 0–3; one dominant
mechanism: **trace one improvement along the route, then reveal the
evidence attached to its journey**; a `flow` with three separate landings —
release and adoption never appear in the same instant; print and reduced
motion show the complete final state): **0** the street, the depot with its
yellow sign (ISC mark `pop` 400), company A, company B (`stagger` 90 ms),
`you · program lead` (`enter` 900), the `.sub` with the h2 (≈ 1.4 s; no post,
no board, no red) · **1** the crate `pop`s at B's door (0); `flow` along the
dashed rail (linear dot, 0 → 1100 ms); **post 1 contribution** `pop`s at the
reception (1100); **pause** 600 ms; `release v1.5.0` and **post 2 release**
`pop` at the dock (1700); second `flow` along the street (1900 → 2700), the
crate **rides with the dot** (`ride`) to A's door; `ref v1.5.0 · confirmed
in use` (2800) and **post 3 adoption evidence** (2950) `pop`; **board Q1**
`enter`s (3200); the **headline plate** `pop`s (3500) (≈ 3.8 s: the longest
step of the deck with 08d's, justified — it *is* the mechanism) · **2**
**board Q2** on B (0) and **board Q3** over the reception (450) `enter`; the
two ends of the dashed rail pulse once (`data-lit-at="2"`, 600 ms) (≈ 1.2 s)
· **3** **board Q4** on A (0); the **red warning** `pop`s under the reception
(900) and the envelopes turn to a red outline (`data-lit-at="3"`, 400 ms
transition); the **callout** `enter`s (1900) (≈ 2.4 s). **Hover** (optional,
never essential; brief §7.2; keys 1–4 = Q1 · Q2 · Q3 · Q4 in DOM order,
active from the step each board enters): pointing at a board opens, over the
centre of the street, a 17 px card **where it would come from** with the
proposed sources, and dims the other boards to .42 — Q1 `consumer config:
ref v1.5.0 · operational evidence of use · not clones, stars or downloads` ·
Q2 `review history: authors outside the owning team · the same team again,
next window` · Q3 `review history: first human reply · open items without
one · reviews per person` · Q4 `two comparable capabilities, request →
usable · your own baseline · short interviews`. No click widgets; keys to be
checked in rehearsal.

**Content.** Kicker · h2 · `.sub` · the headline indicator · three
buildings with names and door plates · reception · loading dock · the crate
`gateway autoscaling` · two rails (*contribute back (PR)* dashed · *consume ·
pinned* + *time to adoption* solid) · three posts (*contribution · release ·
adoption evidence*) · `release v1.5.0` · `ref v1.5.0 · confirmed in use` ·
`you · program lead` · four question boards with one evidence line each ·
the red warning · callout, all as above. Everything the boards, the plate
and the warning say is the talk's proposed scorecard, a recommendation —
never a measured finding.

**Spoken.** (planner's draft, ≈ 245 words ≈ 1:38; the cues in italics)
> How would a program lead know this is working? Not by counting
> repositories, commits or stars. The thing worth measuring is whether an
> improvement travels. Same street as before: company A, the shared
> platform, company B. *(→ 1: the crate leaves B, runs the dashed rail to
> the reception, leaves the dock as release 1.5.0, rides the street to A's
> door; the headline plate pops)* Follow one improvement. B's team writes
> gateway autoscaling and sends it to the shared platform as a pull request.
> That is a contribution. Trusted Committers merge it and it leaves the dock
> as release 1.5.0. That is a release, and it is not yet a result for anyone.
> At the table, A had not switched it on. One window later, A bumps its pin,
> flips the switch, and we can see it in use. That is adoption evidence. One
> improvement, contributed by one company and reused by another: that is the
> headline indicator. Everything else reads around that route. *(→ 2: the
> boards on B and on the reception)* Do consumers contribute? Teams outside
> the owning team, and teams that come back in a later window. Can
> collaboration last? How long until a first human reply, not a bot. Those
> are leading signals: you see them early. *(→ 3: the board under A; the red
> warning on the reception; the callout)* Does reuse help delivery? Compare
> the time to a comparable capability with your own baseline, and tell the
> story of the work you did not do twice. That one lags; it arrives later.
> And one warning: unanswered work, and review resting on one or two people.
> That is how a shared platform quietly turns back into a central team. So:
> a baseline, trends, and short conversations with maintainers and
> contributors to read them. This is the proposed scorecard, not a dashboard
> we run. Measure whether improvements travel, not just whether repositories
> grow.

Bridge to 09 (the real neighbour), the notes' last paragraph: *"That is
what you would measure. Now, what exactly is the platform they share?"* (09
opens "When we say platform we mean a bundle").

**Definitions (operational, for the notes after the script; what the
speaker answers if asked; all of them proposed, none implemented).**
- **Window and unit** — one observation window (e.g. a quarter) and one unit
  per measure, stated with it: *company* for reuse and delivery, *team* for
  contribution and response; repository membership alone is not
  participation.
- **Active consumer** — a company with confirmed use of a shared capability
  inside the window (its overlay pins a release that ships it *and*
  operational evidence that it runs), not a clone, star, download or stale
  dependency reference.
- **Cross-company reuse** — one improvement counted once, linked as
  contribution → release → a *different* company's adoption evidence (its
  version-bump PR plus a deployment / use confirmation); the producer's own
  deployment is not reuse; the same improvement is not multiplied by its
  commit count.
- **Release age / time to adoption** — recorded per release so a recent
  improvement without adopters yet is not read as failure (08e's switchboard
  is a snapshot: A was off; this slide's adoption is a later window).
- **Contribution** — useful code, policy, documentation and review work;
  each measured in its own way (a docs or review contribution needs no
  release or runtime event).
- **Return** — the same team contributes again in a later, defined window;
  one burst is not sustained participation.
- **Response time** — from the moment a contribution or help request is
  ready for attention to the first *meaningful human* response (not a bot
  acknowledgement); surface open / unanswered work, not only merges;
  decision time and review load are supporting diagnostics.
- **Delivery benefit** — time from a consistent request / readiness point to
  usable delivery, for similar capabilities, against a baseline with its
  context and a concrete account of duplicated work avoided; no experimental
  proof, no fabricated hours saved.
- **Bottlenecks** — project-level review-load distribution and maintainer
  feedback; never individual rankings, contribution quotas or productivity
  scores.
- **Evidence sources (proposed inputs, not an implemented dashboard)** —
  repository and review history, releases, consumer configuration and
  operational evidence, short contributor / maintainer interviews.
- **Reading them** — baseline first, then trends, interpreted with
  qualitative feedback; responsiveness and participation lead, reuse and
  delivery benefit lag.
- **Operational signals** — deployment frequency, sync status, health and
  compliance stay useful but none alone measures InnerSource success;
  *synced* proves neither adoption value nor health nor compliance.

**Honesty / verify (= the fragment's `warn`).** ⚠ Spoken text is the
planner's draft (4 Nov 2026, night); the plan was **approved by the user
with «Go!» on 4 Nov 2026 night; voice, adopter and canvas went with the
planner's recommendation, unanswered**: voice **Juan David ⚠ proposed**
(the slide's question is the InnerSource Program Lead's, the title 02 gives
him; the hand-off from Oscar is a question — alternative **Oscar**, no
one-slide cameo; to confirm with the speakers); ≈ 245 words ≈ 1:38 at 1:40
(trim order: "Not by counting repositories, commits or stars" → "Those are
leading signals: you see them early" → "That is how a shared platform
quietly turns back into a central team"); deck ≈ 33:20 → ≈ 35:00 with 30
slides. · **The talk's proposed scorecard, not a named industry standard**;
nothing on this slide is a measured result: no numbers, percentages,
targets, adoption counts, financial returns or production success story;
the three posts are *what would be observed*, not proof stamps; "proposed
inputs", never "we run this" (the script says "not a dashboard we run"). ·
Companies A / B, `gateway autoscaling`, `v1.5.0`, `*.company-a/b.example`
are illustrative (08d's and 08e's). **Consistency with 08e**: its
switchboard shows autoscaling **A off**; here A adopts it **in a later
window** (said aloud: "At the table, A had not switched it on. One window
later…") — the time-to-adoption point, not a contradiction; alternative,
unanswered: company C as the adopter (08e: C on) or another improvement. ·
**No causality claimed**: the delivery-time comparison is paired with a
baseline, context and the account of duplicated work avoided; it is a
lagging signal. · **"Synced" does not prove adoption** (nor health nor
compliance): hence no Argo CD and no *in sync* pill on screen; adoption
evidence = the consumer's version-bump PR + confirmation of use. · **No
green**: the merge is the crate entering the depot, not a success marker. ·
**Contribution** includes docs / policy / review; the crate is one kind. ·
**External frameworks**: none is attributed; if asked about DORA (04 names
"DevOps & DORA" as a level) or InnerSource Commons metrics material, say
"verify before citing" — the delivery-time comparison is not presented as a
DORA metric and no InnerSource Commons metrics pattern is claimed. ·
**People**: no individual rankings, quotas or employee productivity scores;
review concentration is a project-level diagnostic. · The red warning names
a failure mode (unanswered work, review on one or two people), echoing 21's
"No Trusted Committers from subsidiaries → a central team", not an observed
finding. · Pastel `--p1-*` on the façades (brief §2's illustration
exception; A sky · B rose · depot cream; mint avoided); the one yellow is
the depot's sign; the one red is the warning. · Hover optional (keys 1–4);
print and reduced motion show the complete final state. · Logos as `<img>`
overlays: InnerSource Commons only. · **Overlap (reported, not edited)**:
08d tells the mechanism of the same improvement (B → PR → `v1.5.0`; "A and B
stay on 1.4.0 until they bump"), 08f observes it and uses "until they bump"
as *time to adoption*; 08e fixes `gateway autoscaling` A off · B on · C on;
03 gives the arrow grammar reused here; 13's *Merge + tag* and *Bump* are
posts 2–3 seen as evidence; 04's "each company builds its platform again …
same outage · same audit finding" is Q4's narrative baseline; 21's forks /
"no Trusted Committers from subsidiaries" is the reverse of Q2 and of the
warning; 19, 20 and 22 measure nothing — 08f is the deck's only measurement
slide (20 could, at closing, mention "measure one cycle per stage" in its
notes: proposed, not applied).

**Bridges.** **08e → 08f** (proposed, **not applied**; 08e is not touched;
precedent: 08d's demo paragraph still awaits the user's decision): 08e's
current last line, "That is the agreement between people. Now, what exactly
is the platform they share?", points at 09 and will be out of date →
proposed: *"That is the agreement between people. How would you know it is
working?"* (with Juan David on 08f: *"…Juan David, how would a program lead
know it is working?"*, and he opens "Not by counting repositories…").
**08f → 09** (the real neighbour, the notes' last paragraph): *"That is what
you would measure. Now, what exactly is the platform they share?"* (the
question that closes 08e today moves to close 08f; 09 unchanged). **08f →
the future 18** (`prompts/18-slide-prompt.md`, adoption roadmap, not built;
latent, activated when it exists): *"We do not need every company on the
platform to start learning. We need one capability, two teams, and one
complete contribution-and-reuse cycle."* (it depends on no demo; it could
already be spoken as the penultimate sentence, before the bridge to 09, if
the user wants it).

**Built (4 Nov 2026 night).** Fragment `deck/slides/08f-shared-value.html`
(header comment «08f · MEASURE SHARED VALUE, NOT REPO ACTIVITY»; class
`p08f`, canvas `content light`; `data-title` = the section title above, 353
characters; `data-time` **1:40**; builder Opus **with an artist**, figure
`deck/figures/08f-shared-value-route.svg` embedded with `<!-- @figure -->`,
viewBox **1184 × 388** (planned 400); the ISC mark as an `<img>` overlay).
**The «Go!»**: the user approved the fiche without answering its three
questions, so the planner's recommendations went in and are flagged in the
`warn`: voice Juan David ⚠ · adopter company A «one window later» ⚠ · light
canvas ⚠; the bridge 08e → 08f stays a proposal, not applied (08e untouched,
its last line still points at 09). **Rounds**: one figure round with the
artist (glass windows behind the boards; the dock gate visible under the
plate); the figure changes of review round 1 were made by the builder in the
SVG and the artist's second round was cancelled without writing. Reviewer r0
**fidelity not conforme (only the placement of the headline indicator) ·
3/4/4/3/4 iterate** — five points: the indicator plate hung from the depot's
roof instead of centred over A; the dashed rail at y 14 read as a frame; the
resting crate covered the lower half of A's door; the mid-route dot hung on
«ref v1.5.0 ·»; 7 px of air between the warning and the callout → **r1
conforme · 4/4/5/4/4 approved**, plus two polishes applied by the builder (the
crate reappeared over the `release v1.5.0` plate during the release pause: it
now reappears on the street under the dock; the lead's label reads `you` /
`· program lead`). Print (`?print=1`) checked by the reviewer in r0 and r1:
complete final state, crate on the kerb in front of A's door, no hover cards.
Hover validated on forced copies only (`deck/out/hov/08f-q1..q4.html`;
rehearsal: keys 1–4). **What the installed fragment changed against the plan**
(twelve deltas, all installed): (1) the headline indicator plate **on one
line** (≈ 650 px, x 300–948 × y 2–36, centred on x 624 over A), no legs down
to the depot; (2) the PR rail at **y 48**, under the plate
(`M848,272 H822 V48 H12 V276 H40`), its label `contribute back (PR)` on a
white ground over the depot; (3) the façades of A and B with a cornice at
y 54 (boards Q1 / Q2 at y 90–162, Q4 at 166–238, ground floors 242–296), the
depot up to y 64 with one row of windows above the yellow sign; (4) the
**resting crate on the kerb in front of A's door** (x 645–835 × y 326–356),
the whole door visible, route `M360,296 V341 H643` entering the crate's left
side, the *adoption evidence* post 58 px to the left (x 482–633); (5) A's pin
on two lines, `ref v1.5.0` / `· confirmed in use`; (6) `you` / `· program
lead` on two lines; (7) the red warning at y 333–374, x 24–344 (≈ 19 px to
the callout); (8) the figure 388 high, not 400 (`.sub` + callout = 84 px of
the body; the `.sub` needed the selector `.p08f.slide.content .sub`); (9)
step 1 ≈ **4.4 s**, not 3.8 (the 600 ms pause kept; the crate travels with
`@keyframes p08f-crate`, 3100 ms linear, guarded for `reduce-motion` /
`print-mode`; the rails use `flow` with `data-nodot`: only the crate travels;
release ≈ 2180 ms and adoption ≈ 3150 ms never coincide); (10) the hover
cards moved to x 348–1028 × y 304–384 so they do not cover the warning; (11)
the figure's boxes do not use `.box.w` (the shell forces its border) but fill
/ stroke with tokens; (12) the rail ends pulse in step 2 (`circle.cap`,
`data-lit-at="2"`) and the envelopes turn red in step 3 with a 900 ms delay.
**Known limits** (08d's precedent): the crate's CSS animation does not replay
with R and replays once when coming back from 09; `render.mjs --mid` does not
freeze CSS animations (paused copies were used); `render.mjs --figure` keeps
`data-lit-at` and the validator stops at «falta data-step» (the artist
validated a copy without it). **Integration** (manager, 4 Nov night):
`presentation.html` reassembled, **30 slides, 477 595 bytes, AUDIT OK on all
30** (slide 15 max-bottom 652 / 654, 3 steps; `animations-after-cancel=0`);
`assemble.mjs --check` valid: 30 slides / **79 steps** (76 + 3) / 17 figures
(12 SVG files + 5 inline). **Positions**: 08e = 14, **08f = 15**, 09–23 =
**16–30**. Duration ≈ 33:20 → **≈ 35:00** (≈ 35:15 with 08a's clip; ≈ 35:30
with both clips); *Part 4 · The platform as a framework* is now three slides,
08d · 08e · 08f, 4:15 (the user said on 3 Nov the length does not worry him).
`deck/status.md` is the manager's.

