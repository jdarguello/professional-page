# ArgoCon Japan 2026 — talk draft (what to say, and when)

## Run-of-show (the clock)

| # | Slide | Start | Dur | End |
|---|-------|-------|-----|-----|
| 1 | Cover | pre-talk | — | — |
| 2 | Title | 0:00 | 0:45 | 0:45 |
| 3 | Who am I | 0:45 | 0:45 | 1:30 |
| 4 | Argo refresher | 1:30 | 0:45 | 2:15 |
| 5 | What if Argo could listen? | 2:15 | 2:15 | 4:30 |
| 6 | Thesis | 4:30 | 0:30 | 5:00 |
| 7 | Architecture at a glance | 5:00 | 1:00 | 6:00 |
| 8 | One request, end to end | 6:00 | 1:15 | 7:15 |
| 9 | Primitive 1 — chat becomes an event | 7:15 | 2:00 | 9:15 |
| 10 | Primitive 2 — the branching DAG | 9:15 | 2:15 | 11:30 |
| 11 | Primitive 3 — identity as a parameter | 11:30 | 2:15 | 13:45 |
| 12 | The kagent trio | 13:45 | 1:00 | 14:45 |
| 13 | "But prompt injection?" | 14:45 | 0:15 | 15:00 |
| 14 | Two identity rails meet at the mesh | 15:00 | 2:15 | 17:15 |
| 15 | **Demo** | 17:15 | ~6:30 | 23:45 |
| 16 | Thank you | 23:45 | 0:30 | 24:15 |

~45s of slack remains before the 25:00 mark. Buffer lives inside the demo:
17:15 is the *earliest* start — if you get there as late as 18:30 the demo
still fits at ~5:15. If you reach slide 12 after 15:00, use the **[if late]**
compressed variant on slide 12 and tighten slide 14's guardrails block —
they're the designated compression candidates.

---

## Slide 2 — Title (0:00, 45s)

**SAY:**
> Hello Everyone! My name is Juna David. Hope you're having a great time today. I'm sorry I'm not in the room with you. I've found some trouble when flying to Japan and couldn't be there with you today.
> But well, let's keep up! Our talk today is called: *Teaching Argo to Talk: An Event-Driven Gateway for AI Orchesration*.

*Delivery:* don't touch the laptop yet. This is the 15 seconds people decide
whether to look up from their laptops — the one-liner must be memorized cold.

## Slide 3 — Who am I (0:45, 45s)

**SAY:**
> About me: I am the InnerSource Program Lead at Credicorp, one of the biggest financial holdings in LATAM. 
> I'm also finishing a MSc in Computer Science at the University of Bath, in the UK. 
> I did a postgraduate program in AI/ML at The University of Texas at Austin 
> And I currently hold the title of Kubestronaut — nearly done with the Golden Kubestronaut path.

*Delivery:* one smile line max, then move. The Credicorp/regulated detail is
the only load-bearing part — it sets up slide 4's fears as *personal*.

## Slide 4 — Argo refresher (1:30, 45s)

**SAY:**
> Before going deep in the matter, a quick refresher: Argo is not just GitOps, but a full DevOps ecosystem and a cornerstone of what we know today as platform engineering.
> It's a CNCF-graduated project made up of four full-grown components, each specialized in its own area: 
> Argo Events: known formally as the Event-Driven Gateway, one of our main focus today. 
> Argo Workflows: the engine that powers automation, and
> Argo CD: the hands, that uses GitOps to execute actions in our infrastructure.
> Today, we'll focus on the first three and how they can work together at the frontier: shaping the future of the SDLC and redefining how we work in a company.
> All of this by reusing the tools we already have in our clusters today.

⚠ *One* project graduated, not four separately. Keep to one breath — the
"nothing bolted on" line is the abstract's promise; land it and move.

## Slide 5 — What if Argo could listen? (2:15, 2:15) — 3 clicks

**Beat 1 (on entry — the dream):**
> Late last year, OpenClaw went viral. Suddenly everyone was excited about having their own Jarvis: "set up my new service, answer my
> e-mails, deploy to prod." And honestly? The dream is legitimate. Look at this chat — this is how we all *want* to work.

**Beat 2 (click — the fears):**
> But later, people started to notice that things weren't as ideal as we thought it would be. We started to see its flaws: **prompt injection** — anyone who can get text in front of the model can steer it. 
> **user impersonation** — who actually asked for this? How do our assistant know it should be doing that in the first place? People in a chat group were able to control each other's latpop.
> And **secrets leakage** — an agent with a static god-token is one jailbreak away from your vault. 
> And so the enterprise door slams shut — especially for fintechs and insurers. 

**Beat 3 (click — the turn):**
> So here's the question this talk focuses on: what if Argo could *listen* — and
> be **accountable**? Because the era of "it was the agent's fault" is over.

## Slide 6 — Thesis (4:30, 30s)

**SAY:**
> And for that, our thesis today will be: 
> **AI proposes; a governed, auditable GitOps pipeline disposes.** 
> And the security boundary is the **mesh** — never the model. 
> Everything from here is just these two lines made concrete with Argo primitives.


## Slide 7 — Architecture at a glance (5:00, 1:00)

**SAY:**
> Let's use an example to better understand our architecture at glance. Let's say our user is a platform engineer looking to update his infrastructure using Crossplane CR.
> Our journey would start then from Slack. When the user mentions an specif tag, in our case '@EnterpriseClaw', the Slack app will send the chat event, via webhook, to a public URL.
> This event will be captured within our Event-Driven Gateway, which consists of several CRDs. The EventSource will take our message and store it at the EventBus, which has an Apache Kafka cluster behind it. It will then fires one Workflow per message through the Sensor; 
> The first thing the Workflow will do is to resolves the *human's* identity in the Session-Broker, which has Keycloak and the IdPs sitting behind it; 
> Once the user's identity has been confirmed, it will pass it to the AI Platform, where Istio validates user's permissions to talk to either an Agent or MCP. Once the mesh validates its permissions, then the kagent agent will be called with its corresponding tools and MCPs to fulfill the given task.
> Some of the actions could be traced through a GitHub PR, using the GitOps engine you already know: Argo CD syncs,
> Crossplane reconciles and Cloud Native resources are then able to be used in your infrastructure.

## Slide 8 — One request, end to end (6:00, 1:15)

**SAY:**
> Let's see it from another perspective — one request, end-to-end. 
> First, a mention becomes an event that is captured within the Argo Events ecosystem.
> The event becomes one short-lived Workflow run.
> Whose first step is to resolve the user's identity using a JWT Token. Which will then be used to call the agents and tools from our AI Platform. 
> If the user requests an update/change in the infrastructure, a GitHub PR with a Custom Crossplane CRD will be opened. 
> After the PR is merged in the repo, the GitOps reconciliation process will start its duty in the k8s cluster. 

*Delivery:* this slide sets up the "primitive 1/2/3" structure explicitly —
say the sentence; the audience needs the map.

## Slide 9 — Primitive 1: chat becomes an event (7:15, 2:00) — 3 tabs

**State 1 — EventSource (the door):**
> Now, let's deepen on it. How does a chat message becomes an event? And how does this event is then captured by Argo Events?
> A slack app is configured to send the event to a specific URL, with a clientID, a signingSecret and a verficationToken. 
> Every time you call the app in a Slack channel, in this case `@EnterpriseClaw`, an event with the chat's history is emited. 
> The `EventSource` object sits behind the URL and validates the events credentials to guarantee its procedence. 

**State 2 — EventBus (the backbone):**
> Once validated, the event lands on the `EventBus`. The bus decouples the event from the logic and allows us to fire multiple consumers with it. Thanks to an Apache Kafka cluster sitting behind the `EventBus`.

**State 3 — Sensor (the brain):**
> Then, a `Workflow` object is triggered by the `Sensor`. Passing it the event details from Slack. Fulfilling the purpose of our Event-Driven Gateway.

## Slide 10 — Primitive 2: one message, one Workflow — a branching DAG (9:15, 2:15) — 4 states

**State 1 — triage (blue):**
> Once the `Workflow` object is fired, its first step is to triage the event. 
> The triage process uses a toolless agent, whose only purpose is to categotize the event based on the user's intention.
> Does he/she wants access to some general information? Or does he/she wants to trigger a particular action?

**State 2 — branch (green):**
> If the first, a `read-only` agent will be triggered. It only has read permission in different platforms, GitHub, for instance. Meaning that it can only retrieve generic information to answer the user.
> But, if the user is currently asking for something else. If he/she is expecting for something to happen. Whether to create a new Issue or make a change in the infrastructure of a project then a `resolve` step will be called instead.

**State 3 — identity gate (purple):**
> And the first thing this `resolve` step will do is to validate the user's identity, based on his/her Slack UserID. If there's no valid JWT Token emitted by the user, it will ask the user to login against Keycloak through a `login` step. Where a JWT token will be emitted and cached.
> However, if the user currently has a valid token, then it will activates the `action` step, sharing his/her identity to the AI Platform.

**State 4 — retries (orange):**
> And this is general logic of our framework. As it works mainly as a stateless operation, it has configured retries in the steps where an agent has been invoked to guarantee the stability of the process.

## Slide 11 — Primitive 3: parameter propagation carries the *human* (11:30, 2:15) — 4 states

**Opening:**
> Now, let's get a deeper sense of how the human identity layer works in this framework. We know that this is one of the most challenging layers in AI Platforms today.
> The session broker is a FastAPI microservice with Dapr built to manage an user's identity, which connects to the IdP, Keycloak in this case, and stores their claimed tokens. It has three main operations.

**State 0 — mint login URL (gold):**
> First we see the `mint login URL` operation. Its used during the `login` step in Argo Workflows, when there's no cached token in Redis found during the `resolve` operation. Its goal is to define the unique single-use login URL for the user.

**State 1 — cache tokens (blue):**
> Once the user access the URL from the previous step and logins against their IdP, it will call an `/auth/callback` URL. Containing the code and state of the user's that will be then used to emit the their JWT Session Token, stored in Redis for future operations. 

**State 2 — resolve identity (purple):**
> And the third operation done by the Session Broker consists to simply read the redis cache and see whether the user has a valid token or not. If a token is found, it will simply returns it. If not, then it will notify back that there were no tokens found for a given user.

**State 3 — as DAG steps (orange):**
> From Argo Workflows perspective, we get to see that the token got from the session broker is simply used as parameters and passed as an `Authorization Bearer` token when it calls the Agentic AI Platform, sharing the user's identity.

⚠ Live today incl. Google federation — safe to assert. If asked in Q&A: writer
and reader run as one combined service today (the split is production backlog),
and the email cross-check at callback is deferred.

## Slide 12 — The kagent trio (13:45, 1:00)

**SAY:**
> About the AI Platform, we can see that in this framework we're using the Kagent trio. Three CNCF sandbox projects running behind an Istio service mesh.
> Where Kagent defines the agents as K8s Custom Resources. Similarly, Kmcp does it with agent's tooling and agentgateway abstacts the LLM call from the agents and routes request to the right agent.

**[if late]** compress to: "kagent runs agents, kmcp runs MCP tools — each step
scoped to a declared set, the triage agent has none — and agentgateway is the
L7 plane between them. All CNCF Sandbox, pinned as one set." (~25s)

⚠ This slide pays the abstract's "each step scoped to specific tools through
MCP servers" line — say the word **MCP** here, not just "mesh authz."

## Slide 13 — "But prompt injection?" (14:45, 15s)

**SAY:**
> At this point someone is thinking: fine — but what about prompt injection?
> *(pause)* Let's assume the worst. Assume the agent is **fully compromised**.
> Well, the thing is that **the model is not the security boundary.**

*Delivery:* two-second pause before the last line. This is the pivot of the
whole talk.

## Slide 14 — Two identity rails meet at the mesh (15:00, 2:15)

**Intro:**
> About security, we've got two main security layers. L4 at service mesh and L7 at the gateway layer.
> At L4, we give every object an SPIFFE identity wrapped in mTLS. Letting us specify which agents can talk to which tools.
> At L7, the user's identity is the main actor. Here, the user's token specify to which agent can a user talk to. But, most importantly, also defines which tools from that agent can the user use!

> This way, if a user can use an agent that has access to 5 MCPs, for example. But user's permissions from the IdP allows him/her to use only 2 MCPs, then only these two are the ones the agent finally get to use.

**Security guardrails:**
> Now, let's see how this can protect us from the main security concerns we said at the beginning of this session.
> About prompt injection, it's important to remember that a poison prompt bends reasoning, not identity. Meaning that the posined agent will only be able to use the tools that our identity allows it to use, and in behalf of our selfs. Meaning that we're still acountable, even if a prompt injection attack gets materialized from our hand.
> With this architecture, even when using a channel with multiple people, it is impossible to materialize an user impersonation attack. The JWT token comes from a Keycloak OAuth login, bound to a user's corporate identity. 
> Finally, as the agents holds no credentials, not even the role to communicate to the LLM, there are no secrets that could be leakage through prompt injection attacks. 

## Slide 15 — DEMO (17:15, ~6:30)

**SAY:**
> Now, it's time to see this in action in a demo!


## Slide 16 — Thank you (23:45, 30s)

**SAY:**
> Three things to take home. **One**: Argo Events and Workflows are already an
> AI agent gateway — the event is the input, the DAG is the governance.
> **Two**: the mesh is the security boundary — never the model. **Three**: AI
> proposes; GitOps disposes — and the audit trail comes free. Repos and slides
> are in the QR. I'm Juan — find me in the hallway. ありがとうございました!
