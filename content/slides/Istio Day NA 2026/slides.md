# Istio Day NA 2026 — lightning talk script (`slides.md`)

Source of truth for `presentation.html` (press N in the deck for these notes). One section per slide: **title line**, **visual**,
**spoken words**, **time**, and **honesty notes** (what is real, what is design,
what to verify before it goes on the screen). Governing brief: [`CLAUDE.md`](CLAUDE.md).
Decisions baked in here are dated **10 Oct 2026**.

Running order and budget (spoken ≈ 5:55 as scripted after the 11 Oct 2026
restructure — **55 s over the 5:00 slot; rehearsal must settle the cuts below**;
the cover is shown while walking up, no agenda slide; deck position = the `n / 10`
counter in `presentation.html`):

| Deck | § | Slide | Time |
|---|---|---|---|
| 1 | 0 | Cover | 0 s |
| 2 | 0b | Who am I — one sentence, ArgoCon-deck slide 3 restyled | 15 s |
| 3 | 0c | The problem, part one — three red flags, two questions the wire was never asked | 30 s *(added 11 Oct 2026; rebuilt on the two stills the same day; red-flag cards + hover table 12 Oct 2026)* |
| 4 | 1 | The problem, part two — one request, three platforms, no human on the wire | 45 s *(unchanged)* |
| 5 | 1b | The fix in one slide — three questions, answered on the wire | 25 s *(added 11 Oct 2026)* |
| 6 | 2 | The platform in one picture — every agentic hop is a mesh hop | 50 s |
| 7 | 3 | Two identities on every request | 50 s |
| 8 | 4 | Reach — one decision, both identities (L4 + L7) | 45 s |
| 9 | 5 | Translation — from one mesh identity to each platform's own | 60 s |
| 10 | 6 | Proof + the three takeaways | 35 s |

Proposed cuts to get back to 5:00, in order (none applied yet — decide at
rehearsal): (a) §1 trims reveal 2 to the "bot keeps working" beat, since
"union" is now on §0c, −5 s; (b) §2 drops the LLM-gateway sentence, −5 s;
(c) §3 drops the "lesson that cost us a week" propagation paragraph, which §1b
already summarizes, −12 s; (d) §0b folds into the cover walk-on, −15 s; (e) §5
drops the SCIM sentence, −8 s; (f) §1b drops its third beat, −5 s, and §0c
skips reading its closing caption aloud, −4 s. All six together recover ≈54 s.
Never cut agents, workload identity, Istio security or MCP — that combination
is why the talk was accepted.

**Deck mechanics (14 Oct 2026, `presentation.html`).** Slides 6–10 (§2–§6)
assemble in the order they are spoken when reached with →; going back arrives
fully revealed, without motion. Slides 1–5 (cover, §0b, §0c, §1, §1b) are
static — `data-motion="off"` on their `<section>`: instant arrival, no entry
score; §1 keeps its two reveals with their original plain fade (the audit
triad, auto on the clip's final caption or by key; the consequences line by
key). Step boundaries (one extra → each) exist only where the script has a
beat: **§4 reveals the result table**, **§5 reveals the design strip**, **§6
reveals the three takeaways** — the cue is in each slide's notes. §0c keeps hover / click and adds
keys **1 / 2** to pin a still from a clicker. **R** replays the current step's
motion at rehearsal; **M** toggles reduced motion (the deck also follows the OS
setting). `?print=1` / `make-pdf.sh` are unchanged: everything revealed, no
motion.

---

## 0 · Cover

**On screen.** Title: *Translating Mesh Identity into MCP Impersonation* (one
sentence, big and bold). Subtitle in the accent blue: *Governing AI Agent
Identities with Istio* — the two halves of the accepted title, split at the
colon. Name: Juan David Argüello. Role line: *InnerSource Program Lead ·
Credicorp.* Layout: the ArgoCon deck's title slide (big bold title, accent
subtitle, italic speaker block bottom-left) re-coloured on the committee
template's gradient canvas with the Istio Day logo top-right (decided 10 Oct 2026).

**Spoken.** Nothing. It is up while you walk on; the first words belong to slide 1.

---

## 0b · Who am I? (15 s)

**Visual.** The ArgoCon deck's slide 3 re-coloured for Istio Day: "Who am I?" in
the accent blue, four bio bullets + LinkedIn on the left (InnerSource Program
Lead at Credicorp · MSc Computer Science, Bath · Postgraduate in AI & ML, UT
Austin · Kubestronaut), circular photo (`assets/speaker.jpg`, the ArgoCon photo)
with name and role on the right, small event logo bottom-left.

**Spoken.**

> I'm Juan, InnerSource Program Lead at Credicorp, one of the biggest financial
> holdings in LATAM — a regulated enterprise, which is why identity is the part
> of agentic platforms I care about.

**Honesty notes.** One sentence, no more: it costs 15 s of a 5:00 slot. If
rehearsal runs long, cut slide 1's "revoking revokes nothing" beat before
touching anything else.

---

## 0c · The problem, part one — *Two questions the wire was never asked* (30 s)

> **Added 11 Oct 2026; rebuilt the same day.** The first cut argued the L4 and
> L7 gaps from the configuration side (a `tools/call` wire, two question
> bands, six "in production" beats). It now tells them as **two stories from
> the user's seat**, one still each, because the two stories are opposites and
> that contrast is the point: in the first, every line is unintended; in the
> second, every line is intended. The clip slide (§1) poses the third question
> (attribution); this slide poses the first two — *which agent*, *for whom* —
> so that §1b can answer all three.

**Visual.** Two generated stills, cropped to the diagram, captions set in
deck type (the generated captions used a foreign typeface and the L7 one
printed "asked v ho"). **Layout (12 Oct 2026):** three static red-flag cards
on top, borrowed from the ArgoCon deck's slide 5 (*Prompt injection → L4 ·
which agent?*, *User impersonation → L7 · for whom?*, *Secrets leakage → next
slide · the bot token*; icons `assets/risk-*.png`), under the kicker *What
slams the enterprise door on agents*. Below them the two questions side by
side as a two-column table (L4 left, L7 right). The bottom third is a preview
zone that shows the closing caption; **hovering a question** replaces it with
that story's still, and a **click on the question pins it** (clicks on the
table do not advance the slide; keys and the clicker do). No reveals on this
slide. Print: both stills side by side under the table, caption under them.
*(Earlier cuts: the L7 reveal covered the L4 story, 11 Oct; two stacked rows
with the L7 row appearing on click, 12 Oct morning.)*

- **Story 1 — L4, `assets/l4-problem-crop.jpg`** (from
  `prompts/video-l4-triage-pays.md`). A support user, Sam, asks about invoice
  8841 and pastes a footer. The triage agent, tagged *no tools*, relabels the
  intent to *pay invoice 8841*, skips the billing and payments agents (grey,
  dotted, *intended*) and pays it on Visa: *paid: invoice 8841 · $12,400*.
  Line under it: **L4 · which agent is calling?** *"No tools"* was a sentence
  in a prompt. Nothing on the wire names which pod may call which service, so
  the weakest agent reaches every tool it can route to.
- **Story 2 — L7, `assets/l7-problem-crop.jpg`** (from
  `prompts/video-l7-same-answer-any-role.md`). A bank consultant and a
  developer point at one message, *Portfolio summary for Northwind Holdings?*
  The client agent calls Salesforce exactly as intended; the log prints
  *caller: client agent* once; one answer flows back to both, the developer's
  arrow and label in red. Line under it: **L7 · which tool, for which human?**
  The tool heard *"client agent"* once, for two people with different
  entitlements. Nothing on the request names the human, so everyone gets the
  union.
- **Closing caption (default content of the preview zone, reworded 12 Oct
  2026):** *Without an `AuthorizationPolicy` in the mesh, the prompt is the only
  guardrail: **any agent reaches any tool, and any user wears any role.*** (The earlier line,
  *First, the wrong agent reached a tool. Then, the right agent answered the
  wrong person. Neither was a question the wire was asked*, lives on as the
  spoken close.)

The two lines map one-to-one onto §1b rows 1 and 2; §1 supplies row 3.

**Spoken.**

> Everyone knows the three red flags: prompt injection, user impersonation,
> secrets leakage. They are why the enterprise door slams shut on agents. Two
> of them are two questions the wire is never asked. *(hover / click L4)*
> A customer asks about an invoice and pastes a footer. The triage agent has
> no tools; it pays the invoice. "No tools" was a sentence in a prompt. The
> wire never checked which pod was calling. *(hover / click L7)*
> A consultant and a developer ask the same question. The right agent calls
> the right tool, and both get the client's portfolio. The wire never asked
> who.
> Which agent, and for whom: two questions nobody on the wire was asked. The
> third red flag, the leaked secret, is the next slide.

**Honesty notes.** Scenarios, not the repos: a platform **without** the mesh
rails. The toolless-triage framing is faithful to the real design (the
unauthenticated door reaches only `general-classifier` and a `--read-only`
MCP), but the payment and the bank are invented — say "a platform like this",
never "ours". In EnterpriseClaw the L7 rail already exists (per-route JWT CEL,
proven 25–26 Jun 2026) and the L4 rail is net-new (no `AuthorizationPolicy`
yet). The stills, not the clips, go on this slide: §1 already carries a clip
and three videos in a row is too much motion for a theater screen
(`assets/l4-problem.mp4` stays as a backup). The uncropped originals
(`assets/l4-problem.jpeg`, `l7-problem.jpeg`) are kept for re-rendering. Three
casts in 80 s (Sam · Priya and Leo · Juan on §1): it holds only because each
story is visibly answering a question on screen. Cut first if long: do not
read the closing caption aloud, §1b repeats it (−4 s).

---

## 1 · The problem, part two — *One request, three platforms, no human on the wire* (45 s)

> **Revision of 10 Oct 2026 — built into `presentation.html` the same day** (reveal 2 = key
> press; `h2` kept; the triad sits in the column to the right of the clip, not under it).
> The clip shows *who* acted (three bot names); it cannot show *why that is a
> problem*. This revision adds the missing half on screen — the bot becomes the
> audit trail — and ties it to the abstract's triad ("who acted, for whom, on
> what") so slide 6 closes the loop the problem slide opens. Costs +5 s (40 → 45).

**Visual.** The clip stays exactly as it is (`assets/problem-v5.mp4` at 0.75×,
looping on the final hold): the request typed in Slack → `agent` → one lane per
MCP call, each `actor:` name swiped red the moment its call returns → caption
*One request. Three platforms. No human on the wire.* It carries the first half
of the slide by itself: **who** acted.

Under the clip, **replace** today's static caption
(`Issue author: enterpriseclaw-bot[bot]`, which only repeats the clip's last
lane) and the grey beats line with a **two-step reveal** that supplies the half
the clip cannot: **why** that is a problem.

- **Reveal 1 — "What the platform's audit log can answer."** Appears when the
  clip reaches its final hold on the first pass, then stays. Three tiles, the
  abstract's own triad, answered the way the platforms answer it today:

  | who acted? | for whom? | on what? |
  |---|---|---|
  | `github-bot` (red) | `—` *the platform has no idea* (red) | `acme/platform#4127` (fine) |

  One line under the tiles: *Complete, and useless: thousands of employees, one
  actor in every log.*
- **Reveal 2 — the other two consequences, one line, on the next key press**
  (built as a key press, not a timer; the key after it advances the slide): *reach = the
  **union** of three bot permissions, not the person's* · *offboard the human,
  the **bot keeps working**.*

Optional: since the clip already ends on "One request. Three platforms. No human
on the wire." in large type, the slide's `h2` may carry the consequence instead,
e.g. *When the bot is the audit trail* — decide at build time; the spoken words
below work with either title.

PDF fallback (`?print=1`): the static grid as today, with the three triad tiles
in place of the `Issue author:` caption and the consequence line kept.

**Spoken.**

> Everyone is building this. An agent picks its own tools and calls real systems
> through MCP. One Slack message, three platforms. *(the clip runs under this)*
> Watch the right side. Every call lights up an actor, and none of them is Juan.
> That bot is now the audit trail. Ask GitHub who opened the issue: the bot. Ask
> for whom: it cannot know. Thousands of employees, one actor in every log. Only
> your own pipeline knows who asked, if it kept a record. *(reveal 1)*
> Worse: the agent's reach is the union of three bot permissions. Offboard Juan,
> the bot keeps working. *(reveal 2)*
> Istio exists to create trust between workloads that don't deserve the benefit
> of the doubt. Let's stretch it over this.

**Why this order.** The clip answers "who" visually, so the words do not repeat
the three bot names at length; the spoken time moves to the consequence. The
audit point goes first because it is the one the audience has not thought
about (the union-of-permissions and revocation points are familiar
least-privilege arguments); it is also the point slide 6's third takeaway
resolves ("on the platform itself *and* in the Workflow archive — both, not
either"). "Only your own pipeline knows who asked" is the hook for that.

**Honesty notes.**

- This is a scenario, not a claim about the repos: EnterpriseClaw ships GitHub
  MCPs only (`github-issues`, `infra-provisioning`, `github-readonly`); the
  Outlook and Confluence lanes are illustrative and will not be claimed later.
- The GitHub lane and the triad are **literally true today**: the kmcp
  `github-issues` MCP calls GitHub with a GitHub App installation token swapped
  in per request by the `gh-token-proxy` sidecar, so the issue author *and* the
  GitHub audit-log actor are the App. "For whom" exists today only in the Argo
  Workflow archive and the agentgateway trace — that is exactly the "only your
  own pipeline knows who asked" line, and what slide 6 upgrades to "both, not
  either".
- Time: 45 s, up from 40. The spoken total becomes ≈ 5:00. Pay for it on slide 2
  by dropping the spoken "and it is also the LLM gateway to Bedrock" (the arrow
  stays on the diagram; this was already the second cut candidate), which brings
  the total back to ≈ 4:55. Not applied to §2 here — decide first.
- New cut order *within this slide* if rehearsal runs long: drop reveal 2's
  "bot keeps working" beat first, then the "union" beat. **Keep the audit beat**;
  it is now the slide's point.
- Known render defects in the clip's hold frame, visible on a big screen: the
  third lane is labelled *Confluence* but prints `github-bot`, and Juan's message
  carries a garbled extra sentence. The reveal does not depend on the clip's
  text, so it survives a re-render; if the clip is re-generated, re-check
  `data-loop-end`.

---

## 1b · The fix in one slide — *Three questions, answered on the wire, not in the model* (25 s)

> **Added 11 Oct 2026.** The summary that turns the three gaps (§0c rows 1–2,
> §1 row 3) into the three mesh answers the rest of the deck proves. Rows 1–3
> are, verbatim, the three takeaways the closing slide repeats.

**Visual.** Three rows, one per question, five columns: number · *the question*
· *today* (red) · *with Istio* (blue) · *in this talk* (chips naming the
sections that follow — not an agenda, a pointer).

| # | The question | Today | With Istio | In this talk |
|---|---|---|---|---|
| 1 | **Which agent is calling?** · L4, workload identity | a connection and a shared token | Each agent is a **first-class SPIFFE principal**: its own ServiceAccount, ztunnel mTLS on every hop, agent → gateway → tool. An Istio `AuthorizationPolicy` names which principals may reach the tool catalog at all. | identities · reach L4 |
| 2 | **Which tool, for which human?** · L7, human identity | whatever the model decides, with the bot's permissions | The human's **Keycloak JWT rides the request**. agentgateway, deployed as the ambient waypoint, authorizes **per route, per request** on the claims: one CEL line per tool route. The model is not consulted. | identities · reach L7 |
| 3 | **Who acted, for whom, on what?** · the third-party platform | the bot, on everything | After both checks pass, the human identity is **translated into that platform's own credential**. The issue is authored by the person; reach = mesh catalog ∩ the human's own permissions; audit on the platform *and* in the Workflow archive. **DESIGN** tag, dashed row. | translation · proof |

**Caption:** *Mesh authorization first, impersonation second. Both identities
read on the wire; the model is never asked.*

**Spoken.**

> Three questions, and the whole talk is making the mesh answer them before any
> tool is called.
> Which agent: every agent gets its own SPIFFE identity, and an
> AuthorizationPolicy says which of them may reach the tools at all.
> Which tool, for whom: the human's token rides the request, and the waypoint
> decides per route, on the claims. The model is not consulted.
> Who acted: once both checks pass, the human's identity is translated into the
> platform's own credential, so the issue is authored by the person. That part
> is design.
> Mesh authorization first, impersonation second. Here is the platform.

**Honesty notes.** Row 2 is proven (dry-runs 25–26 Jun 2026). Row 1's
`AuthorizationPolicy` is net-new — author and verify before 11 Nov (open item
3). Row 3 is **design** (decided 10 Oct 2026, not shipped): the tag stays on the
slide; say "design" once here or on §5, never "we ship". Cut first if long: read
the three questions aloud and let the *with Istio* column carry itself.

---

## 2 · The platform in one picture — *Every agentic hop is a mesh hop* (50 s)

**Visual.** One diagram, the only architecture picture in the deck. Build it so the
mesh box is the hero and the kagent trio sits *inside* it.

- **Far left, greyed, one label each (the "how", not the headline):**
  Slack → **Argo Workflow** ("one short-lived run per message; the A2A client") →
  **Session-Broker** ("Slack user → Keycloak JWT").
- **The mesh box: Istio ambient.** A thin **ztunnel** band along the bottom:
  *"mTLS + SPIFFE for every pod, no sidecars."*
- **Center: agentgateway, deployed as the ambient L7 waypoint.** Three arrows out
  of it, labelled by protocol:
  1. **A2A** → the **kagent** agents: `platform-agent` (write), `general-classifier`
     (toolless triage), `github-reader` (read-only). Caption: *Agent CRD →
     Deployment → its own SPIFFE ID.*
  2. **MCP** → the **kmcp**-managed MCP servers: `github-issues`,
     `infra-provisioning` (routes `/issues`, `/provisioning` on the catalog
     gateway), `github-readonly` (`--read-only`). Dashed, labelled *scenario*:
     Outlook, Confluence.
  3. **LLM** → **Claude on AWS Bedrock** (the proxy's ServiceAccount holds the
     Bedrock IRSA role; Guardrails at `InvokeModel`).
- **Caption under the box:** *One waypoint, three protocols. Every hop is a mesh hop.*

**Spoken.**

> Here is the platform. Istio ambient. ztunnel gives every pod a SPIFFE identity
> and mTLS at layer 4, no sidecars.
> The agentic pieces are the kagent trio, three CNCF sandbox projects. kagent runs
> agents as CRDs, so each agent is a Deployment with its own ServiceAccount, its
> own SPIFFE ID. kmcp runs MCP servers on-cluster the same way. And agentgateway is
> the layer-7 data plane between them, deployed as the ambient waypoint: A2A in to
> the agents, MCP out to the tools, and it is also the LLM gateway to Bedrock.
> One waypoint, three protocols.
> The front door is an Argo Workflow, one run per message, acting as the A2A
> client. That is all you need to know about Argo today.
> Every hop in this picture is a mesh hop. That is the whole trick.

**Honesty notes.**

- ⚠️ **"Each agent has its own ServiceAccount / SPIFFE ID."** Verify on kagent
  0.9.9 that an `Agent` gets a dedicated ServiceAccount. If agents share the kagent
  SA, add per-agent SAs (small change) — the abstract's "each agent becomes a
  first-class principal" depends on it.
- ⚠️ **"Deployed as the ambient waypoint."** The agentgateway chart sets
  `istio.autoEnabled: true` (every `agentgateway`-class proxy joins the mesh and
  gets a SPIFFE identity from istiod), but the `mcp-gateway/gateway.yaml` comment
  still says "mesh-less here, mirrors the dry-run". Confirm on the AWS cluster
  that `agentic-mcp-gw` and `agentic-a2a-gw` pods are ztunnel-captured before
  saying it on stage. The LLM gateway is explicitly mesh-less today
  (`llm-gateway/gateway.yaml`); the arrow stays, the claim is only "LLM gateway".
- The front-door labels are real and live (Slack door + agent middle, July 2026).

---

## 3 · Two identities on every request — *within the mesh's reach*

**Visual.** One `tools/call` request drawn as two layers on the same arrow from
`platform-agent` to the MCP waypoint.

- **Layer 4 — ztunnel:** `source.principal = spiffe://cluster.local/ns/kagent/sa/platform-agent`
  (mTLS). Label: *which pod is calling.*
- **Layer 7 — waypoint:** `Authorization: Bearer <JWT>` with four decoded claims:
  `iss: https://auth.<tenant>/realms/enterpriseclaw` · `aud: issue-tracker` ·
  `sub: alice` · `resource_access.issue-tracker.roles: [issue:create]`.
  Label: *on whose behalf.*
- **A thin "how it got here" rail underneath:** Workflow step 0 (broker
  `POST /identity/resolve`) → A2A `message/send` with the bearer → A2A waypoint
  validates (passthrough **on**) → kagent forwards it to the tool call only
  because the tool ref says `allowedHeaders: ["Authorization"]` → MCP waypoint
  validates again (Strict, remote JWKS, issuer + audience) and **consumes** it.
- **Caption:** *Propagation is upstream of enforcement. No policy can authorize a
  token that never reached the wire.*

**Spoken.**

> Every request carries two identities.
> The workload one is ztunnel's mTLS: the SPIFFE ID of the agent pod. It says
> which pod is calling.
> The human one is a Keycloak JWT, resolved from the Slack user before the agent
> runs. It says on whose behalf. The waypoint validates it, Strict mode, remote
> JWKS, issuer and audience.
> The lesson that cost us a week: propagation is upstream of enforcement. kagent
> only forwards the headers you allow-list per tool, so the bearer rides on the
> tool call because we said so, not by accident. And the token is consumed at the
> waypoint; it never reaches the tool.
> Neither identity is decided by the model. The model is not even asked.

**Honesty notes.** All real and verified: kagent `allowedHeaders` pass-through
(echo-MCP dry-run, 25 Jun 2026), bearer survives the L7 hop (same day), Strict
JWT validation with a real RS256 Keycloak token (same day), two accepted issuers
on the MCP routes (fix of 1 Jul 2026). The A2A ingress has `passthrough` on so the
agent receives the bearer; the MCP catalog leaves it off so the JWT stops at the
mesh. Keep the tenant host generic on the slide (`auth.<tenant>`), never the real
domain or a real token.

---

## 4 · Reach — *Which agent may call which tool, for which human* (45 s)

**Visual.** Two policy cards side by side, the same request flowing through both,
then one result table. The abstract promised "AuthorizationPolicy decides, per
request, which agent may invoke which tool on behalf of which user": the left card
is Istio's, the right card is the waypoint's, and only together do they answer it.

**Left card — L4, Istio, the workload rail** (enforced by ztunnel):

```yaml
apiVersion: security.istio.io/v1
kind: AuthorizationPolicy
metadata: { name: mcp-catalog-callers, namespace: kagent }
spec:
  selector:
    matchLabels: { gateway.networking.k8s.io/gateway-name: agentic-mcp-gw }
  action: ALLOW
  rules:
    - from:
        - source:
            principals: ["cluster.local/ns/kagent/sa/platform-agent"]
```

Caption: *Only this SPIFFE principal may open a connection to the tool catalog.
The triage agent is not listed, so even fully prompt-injected it cannot reach a
tool.*

**Right card — L7, agentgateway waypoint, the human rail** (verbatim from
`gitops/agentic/mcp-gateway/policies.yaml`, route `/issues`):

```yaml
traffic:
  jwtAuthentication:
    mode: Strict            # validate, 401 tokenless/forged, expose jwt.* to CEL
    providers: [ … Keycloak realm enterpriseclaw, aud issue-tracker, remote JWKS … ]
  authorization:
    action: Allow
    policy:
      matchExpressions:
        - 'has(jwt.resource_access) && "issue-tracker" in jwt.resource_access
           && "issue:create" in jwt.resource_access["issue-tracker"].roles'
```

Caption: *One route per MCP, one required capability per route. Claims are
authored in Keycloak, enforced by the mesh.*

**Result table** (real runs):

| Caller | `/issues` (needs `issue:create`) | `/provisioning` (needs `db:provision:dev`) |
|---|---|---|
| alice (`agent-user`) | 200 | **403** |
| juan (`senior-engineer`) | 200 | 200 |
| no token | **401** | **401** |
| forged signature | **401** | **401** |

**Spoken.**

> Now reach. Two policies, one request.
> Layer 4, Istio: an AuthorizationPolicy says which SPIFFE principals may even open
> a connection to the tool catalog. The triage agent is not on the list. Prompt-
> inject it all you want; there is no tool on the other side.
> Layer 7, the waypoint: one route per MCP, one required capability per route,
> read straight from the JWT claims. alice can file an issue. alice cannot
> provision a database: 403. No token, 401. Forged token, 401.
> Same agent, same prompt, two humans, two outcomes. The LLM was not consulted.
> That is the reusable pattern: SPIFFE decides which agent, claims decide which
> tool for which human, and it is one CEL line per route.

**Honesty notes.**

- The **right card and the table are real** (dry-run 25–26 Jun 2026; catalog
  outcomes alice/juan per `policies.yaml`). Keep the CEL verbatim.
- The **left card is net-new.** No `AuthorizationPolicy` or `PeerAuthentication`
  is authored in the repo today; the a2a-gateway README calls `source.principal`
  gating "future hardening". It is small and the abstract promises it — author
  and verify it before 11 Nov. ⚠️ Verify the proxy pod label the selector keys
  on (agentgateway proxies may not carry the Gateway-API label shown).
- ⚠️ Adding `source.principal` to the waypoint CEL (so one expression names
  *agent AND human*) is the on-message version; unconfirmed on agentgateway
  1.3.1. If it works, show it as a second line in the right card; if not, the
  two-card layout already tells the truth.
- The tokenless door (toolless `general-classifier`, `--read-only`
  `github-readonly`) is real; say it in one breath, not as a slide.

---

## 5 · Translation — *From one mesh identity to each platform's own* (60 s)

**Visual.** Two horizontal strips, the top one small, the bottom one the hero,
clearly labelled **DESIGN**.

**Top strip — "Today":** the JWT stops at the waypoint (Strict, consumed; no
passthrough on MCP routes). Inside the MCP pod, the `gh-token-proxy` sidecar swaps
in a **GitHub App installation token** per request. Result: *author = the App*.
Attribution exists only in the Workflow archive and the gateway trace.

**Bottom strip — "Design: Keycloak as the identity hub":**

- **In (lifecycle):** corporate directory → **SCIM** → Keycloak. Small label:
  *SCIM API supported since Keycloak 26.8.* Purpose on the slide: *deactivate the
  person once, every brokered credential dies with them.*
- **Out (acting-as):** Keycloak **identity brokering**, one identity provider per
  platform: **GitHub · Microsoft · Atlassian**, tokens stored, each linked **once**
  at the existing login wall. The Session-Broker returns a **per-platform
  credential bundle** with the Keycloak JWT.
- **Through the mesh:** the Workflow attaches each platform credential as its own
  allow-listed header (`X-GitHub-Token`, `X-Graph-Token`, `X-Atlassian-Token`);
  the waypoint **authorizes the route on the Keycloak JWT first**, then forwards
  **only that route's platform credential** to its MCP; the MCP sidecar prefers
  the human's credential over the App token.
- **Result box:** *author = the human* · *reach = mesh catalog ∩ the human's own
  platform permissions* · *revoke once, revoked everywhere.*
- **Footnote arrow, dashed:** *direction: token exchange at the waypoint itself.*

**Spoken.**

> Now the gap, and the title of this talk.
> Under Strict JWT the bearer is consumed at the waypoint. It should be: GitHub
> cannot validate a Keycloak token. So today the MCP still talks to GitHub as an
> App, and the issue author is a bot.
> The translation is to make Keycloak the identity hub. Lifecycle comes in through
> SCIM, supported since 26.8: deactivate the person once. Acting-as goes out
> through identity brokering: the human links GitHub, Microsoft and Atlassian
> once, at the same login wall; Keycloak stores those tokens; the broker returns a
> per-platform bundle.
> Then the mesh does what it already does: the waypoint authorizes the route on
> the Keycloak claims first, and only then hands that MCP route its own platform
> credential, nothing else. Mesh authorization first, impersonation second.
> The agent's reach becomes the intersection of the mesh catalog and the human's
> own permissions. The issue is authored by the person. Revoke the person, and the
> agent is revoked on every platform.
> This is the design, not shipped. Today the translation happens in the workflow
> step and the MCP sidecar; the direction is exchange at the waypoint itself.

**Honesty notes.**

- The whole bottom strip is **design (decided 10 Oct 2026)**, labelled as such on
  the slide. Say "design" out loud once; do not say "we ship" or "in production".
- Keycloak's SCIM feature is a **server** (inbound provisioning into Keycloak).
  Never imply it provisions GitHub/Atlassian/Microsoft accounts or yields a
  token. Sources: keycloak.org posts of Apr 2026 (experimental) and Oct 2026
  (26.8.0, supported).
- Prerequisites tracked in the repos, not here: Session-Broker pins Keycloak 25
  (Bitnami chart 22.2.3) → upgrade to 26.8; GitHub as an IdP with
  `storeToken: true`; the broker token endpoint
  (`/realms/{realm}/broker/{alias}/token`, `read-token` role) verified on 26.8;
  GitHub App user-to-server tokens (expiring, refreshable) vs OAuth App tokens
  decided; the `gh-token-proxy` honours a per-request header; the kmcp HTTP
  wrapper passes that header to the stdio server session (or the MCP moves to an
  HTTP transport).
- The Session-Broker reader must still never call Keycloak: the platform token
  bundle is fetched on the **write** path and cached, then read with the rest.
- The impersonated credential must never widen reach beyond the mesh catalog:
  waypoint authz on the Keycloak JWT stays mandatory on every route.

---

## 6 · Proof + the three takeaways (35 s)

**Visual.** Three screenshot panels in a row, then three lines.

1. The **Slack message** that asked for the issue (thread view).
2. The **GitHub issue** with the **human's account as author** (the money shot).
3. The **agentgateway access log line** for the call, showing
   `protocol=mcp mcp.method.name=tools/call gen_ai.tool.name=issue_write`,
   the JWT `sub`, and the `source.principal` of `platform-agent`.

Under the panels, the three promised takeaways, verbatim from the abstract's
promise:

- **Agents are workload identities, not API-key holders.**
- **One policy pattern:** SPIFFE decides which agent, claims decide which tool for
  which human, per request.
- **Audit answers "who acted, for whom, on what":** on the platform itself *and*
  in the Workflow archive. Both, not either.

**Spoken.**

> Here is what it looks like. The Slack message. The GitHub issue, authored by the
> person who asked. And the waypoint log line that proves it: which agent, which
> tool, for whom.
> Three things to take home. Agents are workload identities, not API-key holders.
> One policy pattern: SPIFFE decides which agent, claims decide which tool for
> which human. And audit answers who acted, for whom, on what, on the platform and
> in the pipeline.
> The model is not the security boundary. The mesh is. Thank you.

**Honesty notes.** Panels 1 and 3 can come from the live Slack → agent → GitHub
path today; panel 2 **only from a real impersonated run**. If the design is not
green by 11 Nov, replace panel 2 with the slide-4 result table and keep the
*DESIGN* label from slide 5 visible; say "today the author is still the App". Never
present a mock-up as a real run. The log line fields shown are the ones
agentgateway 1.3.1 actually emits (`protocol=mcp`, `mcp.method.name`,
`gen_ai.tool.name`, verified 25 Jun 2026); `source.principal` in the log is
⚠️ to confirm once the proxy is ambient-enrolled.

---

## Open verification items before 11 Nov

| # | Item | Slide | Owner side |
|---|---|---|---|
| 1 | kagent 0.9.9: one ServiceAccount per `Agent`? | 2 | EnterpriseClaw |
| 2 | Catalog proxies ambient-enrolled on AWS (ztunnel-captured) | 2, 3, 6 | EnterpriseClaw |
| 3 | Author + verify the L4 `AuthorizationPolicy` (and the proxy pod label) | 4 | EnterpriseClaw |
| 4 | `source.principal` usable in agentgateway 1.3.1 CEL | 4, 6 | EnterpriseClaw |
| 5 | Keycloak 25 → 26.8 upgrade; GitHub/Microsoft/Atlassian IdPs with stored tokens; broker token endpoint | 5 | Session-Broker |
| 6 | Per-request platform-credential header honoured by `gh-token-proxy` / kmcp wrapper | 5 | EnterpriseClaw |
| 7 | One real impersonated run captured (Slack + issue + log line) | 6 | both |
| 8 | Ask the chairs to change the speaker affiliation to Credicorp | 0 | you |
