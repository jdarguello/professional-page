# Istio Day North America 2026 — lightning talk prep

## 0. What this folder is for

**Third talk derived from the same source material.** The workspace root
[`.claude/CLAUDE.md`](../.claude/CLAUDE.md) defines the ArgoCon Japan deck (§1–§6)
and the DevOpsDays Lima deck (§7). This folder holds everything for a **5-minute
lightning talk at Istio Day, KubeCon + CloudNativeCon North America 2026**. Keep it
self-contained here — never mix it into `presentation/` (ArgoCon) or
`DevOpsDays Peru/` (Lima).

The source projects are the same two repos, with their deep-mechanism skills:

- **[`EnterpriseClaw/`](../EnterpriseClaw/)** → skill **`enterpriseclaw`** (plus the
  in-repo `kagent-trio` skill and its `reference/jwt-propagation.md` — the single
  most relevant file for this talk).
- **[`Session-Broker/`](../Session-Broker/)** → skill **`session-broker`**.

The root file's §2 (thesis), §3 (projects), §5 (key names) and §6 (working
agreements) apply here unchanged. What changes is the **headline, the audience,
the format, and one net-new design item: user impersonation** (§3 below).

## 1. The accepted talk (the contract with the audience)

**Title (verbatim):** *Translating Mesh Identity into MCP Impersonation: Governing
AI Agent Identities with Istio*

**Acceptance facts** (from the program chairs' email, 30 Aug 2026; accepted 1 Sep):

- **Format: 5-minute Lightning Talk.** Converted by the chairs from the originally
  submitted 20-minute session; the 15-minute slots were already full. This is a
  compression job, not a new talk.
- **Venue: Istio Day at the Cloud Native Theater**, hosted in the Solutions
  Showcase (expo floor), Salt Palace, Level 1, Halls A–C / 1–5. **Istio Day is
  *not* a co-located event this year** — it is a theater program on the main
  conference days, included in any KubeCon pass.
- **When: Wednesday 11 Nov 2026, 4:19–4:24 PM** (confirmed on the KubeCon
  schedule page, screenshot taken 10 Oct 2026 → `abstract.png`). Stage: **Cosmic
  Canyon**, Cloud Native Theater, Salt Palace Level 1, Halls 1–5. It is the last
  slot of the Istio Day block.
- **Program chairs:** Faseela K and Jackie Maertens (Microsoft). What they said
  they liked: *"the combination of AI agents, workload identity, Istio security,
  and MCP."* That sentence is the brief — every slide must serve those four.
- Theater rule: *"no product pitches, just technical discussions, collaboration,
  and lessons learned."* Expected topics list includes ambient mesh, Gateway API,
  security, and AI workloads — this talk sits squarely in the intersection.
- Speaker pass: a KubeCon + CloudNativeCon Only Pass voucher was issued 7 Sep
  2026 (register as *Corporate*, *not* All-Access). The code lives in the email
  thread — **never copy it into any file here.**
- **Affiliation:** the schedule page still shows *"Lead of Open-Source Program
  Office, Bancolombia"*. The current company is **Credicorp** (confirmed 10 Oct
  2026). Slides, bio and the LinkedIn post use Credicorp; ask the chairs / Sched
  to update the speaker profile.

**Abstract: ON FILE as [`abstract.png`](abstract.png)** (screenshot of the
schedule page, 10 Oct 2026). Transcribed verbatim:

> Everyone is building an agentic platform right now, autonomous agents that
> choose their own tools and call real systems through MCP, often wearing your
> users' credentials. And every security team hits the same concern: how do you
> trust a workload whose next action you can't predict? Istio exists precisely to
> create trust between workloads that don't deserve the benefit of the doubt.
> This talk stretches those primitives over the agentic world: each agent becomes
> a first-class principal with its own SPIFFE identity. mTLS seals every hop from
> agent to gateway to tool. And at the MCP boundary, the AuthorizationPolicy
> decide, per request, which agent may invoke which tool on behalf of which user,
> leaving an audit trail that can prove it afterwards. Leave with a mental model
> for agents as workload identities rather than API-key holders, a reusable
> policy pattern for per-tool authorization, and an audit story that answers
> "who acted, for whom, on what", whether you run one agent or a fleet.

What the abstract *commits* the 5-minute cut to (three promised takeaways —
name them explicitly on the closing slide):

1. **Agents as workload identities, not API-key holders** (each agent a
   first-class SPIFFE principal; mTLS on every hop agent → gateway → tool).
2. **A reusable per-tool authorization pattern** at the MCP boundary: *which
   agent may invoke which tool on behalf of which user*, per request.
3. **An audit story that answers "who acted, for whom, on what."**

Two wording gaps between the abstract and the repos, to handle on stage rather
than paper over: (a) the abstract says *AuthorizationPolicy* decides per tool —
in the build, Istio `AuthorizationPolicy` is the L4 workload gate and the
per-tool decision is the agentgateway (waypoint) policy at L7; show **both**
(decided 10 Oct 2026). (b) "wearing your users' credentials" describes the
problem; the talk's answer is governed impersonation, not credential sharing.

## 2. The headline (different from ArgoCon and Lima)

ArgoCon led with Argo primitives; Lima led with the compromised-agent threat.
**This talk leads with identity, told from Istio's point of view**, in three moves
the title already names:

1. **Mesh identity — Istio reads two identities on every agentic request.**
   Workload identity (SPIFFE/mTLS, ztunnel at L4) says *which pod is calling*;
   human identity (the Keycloak JWT, validated by agentgateway as the ambient L7
   waypoint) says *on whose behalf*. Both are evaluated at the mesh, never by the
   model.
2. **Reach — those two identities decide what the request may touch.** Which
   agents (A2A routes) and which MCP servers/tools (MCP routes, CEL on
   `jwt.*` claims + `source.principal`). Same agent, two humans: one may provision,
   the other gets a 403. The LLM's reasoning is not consulted.
3. **Impersonation — the resolved human identity is *translated* into the
   identity the MCP uses on the third-party platform.** When the agent, having
   passed both checks, opens a GitHub issue through the MCP, the issue is authored
   by **the human**, not by an App/bot. Attribution, least privilege and
   revocation all follow the person.

**One-line thesis for this deck:** *Istio resolves who is asking (workload + human),
decides what they may reach, and hands the MCP the human's own identity — so the
agent never acts as more than the person behind it.*

"The model is not the security boundary — the mesh is" remains the underlying
idea; here it is *stated through identity translation*, not through the
prompt-injection threat (Lima) or the Argo gateway (ArgoCon).

## 3. The three identity rails (what's real, what's new)

| Rail | Identity | Who enforces | Status in the repos |
|---|---|---|---|
| **Workload** | SPIFFE ID via ambient mTLS | **ztunnel** (L4; Istio installed with `profile: ambient`, CNI + ztunnel charts) + an Istio `AuthorizationPolicy` naming which SPIFFE principals may reach each waypoint; `source.principal` in the agentgateway CEL | **mTLS live by default. No `AuthorizationPolicy` authored yet and no `source.principal` in any CEL** (the a2a-gateway README calls it "future hardening"). Both are small net-new items the abstract promises — build them before 11 Nov. ⚠️ Also verify on the AWS cluster that the catalog proxies are ambient-enrolled (chart `istio.autoEnabled: true`; the mcp-gateway manifest comment still says "mesh-less here"). |
| **Human** | Keycloak JWT (Google-federated), resolved from `slack_user_id` by the Session-Broker reader (`POST /identity/resolve`), attached as `Authorization: Bearer` by the Workflow's A2A client | **agentgateway** waypoint: `jwtAuthentication` (Strict, JWKS) + `authorization` CEL on `resource_access.<client>.roles`; kagent forwards it to MCP calls via `Agent…tools[].mcpServer.allowedHeaders: ["Authorization"]` | **Proven** (dry-runs 25–26 Jun 2026: alice→200, bob→403, no-token→401, forged→401). Catalog in `EnterpriseClaw/gitops/agentic/mcp-gateway/`. |
| **Third-party (impersonation)** | The *same human's* credential on each external platform (GitHub first; Microsoft/Outlook and Atlassian/Confluence in the slide scenario) | **Decided 10 Oct 2026: Keycloak identity brokering, one linked IdP per platform (§4)** | **Net-new, not implemented. Today the MCP acts as a bot.** |

**Today's GitHub-side truth (do not overclaim):** the kmcp-managed
`github-issues` MCP authenticates to GitHub with a **GitHub App installation
token** (minted by the External-Secrets `GithubAccessToken` generator, refreshed
every 30 min, swapped in per request by an in-pod `gh-token-proxy` sidecar). The
user JWT governs *whether* the human may reach the MCP, then is **consumed at the
gateway** (`backend.auth.passthrough` is deliberately OFF on MCP routes). Human
attribution currently lives only in the Argo Workflow archive and the agentgateway
trace — **the issue/PR author is the App.** EnterpriseClaw's own CLAUDE.md records
user impersonation as "deferred past ArgoCon" ("a second federated GitHub identity
brokered by Session-Broker"). This talk is the reason to un-defer it.

## 4. The impersonation design (the net-new work this talk depends on)

**Goal:** after mesh authn/authz passes, the MCP call to the third-party platform
carries the **human's** identity, so the created issue (and later the PR/commits)
shows the user as author. The agent's reach on GitHub is then bounded by the
human's own GitHub permissions — an extra least-privilege ceiling on top of the
mesh catalog — and revoking the person revokes the agent.

**Hard constraints the design must respect (from the repos):**

- The human token is *resolved* in the Workflow (Step 0) and *validated/consumed*
  at the waypoint. Whatever reaches the MCP must be a **different credential**
  (a GitHub user token), not the Keycloak JWT — GitHub can't validate a Keycloak
  token anyway.
- `github-mcp-server` runs in **stdio mode with one process-wide token**
  (`GITHUB_PERSONAL_ACCESS_TOKEN`); the stdio process never sees per-request HTTP
  headers. Per-user identity therefore needs either a per-request header path
  the MCP honours, a per-request rewrite in the `gh-token-proxy` sidecar with
  access to the caller's identity, or a per-user/per-run MCP instance.
- Only headers explicitly allow-listed in `allowedHeaders` ever reach an MCP
  from kagent; agentgateway forwards `Authorization` to MCP backends by default
  but *consumes* it under Strict JWT unless `passthrough` is set.
- The Session-Broker reader must never call Keycloak; anything that fetches a
  third-party token on read must fit that rule or move to the write path.
- Keycloak's Google IdP is configured with `storeToken: false`; GitHub is not an
  IdP in the realm at all yet.

**Candidate mechanisms (decide one; verify before it goes on a slide):**

1. **Keycloak identity brokering + stored external token.** Add **GitHub as a
   second identity provider** in the `enterpriseclaw` realm with `storeToken:
   true`, link the user's GitHub account (once, via the existing login wall), and
   retrieve the user's GitHub OAuth token through Keycloak's external-IdP token
   endpoint (`/realms/{realm}/broker/{alias}/token`, gated by the `broker`
   client's `read-token` role). The Session-Broker caches it alongside the
   Keycloak token set; `POST /identity/resolve` returns both. *Fits the existing
   "brokered second identity" note in EnterpriseClaw. Verify: endpoint and role on
   the pinned Keycloak 25; GitHub OAuth-App vs GitHub-App user token expiry.*
2. **Carry the GitHub user token as a second, allow-listed header** (e.g.
   `X-GitHub-Token`) from the Workflow through kagent (`allowedHeaders`) and the
   waypoint (a plain forwarded header, not the validated bearer) to the MCP, with
   the `gh-token-proxy` sidecar preferring it over the App token when present.
   *Verify: the kmcp HTTP wrapper passes arbitrary headers to a stdio server
   session, or switch the MCP to an HTTP transport that maps per-request auth.*
3. **Per-run MCP identity.** Since every message is already one short-lived Argo
   Workflow run, spawn or configure the MCP per run with the user's token
   (kmcp `MCPServer` per user, or a Workflow-side MCP). *Cleanest identity story,
   heaviest operationally; probably a talking point, not the demo.*
4. **Token exchange at the waypoint** (RFC 8693-style: Keycloak JWT → GitHub
   token) so the mesh literally performs the "translation" in the title.
   *Most on-message, least supported: agentgateway 1.3.1 `backend.auth` offers
   passthrough/key/aws/gcp, not exchange; Keycloak standard token exchange is
   internal-to-internal. Present as the direction, not as shipped.*

**DECISION (10 Oct 2026) — Keycloak as the identity hub, brokering for N
platforms.** The slide-1 scenario is deliberately multi-platform (an Outlook
email + a Confluence page → a GitHub issue), so a GitHub-only OAuth link would
undersell the pattern. The chosen design generalizes candidates **1 + 2**:

- **Acting-as rail (the "translation"):** Keycloak brokers **one identity
  provider per target platform** (GitHub, Microsoft Entra for Outlook/Graph,
  Atlassian) with `storeToken: true`; the human links each account **once** at
  the existing login wall; the Session-Broker caches the per-platform token
  bundle next to the Keycloak token set, and `POST /identity/resolve` returns
  it. The Workflow attaches each platform credential as its own allow-listed
  header; the waypoint authorizes the **route** on the Keycloak JWT first and
  forwards **only the matching platform credential** to that MCP route; the MCP
  sidecar prefers the user credential over the App/bot token when present.
  Mesh authz first, impersonation second — the agent's reach becomes the
  *intersection* of the mesh catalog and the human's own platform permissions.
- **Lifecycle rail (one line on the slide, not the mechanism):** Keycloak's
  **SCIM API** — experimental in 26.6 (Apr 2026), preview in 26.7 (Jul 2026),
  **supported in 26.8 (Oct 2026)** — is a SCIM *server*: the corporate directory
  provisions/deprovisions humans *into* Keycloak. It does **not** provision
  outward to GitHub/Atlassian/Microsoft and yields no acting-as token. Its role
  in the story is revocation: deactivate the person once, and every brokered
  platform credential dies with them. Sources: keycloak.org blog posts of
  2026-04 (SCIM experimental) and 2026-10 (26.8.0 released).
- **Direction, not shipped:** token exchange *at the waypoint* (candidate 4)
  once agentgateway's `backend.auth` grows an exchange mode. Today the
  translation point is the Workflow step + the MCP sidecar.
- **Prerequisite in the repos (not this folder's work):** Session-Broker pins
  Keycloak **25** (Bitnami chart 22.2.3); SCIM needs **26.8**. Candidate 3
  (per-run MCP) stays a talking point.

**Whichever wins, the slide must say where the translation happens** (broker,
workflow step, waypoint, or MCP sidecar) and what still authorizes it (the
Keycloak claims at the waypoint). The impersonated credential must never widen
reach beyond the mesh catalog — mesh authz first, impersonation second.

**Audit corollary to keep:** attribution moves from "archive + trace" to the
third-party platform itself, *and* the Workflow archive still records the run.
Both, not either.

## 5. Lightning-talk constraints (5 minutes, expo-floor theater)

- **One diagram, one claim, one proof.** Running order restructured
  **11 Oct 2026**: eight content slides + cover + a one-sentence intro, ≈5:55
  spoken as scripted (**over the 5:00 slot; cuts listed in `slides.md` to be
  settled at rehearsal**). Deck order: *Who am I* 15 s · *The problem, part
  one* 30 s (the three red flags as static cards — prompt injection, user
  impersonation, secrets leakage — then two stories from the user's seat,
  one still each, shown on hover: the toolless triage agent pays an invoice
  — L4, *which agent*; a consultant and a developer get the same client
  answer — L7, *for whom*) · *The problem, part
  two* 45 s (one request, three platforms, no human on the wire) · *The fix in
  one slide* 25 s (three
  questions → three mesh answers, the closing takeaways stated up front) · *The
  platform in one picture* 50 s · *Two identities on every request* 50 s ·
  *Reach: one policy, both identities* 45 s (Istio `AuthorizationPolicy` at L4
  **and** the agentgateway policy at L7, shown together) · *Translation: mesh
  identity → MCP impersonation* 60 s · *Proof + the three takeaways* 35 s.
  No agenda slide (the fix slide's "in this talk" chips are pointers, not an
  agenda). Script: [`slides.md`](slides.md).
- **No live demo.** Theater stage, tight slot, shared network: use a
  pre-recorded 30–40 s clip or 2–3 screenshots. The money shot is a **GitHub
  issue whose author is the human's account**, next to the Slack message that
  asked for it and the agentgateway log line showing `source.principal` + the
  JWT subject.
- **Assume Istio fluency.** Ambient, ztunnel, waypoint, `AuthorizationPolicy`,
  SPIFFE, Gateway API need no explanation. Do **not** explain Argo, Crossplane,
  Keycloak or the kagent trio beyond one label each — they are the *how*, not the
  headline. The four Argo-primitive commitments in the root file bind ArgoCon
  only.
- **Say "agentgateway is deployed as the ambient waypoint" precisely** — it is
  the L7 policy point; ztunnel stays L4. Istio proper still enforces
  `PeerAuthentication`/`AuthorizationPolicy` as the fallback.
- **Honesty rule for the impersonation slide.** Until the chosen mechanism is
  green end-to-end, the slide is labelled as the design (with the mechanism
  named), and the proof screenshot must come from a real run — never a mock-up
  presented as real.
- **Language: English.** Technical names as in the root file §5.

## 6. Folder layout & assets

- [`abstract.png`](abstract.png) — the accepted abstract as shown on the
  KubeCon schedule (transcribed in §1).
- [`slides.md`](slides.md) — the per-slide script: title line, visual, spoken
  words, timing, and the honesty notes per slide. Source of truth for the
  deck; `slides.html` is built from it.
- [`template.html`](template.html) — the faithful HTML port of the
  committee's official speaker template (`template.pptx`, received 6 Oct
  2026): 1280×720, Arial, one blue (#66A9E2 @ 76.5% → white) on two canvases
  (gradient page / white page + gradient header bar), event logo top-right;
  layouts for cover, title, content and 1/2/5-speaker slides. **The deck is
  [`presentation.html`](presentation.html)**, built on this template (press N for
  the spoken notes, R to replay the current step's motion, M to toggle reduced
  motion; motion on slides 6–10 only, slides 1–5 are static; → steps on slides
  4, 8, 9, 10 — see "Deck mechanics" in `slides.md`; `./make-pdf.sh` exports
  `presentation.pdf` via `?print=1`).
- `template.pptx` — the committee's original; its first two slides are the
  laptop-connection instructions (use extended display, not mirrored).
- `assets/` — screenshots and the recorded clip, plus the template media
  (`istio-day-na-logo.png`, `photo-placeholder.png`) and `headshot.jpg`.
  Slide 3's two stills: `l4-problem-crop.jpg` / `l7-problem-crop.jpg` (shown
  on mouse hover over the L4 / L7 question; captions cropped off and set in
  HTML) and the uncropped originals `l4-problem.jpeg` / `l7-problem.jpeg` +
  `l4-problem.mp4` (backup clip). Slide 3's three red-flag icons
  `risk-prompt-injection.png` / `risk-user-impersonation.png` /
  `risk-secrets-leakage.png` are the ArgoCon deck's slide-5 cards
  (`ArgoCon Japan 2026/slides.html`), extracted 12 Oct 2026.
  Generation prompts in [`prompts/`](prompts/).
- [`bocetos/`](bocetos/) — **reference only:** two announcement graphics from
  another Istio Day speaker (Fabrizio Sgura) saved as inspiration for the
  LinkedIn "selected speaker" post format. Their event details (date, location
  wording) are that speaker's, partly AI-generated — **do not lift facts from
  them**; use §1 above. Do not copy their design.
- Deliverables beyond slides: a LinkedIn announcement post (mirror
  `DevOpsDays Peru/linkedin-post.md` in tone) and the speaker bio/headshot the
  chairs may request.

## 7. Working agreements specific to this talk

- Before asserting any capability, **invoke the `enterpriseclaw` /
  `session-broker` skills** and read
  `EnterpriseClaw/.claude/skills/kagent-trio/reference/jwt-propagation.md`.
  Several things in §4 are decided-but-unimplemented; several are unverified.
- Track the impersonation decision in this file (§4) as it lands — update the
  "Status" column in §3 and mark the chosen candidate. Keep dates absolute.
- Never reproduce secret values (tokens, the pass voucher, client secrets, tfvars)
  in slides or files; describe key names only.
- The talk was accepted on the strength of *combination* (agents + workload
  identity + Istio security + MCP). If a cut is needed, cut Argo/Crossplane/CLI
  detail first, never one of those four.
