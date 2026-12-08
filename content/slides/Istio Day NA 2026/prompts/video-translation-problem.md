# Prompt v5 — Slide 3 as a generated VIDEO, rewritten to pass the video-policy filter

Why v5 exists: v3 (10 s, "video only, no code") was refused outright by Gemini:
*"I can't generate that video. Try describing another idea… review our video
policy guidelines."* That is the generic policy block, not a quality or length
problem. Reading v3 as a classifier would, the likely triggers are:

1. **Security / impersonation vocabulary.** JWT, SPIFFE, Keycloak, tokens, keys,
   credentials, "the bot acts instead of the human". Even stated as *don'ts*,
   the words are in the prompt and read as a credential-theft scene.
2. **Meta-instructions.** "Do not write code / storyboard / steps" addresses a
   chat model, not a video model, and a numbered rule list with hex codes looks
   like jailbreak scaffolding.
3. **Format.** Markdown headers, bold spans, bullet timelines. Veo-class models
   want one descriptive scene paragraph in plain prose.
4. **Trademarks**, probably the weakest trigger: the existing
   `assets/problem.mp4` was generated with "Slack", "Outlook · Microsoft
   Graph", "Confluence · Atlassian", "GitHub" and the Slack mark in the
   sidebar, and it rendered. Brand *names* pass; what may not pass is a
   pixel-faithful brand UI plus the vocabulary above in the same prompt.

v5 keeps the storyboard and the point of the clip (three bot names light up,
one per call; no human on the wire) and removes triggers 1–3. On top of the
first v5 cut, this revision adds the two effects from `assets/problem.mp4`
that the user wants kept:

- **Bot names highlighted**, not just coloured: each `actor:` name sits on a
  rounded highlighter pill, the way the final "Issue author: …[bot]" card in
  `problem.mp4` does, and the three pills pulse together at the reveal.
- **Platform logos** on the lanes and in the chat sidebar: Outlook (Microsoft),
  Confluence (Atlassian), GitHub, plus the Slack mark on the chat app.
- **The request is typed live** in the composer, letter by letter with a
  cursor, and sent, instead of appearing already posted.
- **EnterpriseClaw replies with the results**: "On it." when the agent wakes,
  then one line per lane as each MCP call returns (email read, runbook found,
  issue opened), then "Done." The reply stays bright when the pane dims.

Try **Prompt B** first this time (real names + real logos; the reference clip
proves the names pass). If B is refused, fall back to **Prompt A** (generic
names, generic icons), then to the escalation list in the notes.

Also note: Gemini's video model emits a fixed-length clip (8 s in the app
today). Any timing in the prompt is proportional guidance, not a contract; the
deck's `data-loop-end` is set to whatever length comes back.

---

## PROMPT B (copy from here) — real names, real logos, highlighted bot names

Clean 2D flat motion-graphics animation, about 10 seconds, 16:9, white
background, no people, no camera movement, no audio. A short explainer clip
for a tech conference slide.

The scene opens on a Slack workspace filling the frame: the dark purple Slack
sidebar on the left with the Slack logo at the top and a channel list, and a
white message pane on the right for the channel "#platform-requests", with an
empty message composer at the bottom. A text cursor blinks in the composer and
a message is typed in live, letter by letter at a natural pace:
"@EnterpriseClaw open a GitHub issue for Ana's outage email and link the
Confluence runbook." As it is typed, "@EnterpriseClaw" turns into a blue
mention chip. When the last word lands the message is sent: it jumps up into
the channel as a post from a user named Juan, shown with a square avatar with
the initials JA, and the composer empties. For that first moment nothing else
is on screen.

Then the Slack window slides to the left half of the frame. A thin blue line
grows from the message toward the right and ends in a rounded deep-blue box
labelled "agent". At the same moment a reply appears in Slack under Juan's
post from "EnterpriseClaw" with a small grey APP badge, reading just "On it."
One at a time, three horizontal lanes draw out from the agent box toward the
right edge, stacked top to bottom with a pause between each, and every time a
lane completes a new line is appended to the EnterpriseClaw reply with what
that call returned. Each lane starts with a small platform logo next to its
label. The first lane shows the Outlook logo and the label "Outlook", a small
card "read_mail", and ends in a monospace log box that prints "actor:
outlook-bot". The instant that line appears, the name "outlook-bot" is swiped
with a red highlighter: a rounded pale-red pill fills in behind the text and
the text turns bold red, and it stays highlighted. The reply in Slack gains
the line "Read Ana's email: Checkout API down since 09:40". The second lane
shows the Confluence logo and the label "Confluence", a card "read_page", and
a log box printing "actor: rovo-bot", which gets the same red highlighter
swipe the moment it appears. The reply gains the line "Found runbook: Checkout
outage runbook". The third lane shows the GitHub logo and the label "GitHub",
a card "issue_write", and a log box printing "actor: github-bot", highlighted
in red the moment it appears. The reply gains the line "Opened issue
acme/platform#4127" with the issue reference styled as a blue link, and then
a last line "Done." with a green check mark.

Finally the Slack pane dims slightly except the EnterpriseClaw reply, which
stays bright; the three highlighted bot names lift and pulse once together,
and a large deep-blue caption fades in above the lanes: "One request. Three
platforms. No human on the wire." Hold on that frame, then fade back to the
opening frame so the clip loops.

Style: soft sky blue for lines and cards, deep blue for the agent box and the
caption, near-black body text, light grey secondary text, a monospace font
for the log boxes. The logos are small, flat and in their usual colours, and
they are the only full-colour marks on the diagram side. Red is used only for
the three highlighted bot names. All text large and readable from a distance;
keep on-screen words to the ones listed. Calm, minimal motion: one element
animates at a time, no bounce, no glow, no particles.

## END OF PROMPT B

---

## PROMPT A (copy from here) — generic names and icons, policy-safe fallback

Clean 2D flat motion-graphics animation, about 10 seconds, 16:9, white
background, no people, no camera movement, no audio. A short explainer clip
for a tech conference slide.

The scene opens on a team chat app filling the frame: a dark purple sidebar on
the left with a small app logo at the top and a channel list, and a white
message pane on the right for the channel "#platform-requests", with an empty
message composer at the bottom. A text cursor blinks in the composer and a
message is typed in live, letter by letter at a natural pace: "@Assistant
open an issue for the outage email and link the runbook from the wiki." As it
is typed, "@Assistant" turns into a blue mention chip. When the last word
lands the message is sent: it jumps up into the channel as a post from a user
named Juan, shown with a square avatar with the initials JA, and the composer
empties. For that first moment nothing else is on screen.

Then the chat window slides to the left half of the frame. A thin blue line
grows from the message toward the right and ends in a rounded deep-blue box
labelled "agent". At the same moment a reply appears in the chat under Juan's
post from "Assistant" with a small grey APP badge, reading just "On it." One
at a time, three horizontal lanes draw out from the agent box toward the
right edge, stacked top to bottom with a pause between each, and every time a
lane completes a new line is appended to the Assistant reply with what that
call returned. Each lane starts with a small flat icon next to its label. The
first lane shows a blue envelope icon and the label "Mail", a small card
"read_mail", and ends in a monospace log box that prints "actor: mail-bot".
The instant that line appears, the name "mail-bot" is swiped with a red
highlighter: a rounded pale-red pill fills in behind the text and the text
turns bold red, and it stays highlighted. The reply gains the line "Read the
outage email: Checkout API down since 09:40". The second lane shows a blue
page icon and the label "Wiki", a card "read_page", and a log box printing
"actor: wiki-bot", which gets the same red highlighter swipe the moment it
appears. The reply gains the line "Found runbook: Checkout outage runbook".
The third lane shows a black branching-node icon and the label "Repo", a card
"create_issue", and a log box printing "actor: repo-bot", highlighted in red
the moment it appears. The reply gains the line "Opened issue #4127" with the
issue number styled as a blue link, and then a last line "Done." with a green
check mark.

Finally the chat pane dims slightly except the Assistant reply, which stays
bright; the three highlighted bot names lift and pulse once together, and a
large deep-blue caption fades in above the lanes: "One request. Three
platforms. No human on the wire." Hold on that frame, then fade back to the
opening frame so the clip loops.

Style: soft sky blue for lines and cards, deep blue for the agent box and the
caption, near-black body text, light grey secondary text, a monospace font
for the log boxes. Red is used only for the three highlighted bot names. All
text large and readable from a distance; keep on-screen words to the ones
listed. Calm, minimal motion: one element animates at a time, no bounce, no
glow, no particles.

## END OF PROMPT A

---

### Notes for us (not part of the prompt)

- What the reference clip (`assets/problem.mp4`, 10 s, 1280×720) shows that
  this revision copies: Slack mark in the sidebar; vendor-branded card headers
  ("Outlook · Microsoft Graph", "Confluence · Atlassian", "GitHub · MCP
  server"); `actor:` lines in monospace audit lanes; a final card "Issue
  author: enterpriseclaw-bot[bot]" drawn as a highlighted pill. The two
  effects asked for on 10 Oct 2026 are the highlighter pill on each bot name
  and the platform logos on each lane.
- What the reference clip has that v5 deliberately leaves out, because it was
  garbled or off-storyboard in the render: the per-lane "Audit lane" column
  with half-legible REST paths, the "app_mention → Argo Workflow" strap line,
  the three closing lines ("reach = the union of three bot permissions …").
  Those belong to the spoken part of slide 3, not the loop.
- What v5 deliberately drops versus v3: the "no JWT / SPIFFE / Keycloak /
  tokens / keys / credentials" rule (the words themselves are the risk); the
  "video only, no code" preamble and the numbered rule list; hex codes;
  markdown structure inside the prompt.
- What v5 keeps: Slack-first causality (nothing on the wire before the
  message), one lane per call, each bot name highlighted at the moment of its
  call, the human absent from the diagram side, the final caption, the loop.
- Reply content is illustrative: "Checkout API down since 09:40" and
  "Checkout outage runbook" are made up to give the reply something concrete
  to show. The issue reference `acme/platform#4127` matches the reference
  clip. If the model garbles the reply lines, shorten them to "Read email",
  "Found runbook", "Opened #4127" before removing anything else.
- The typing beat costs about two seconds of the clip. If the model
  compresses it, that is fine; if it swallows the lanes to make room, ask for
  "fast typing" in the first paragraph rather than cutting the reply lines.
- Escalation if Prompt B is refused, in order: (1) replace "logo" with "icon"
  for the three lanes and the sidebar but keep the names; (2) drop the logos
  entirely, keep the names (this is what the reference clip proves passes);
  (3) switch to Prompt A; (4) in A, drop the named user "Juan" (use "a user"
  with avatar JA), then the word "bot" in the three names (`mail-svc`,
  `wiki-svc`, `repo-svc`), then the caption line "No human on the wire"
  (replace with "Three platforms. Three bots.").
- Logo rendering: video models draw logos approximately. Expect the Outlook
  "O" envelope, the Atlassian/Confluence mark and the GitHub octocat to come
  out recognisable but not pixel-exact. That is fine for a slide loop; the
  speaker names them aloud. If a logo comes out as a wrong brand, re-run
  rather than accepting it.
- If generated text comes back garbled, the frame-exact fallback is the v4
  HTML animation (`assets/problem-wire.html` → `assets/problem-wire.mp4` via
  `make-problem-wire.mjs`); adding the highlight pills and logos there is a
  small CSS/SVG change if we go that way. The deck still points at
  `assets/problem.mp4` with `data-loop-end="8.5"` in `presentation.html`;
  set it to the length of whatever clip is used.
- Scenario honesty is unchanged (`CLAUDE.md` §3): only the GitHub lane is
  literally true today (App installation token → issue author is the App);
  mail and wiki lanes are illustrative. `rovo-bot` is the Atlassian Rovo
  agent identity, used here as the illustrative Confluence actor.
