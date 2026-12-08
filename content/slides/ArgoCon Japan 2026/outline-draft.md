# ArgoCon Japan 2026 — draft slide outline

> Deck structure and per-slide content for feedback. Aligned to the **accepted
> CFP** (see CLAUDE.md §1): the talk sold Argo Events + Workflows as an
> *enterprise AI agent gateway*, with four named primitives — sensor dependency
> logic, Workflow DAGs with retry semantics, parameter propagation for identity,
> and the native audit trail. Slides 8–10 and 15 are where those promises get paid.
> Format per slide: **layout** · title · content · `notes:` what to say / show.
> Timing target: 25-min slot. ~18 slides, demo gets ~6 min
> (slides 11–12 remain the compression candidates).

---

## Slide 0 — Cover *(layout: cover)*

ArgoCon Japan 2026 logo on gradient. Shown while people walk in.

## Slide 1 — Title *(layout: title)*

**Title (as accepted):** "Teaching Argo to Talk: An Event-Driven Gateway for AI Agent Orchestration"
**Subtitle:** Turning a Slack message into a governed, auditable AI agent workflow
**Speaker:** Juan David Argüello — \<title · Credicorp>

`notes:` Title must match the program verbatim — people picked this session from
the schedule. One-liner: a platform engineer asks Slack for a new service; Argo
Events hears it, a Workflow orchestrates the agent, the agent's only power is a
PR, and Argo CD makes it real.

## Slide 2 — Who am I *(layout: speaker)*

Information to add:

* Photo: found in `assets/photos/3.jpeg`
* Role/Job title: InnerSource Program Lead @ Credicorp
* Company: Credicorp
* Backgroung: I'm doing a MSc in Computer Science at the University of Bath, UK. I did a Postgraduate program in AI and ML from The University of Texas at Austin, USA. I'm a Kubestronaut and close to end the Golden Kubestronaut path. 
* Social network: [LinkedIn](https://www.linkedin.com/in/jdarp/)

`notes:` The background is extensive. Summarize it with its main points so it won't overblow the slide.

## Slide 3 — Argo… as a framework for AI Agent Orchestration? *(layout: content)*

Before going deep into the matter, a quick refresher: Argo is not just GitOps,
but a full DevOps ecosystem — and a cornerstone of what we know today as
Platform Engineering. Argo is **one CNCF-graduated project** (graduated December
2022) made up of four full-grown components, each specialized in its own area:

* Argo Events
* Argo Workflows
* Argo CD
* Argo Rollouts

Today we focus on the first three and how they can work together at the
frontier: shaping the future of the SDLC and redefining how we work in a company
— not only for ourselves, but for our teammates and stakeholders.

All of this by reusing the tools we already have in our clusters today.

`notes:` 30 seconds, max — this slide earns the right to lean on Events +
Workflows for the rest of the talk (much of the room runs only Argo CD).
Precision point: Argo graduated as **one** project (Dec 2022) — don't say each
component graduated separately. Keep the SDLC/frontier sentence to one breath —
the demo owns that payoff now that the scenario and first-EventSource slides are
cut. The closing line is the abstract's "without bolting on extra tooling"
promise in plain words — land it.

## Slide 4 — What if Argo could listen to us? *(layout: content, 3-beat click-stepped build)*

The former text wall is now a visual story in three beats — all prose moved to
speaker notes; → / click advances a beat before advancing the slide:

1. **The dream** *(visible on entry)* — Slack-style chat mockup: the user asks
   the assistant for everything ("set up my new service… reply to my e-mails"),
   the bot cheerfully replies "On it! Deploying to prod ✨". Caption: *Late 2025:
   OpenClaw goes viral — everyone wants their own Jarvis.*
2. **The fears** *(click)* — three risk cards snap in, each with a custom
   illustrated icon (embedded from `assets/*.png`, checkerboard/streak artifacts
   removed): syringe-in-terminal **prompt injection** · oni-mask
   **user impersonation** · cracked-vault **secrets leakage**, plus "…and the enterprise
   door slams shut — especially for fintechs & insurers." The NemoClaw /
   "is isolation enough?" passage is **spoken over this beat**, not on the slide.
3. **The turn** *(click)* — beats 1–2 dim to ~30%; two lines land:
   *"What if Argo could **listen** — and be accountable?"* and the punch strip:
   **The era of "it was the agent's fault" is over.**

`notes:` Tell it as a story, personally — Credicorp is a financial holding; this
is my daily reality. Verified facts (2026-07): OpenClaw launched as "Clawdbot"
on 2025-11-24 (Peter Steinberger), renamed twice in Jan 2026, went viral early
2026 — so say "launched late last year," not "arrived this year." NemoClaw is
NVIDIA's stack for running OpenClaw sandboxed with fully local inference
(deny-by-default egress; alpha software) — "isolated local environment" is a
fair characterization. The three fear cards map 1:1 to the talk's payoffs:
identity rails (slides 10/12), mesh boundary (slide 14), native audit (slide
15) — don't promise anything the talk doesn't pay. Close on the "agent's fault"
line; the thesis slide answers it. The promise: Argo Events + Workflows evolve
from CI/CD and data pipelines into an **AI agent gateway**.

## Slide 5 — Thesis *(layout: section divider)*

> **"AI proposes; a governed, auditable GitOps pipeline disposes."**
> And the security boundary is the **mesh** — never the model.

`notes:` The whole talk in two lines. Everything after is these two ideas made
concrete through Argo primitives.

## Slide 6 — Architecture at a glance *(layout: content, full-slide diagram)*

One diagram, the spine left→right:

> Slack → Istio gateway → **Argo Events** → **Argo Workflows** (one run per message) → Session-Broker (resolve human) → **agentgateway** (L7 waypoint) → **kagent** agent → Claude on **AWS Bedrock** → MCP tools (**kmcp**) → GitHub PR → **Argo CD** → **Crossplane** → AWS

`notes:` 30 seconds of orientation only — each block gets its own slide next.
Diagram should be interactive/highlightable (HTML!) so later slides re-use it
with sections lit up. Slide 7 replays this spine in time order; then slides 8–10
= the three Argo primitives the abstract promised, in order.

## Slide 7 — One request, end to end *(layout: content, full-slide sequence diagram, per-step hover)*

The slide-6 spine replayed as a **sequence diagram** — one message's lifetime,
in time order: numbered hops from the Slack mention to the PR, the Workflow run
as a gold lifetime bar, the user's **JWT as gold arrows** riding every hop down
to the tool call, and the "after the human merges — GitOps takes over" footer
(PR → Argo CD → Crossplane → service alive).

`notes:` Walk the wire once, left to right: a mention becomes an event, the
event becomes one short-lived Workflow run (the gold bar), and step 0 is always
"who is this human?" — the gold arrows are the user's JWT riding every hop to
the tool call. The agent's only exit is a PR; everything below the dashed line
is ordinary GitOps. Hover magnifier: resting the cursor on any header, numbered
step, or footer box gently lifts it, and hovering a step also lifts the actors
involved in that hop. Same boxes as slide 6 — now in time order, one message's
lifetime.

## Slide 8 — Primitive 1: chat becomes an event *(layout: content, 3-state click-stepped build + config tabs)*

Answers **"What happens when I send an `@EnterpriseClaw` message?"** in three
states — → / click (or clicking a tab) advances EventSource → EventBus → Sensor:

- **Left:** the interaction chain as a vertical diagram — Slack →
  `EventSource` (slack) → `EventBus` (default · NATS today, Kafka in prod, per
  the slide-6/7 production architecture) → `Sensor`
  (slack-mention) → `Workflow` (one run per message). Each state lights the
  producer→consumer hop of the object on show (EventSource state lights
  Slack+EventSource; EventBus lights EventSource+EventBus; Sensor lights
  EventBus+Sensor+Workflow); the rest dims.
- **Right:** tab strip (EventSource / EventBus / Sensor), each tab colored to
  match its node, showing that object's trimmed real YAML from
  `gitops/config/argo-events/`.
- A one-line caption per state: *the door* (signature-verified webhook) → *the
  backbone* (the bus decouples door from logic; NATS demo / Kafka prod) → *the brain* (filters validate
  intent before compute spins up; trigger params stamp the Workflow — the event
  *is* the input).

`notes:` First promised primitive. All three YAMLs are trimmed from the repo
(slack-event-source.yaml, eventbus.yaml, slack-sensor.yaml) — don't invent
fields. Footer crumbs strip ties back to the slide-6/7 spine (Slack + Argo
Events lit).

## Slide 9 — Primitive 2: one message, one Workflow — a branching DAG *(layout: interactive diamond DAG + step tabs, 4 click-stepped states)*

- Header question over the left visual: *"One message → one short-lived Workflow
  — who decides its path?"* The left side is the **diamond decision tree**
  (triage → read-only `read` / action `resolve` → no-token `login` / JWT `act`),
  drawn as an SVG; the right side is **4 tabs + trimmed YAML panes** from the real
  `slack-sensor.yaml`. Same interaction contract as slide 8: → (or clicking a
  tab) steps the state; the diamond lights the path the YAML drives.
- **State 1 — triage** (blue): the toolless classifier's `outputs.parameters.category`;
  any failure fail-closes to `action` (toward auth, never anonymous).
- **State 2 — branch** (green): the `dag.tasks` `when:` expressions — **the DAG
  branches on structure, not prose**; the LLM reasons *inside* a step, it never
  controls the pipeline.
- **State 3 — identity gate** (purple): `resolve` outputs `has_token`/`token`
  (branch on the *value*, not step success) → `login` wall or `act` with the
  human's JWT passed as a task argument.
- **State 4 — retries** (orange): the two verbatim `retryStrategy` blocks; retry
  badges (↻ ×3 / ×2) light on the retried nodes. Reads are idempotent; `act`
  only re-drives a failed turn that mutated nothing.

`notes:` Second promised primitive ("Workflow DAGs for multi-step agent chains
with retry semantics"). The structured-output→DAG-branch trick is the most
reusable idea on this slide — land it. Retry configs are verbatim from the repo.
Compute is stateless — conversation state lives in the Slack thread, rebuilt each
turn; onExit apologizes in-thread on any failure.

## Slide 10 — Primitive 3: parameter propagation carries the *human* *(layout: interactive, 4 states — Session-Broker ecosystem diagram + one tab per broker operation + the Argo-side view)*

Header question (left): *"Slack knows a `slack_user_id` — who turns it into a
corporate human?"* Below it, an SVG map of the broker's ecosystem: **Slack
thread**, **user's browser**, **Argo Workflow** (login step · Step 0),
**Session-Broker** (FastAPI · OAuth client, with a **Dapr** sidecar chip),
**Keycloak** (⇄ Google Workspace), **Redis** (encrypted · TTL = exp). Right: 4
tabs — one per broker operation plus the Argo-side view — each showing the real
API contract; → / ← or clicking a tab steps the states. Each state lights only
the participating nodes and swaps in its own numbered flow arrows, matching
①②③… markers in the code.

- **State 0 — mint login URL** (gold): internal-only `POST /auth/login/start`.
  Arrows: ① Workflow → Broker, ② `login:{nonce}` (+ PKCE verifier) → Redis ·
  TTL 5 min, ③ the authorize URL back, ④ posted to the Slack thread; a dashed
  "URL only — no call" edge toward Keycloak. Caption: **The broker owns the
  binding** — the Slack ID travels as a single-use nonce.
- **State 1 — cache tokens** (blue): the only internet-exposed door,
  `GET /auth/callback?code&state`. Arrows: ① browser → Keycloak (Google login),
  ② the redirect lands on the broker, ③ identify (consume the nonce,
  single-use), ④ exchange (code→tokens, back-channel to in-cluster Keycloak),
  ⑤ store (encrypted, `slack:{user}`, TTL = exp). Caption:
  **Internet-exposed, nothing to forge** — binding + provenance.
- **State 2 — resolve identity** (purple): internal, mTLS-gated
  `POST /identity/resolve`; ① from Workflow Step 0, ② read + reject expired,
  ③ JWT + claims back — "✗ never calls Keycloak" annotation. Pane ends with the
  CFP payoff: output param → `act`'s input → `Authorization: Bearer` on the A2A
  call. Caption: **Identity becomes a parameter**.
- **State 3 — as DAG steps** (Argo orange): the two *internal* operations seen
  from the Workflow. Only Workflow → Broker lights (Redis/Keycloak stay dim on
  purpose — from Argo's seat the broker is just an API): ① `resolve-step` (Step
  0; outputs `has_token`/`token` from files, `SLACK_USER` from
  `workflow.parameters.user`, in-cluster `BROKER_URL`), ② `login-step` (broker
  `login-start`, then `slack reply` posts the sign-in link). YAML trimmed from
  `slack-sensor.yaml`. Caption: **Just DAG steps, to Argo**.

`notes:` Third promised primitive ("parameter propagation for carrying
authenticated identity across steps"). This is where Session-Broker enters the
story — as the thing that *feeds* the parameter. Login wall is live today,
including Google federation. Honesty if asked: writer/reader run as one
combined service today (split is production backlog); email cross-check at
callback deferred. Print/PDF falls back to state 2 with the whole ecosystem lit.

## Slide 11 — The agentic runtime: the kagent trio, tools scoped by MCP *(layout: content)*

- **kagent** — runs the agent: Agent CRD, ModelConfig, A2A server.
- **kmcp** — controller + MCPServer CRD: **each step's tools are a specific,
  declared set of MCP servers** — the read path's only tool is a physically
  `--read-only` GitHub MCP; the triage agent has *no* tools at all.
- **agentgateway** — the L7 data plane between all agentic pieces: A2A routing,
  MCP federation, JWT validation/authz.
- All three CNCF Sandbox, pre-1.0, pinned as one set — running on **Istio ambient**.

`notes:` Cast-of-characters slide, and it pays the abstract's "each step scoped
to specific tools through MCP servers" line — say it in MCP terms here; the mesh
enforcement angle comes on the next slide.

## Slide 12 — Two identity rails meet at the mesh *(layout: content, diagram highlight: agentgateway + ztunnel)*

- Rail 1 — **workload**: Istio ambient gives every pod a **SPIFFE** identity;
  **ztunnel** enforces mTLS + L4 policy. Agent, tools, broker: distinct identities.
- Rail 2 — **human**: the Keycloak **JWT** propagated by the Workflow (slide 10).
- They meet at **agentgateway**, the ambient **L7 waypoint** — every A2A / MCP /
  LLM call crosses it. It authorizes on **both**: workload SPIFFE **and** JWT
  claims — *what* is asking **and** *who* is asking.
- Keycloak claims → which agents, which MCP servers, which **tools** this human
  may reach. Enforced by the mesh, not by the prompt.
- Doubles as the **LLM gateway** to Claude on Bedrock (IRSA role + Guardrails live
  here, not in the agent).

`notes:` The JWT-forwarding through the mesh (kagent → agentgateway → MCP with
claim-gating) is dry-run proven — alice routed, bob 403, forged token 401. Safe
to assert.

## Slide 13 — "But what about prompt injection?" *(layout: section divider)*

> **The model is not the security boundary.**

`notes:` Say it plainly: assume the agent IS compromised. Now walk the next slide.

## Slide 14 — A fully injected agent hits a wall *(layout: content)*

- A poisoned message can bend the agent's *reasoning* — it cannot mint a SPIFFE
  identity or a Keycloak claim.
- Every tool call still crosses agentgateway with the **user's** JWT: no claim →
  no route. The allow-list is L7 config, not a system prompt.
- The unauthenticated "door" reaches only a **tool-less triage agent** and a
  physically **`--read-only` MCP**.
- Blast radius of total prompt compromise: *reads what you could already read;
  proposes a PR someone must merge.*

`notes:` This is the slide security-minded folks will photograph. Keep it concrete.

## Slide 15 — Primitive 4: the audit trail is native — AI proposes, GitOps disposes *(layout: content, diagram highlight: PR→CD→Crossplane)*

- The agent's one write-tool: **GitHub MCP** (kmcp-managed) → opens a **PR
  carrying a Crossplane Claim**. Humans stay in the loop at the merge — the
  *existing* review gate, not a new bespoke one.
- **Argo CD** syncs; **Crossplane** reconciles the Claim into the service +
  managed dependency.
- Compliance gets everything **without bolting on extra tooling**: the **Workflow
  Archive** keeps every run (one per message), prompt/response/manifest land as
  **workflow artifacts** in S3, and the change itself is a PR + git history.
- The auditor reads git and the Argo UI — not chat logs.

## Slide 16 — Demo *(layout: section divider)*

> Slack → agent → PR → Argo CD → running service

`notes:` Led by UIs, not a terminal: the live Slack thread, kagent dashboard,
agentgateway view, Argo CD tree going green. Pre-recorded fallback ready. (~6 min)

## Slide 17 — Thank you *(layout: title variant)*

- QR / links: repos, slides, contact.
- #ArgoCon

---

## Open questions for you

1. **Session length** — 25-min slot (slides 11–12 are the first candidates to
   compress if it runs long).
2. **Speaker slide** — solo talk, or a co-speaker to add?
3. **Demo depth** — live end-to-end (merge on stage and wait for Crossplane), or
   live up to the PR + pre-recorded reconcile? (Slide 16 assumes the latter as fallback.)
4. **Diagram strategy** — ONE master architecture diagram (slide 6, replayed as
   the slide-7 sequence) reused with progressive highlighting on slides 8, 9,
   10, 12, 15 — the HTML template makes this easy. OK?
5. **YAML depth** — the abstract promises we "dig into the Argo primitives." I've
   planned one trimmed YAML snippet on slide 8 (Sensor) and a DAG picture on
   slide 9. Do you also want a `retryStrategy` / parameter-passing snippet, or
   keep YAML to a single slide?
