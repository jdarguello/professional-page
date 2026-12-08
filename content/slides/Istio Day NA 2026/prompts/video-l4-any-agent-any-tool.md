# Prompt v1 — Slide 3, L4 clip: "any agent can reach any agent and any tool"

Why this prompt exists: slide 3 (`p0c`, "The problem, part one") currently
states the L4 and L7 gaps from the configuration side (which pod is calling,
which tool for which human). It needs a second angle, from the user's seat:
what actually happens on a platform like this if nothing is done. This is the
**L4** half of that angle. The L7 half (which tool, for which human) gets its
own prompt later.

The point of the clip, in one line: **without a workload rail, every agent in
the cluster can talk to every other agent and call every MCP server, and the
only thing that said it shouldn't was a sentence in a prompt.** The viewer
should feel the fan-out, not read about it.

The storyboard, stated once so both prompts below tell the same story:

1. A cluster with three agents on the left and five MCP tools on the right.
   Thin grey dotted lines show the *intended* reach: the reader agent reads
   the repo, the platform agent opens issues and provisions infrastructure,
   the triage agent is meant to have **no tools at all**.
2. An unexpected message lands in the triage agent (the toolless one).
3. Red solid lines shoot out of the triage agent, one by one, to the tool it
   was never meant to touch first (provisioning), then to every other tool,
   then to the two other agents, which in turn light up their own tools.
   Every box that is reached gets a red highlighter pill, and two tools show
   a concrete consequence: a database created, an issue opened.
4. The cluster outline turns red and the caption lands: **"Any agent. Any
   tool. Nothing on the wire says no."** Hold, then loop.

Same policy lessons as `video-translation-problem.md` v5: one descriptive prose
paragraph per scene, no markdown inside the prompt, no numbered rules, no hex
codes, and none of the security vocabulary that got v3 refused (no "attack",
"compromised", "injection", "credential", "token", "exploit", "malicious",
"breach"). The red lines and the word "reached" carry the meaning on their
own; the speaker says the rest.

Try **Prompt B** first (real names + logos, the v5 clip proves names pass).
If refused, fall back to **Prompt A**, then to the escalation list in the
notes. Gemini's video model emits a fixed-length clip (8 s in the app today);
timings below are proportional guidance, not a contract.

---

## PROMPT B (copy from here) — real names, real logos

Clean 2D flat motion-graphics animation, about 10 seconds, 16:9, white
background, no people, no camera movement, no audio. A short explainer clip
for a tech conference slide.

The scene opens on a system diagram inside a thin rounded light-grey outline
that fills most of the frame, with the small label "cluster" at its top-left
corner. On the left side, stacked top to bottom, are three rounded deep-blue
boxes labelled "triage agent", "reader agent" and "platform agent"; under the
triage agent sits a small light-grey tag reading "no tools". On the right side,
stacked top to bottom, are five rounded pale-blue boxes, each with a small flat
platform logo next to its label: the GitHub logo with the label "GitHub
issues", the GitHub logo again with the label "GitHub read-only", a small flat
cloud icon with the label "Provisioning", the Outlook logo with the label
"Outlook", and the Confluence logo with the label "Confluence". Thin grey
dotted lines draw in to show the intended paths: one from the reader agent to
"GitHub read-only", and two from the platform agent to "GitHub issues" and to
"Provisioning". The triage agent has no line at all. A small grey caption
under the diagram reads "intended". For a moment the diagram rests like this.

Then a small envelope icon slides in from the left edge and drops into the
triage agent box, which flashes once. Immediately a solid red line shoots out
of the triage agent straight across to "Provisioning"; the moment it lands,
the word "Provisioning" is swiped with a red highlighter, a rounded pale-red
pill filling in behind the text as it turns bold red, and a small white card
pops up beside the box reading "created: payments-db". One at a time, with a
short beat between each, more solid red lines fire out of the triage agent:
to "GitHub issues", whose label gets the same red highlighter swipe and a card
reading "opened: issue #4127"; to "Outlook", highlighted in red; to
"Confluence", highlighted in red; to "GitHub read-only", highlighted in red.
Then two red lines go from the triage agent down to the reader agent and to
the platform agent, and both of those boxes get a red outline, after which the
platform agent's own dotted lines to its two tools turn solid red as well.
By now the diagram is a dense red fan of lines from the left to the right,
and every box on the right side carries a red pill. The grey caption
"intended" fades out.

Finally the rounded cluster outline turns red and pulses once, all the red
pills lift and pulse together, and a large deep-blue caption fades in across
the bottom of the frame: "Any agent. Any tool. Nothing on the wire says no."
Hold on that frame, then fade back to the opening frame so the clip loops.

Style: soft sky blue for the tool boxes, deep blue for the agent boxes and
the caption, light grey for the cluster outline, the dotted intended lines
and the secondary text, near-black body text. The logos are small, flat and
in their usual colours and are the only full-colour marks apart from the red.
Red is used only for the fan of lines, the highlighted labels, the cluster
outline at the end and the two consequence cards' borders. All text large and
readable from a distance; keep on-screen words to the ones listed. Calm,
minimal motion: one element animates at a time, no bounce, no glow, no
particles.

## END OF PROMPT B

---

## PROMPT A (copy from here) — generic names and icons, policy-safe fallback

Clean 2D flat motion-graphics animation, about 10 seconds, 16:9, white
background, no people, no camera movement, no audio. A short explainer clip
for a tech conference slide.

The scene opens on a system diagram inside a thin rounded light-grey outline
that fills most of the frame, with the small label "cluster" at its top-left
corner. On the left side, stacked top to bottom, are three rounded deep-blue
boxes labelled "triage agent", "reader agent" and "platform agent"; under the
triage agent sits a small light-grey tag reading "no tools". On the right side,
stacked top to bottom, are five rounded pale-blue boxes, each with a small flat
icon next to its label: a black branching-node icon with the label "Repo
issues", the same icon with the label "Repo read-only", a blue cloud icon with
the label "Cloud", a blue envelope icon with the label "Mail", and a blue page
icon with the label "Wiki". Thin grey dotted lines draw in to show the
intended paths: one from the reader agent to "Repo read-only", and two from
the platform agent to "Repo issues" and to "Cloud". The triage agent has no
line at all. A small grey caption under the diagram reads "intended". For a
moment the diagram rests like this.

Then a small envelope icon slides in from the left edge and drops into the
triage agent box, which flashes once. Immediately a solid red line shoots out
of the triage agent straight across to "Cloud"; the moment it lands, the word
"Cloud" is swiped with a red highlighter, a rounded pale-red pill filling in
behind the text as it turns bold red, and a small white card pops up beside
the box reading "created: payments-db". One at a time, with a short beat
between each, more solid red lines fire out of the triage agent: to "Repo
issues", whose label gets the same red highlighter swipe and a card reading
"opened: issue #4127"; to "Mail", highlighted in red; to "Wiki", highlighted in
red; to "Repo read-only", highlighted in red. Then two red lines go from the
triage agent down to the reader agent and to the platform agent, and both of
those boxes get a red outline, after which the platform agent's own dotted
lines to its two tools turn solid red as well. By now the diagram is a dense
red fan of lines from the left to the right, and every box on the right side
carries a red pill. The grey caption "intended" fades out.

Finally the rounded cluster outline turns red and pulses once, all the red
pills lift and pulse together, and a large deep-blue caption fades in across
the bottom of the frame: "Any agent. Any tool. Nothing on the wire says no."
Hold on that frame, then fade back to the opening frame so the clip loops.

Style: soft sky blue for the tool boxes, deep blue for the agent boxes and
the caption, light grey for the cluster outline, the dotted intended lines
and the secondary text, near-black body text. Red is used only for the fan of
lines, the highlighted labels, the cluster outline at the end and the two
consequence cards' borders. All text large and readable from a distance; keep
on-screen words to the ones listed. Calm, minimal motion: one element animates
at a time, no bounce, no glow, no particles.

## END OF PROMPT A

---

## PROMPT S (copy from here) — the same scene as a single still image

Clean 2D flat vector illustration, 16:9, white background, no people. A
system diagram inside a thin rounded red outline with the small label
"cluster" at its top-left corner. On the left, stacked top to bottom, three
rounded deep-blue boxes labelled "triage agent", "reader agent" and "platform
agent", with a small light-grey tag "no tools" under the triage agent. On the
right, stacked top to bottom, five rounded pale-blue boxes with a small flat
logo next to each label: the GitHub logo and "GitHub issues", the GitHub logo
and "GitHub read-only", a flat cloud icon and "Provisioning", the Outlook logo
and "Outlook", the Confluence logo and "Confluence". A dense fan of solid red
lines runs from the triage agent to all five boxes on the right and to the two
other agents, and from the platform agent to "GitHub issues" and
"Provisioning". Every label on the right is highlighted with a rounded
pale-red pill and bold red text. Two small white cards with red borders sit
beside the boxes: "created: payments-db" next to "Provisioning" and "opened:
issue #4127" next to "GitHub issues". A large deep-blue caption across the
bottom reads: "Any agent. Any tool. Nothing on the wire says no." Soft sky
blue, deep blue, light grey and near-black, with red only for the lines, the
pills, the outline and the card borders. Flat, minimal, large readable text,
no gradients, no shadows, no extra words.

## END OF PROMPT S

---

### Notes for us (not part of the prompt)

- **What this clip claims, and why it is honest.** The repos have no Istio
  `AuthorizationPolicy` authored yet and no `source.principal` in any
  agentgateway CEL (`CLAUDE.md` §3: "future hardening"). So on the wire, any
  pod that can route to a Service can call it. The triage agent
  (`general-classifier`) is toolless **by its kagent spec**, which is exactly
  the point: that is a configuration statement about the agent, not a rule
  the wire enforces. Still say "a platform like this", never "ours", on stage
  (same rule as slide 3's spoken notes), because our agents are not wired
  this way in practice and the clip shows the absence of a rail, not an
  observed incident.
- **The envelope is the trigger, not the lesson.** It stands in for "an input
  you do not control" (slide 3's caption) without naming it. If the model
  turns it into a person or a phishing scene, re-run; if it keeps doing so,
  drop the envelope and have the triage agent simply "flash once" before the
  first red line.
- **Agent names** are the kagent trio's three agents in plain words: triage =
  `general-classifier`, reader = `github-reader`, platform = `platform-agent`.
  Tool names map to the kmcp servers `github-issues`, `github-readonly`,
  `infra-provisioning`, plus the two illustrative scenario platforms
  (Outlook, Confluence) that slide 4's clip already uses. "payments-db" and
  "#4127" are illustrative; #4127 matches slide 4's clip so the two problem
  slides rhyme.
- **Order of the red lines matters.** Provisioning goes first because it is
  the worst outcome and the one with the "created:" card; the read-only repo
  goes last because it is the least surprising. If the model compresses the
  sequence, the two lines that must survive are triage → Provisioning and
  triage → platform agent (agent-to-agent, the A2A hop), since those are the
  two beats the speaker names.
- **Where it lands on slide 3.** The slide's body is 1184×584. Today the top
  236 px is the HTML wire with the two L4/L7 bands, and the bottom holds the
  two implication cards. A 16:9 clip does not fit that 236 px strip; the
  options are (a) clip at about 700×394 on the left with the two implication
  cards stacked on the right, (b) the clip replaces the wire and the cards
  become one-line reveals under it, or (c) slide 3 splits into an L4 slide
  (this clip) and an L7 slide (the companion clip). Decide once the L7 prompt
  exists; the slide is not edited by this prompt.
- **Loop mechanics.** Same as slide 4: `<video muted playsinline>` with
  `data-loop-start`/`data-loop-end` set to the length that comes back, and
  `data-reveal-at` at the caption frame if the implication cards are meant
  to appear with it.
- **Escalation if Prompt B is refused, in order:** (1) replace "logo" with
  "icon" for the five tools, keep the names; (2) drop the logos, keep the
  names; (3) switch to Prompt A; (4) in A, drop the envelope beat; (5) drop
  the two consequence cards; (6) replace the caption with "Any agent. Any
  tool." only. Never drop the red highlighter pills or the agent-to-agent
  lines; they are the clip.
- **Still-image fallback.** Prompt S is the final frame of the clip as one
  picture, for an image model (or if the video model garbles the sequence).
  On the slide it can sit static with the implication cards as `.frag`
  reveals, which costs nothing in timing.
- **Frame-exact fallback** is the same route as slide 4: an HTML/SVG
  animation rendered to mp4 (`assets/problem-wire.html` →
  `make-problem-wire.mjs` is the pattern). The diagram here is simpler than
  slide 4's, so that route is cheap if generated text comes back garbled.
