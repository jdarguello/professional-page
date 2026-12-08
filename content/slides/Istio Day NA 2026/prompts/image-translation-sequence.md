# Prompt v2 — Slide 7, Translation: the identity translation as a generated SEQUENCE DIAGRAM

Why this prompt exists: slide 7 of `v2.html` (`p09`, "Translation: mesh
identity → MCP impersonation") carries the design as a 1140 × 330 SVG with a
lot of small type. Reviewing it on 25 Oct 2026 the user first asked for a
flowchart with the logo of each tool (prompt v1, superseded by this file), then
for a **sequence diagram in the shape of ArgoCon Japan 2026 slide 8** ("One
request, end to end"): one actor per column with its mark beside its name,
dashed lifelines, numbered request arrows read top to bottom, dashed replies,
and the identity that travels drawn as a label riding the arrow. Two additions
asked for at the same time: a reference to **OAuth 2.1, the basis of MCP
authorization**, and the reminder that **not every third-party platform speaks
MCP** — a REST API or a CLI step consumes the same translated credential. The
small "Today" strip above the design (JWT consumed at the waypoint, App token,
*author = the App*) stays as it is in HTML; the image replaces only the DESIGN
strip.

What the diagram has to say, in one line: **the human links each platform once
in Keycloak; on every request the waypoint authorizes each route on the
Keycloak JWT and, at the tool route, swaps that JWT for the same human's
platform credential — so the issue is authored by the person, whatever
protocol the last hop speaks.**

The storyboard, stated once so both prompts tell the same story:

1. **Eight actors**, left to right: Slack · Argo Workflow · Session-Broker ·
   Keycloak · agentgateway (Istio ambient waypoint) · kagent · GitHub MCP
   (kmcp) · GitHub. The waypoint is the hinge of the picture: thicker deep-blue
   outline, solid sky-blue lifeline, and it is hit **twice** — once on the way
   to the agent, once on the way to the tool.
2. **LINK ONCE band** right under the actor row (pale grey, labelled at the
   left edge): Slack → Keycloak "link GitHub · Microsoft · Atlassian once at
   the login wall"; a note on the Keycloak lifeline with the three platform
   marks, "one brokered identity provider per platform · tokens stored", and a
   grey second line "SCIM in from the corporate directory · deactivate the
   person once"; a dashed reply Keycloak → Session-Broker "per-platform
   credentials · cached next to the JWT".
3. **EVERY REQUEST**, seven numbered arrows: (1) Slack → Workflow "message";
   (2) Workflow → Session-Broker "step 0 · resolve identity", reply "Keycloak
   JWT + per-platform credentials"; (3) Workflow → agentgateway "A2A call ·
   Bearer Keycloak JWT + platform headers", deep-blue pill **human · JWT**;
   (4) agentgateway → kagent "agent route authorized · headers forwarded";
   (5) kagent → agentgateway, pointing left, "MCP tools/call · allow-listed
   headers only", the deep-blue pill again; a gate note beside the waypoint:
   "authenticates the JWT · signature, issuer, audience" / "authorizes the
   route · SPIFFE principal + JWT claims" / "OAuth 2.1 at the MCP boundary ·
   the JWT stops here"; (6) agentgateway → GitHub MCP, crossing the kagent
   lifeline, "tool route authorized · only this route's credential", green
   pill **GitHub credential**, a short green tick on the waypoint lifeline
   marking the swap; (7) GitHub MCP → GitHub, green, "sidecar prefers the
   human's credential", ending in a green-outlined box "issue opened" /
   "author = the human".
4. **Footer frame** across the width, "not every platform speaks MCP · same
   translation, different last hop", three cells: **MCP server** (kmcp mark)
   "GitHub via kmcp · OAuth 2.1 at the boundary" / "author = the human";
   **REST API** (Microsoft mark) "Microsoft Graph · the human's own Graph
   token" / "reads only the mail the human may read"; **CLI in a Workflow
   step** (Atlassian mark) "Atlassian · the human's own token" / "reads only
   the pages the human may read".
5. **Result line** under the frame: author = the human · reach = mesh catalog
   ∩ the human's own permissions · revoke once, revoked everywhere.

Policy and format lessons carried over from the video prompts
(`video-translation-problem.md` v5): one descriptive prose paragraph per
region, no markdown, bullets or numbered rules inside the prompt, no hex codes,
colours named in words. Still images are filtered more gently than video, and
this is a diagram with no characters and no brand UI, so Prompt B keeps the
real names, the real marks and the technical labels. If it is refused, or the
marks come out as wrong brands twice in a row, fall back to Prompt A (generic
icons, plainer words), then to the escalation list in the notes.

Marks the model will not know: agentgateway, kagent and kmcp are 2025 projects
and image models draw them wrong or invent something; Session-Broker has no
mark at all. Prompt B therefore asks for a neutral placeholder tile for the
three projects and a key icon for the broker; the real marks are overlaid in
HTML afterwards from `assets/logos/` (`agentgateway.svg`, `kagent.svg`,
`kmcp.svg`), exactly as slide 6 does with `<img class="tl">`. If the generator
accepts reference images (Gemini does), export those three SVGs to PNG, attach
them, and add one sentence to the prompt: "use the three attached marks for
the actors named agentgateway, kagent and GitHub MCP, in that order."

---

## PROMPT B (copy from here) — real names, real logos, technical labels

Clean flat vector sequence diagram for a technical conference slide, 21:9
landscape, plain white background, no people, no photographs, no shadows, no
3D, no gradients. The style is a software sequence diagram: a row of eight
actor boxes across the top, a thin dashed grey lifeline hanging from the
centre of each, horizontal message arrows between lifelines read from top to
bottom, dashed arrows for replies, a small deep-blue numbered circle with a
white digit at the tail of each request arrow, every label set just above its
arrow, a clean sans-serif typeface like Arial, generous spacing, and text
large enough to read from the back of a room. Every actor box that stands for
a product carries that product's small official logo, flat and in its usual
colours, at the left of its name; the logos are the only full-colour marks,
everything else uses the palette described at the end. Keep the on-screen
words to exactly the ones quoted below.

The eight actor boxes, left to right, each a white rounded rectangle with a
thin outline, a bold name and a smaller grey line under it. The Slack logo and
"Slack", "the human asks". The Argo logo and "Argo Workflow", "one run per
message". A small deep-blue key icon and "Session-Broker", "identity bundle".
The Keycloak logo and "Keycloak", "identity hub · brokering". A small neutral
deep-blue rounded tile where a logo would sit and "agentgateway", then the
line "Istio ambient waypoint" with the small Istio sail logo at its end. A
neutral deep-blue tile and "kagent", "the agent". A neutral deep-blue tile and
"GitHub MCP", "kmcp · tool server". The GitHub logo and "GitHub", "third-party
platform". The agentgateway box has a deep-blue outline a little thicker than
the others, and its lifeline is a solid sky-blue line instead of dashed grey,
so the gate reads as the hinge of the whole diagram.

Right under the actor row, a shallow pale grey band across the full width with
a small uppercase grey label at its left edge reading "LINK ONCE". Inside the
band, three things. A grey arrow from the Slack lifeline to the Keycloak
lifeline labelled "link GitHub · Microsoft · Atlassian once at the login
wall". A small white note box attached to the right of the Keycloak lifeline
showing the GitHub, Microsoft and Atlassian logos in a row, the caption "one
brokered identity provider per platform · tokens stored", and under it a
second grey line "SCIM in from the corporate directory · deactivate the person
once". A dashed grey reply arrow from the Keycloak lifeline back to the
Session-Broker lifeline labelled "per-platform credentials · cached next to
the JWT".

Below the band, a small uppercase grey label at the left edge reading "EVERY
REQUEST", then seven numbered request arrows read from top to bottom. One,
from Slack to Argo Workflow, "message". Two, from Argo Workflow to
Session-Broker, "step 0 · resolve identity", answered by a dashed reply arrow
from Session-Broker back to Argo Workflow with a bold deep-blue label
"Keycloak JWT + per-platform credentials". Three, from Argo Workflow to
agentgateway, crossing the two lifelines in between, "A2A call · Bearer
Keycloak JWT + platform headers"; a small deep-blue rounded pill with white
text "human · JWT" sits on this arrow near its head. Four, from agentgateway
to kagent, "agent route authorized · headers forwarded". Five, from kagent
back to agentgateway, pointing left, "MCP tools/call · allow-listed headers
only", with the same deep-blue pill "human · JWT" sitting on it near its head.
Beside the agentgateway lifeline at this height, to its left, over the quiet
lower part of the Session-Broker and Keycloak lifelines, a white note box with
a deep-blue outline and three lines of text, "authenticates the JWT ·
signature, issuer, audience", "authorizes the route · SPIFFE principal + JWT
claims", and in bold "OAuth 2.1 at the MCP boundary · the JWT stops here".
Between arrows five and six a short thick green tick crosses the agentgateway
lifeline, marking the swap. Six, from agentgateway to GitHub MCP, crossing the
kagent lifeline, "tool route authorized · only this route's credential", with
a small green rounded pill with white text "GitHub credential" sitting on it
near its head; nothing blue continues past the gate. Seven, from GitHub MCP to
GitHub, a green arrow, "sidecar prefers the human's credential", ending in a
white box with a green outline hanging on the GitHub lifeline that reads
"issue opened" and, in bold green, "author = the human".

Under the lifelines, a dashed grey rounded frame across the full width with a
bold grey title in its top-left corner, "not every platform speaks MCP · same
translation, different last hop". Inside, three white cells side by side,
each with a mark at the left, a bold heading and two smaller lines. First, a
neutral deep-blue tile, "MCP server", "GitHub via kmcp · OAuth 2.1 at the
boundary", "author = the human". Second, the Microsoft logo, "REST API",
"Microsoft Graph · the human's own Graph token", "reads only the mail the
human may read". Third, the Atlassian logo, "CLI in a Workflow step",
"Atlassian · the human's own token", "reads only the pages the human may
read".

Under the frame, a single centred result line in three parts separated by
small dots: "author = the human", "reach = mesh catalog ∩ the human's own
permissions", "revoke once, revoked everywhere". The words "the human" in the
first part are green.

Palette: sky blue for the request arrows and the agentgateway lifeline, deep
blue for the numbered circles, the JWT pill, the gate note outline, the reply
label and the thicker gate outline, green only for the credential pill, the
tick, the final arrow, the issue box outline and the words "author = the
human", grey for the dashed lifelines, the LINK ONCE band and its arrows, the
SCIM line and the footer frame, near-black for the remaining text. No red
anywhere. Calm, minimal, evenly spaced, nothing decorative.

## END OF PROMPT B

---

## PROMPT A (copy from here) — generic icons and plainer words, policy-safe fallback

Clean flat vector sequence diagram for a technical conference slide, 21:9
landscape, plain white background, no people, no photographs, no shadows, no
3D, no gradients. The style is a software sequence diagram: a row of eight
actor boxes across the top, a thin dashed grey lifeline hanging from the
centre of each, horizontal message arrows between lifelines read from top to
bottom, dashed arrows for replies, a small deep-blue numbered circle with a
white digit at the tail of each request arrow, every label set just above its
arrow, a clean sans-serif typeface like Arial, generous spacing, and text
large enough to read from the back of a room. Every actor box carries a small
flat single-colour icon at the left of its name. Keep the on-screen words to
exactly the ones quoted below.

The eight actor boxes, left to right, each a white rounded rectangle with a
thin outline, a bold name and a smaller grey line under it. A speech-bubble
icon and "Chat", "the person asks". A flow icon and "Workflow", "one run per
message". A key icon and "Session broker", "who is asking". A shield icon and
"Identity hub", "one sign-in · linked accounts". A door icon and "Mesh
gateway", "L7 waypoint". A robot-head outline icon and "Agent", "the agent".
A plug icon and "Tool server", "tools". A branching-node icon and "Code host",
"outside platform". The Mesh gateway box has a deep-blue outline a little
thicker than the others, and its lifeline is a solid sky-blue line instead of
dashed grey, so the gate reads as the hinge of the whole diagram.

Right under the actor row, a shallow pale grey band across the full width with
a small uppercase grey label at its left edge reading "LINK ONCE". Inside the
band, three things. A grey arrow from the Chat lifeline to the Identity hub
lifeline labelled "link code host · mail · wiki once at sign-in". A small
white note box attached to the right of the Identity hub lifeline showing a
branching-node icon, an envelope icon and a page icon in a row, the caption
"one linked account per platform · kept in the hub", and under it a second
grey line "directory sync in · deactivate the person once". A dashed grey
reply arrow from the Identity hub lifeline back to the Session broker lifeline
labelled "linked accounts · cached next to the sign-in".

Below the band, a small uppercase grey label at the left edge reading "EVERY
REQUEST", then seven numbered request arrows read from top to bottom. One,
from Chat to Workflow, "message". Two, from Workflow to Session broker, "step
0 · who is asking", answered by a dashed reply arrow from Session broker back
to Workflow with a bold deep-blue label "sign-in + linked accounts". Three,
from Workflow to Mesh gateway, crossing the two lifelines in between, "agent
call · the person's sign-in + linked accounts"; a small deep-blue rounded
pill with white text "person · sign-in" sits on this arrow near its head.
Four, from Mesh gateway to Agent, "agent route allowed · passed on". Five,
from Agent back to Mesh gateway, pointing left, "tool call · allow-listed
headers only", with the same deep-blue pill "person · sign-in" sitting on it
near its head. Beside the Mesh gateway lifeline at this height, to its left,
over the quiet lower part of the Session broker and Identity hub lifelines, a
white note box with a deep-blue outline and three lines of text, "checks the
sign-in · signature, issuer, audience", "checks the route · which workload,
which person", and in bold "OAuth 2.1 at the tool boundary · the sign-in stops
here". Between arrows five and six a short thick green tick crosses the Mesh
gateway lifeline, marking the swap. Six, from Mesh gateway to Tool server,
crossing the Agent lifeline, "tool route allowed · only this route's linked
account", with a small green rounded pill with white text "linked account"
sitting on it near its head; nothing blue continues past the gate. Seven,
from Tool server to Code host, a green arrow, "uses the person's account",
ending in a white box with a green outline hanging on the Code host lifeline
that reads "issue opened" and, in bold green, "author = the person".

Under the lifelines, a dashed grey rounded frame across the full width with a
bold grey title in its top-left corner, "not every platform speaks the tool
protocol · same translation, different last hop". Inside, three white cells
side by side, each with an icon at the left, a bold heading and two smaller
lines. First, a plug icon, "Tool server", "code host · OAuth 2.1 at the
boundary", "author = the person". Second, an envelope icon, "Web API", "mail ·
the person's own account", "reads only the mail the person may read". Third,
a page icon, "Command line in a Workflow step", "wiki · the person's own
account", "reads only the pages the person may read".

Under the frame, a single centred result line in three parts separated by
small dots: "author = the person", "reach = what the mesh allows and what the
person may do", "deactivate once, gone everywhere". The words "the person" in
the first part are green.

Palette: sky blue for the request arrows and the Mesh gateway lifeline, deep
blue for the numbered circles, the sign-in pill, the gate note outline, the
reply label and the thicker gate outline, green only for the linked-account
pill, the tick, the final arrow, the issue box outline and the words "author =
the person", grey for the dashed lifelines, the LINK ONCE band and its arrows,
the directory line and the footer frame, near-black for the remaining text.
No red anywhere. Calm, minimal, evenly spaced, nothing decorative.

## END OF PROMPT A

---

### Notes for us (not part of the prompt)

- **What this copies from ArgoCon Japan slide 8** ("One request, end to end",
  `ArgoCon Japan 2026/slides.html`): eight actor boxes 134 px wide with a
  20 px mark beside each name and a grey subtitle, dashed lifelines, numbered
  deep-blue circles at the tail of each request, dashed replies, the identity
  label in a second colour riding the arrows ("Bearer user JWT", "same user
  JWT" in gold there; here deep blue for the JWT, green for the platform
  credential), and the dashed group box at the bottom ("after the human merges
  — GitOps takes over" there; here "not every platform speaks MCP"). What
  differs: ArgoCon follows the request to the merge; this one stops at the
  issue and spends its rows on the two gate crossings.
- **Why the waypoint is hit twice.** In the build every hop crosses the
  waypoint: the Workflow's A2A call to kagent (agent route) and kagent's MCP
  call to the tool (tool route), each authorized on the Keycloak JWT
  (`CLAUDE.md` §3, jwt-propagation.md). The flowchart v1 drew the waypoint
  once and the JWT stopping at it, a simplification; the sequence idiom draws
  the truth: arrow 3 → 4 passes the agent route and forwards the headers,
  arrow 5 → 6 passes the tool route, consumes the JWT (Strict, no passthrough
  on MCP routes) and forwards only that route's platform credential. That
  second crossing is the translation point of the title, hence the green tick.
- **OAuth 2.1 — what the reference stands for and what not to claim.** The MCP
  authorization specification (revision of 18 Jun 2025) is built on OAuth 2.1:
  the MCP server is the OAuth resource server, clients find the authorization
  server through Protected Resource Metadata (RFC 9728), tokens are bound to
  the server with Resource Indicators (RFC 8707), PKCE is mandatory, and the
  spec's security best practices forbid *token passthrough* (a server must not
  accept tokens not issued for it, nor forward them upstream). The design maps
  onto that: the Keycloak JWT is audience-bound to the route (dry-run of 26
  Jun 2026 used `issue-tracker` and `infra-provisioner` audiences), validated
  at the waypoint with the realm JWKS (signature, issuer, audience, Strict),
  consumed there, and what reaches GitHub is a GitHub-issued credential — so no
  passthrough. Say on stage: "OAuth 2.1 semantics at the MCP boundary:
  audience-bound token, validated at the boundary, never passed through." Do
  **not** say "spec-compliant MCP authorization flow": the RFC 9728 discovery
  dance is not used, because the MCP client here is in-mesh and gets its token
  from the Session-Broker, not from the server's metadata.
- **The footer and honesty about the non-MCP channels.** The footer shows only
  the *last hop* for Microsoft and Atlassian, on purpose. `CLAUDE.md` §4
  decides MCP routes only; whether a Graph call runs as a plain HTTP route
  behind the same waypoint or as a REST call inside a Workflow step, and
  whether the Atlassian read is a CLI step at all, is illustrative, not
  decided. What is true in every variant: the credential is the human's own,
  from the same brokered bundle, so reach is bounded by the human's platform
  permissions and the run is archived. What differs, to say if asked: a route
  through the waypoint gets the JWT authorization; a CLI inside a Workflow
  step never crosses L7 — its gate is step 0 (the resolved human) plus
  ztunnel at L4. The slide-1 scenario (Outlook mail + Confluence page →
  GitHub issue) is why the two non-MCP cells are reads.
- **Aspect ratio and placement.** 21:9 maps to the design strip's 1140 px
  width at 1140 × 489 (the current SVG is 1140 × 330 plus the HTML result
  card; the result line is inside the image, so the card can go). Seven arrow
  rows plus the band and the footer are tight at that height; if the generator
  offers 2:1, prefer it (1140 × 570, the ArgoCon figure's proportions). If it
  only offers 16:9, add "leave the bottom fifth of the canvas empty" to the
  first paragraph and crop. The slide itself is not touched by this file;
  dropping the image into `v2.html` is a separate edit.
- **What stays in HTML.** The dashed DESIGN frame and the "AuthN · 3rd-party
  platform" tag already say *design, not shipped*, so the image carries no
  such tag. The "Today" strip (App token, *author = the App*, in red) stays
  above it untouched; that is why the image has no red. The dashed "direction:
  token exchange at the waypoint itself" row stays below. If the user ever
  wants one image for the whole body, the sequence idiom offers an *alt*
  fragment at arrow 7 ("today: App token → author = the App" in red beside
  "design: the human's credential"); not drawn here because the Today
  choreography (steps 0–1) lives in HTML.
- **Simplifications in the picture versus the build, to say aloud if asked.**
  Arrow 4 says "headers forwarded" without naming them; the Workflow attaches
  one allow-listed header per platform (working names `X-GitHub-Token`,
  `X-Graph-Token`, `X-Atlassian-Token`, not shipped config) and kagent forwards
  only `allowedHeaders`. The Session-Broker fetches the platform bundle on the
  write path and caches it; the reader never calls Keycloak (`CLAUDE.md` §4),
  which is why the Keycloak → Session-Broker reply sits in the LINK ONCE band.
  The gh-token-proxy sidecar preferring the human's credential is the chosen
  mechanism, unverified on the kmcp stdio wrapper.
- **Honesty (`CLAUDE.md` §3–§5).** Everything after the Today strip is the
  design decided 10 Oct 2026. Keycloak's SCIM API is a server (inbound
  provisioning into Keycloak, supported since 26.8); the note says "deactivate
  the person once", never "provisions GitHub". Today the issue author is the
  App.
- **Trimming order if the text comes back garbled**, before removing anything
  else: (1) shorten the LINK ONCE labels to "linked once" and "cached"; (2) cut
  the gate note to its bold line only; (3) drop arrow 4's label; (4) drop the
  footer's third cell (the CLI; `CLAUDE.md` §7 says cut CLI detail first) and
  widen the other two; (5) drop the result line and keep the HTML result card.
  Never drop the two gate crossings, the pill swap, the three platform marks,
  the OAuth 2.1 line or "author = the human".
- **Escalation if Prompt B is refused**, in order: (1) replace "logo" with
  "icon" throughout but keep the names; (2) replace "tokens stored" with
  "accounts kept in Keycloak" and "credential" with "account"; (3) switch to
  Prompt A.
- **Logo rendering.** Slack, GitHub, Microsoft, Atlassian, Keycloak, Argo and
  Istio come out recognisable but not pixel-exact; if one comes out as a wrong
  brand, re-run rather than accept it. agentgateway, kagent and kmcp are
  placeholder tiles on purpose; overlay `assets/logos/agentgateway.svg`,
  `kagent.svg` and `kmcp.svg` with positioned `<img class="tl">` as slide 6
  does, or attach them as reference images (see the header).
- **Frame-exact fallback**, if generated text is not good enough for a
  1280 × 720 projection: brief the deck-crew `artist` for an SVG figure with
  this storyboard, built like ArgoCon slide 8 (its SVG is the template: the
  `sq-*` classes, 134 px actor boxes, inlined marks). That route needs
  `microsoft.svg` and `atlassian.svg` added to `assets/logos/` with their
  sources recorded in `SOURCES.md`.
