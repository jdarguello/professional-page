# Istio Day NA 2026 — the talk (`talk.md`)

What to say on each slide of [`v2.html`](v2.html), as it stands on 7 Nov 2026
(8 slides). Spoken words are the blockquotes; **[→ n · …]** is a clicker press
and what it reveals; *[…]* in italics is something that happens on its own.
"Slide N" is the on-screen position. Governing brief: [`CLAUDE.md`](CLAUDE.md);
the older per-slide script is [`slides.md`](slides.md) (10-slide order, superseded
here for the words; still the source for the design history).

Slot: **Wed 11 Nov 2026, 4:19–4:24 PM, Cosmic Canyon stage**, last slot of the
Istio Day block, hard stop. The cover is up while you walk on.

## Running order and budget

Word counts are the blockquotes below with the cues removed. Seconds assume
150 words per minute, a safe theater pace; at 160 wpm subtract about 6 %.

| Slide | On screen (h2) | Fragment | Deck `data-time` | Words | ≈ Seconds |
|---|---|---|---|---|---|
| 1 | Cover | `01-cover` | 0 s | 0 | 0 |
| 2 | Who am I? | `02-who-am-i` | 15 s | 32 | 13 |
| 3 | The agentic identity problem: enforcing AuthZ | `03-problem-part-one` | 30 s | 86 | 34 |
| 4 | The agentic identity problem: 3rd-party platform AuthN | `04-problem-part-two` | 45 s | 103 | 41 |
| 5 | The platform: every agentic hop is a mesh hop | `06-the-platform` | 50 s | 127 | 51 |
| 6 | Reach: which agent, which tool, for which human | `08-reach` | 45 s | 115 | 46 |
| 7 | Translation: mesh identity → MCP impersonation | `09b-translation-sequence` | 60 s | 152 | 61 |
| 8 | The model is not the security boundary / The mesh is | `10-conclusion` | 10 s | 75 | 30 |
| | **Total** | | **255 s** | **690** | **276 s ≈ 4:36** |

The script runs over the deck's own 255 s because slide 8 now carries the
three takeaways aloud (the abstract promises them and nothing on screen names
them any more) and slide 7 is the title's promise. It leaves about 25 s for the
walk-on and the clicker. Rehearse once at full pace; if it lands past 4:40,
apply the cuts at the end of this file in order.

## Deck mechanics you will touch on stage

- **→ / clicker** advances a step, then the slide. Going back arrives fully revealed.
- **Slide 3:** hovering a question enlarges its still; keys **1 / 2** pin the L4 / L7 still from the clicker; a click pins and does not advance.
- **Slide 4:** step 1 fires by itself when the clip reaches its final caption (≈ 8.6 s); → also fires it. One more → for step 2.
- **Slide 5:** keys 1–8 open config windows (istiod, ztunnel, kagent, kmcp, agentgateway, Slack, Backstage, Claude Code). **Do not open them in the five minutes**; they are for the hallway and Q&A.
- **N** shows the notes with the timer, **R** replays a step's motion, **M** toggles reduced motion. The notes in `v2.html` still carry the older words; this file wins.
- **H** shows **slide 6 (Reach)**, hidden by default: the deck jumps to it and it joins the running order (→ steps through it, then on to Translation); **H** again takes it out. While it is hidden the deck counts 7 slides, so Translation is on-screen 6 and the closer 7; the sections below keep the 8-slide numbering.

---

## Slide 1 · Cover (0 s)

**On screen.** *Translating Mesh Identity into MCP Impersonation* · *Governing AI
Agent Identities with Istio* · your name, *InnerSource Program Lead · Credicorp*.

**Say.** 

> Hello everyone, my name is Juan. It's a pleasure ot be here today with you, exploring about how to translate mesh identity into MCP imporcenation in Istio.

---

## Slide 2 · Who am I? (15 s)

**On screen.** Bio bullets, photo, name and role. No steps.

**Say.**

> First, a short introduction. I'm the InnerSource Program Lead at Credicorp, one of the largest financial holdings in Latin America. I'm doing a MSc in CS at the University of Bath and I'm also a Kubestroinaut.

**Watch out.** One sentence. The word *regulated* is the only reason this slide
earns its 15 s: it tells the room why identity, not capability, is the headline.

---

## Slide 3 · The problem, part one: enforcing AuthZ (30 s)

**On screen.** Kicker *What slams the enterprise door on agents* over three red-flag
cards: *Prompt injection → L4 · which agent?* · *User impersonation → L7 · for
whom?* · *Secrets leakage → next slide · the bot token*. Below, the agent → tool
wire with two gaps. Steps: 1 lights the L4 gap and its line (*"The only guardrail
is the harness…"*), 2 lights the L7 gap (*"The agent heard 'client agent'
once…"*), 3 the caption (*"Without an AuthorizationPolicy in the mesh, the prompt
is the only guardrail: any agent reaches any tool, and any user wears any role."*).

**Say.**

> Now, there are three red flags that defines the identity problem we've seeing in Agentic Platforms and AI products in PDN, which are: prompt injection, user impersonation and secrets leakage. From the mesh perspective, there are two layers of action we can enforce to prevent this from happening.
>
> **[→ 1 · the L4 story]** When we configure our agentic solution, we might expect an specific workflow execution. For example, a triage agent that understands the user intention and translate it into other agents execution. But, without a workload identity, every agent would be able to use every tool in this ecosystem. Which would be critical for banking use-cases.
>
> **[→ 2 · the L7 story]** However, solving this problem alone isn't enough. We may have situations where different people have access to the same agent. If the mesh isn't configured to restrict access based on the user's identity, we will face situations where every user will have access to the same information. Even confidential one.
>
> **[→ 3 · the caption]** Without an AuthorizationPolicy in the mesh, the prompt is the only guardrail.

**Watch out.**

- Scenarios, not the repos: say *"a platform like this"*, never *"ours"*. The toolless triage agent is faithful to the real design; the invoice payment and the bank are invented.
- Pin a still (key 1 or 2) only if the room is close enough to read it; from the back of a theater the cards and the wire carry the slide alone.
- The two questions here are rows one and two of the closing takeaways; slide 4 supplies row three. Keep the exact words *which agent* and *for whom*, they come back on slides 6 and 8.

---

## Slide 4 · The problem, part two: 3rd-party platform AuthN (45 s)

**On screen.** The clip: a Slack message → *agent* → three lanes, Outlook,
Confluence, GitHub, each actor swiped red as its call returns (*outlook-bot ·
rovo-bot · github-bot*); the *for whom?* hole on the wire. Step 1 (auto on the
clip's last caption, or →): the three bot badges land on the wire, the hole lights
red, and the audit triad appears: *who acted? rovo-bot · for whom? — the
platform has no idea · on what? confluence/bank-transactions#4127*, with the
line *Complete, and useless: thousands of employees, one actor in every log.*
Step 2 (→): *You lose traceability every time your platform integrates with
third-party tools. It cannot track which person initiated a request.*

**Say.**

> Most people are trying to build something like this: an agent picks its own tools and calls real systems through MCP. One Slack message, translated into three platforms.
>
> *[the clip runs]* Every call uses a third-party platform through service accounts, not the user who asked.
>
> **[step 1 · auto on the last caption, or →]** See Confluence audit-trail: who read the bank-transactions page: rovo-bot. And for whom: the platform has no idea. Complete and useless.
>
> **[→ 2 · the traceability line]** You loose traceability every time your platform integrates with others and cannot track which person initiated a request. Istio exists to create trust between workloads that don't deserve the benefit of the doubt. Let's stretch it over this.

**Watch out.**

- The Outlook and Confluence lanes are a scenario; the GitHub lane is literally true today (the kmcp `github-issues` MCP calls GitHub with a GitHub App installation token, so the issue author and the GitHub audit actor are the App). The words above claim nothing about Confluence beyond the scenario.
- Let the clip breathe: do not talk over its last two seconds; the audit line lands better on the still.
- *"Istio exists to create trust between workloads that don't deserve the benefit of the doubt"* is the abstract's own sentence. It is the hinge of the talk; say it slowly.
- Two on-screen typos to fix in the step-2 line before Tuesday: *loose* → *lose*, *patform* → *platform*.

---

## Slide 5 · The platform: every agentic hop is a mesh hop (50 s)

**On screen.** The mesh box (*Istio ambient · every pod gets a SPIFFE identity*),
istiod top-left, the ztunnel band at the bottom. Steps: 1 the kagent agents
(*general-classifier · toolless triage*, *github-reader · read-only*,
*platform-agent · write*) and the kmcp MCP servers (*infra-provisioning*,
*github-readonly*, *github-issues*, plus Outlook and Confluence tagged
*scenario*); 2 agentgateway in the centre (*the ambient L7 waypoint · JWT +
per-route policy · A2A · MCP · LLM*) with Claude on Bedrock; 3 the three doors
(Slack solid, Backstage and Claude Code dashed) on one bus → *Istio ingress
gateway → Argo Events* → the Argo Workflow and the Session-Broker → *A2A + Bearer
JWT* into agentgateway; 4 the request runs the wire.

**Say.**

> Let's see how to address this challenge. Here is the architecture of our agentic platform today with Istio ambient. Where the ztunnel gives every pod a SPIFFE identity and mTLS. Configured as shown in here.
>
> **[→ 1 · agents and MCP servers]** The agentic pieces are the kagent trio. kagent runs agents as K8s objects with its own SPIFFE identity. kmcp runs the MCP servers on the cluster the same way.
>
> **[→ 2 · agentgateway, the three arrows, Bedrock]** We've got agentgateway that use the user's identity to access agents and MCPs. Which also uses OpenID Connect to access the LLM.
>
> **[→ 3 · the doors, Argo Events, the Workflow, the Session-Broker]** Now, here are the missing pieces of our puzzle. The front door is Argo Events, which captures user's interaction from different sources, like Slack, Backstage or Claude Code. Every message becomes one short-lived Argo Workflow run, accessing the user's identity from a session-broker based on Keycloak.


**Watch out.**

- *"Deployed as the ambient waypoint"* is the one Istio claim the room will hold you to. Confirm before Tuesday that the `agentic-mcp-gw` and `agentic-a2a-gw` pods are ztunnel-captured on the AWS cluster; if not, say *"runs as the L7 policy point, waypoint-style"*.
- *"Each agent … its own SPIFFE ID"* assumes one ServiceAccount per Agent on kagent 0.9.9. Verify; if agents share the kagent ServiceAccount, add per-agent ServiceAccounts or soften to *"each agent gets its own ServiceAccount, so its own SPIFFE ID"* only after the change.
- Say *"could join"* for Backstage and Claude Code: only the Slack EventSource exists. The LLM hop is mesh-less today, so the words say *LLM gateway* and nothing more.
- Argo gets exactly two sentences. If anyone asks for more, it is a different talk (ArgoCon).

## Slide 7 · Translation: mesh identity → MCP impersonation (60–65 s)

**On screen.** A sequence diagram, eight actors: Slack · Argo Workflow ·
Session-Broker · Keycloak (*identity hub · brokering*) · agentgateway (*Istio
ambient waypoint*, the hinge) · kagent · GitHub MCP (*kmcp · tool server*) ·
GitHub. Steps: 1 the *Link once* band (*link GitHub · Microsoft · Atlassian once
at the login wall · one brokered identity provider per platform · tokens stored ·
SCIM in from the corporate directory · deactivate the person once · per-platform
credentials cached next to the JWT*); 2 arrows 1–3 (*message · step 0 · resolve
identity · A2A call · Bearer JWT + platform headers*); 3 arrows 4–5 (*agent route
authorized · headers forwarded · MCP tools/call · allow-listed headers only*), the
gate note (*authenticates the JWT · authorizes the route · SPIFFE principal + JWT
claims · OAuth 2.1 at the MCP boundary · the JWT stops here*) and the green tick;
4 arrows 6–7 (*tool route authorized · only this route's credential · sidecar
prefers the human's credential*) and *issue opened · author = the person*; 5 the
footer (*MCP server · REST API · CLI in a Workflow step*) and the result line.

**Say.**

> Now, let's see how the translation works against third-party applications. 
>
> **[→ 1 · LINK ONCE]** When a user tries to access an agent through our ecosystem, the first thing the platform will do is to valide both the user's intention and its identity against the IdP. Once the user does the authentication process against the IdP, it will mint a sessin token for our platform and each tool it expects to use. For instance, if our user asks for information on both GitHub and Jira, the session broker will mint three JWTs. One for our platform, another for GitHub and the third to interact within the Atlassian ecosystem.
>
> **[→ 2 · arrows 1–3]** After that, every interaction within this ecosystem will capture the events from our sources and starts a workflow execution carrying the user's identity. 
>
> **[→ 3 · arrows 4–5, the gate note, the tick]** After agentgateway validates the user's identity, it will share the user's intention with kagent agents to reason about the user's query.
>
> **[→ 4 · arrows 6–7, the issue]** Finally, it will execute the task on behalf of our user in third-party platforms.
>
> **[→ 5 · the footer and the result line]** And will do that either by MCP, using OAuth 2.1, APIs or the thirs-party platform's CLI.

**Watch out.**

- The first two sentences are the honesty rule in action: nothing on screen labels this slide as design any more, so the words do. Keep *"Today … a bot. Here is the design."* even when cutting elsewhere.
- Say *"OAuth 2.1 semantics at the MCP boundary"* (audience-bound token, validated at the boundary, never passed through). Do not say *"spec-compliant MCP authorization"*: the in-mesh client gets its token from the Session-Broker, not through the RFC 9728 discovery dance.
- The footer (*not every platform speaks MCP*) and SCIM are on screen but not in the words (cut for time); both are add-backs below. If asked: it is Keycloak's SCIM *server* (supported since 26.8), inbound from the corporate directory; it provisions nothing outward and yields no token. Its job in the story is revocation.
- *"The sidecar prefers the human's credential"* is the chosen mechanism and is unverified on the kmcp stdio wrapper. The sentence describes the design; do not describe a run.
- If the audience is visibly Istio-core people, the line to land is *"the waypoint authorizes the route on the Keycloak claims first; the impersonated credential never widens reach beyond the mesh catalog."*

---

## Slide 8 · Conclusion (10 s on the deck · ≈ 30 s as spoken)

**On screen.** *The model is not the security boundary* enters on arrival. One →
adds *The mesh is*.

**Say.**

> In summary, with these configurations, the model is not the security boundary, the mesh is. Thank you so much for this opportunity and let's connect!

**Watch out.**

- These are the abstract's three promised takeaways, in its order and nearly its words. The brief asks for them to be named explicitly at the close; since the takeaways slide was retired on 23 Oct 2026, the words carry them while the thesis line is on screen. If you would rather have them on screen, the retired slide is in `deck/removed/10-proof-and-takeaways.html`; it needs the three proof screenshots that do not exist yet.
- *"On the platform itself and in the Workflow archive"* is the honest version of takeaway three: today attribution lives only in the archive and the agentgateway trace; the design adds the platform. Both, not either.
- Press → for *The mesh is* only after a full beat of silence. Then stop. Do not add a summary after *Thank you*.

---

## Slide 6 · Reach: which agent, which tool, for which human (45 s)

**On screen.** The wire: *platform-agent* and *general-classifier · toolless
triage* on the left, the catalog on the right (*github-issues · /issues ·
issue:create*, *infra-provisioning · /provisioning · db:provision:dev*), two
gates labelled *L4 · which agent · AuthorizationPolicy · ztunnel* and *L7 · which
tool, for which human*. Steps: 1 the L4 card with the AuthorizationPolicy
(`principals: ["cluster.local/ns/kagent/sa/platform-agent"]`), the triage agent
stopped at the first gate; 2 the L7 card with the waypoint policy (Strict JWT,
the CEL on `resource_access["issue-tracker"].roles`), the JWT riding the wire;
3 the table (*alice · agent-user: 200 / 403 · juan · senior-engineer: 200 / 200 ·
no token: 401 / 401 · forged signature: 401 / 401*); 4 the tagline *SPIFFE decides
which agent, claims decide which tool for which human*.

**Say.**

> Reach: two policies, one request.
>
> **[→ 1 · the L4 card; the triage agent stops]** Layer four, Istio: an AuthorizationPolicy names which SPIFFE principals may even open a connection to the tool catalog. The triage agent is not on the list. Prompt-inject it all you want: no tool on the other side.
>
> **[→ 2 · the L7 card; the JWT rides]** Layer seven, the waypoint: one route per MCP, one required capability per route, read straight from the JWT claims.
>
> **[→ 3 · the table fills]** alice can file an issue. alice cannot provision a database: 403. juan, a senior engineer, can do both. No token, 401. Forged token, 401.
>
> **[→ 4 · the tagline]** Same agent, same prompt, two humans, two outcomes, and the model was never consulted. SPIFFE decides which agent; claims decide which tool, for which human. One CEL line per route.

**Watch out.**

- The right card and the table are real (dry-runs 25–26 Jun 2026: alice → 200, bob → 403, no token → 401, forged → 401). The left card is the design: no `AuthorizationPolicy` or `PeerAuthentication` is authored in the repo yet. The words above state the pattern (*"an AuthorizationPolicy names…"*), which is true either way; only say *"we run it"* once it is applied and verified on the cluster.
- This slide answers the abstract's gap on purpose: the abstract says *AuthorizationPolicy* decides per tool; on stage you show both layers, Istio's policy at L4 and the waypoint policy at L7, and say which does what.
- Say the table rows exactly as written; the 403 is the moment the room believes the pattern. Do not explain the CEL; point at it.

---

---

## If rehearsal runs long: cuts, in order

Apply from the top until you land at or under 4:40 spoken. Never cut agents,
workload identity, Istio security or MCP: that combination is why the talk was
accepted.

1. Slide 5: drop the clause *"and the LLM gateway to Bedrock"* (the arrow stays on screen). −3 s.
2. Slide 3: do not read the caption; step 3 becomes *"Which agent, and for whom."* −3 s.
3. Slide 6: drop *"One CEL line per route."* −2 s.
4. Slide 7: drop *"Revoke the person, and the agent is revoked everywhere."* (the Link-once band says it). −4 s.
5. Slide 8: compress the three takeaways to their labels: *"Agents as workload identities, not API-key holders. Per-tool authorization at the MCP boundary. An audit trail that answers who acted, for whom, on what."* −8 s.
6. Slide 2: say the bio sentence while the cover is still up and skip the slide. −10 s.

## If you find spare seconds: add-backs, in order

1. Slide 4, after *"one actor in every log"*: *"Only your own pipeline knows who asked, if it kept a record."* +5 s. It sets up *"in the Workflow archive"* on slide 8.
2. Slide 7, opening step 5: *"Not every platform speaks MCP: same translation, different last hop."* +4 s.
3. Slide 7, after *"next to the JWT"*: *"Lifecycle comes in through SCIM: deactivate the person once."* +4 s.
4. Slide 5, after *"the LLM gateway to Bedrock"*: *"One waypoint, three protocols."* +2 s.
5. Slide 5, after *"the whole trick"*: *"Every box here opens its real YAML; find me after."* +3 s.

## Before Tuesday (things the words depend on)

- Apply and verify the `AuthorizationPolicy` + `PeerAuthentication` on the cluster, or keep slide 6's L4 words as the pattern (they already are).
- Confirm the waypoint pods are ztunnel-captured and that each kagent Agent has its own ServiceAccount (slide 5, two claims).
- Fix the two typos in slide 4's step-2 line (*loose*, *patform*).
- Ask the chairs / Sched to change the affiliation from Bancolombia to Credicorp.
- Run the deck once end to end in Chrome with N open, at full pace, with a clicker; the words above were timed on paper, not on stage.
