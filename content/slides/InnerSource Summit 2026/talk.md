# InnerSource Summit 2026 — the talk (`talk.md`)

What to say on each of your slides in
[`innersource-summit-2026/presentation-final.html`](innersource-summit-2026/presentation-final.html),
as merged on 7 Nov 2026 (25 sections; 9 and 22 hidden). Spoken words are the
blockquotes; **[→ n · …]** is a clicker press and what it reveals; *[…]* in
italics is something that happens on its own, or a direction to you. "Slide N"
is the file position, the number in the deck's banner comments: 1 is the shared
welcome, 2–11 are Oscar's, **12–24 are yours**, 25 is the shared closing.
Contract with the audience: [`abstract.md`](abstract.md). Design history and the
long per-slide notes: [`slides.md`](slides.md) (30-slide order, superseded here
for the words).

The `<aside class="notes">` inside the HTML (key **N**) still carry the drafts of
1–6 Nov, several labelled *Oscar* from the old speaker split. **This file wins.**
Eight places were rewritten because their target slide is not in the merged
deck or because Oscar now covers the ground first; they are listed at the end
under *What changed against the notes*.

Slot: **Thu 12 Nov 2026, online.** ⚠ The slot length is not in this folder. The
deck's own `data-time` values add up to ≈ 22:20 (0:20 welcome · 7:10 Oscar ·
14:20 yours · 0:30 closing), ≈ 23:40 if you bring slide 22 in with **H**, and
≈ 24:30 if Oscar also shows his slide 9. Your script below runs ≈ 15:15 at
150 wpm, about 55 seconds over the deck's times: slide 21 has to introduce
the tracing sheet while 22 is hidden, slide 23 keeps its full agreement, and
slide 24 closes your whole section. The cuts at the end take that back in order.

## Running order and budget

Word counts are the blockquotes below with the cues removed. Seconds assume
150 words per minute, a safe online pace; at 160 wpm subtract about 6 %. Clicks
and animations add a few seconds per slide on top.

| Slide | On screen | Deck `data-time` | Words | ≈ Spoken |
|---|---|---|---|---|
| 12 | InnerSource in one picture: the internal registry | 1:30 | 186 | 1:14 |
| 13 | The pace keeps rising; the mistakes repeat | 1:30 | 235 | 1:34 |
| 14 | OpenTofu / Terraform: one module per layer | 1:15 | 145 | 0:58 |
| 15 | Helm extends InnerSource into the cluster | 1:00 | 154 | 1:02 |
| 16 | Parts are shared; the whole is not | 1:00 | 149 | 1:00 |
| 17 | GitOps is the heart of the platform | 1:00 | 175 | 1:10 |
| 18 | GitOps enforces compliance in your company | 1:15 | 186 | 1:14 |
| 19 | One app, up close | 0:50 | 115 | 0:46 |
| 20 | An agentic marketplace, with GitOps behind it | 1:20 | 201 | 1:20 |
| 21 | The platform is governed; now make it yours | 0:45 | 183 | 1:13 |
| 22 (H) | HIDDEN · Share the platform, keep your differences | 1:20 | 196 | 1:18 |
| 23 | One table, three companies, who decides what | 1:15 | 240 | 1:36 |
| 24 | Is our InnerSource strategy working? | 1:40 | 315 | 2:06 |
| 25 (shared) | Thank you. Let's connect. | 0:30 | 22 | 0:09 |
| | **Total, slides 12–24 without 22** | **14:20** | **2284** | **≈ 15:13** |
| | with 22 via H | 15:40 | 2480 | ≈ 16:31 |

## The hand-off

Oscar's last words on slide 11 (his notes): *"We now have the problem, the
proposed landing zone, and the boundaries we need to design. Juan David will
show how the shared base, company context and GitOps fit together in the
technical architecture."*

Three things he has already taught the room, so you build on them instead of
re-teaching:

- **Slide 2:** publish → consume → contribute back, with Trusted Committers
  maintaining. Your slide 12 makes those verbs concrete (a registry).
- **Slides 7–8:** the *InnerSource landing zone*: one shared foundation,
  versioned, adopted at each company's pace, "common base, local choices,
  deliberate upgrades". Your slides 21–23 draw that boundary.
- **Slide 11:** the GitOps loop (desired state in git, a controller pulls,
  observes and reconciles). Your slide 17 places it at the heart of the
  platform and does not explain it again.

He also showed agents acting on shared knowledge and authorized tools (slide
10); your slide 20 answers where those agents and tools come from.

---

## Slide 12 · InnerSource in one picture: the internal registry (1:30)

**On screen.** Kicker *Part 1 · The basics · Publish once, consume many,
contribute back*. Subtitle *InnerSource in one picture: the internal
registry*. The registry hexagon (InnerSource Commons mark) in the middle;
producers (a framework, a template, a service) publish into it; three consumers
(Yape · BCP · Credicorp) pull, *consume · pinned*; a dashed *contribute back*
arrow; the three role bullets; the callout. Steps: 0 the registry on entry ·
1 producers and the publish arrows · 2 consumers and the pinned arrows · 3 the
contribute-back arrow, the three roles, the callout.

**Say.**

> Thank you, Oscar. So, Oscar left you with three verbs: publish, consume and contribute back. The core of InnerSource. Now, I'll get deeper about how infrastructure can be governed through GitOps in an InnerSource strategy. 
>
> First, let's setle the basics. In a practical sense, InnerSource can be seen as an internal registry. *[The hexagon is already on screen.]*
>
> **[→ 1 · the producers publish]** Where libraries, templates and services are published. 
>
> **[→ 2 · the consumers pull, pinned]** And consumed by any number of teams, even from different companies of a holding-group.
>
> **[→ 3 · contribute back, the three roles, the callout]** And when a consumer needs something the artifact doesn't do, they don't open a ticket. They open a pull request, and a Trusted Committer reviews it and merges it. Three roles: Contributor, Trusted Committer, Consumer. That's the whole model.

**Watch out.** *InnerSource Portal* and *Trusted Committer* are verified pattern
names (patterns.innersourcecommons.org, both *Structured*, checked 9 Nov 2026).
Three roles, never a fourth. The pin `v1.4.0` and the one-line role captions are
illustrative. The brands are an illustration of the holding, not a claim about
what each consumes today.

---

## Slide 13 · The pace keeps rising; the mistakes repeat (1:30)

**On screen.** Dark canvas. A tower of five storeys, 0 to 4: *DevOps & DORA ·
InnerSource · GitOps & releases · Platform Engineering · Agentic Platforms*, one
line each. Three company towers on cranes, a red ground floor on all three, the
incident labels *same outage · same audit finding · same re-platforming*, the
line *In a holding: N companies × the same platform, rebuilt N times*, and the
yellow question. Steps: 1 the five levels, bottom to top · 2 the companies
land, the red ground floor, the labels · 3 the question.

**Say.**

> There are five maturity levels that must be addressed to reach Infrastructure Governance effectively. 

> We start with DevOps & DORA as the foundation, where every team owns their pipeline strategy, including their infrastructure code. 

> InnerSource gives us one step forward, by centralizing our projects and bringing a contribution culture within our companies.

> Then, we've got GitOps & Releases strategies. Which marks the foundation of Infrastructure Governance, where each InnerSource repository controls the release strategy of platforms and products.

> Next, we've got Platform Engineering, where we automate processes by allowing teams to self-service infrastructure capabilities through Golden-Paths. Served as InnerSource products.

> Finally, we have Agentic Platforms, where we embed AI to govern all the SDLC within our company. Each agent and worflow trated as an InnerSource artifact.


---

## Slide 14 · OpenTofu / Terraform: one module per layer (1:15)

**On screen.** Kicker *Part 2 · Infrastructure as artifacts*. Five layers
(*net v2.3 · iam v1.8 · compute v3.0 · k8s v4.1 · edge v1.2*), arrows up the
left side, then the stack becomes a building (a clip of about ten seconds, plays
once), three bullets, the callout *A layer is an InnerSource artifact:
published, versioned, pinned, contributed to.* Steps: 1 the layers stack up ·
2 the arrows (outputs → inputs) · 3 the clip, the bullets, the callout.

**Say.**

> Now, let's get a deeper sense of how infrastructure artifacts are provisioned in InnerSource. Every product and platform's infrastructure in our companies can be separated in different reusable layers. It usually starts with networking, infrastructure identities, VMs, a K8s cluster and DNS configuration to manage external traffic and reachability. 

> From another perspective, it can be seen as a building. Where each floor is a Terraform module, with its internal componentes: main.tf, vars.tf, output.tf, etc.

> Where a building represents our platform's infrastructure and the neighborhood all of our company's products. Where every layer is an InnerSource artifact.

**Watch out.** Say "OpenTofu / Terraform" once, then "OpenTofu". Layer names
and versions are illustrative. The clip is AI-generated: in its final frame the
Identity floor is missing and a word next to DNS is illegible; nobody will
notice if you keep talking, and the stack stays underneath if the clip fails to
load. The old notes pointed at "the company's repo (slide 12)": that slide is
not in this deck, hence "a company's own configuration".

---

## Slide 15 · Helm extends InnerSource into the cluster (1:00)

**On screen.** The Kubernetes floor with the roof off: the core in the middle
(API server, etcd, scheduler, controller manager, kubelet), Helm's rooftop
sign, five rooms with their logos (Crossplane · Tekton · OpenCost ·
OpenTelemetry & Prometheus · Istio), three bullets, the callout. Steps: 1 the
core · 2 the sign and the five rooms · 3 the bullets and the callout.

**Say.**

> Now, let's see everything from the penthouse perspective. From here, we've got our K8s cluster, the heart of our platform and products. 

> To extend the reach of our cluster, we may use different components within the cloud native ecosystem, like Tekton for our DevOps strategy, OpenCost for FinOps or OpenTelemetry and Prometheus for observability. All of this provisioned via Helm-charts.

> We may also personalize our cluster with cutom helm-charts. Provisioned from our InnerSource registry.

**Watch out.** The five projects are examples of the model, not an inventory of
the group. If someone asks what a chart contains: `Chart.yaml`, `templates/`,
`values.yaml`, `charts/`, pushed to an OCI registry (the removed Helm slide's
notes, `deck/removed/06-helm.html`). Logos are HTML overlays from the CNCF
artwork repo.

---

## Slide 16 · Parts are shared; the whole is not (1:00)

**On screen.** Dark. A *consume · pinned* arrow out of the registry; a first
red frame with three products (*a Kubernetes cluster · a static website · an
event-driven backend*, each listing its parts) and a red verdict; a second red
frame with two strategies (*DevOps on Tekton*, storey 0; *platform with
Backstage*, storey 3) and the three companies, red verdict; the callout. Steps:
1 the first frame · 2 the second frame · 3 the callout.

**Say.**

> Now, while we can build our products with Terraform/Open Tofu modules and Helm charts, these can be seen as individual components. 

> Building a whole product, like a web page, or an event-driven backend requires the usage of all of them

> And similarly for an internal strategy, like DevOps or platform engineering.

> We need something on top of them that orchestrates our products and platforms. And here is where GitOps comes in handy.

**Watch out.** Products, strategies and parts are illustrative. Backstage is
introduced here in one clause; Tekton came in on 15. GitOps is named once, in
the callout, without an engine: Argo CD arrives on the next slide.

---

## Slide 17 · GitOps is the heart of the platform (1:00 · hero)

**On screen.** Kicker *Part 3 · GitOps*, subtitle *from artifacts to a whole
platform*. Four doors (a portal with the Backstage icon, a CLI, a YAML document,
a coding agent) converge on one pull request, then the desired state (a git
fork glyph); Argo CD in a loop with the actual state, a green converge arrow
and a dashed red drift arrow; three tiles of what runs (cloud infrastructure:
AWS · Azure · Google Cloud; the cluster: Kubernetes; applications: Helm ·
Crossplane); the callout *"Merged" means "deployed".* Steps: 1 the doors
converge · 2 the loop and the tiles · 3 the callout. Keys 1–4 open a window per
door (Backstage form, CLI, YAML editor, Claude Code console): see mechanics.

**Say.**

> Let's start with the foundation of GitOps. As Oscar told us before, there are the concepts of "actual state" vs "desired state". Where every new commit we introduce to our repository will define the new desired state, enforcing the reconciliation process to update the actual state accordingly.

> And these changes may be introduced from different sources, like Backstage for instance.

> Similarly, we can introduce changes using CLI commnds as shown in here.

> Also, new infrastructure requests can be introduced with direct YAML manifiestos within our repository.

> Or even using Claude Code, Codex or other agentic harness to ask for these changes in natural language.

> Every introduced change, independently of the source, is translated into a Pull-Request in the repository. Once approved, a new definition of the "desired state" would be introduced within our ecosystem.

**Watch out.** Argo CD alone on screen and aloud; Flux is the alternative, name
it only if asked. The coding agent *proposes, never pushes*. Do not open the
door windows during the talk unless you are short (see add-backs); they are for
Q&A. The checkout service, the CLI name, the `Database` claim kind and the PR
numbers are illustrative. The OpenGitOps principles are in the figure but not
spoken; verify the wording before quoting them.

---

## Slide 18 · GitOps enforces compliance in your company (1:15)

**On screen.** Dark. The compliance repo (InnerSource hexagon, shelves:
security with Istio and Kyverno, observability with Prometheus and
OpenTelemetry, Helm packages, the rule `encrypt-traffic.yaml`), a *consume ·
pinned* arrow to the hub (a management cluster with Argo CD), three radii to
companies A · B · C, a band under each company's apps, an audit column (version
and *in sync* per spoke), company B's drift and restore at 03:12 / 03:13, a
dashed pull request from C back to the repo, the callout. Steps: 1 the arrow,
the hub, the radii, the band · 2 the audit column, the drift and the restore ·
3 the pull request back, the callout.

**Say.**

> GitOps can also be used to enforce our company's compliance rules and extend it through InnerSource to reach every platform and product of our companies. 

> These rules are versioned with GitOps, allowing our products to adapt to new rules over time. Controlling their changes without interrupting our operation.

**Watch out.** "Hub", "spoke" and "Application" (Argo CD's word for one
deployment) are introduced in the sentence that uses them. The rule, the tag
`v1.4.0` and the times are illustrative; companies A · B · C are drawing names.
Kyverno is not spoken here (19 names it). Mechanism for Q&A: every spoke is
registered as a cluster in the hub; an ApplicationSet with a cluster generator
stamps one Application per spoke from the same source and tag; the audit is the
hub's sync status and revision per cluster plus the repo's git history. Step 4
(a 15-second clip) was reserved and never wired: three clicks, not four.

---

## Slide 19 · One app, up close (0:50)

**On screen.** Dark. A lens grows out of one of company B's windows: the app on
the band; OpenTelemetry against it, a dot to Prometheus and Jaeger, then
Grafana and a dashboard; Kyverno at the door, Falco watching, an alert; the
callout *The team wrote the app. Observability and security came with the
floor.* Steps: 1 the lens and the app · 2 observability · 3 security and the
callout.

**Say.**

> Zooming in to a single application from one of our companies, we can see that GitOps enforces both security and observability practices. Using Helm charts for tool-installing and custom policies to control the behavior of each application.

**Watch out.** Grafana is not a CNCF project (your choice; say nothing that
implies it is). Exact flow if asked: OpenTelemetry SDK and Collector → Prometheus
for metrics and Jaeger for traces, Grafana reading both. Kyverno = admission
(validate / mutate / generate); Falco = runtime (syscalls, Kubernetes audit).
The dashboard, traces and alert are drawn, not real.

---

## Slide 20 · An agentic marketplace, with GitOps behind it (1:20)

**On screen.** Light. A covered market on the street with three stalls (agents
with the swan, skills with the paper plane, MCP servers with the MCP mark), a
back door (*teams across the holding → publish*), the basket (the platform
repo) with pinned items (*reviewer-agent v0.3 · golden-path-service v1.1 ·
github-mcp v2.0*), the receipt (a pull request), the *approved* stamp,
*merged*; then the floor band under the street: Argo CD → *merged = deployed* →
kagent, agentgateway, kmcp, *in sync*; the callout. Steps: 1 the stalls and the
back door · 2 the basket, the pins, the receipt · 3 the floor, Argo CD, the trio,
the callout. Keys 1–3 follow one stall's item along the path.

**Say.**

> GitOps can also be used for our agentic strategy. Both agentic platforms and AI products can be governed through GitOps. 

> Similarly, a pull-request can introduce a new agent, a skill or a new MCP within our agentic ecosystem.

> Using tools like kagent, kmcp or agentgateway, whevere all of these components are managed as single K8s objects. Abstracting their complexity and governing them using semantic versioning.

**Watch out.** kagent · kmcp · agentgateway are CNCF Sandbox and pre-1.0: say
"pinned together", never a version. Item names, versions and owners are
placeholders. "Checks who may reach what" is the whole identity story here (the
human's JWT and the workload identity are a Q&A sentence, not a slide line). It
is the design: the agentic ApplicationSet exists in the reference repo
(dry-run, Jun 2026); the marketplace and the skills repo are the InnerSource
reading of it. The old closing line ("First, what exactly goes into a platform…")
pointed at a slide that is not in this deck; the new one steps back to 21.

---

## Slide 21 · The platform is governed; now make it yours (0:45 · transition)

**On screen.** Dark. A floor band with GitOps behind it; three pictures rise on
entry: the platform building with Argo CD beating at its heart, a gated
neighbourhood (wired fence, two cameras, Kyverno on the gate, Falco on a
camera), the market stall with three compartments. Then the question *how do you
customize the platform's experience?*; then the finished building *becomes* the
same silhouette drawn as an open frame with blank plates, and the callout *From
a product you take to a framework you shape.* Steps: 0 the triptych on entry ·
1 the pictures dim and the question · 2 the frame and the callout.

**Say.**

> In summary, GitOps is the heart of our platform strategy.

> It enforces compliance everywhere within our company's products. Both internal and external products.

> And it's behind our AI strategy. Where every agent, skill and MCP is versioned and managed as single objects.

> Now, how to customize a platform or a product? GitOps as-is let us define a single definition of a platform or a product. Well, that is solved using Kustomize, a cloud native tool that allows us to import a configuration and extend it with our own. Addressing the specific needs of our company.

> Doing so, we evolve our strategy by changing our "product mindset" to a "framework mindset". Where we basically define a blueprint that is then reusable to define different products that shares similarities and comoplex configurations. 

*[Detour: if you want the drawing table (slide 22), press **H** before the last
paragraph, drop the blueprint sentences (22 says them better) and close with
"That shape has a drawing. Let me show it to you."]*

**Watch out.** This slide carries the product-to-framework definition because 22
is hidden by default and 23 says "your product", "the framework" and "switch"
without defining them. It runs ≈ 1:05 instead of 0:45 for that reason. The mural on the product
building is a third-party photo supplied as a web thumbnail: confirm its rights
before Thursday or swap the image. "AI strategy" on screen, "agentic strategy"
aloud, either is fine.

---

## Slide 23 · One table, three companies, who decides what (1:15)

**On screen.** Light. Kicker *Part 4 · The platform as a framework*. An oval
table, three companies, every seat a person with two names (company A / B / C
and a platform role: maintainer · Trusted Committer · contributor); the minutes
on the right (the proposed agreement, rows *your product* and *the framework*); a red
*incident* tag at the head of the table and a call that runs 1 → 2 → 3; *what
goes first?*; a switchboard on the table (autoscaling on for B and C, off for A;
encryption in transit: required, no switch); the callout. Steps: 1 the letters
land on the seats, the two rows · 2 the incident tag and the call · 3 "what goes
first?" · 4 the switchboard and the callout. Keys 1–5 show one seat's
decides / calls card. The matrix, read maintainer · Trusted Committer ·
contributor: *your product* S C · A · R; *the framework* R · A · S; *an
incident* 1 S C · 2 R A · 3 S. The letters on the seats are the framework row.

**Say.**

> Now, from a framework perspective, it is important to understand who is responsible of it, who is accountable of a company's product and who must be there as support when something happens.

> Here's where we separate the concept of a "framework" from a "product" or implementation. And here's where the roles of "mantainer" and "trusted committer" gets more relevant.

> Mantainers should strictly be focused on the reusable framework. They're responsible for every change that is done in there. 

> Ideally, there should be a Trusted committer per implementation in each company or product. Their focus is on mantaining the individual implementation and their reviews and contributions are done to mantain their implementations healthy.

> From that perspective, mantainers are only responsible for the framework. Both product implementations and incidents, they stay there to help and guide, but are not responsible or accountable for the outcome.

> Trusted committers assumes full-responsability of the individual implementation they govern. They're the front-line and the first to call when an incident occurs.

> Contributors are only responsible for individual implementations in production of their contribution. Nothing more. When an incident occurs, they stay to help due to the 30-days warranty practice.

**Watch out.** *30 Day Warranty* is a verified pattern name (*Structured*; the
contributing team fixes bugs in its contribution for 30 days after it goes to
production). On the slide that is the contributor's S: they stay to help with
the fix, they never become accountable. The Trusted Committer answers in all
three rows and, in an incident, also makes the change: that is deliberate
pressure on one role, so say it before someone asks. A maintainer's commitment
is the framework, not a company's product: there they give backup and
guidance. CODEOWNERS
names owners and routes reviews; it enforces nothing by itself: required
code-owner reviews come from the git host's branch protection or rulesets,
mandatory controls from protected policy paths checked before merge (OPA /
conftest) and at admission (Kyverno). The switches are deploy-time (a Kustomize
component or a Helm value), not runtime feature flags. A pin-back is a pull
request reconciled after merge, not an instant rollback. The letters are
decision rights, not approvals; GitOps removes no regulatory approval.

---

## Slide 24 · Is our InnerSource strategy working? (1:40)

**On screen.** Light. A Grafana-style *InnerSource strategy review*, labelled
*Proposed dashboard · Illustrative data*, Q1–Q3 2026, companies A · B · C,
projects *shared platform · reviewer agent · gateway autoscaling*. Top row, by
project: *Is shared work being reused?* (chips per team; headline *4 teams reuse
work contributed by another company*) and *Who works on each project?*
(horizontal bars, one block per person, by role, coloured by company; H = the
holding platform team). Bottom row, by quarter: *Is Lead time improving?*
(17 days, ▼ 9 vs Q1), *Are consumers being heard?* (6 of 18 issues got a
decision), *Is MTTR improving?* (1 h 20 min, ▼ 2 h 50 min vs Q1). Step 2 opens a
drawer from company A's gateway-autoscaling cell with four records
(contribution · release · configuration · confirmed use). Steps: 1 the panels
fill · 2 the drawer opens · 3 the drawer closes, the gateway-autoscaling row is
ringed across both halves. Keys 1–3 ring a project row (not while the drawer is
open).

**Say.**

> Now, let's see what should be measured to understand the traction and success of the strategy. 

> First, we must understand the adoption of a framework in each company. InnerSource is more relevant when its products gains traction. Understanding the adoption behavior is helpful to design strategies of which projects require more help to get visibility and consumption.

> Next, project's structure and roles of contribution. Trusted committers are highly-relevant per implementation at each company. It's important that a team takes full responsability when using a framework and transform it into a product. 

> Lead time measurement per project is important to understand the impact of a project from a business perspective. 

> Issue remediation is highly relevant to measure a project's health status. Project's that take too much time attending feature-request or solving bugs needs to get reviewed and double-checked. 

> MTTR is critical and highly relevant from a business perspective. If the strategy proves to help diminish this metric, it would also be an indicator of success.

**Watch out.** Synthetic dataset written for the talk: no organisation's
results, no benchmark, no target, nobody named. *Lead time* here is request →
usable for one capability, not DORA's change lead time; *MTTR* covers incidents
attributed to shared projects only; claim no DORA level. "Heard" means a
recorded human decision, a decline with a reason included. Missing evidence is
drawn hollow (*evidence pending*, *guardrail open: day 20 of 30*), never as zero.
The old closing ("Now, what exactly is the platform they share?") pointed at a
slide that is not in this deck; the new last paragraph closes your section and
hands to Oscar for the thank-you. The last two sentences are your own line from
the LinkedIn post.

---

## Slide 25 · Thank you. Let's connect. (0:30 · shared)

**On screen.** Night canvas, both names and roles, two LinkedIn QR codes
(*/in/oscarlobatons*, */in/jdarp*), *InnerSource collaboration. GitOps
orchestration. Questions & conversation.* No steps.

**Say.** The notes carry Oscar's thank-you ("We started with shared components
and explored a shared platform foundation…"). Agree the split before Thursday;
a natural one, since Oscar opened:

> *[Oscar: the thank-you and the recap.]*
>
> **Juan David:** Scan either code, mine is /in/jdarp, and tell us where you are taking this in your organization. What questions do you have?

---

## Deck mechanics you will touch on stage

- **→ / space** advances a step, then the slide; **Shift + →** skips a slide.
  Going back arrives fully revealed. **N** notes with the timer (older words;
  this file wins), **R** replays a step's motion, **M** reduced motion, **F**
  fullscreen, **B** black screen. `#n.k` deep-links slide n, step k.
- **H** brings the optional slides (`data-detour`) into the run and takes them
  out again: in this deck that is your **slide 22**. The counter and the notes
  header flash the state. Oscar's hidden slide 9 has no detour flag: it stays
  out unless he unhides it in the source.
- **Slide 14:** the clip plays once on step 3, about ten seconds; keep talking.
- **Slide 17:** keys **1–4** (or a click on a door) open that door's window
  over the figure: the Backstage form (edit a field, *Create*, the PR appears),
  the CLI console (the command types itself), the YAML editor (the Crossplane
  `Database` claim), the Claude Code console. **×** or the same key closes;
  clicks inside a window never advance the deck. Hallway and Q&A material.
- **Slide 20:** keys **1–3** follow one stall's item along the real path, only
  as far as the current step has revealed; a click or the same key pins.
- **Slide 22:** keys **1–2** follow one company's layer and open its
  `kustomization.yaml` window; once pinned, the other company's tab switches
  the file, **×** closes.
- **Slide 23:** keys **1–5** (head of table, A · Trusted Committer, B ·
  contributor, C · Trusted Committer, B · maintainer) show that seat's
  decides / calls card from step 1.
- **Slide 24:** keys **1–3** move the ring to a project row and keep it across
  advances until released; nothing shows while the drawer (step 2) is open.
- Print and reduced motion show every slide's complete final state.

## Rules that hold on every slide

- **"The model", "the design", "in this model"**: never "we run this". The
  talk is a roadmap. Oscar says the same on his side ("proposed", "illustrative").
- **One GitOps engine on screen, Argo CD.** Flux is the alternative; name it if
  asked, never unprompted.
- **Three InnerSource roles** on 12: Contributor, Trusted Committer, Consumer.
  On 23 the seats are maintainer, Trusted Committer, contributor: a maintainer
  builds the framework and gives backup and guidance on a company's product;
  the Trusted Committer answers; the contributor changes the product.
- **Companies A · B · C are drawing names**; the Yape · BCP · Credicorp logos on
  12 and 13 illustrate a holding, nothing more. Versions (`v1.4.0`, `v1.5.0`,
  `0.3 · 1.1 · 2.0`), PR numbers, dates and every dashboard figure are
  illustrative.
- **kagent · kmcp · agentgateway**: CNCF Sandbox, pre-1.0, "pinned together";
  no version aloud. Grafana is not CNCF; say nothing that implies it is.
- **In sync** means what runs matches the desired state. It proves neither
  health, nor compliance, nor use, nor value. Say it on 22 if shown, on 24
  always.
- **No secret values, ever**; the configuration excerpts carry none.

## If you run long: cuts, in order

1. **24:** the sentence *"Success means four things: … get faster."* (−20 words).
2. **13:** *"that storey we measure with the DORA metrics"* (−8).
3. **17:** *"Not even the agent."* (−4).
4. **18:** *"to debug something"* and *"remotely, on every cluster"* (−7).
5. **15:** *"exactly like the modules on the floors below"* (−8).
6. **20:** *"In InnerSource terms, this market is a shelf in the registry you
   already have."* (−15).
7. **23:** *"This seat is you."* and *"Encryption in transit has no switch."* (−10).
8. **21:** if 22 is in the run, the three blueprint-and-sheet sentences (−50):
   22 says them.
9. **12:** *"In the patterns book this is the InnerSource Portal, made
   concrete."* (−12).

Cuts 1–7 return about 30 seconds; with 8, about 50; all nine, about 55, which
brings the section back to the deck's own 14:20.

## If you run short: add-backs

- **21 → 22** with **H**: the drawing table, 1:20, the strongest picture of
  Part 4 and the slide the Kustomize questions come from.
- **17:** open door 1 (the Backstage form), change one field, press *Create*,
  show the pull request, close: about 20 seconds, and it proves "whatever the
  door, a pull request" live.
- **24:** key **2** rings the reviewer-agent row: built by the holding platform
  team, used by every team, two Trusted Committers, one contributor, three
  incidents. One sentence.

## Q&A pocket

- **Argo CD or Flux?** Either. The examples are written with Argo CD; Flux
  (`OCIRepository` + `Kustomization`) does the same job. One engine per slide
  was a design choice, not a verdict.
- **Do you run this today?** It is the roadmap. The group shares code through a
  registry today; the platform as one InnerSource project, the compliance hub
  and the marketplace are the design. Check the `enterpriseclaw` skill before
  claiming any agentic path is green.
- **Doesn't CODEOWNERS enforce?** It names owners and routes reviews. The
  enforcement is the host's branch protection or rulesets requiring code-owner
  review, policy checks before merge (OPA / conftest), and admission (Kyverno).
- **Helm or Kustomize?** Both, for different jobs: Helm packages the rooms (the
  charts in the base); Kustomize composes and customizes per company (the
  sheet); Argo CD reconciles; policy engines and CODEOWNERS enforce.
- **Two Argo CDs?** Yes, two loops: the hub applies the compliance package onto
  every spoke; each company's Argo CD applies its own composed platform.
- **How does the hub reach every cluster?** Each spoke is registered as a
  cluster in the hub; an ApplicationSet with a cluster generator stamps one
  Application per spoke from the same source and tag; sync corrects drift.
- **Secrets in the overlay?** No. Domains and replica counts are not secrets;
  secrets live in an external secret manager and are referenced.
- **Does synced mean healthy or compliant?** No. It means what runs matches the
  sheets. Health is Kyverno / Falco and the operational record; the dashboard's
  fourth record is the only one that counts as use.
- **Can an agent push to production?** Never. Agents propose a pull request;
  GitOps disposes. agentgateway checks who may reach what on both the human's
  token and the workload's identity. One sentence, then stop.
- **Is that Lead time DORA?** No: request → usable for one capability. DORA's
  change lead time is one inner leg. MTTR here is incidents attributed to shared
  projects only.
- **Which pattern names?** Trusted Committer, InnerSource Portal, 30 Day
  Warranty: all *Structured* at patterns.innersourcecommons.org (checked 9 Nov).

## What changed against the notes

1. **12** opens by taking the baton from Oscar's slide 11 and names the three
   verbs he planted; the notes assumed you opened the talk.
2. **13** ends at Part 4: the merged deck has no "Part 5, the agentic era" (the
   marketplace sits inside Part 3), and no roadmap or pitfalls slides.
3. **14** says "a company's own configuration" where the notes said "the
   company's repo (slide 12)": the Kustomize-overlay slide is not in this deck
   (the merge already removed the number from the bullet).
4. **17** starts from Oscar's loop instead of re-explaining it, and drops "by the
   end, of the holding" (the heart-of-the-holding slide is not in this deck).
5. **20** no longer closes with "First, what exactly goes into a platform…"
   (old slide 09); it steps back to the street, into 21.
6. **21** carries the blueprint-and-sheet definition because 22 is hidden, cites
   Oscar's "shared foundation does not mean identical companies", and bridges to
   23 by default (detour line for 22 given).
7. **22** opens with "Here is that drawing" (the proposal in its own notes);
   **24** closes your section and hands to Oscar instead of asking "what exactly
   is the platform they share?" (old slide 09).
8. Voice: the notes on 14–23 say *Oscar*; in the merged deck every one of 12–24
   is yours.
9. **23** (10 Nov): the rows are *your product* and *the framework*, no longer
   *your sheet* and *the base*, and the roles are yours: the maintainer builds
   the framework and backs up a product; the Trusted Committer answers in every
   row and acts in an incident; the contributor changes the product and stays
   to help. This slide's notes in the deck were updated to the same words.
