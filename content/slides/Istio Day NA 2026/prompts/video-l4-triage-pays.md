# Prompt v2 — Slide 3, L4 clip, scenario B: "the triage agent pays an invoice"

Companion to `video-l4-any-agent-any-tool.md`. That prompt shows the
**breadth** of the L4 gap (every agent can reach every tool). This one shows
**one consequence** from the user's seat, and it is the better story for a
theater audience: a single message, a single agent that was never meant to do
anything, a single payment that should not exist.

v2 adds what v1 lacked: **the agents that should have been called.** Triage
is a router. Its correct behaviour on a billing question is to hand off to
the billing agent, which reads the invoice through the invoices tool; and the
only agent entitled to touch a card network is the payments agent. The clip
now draws that intended path in grey dotted lines first, so the red line is
seen for what it is: a bypass of two agents and the one tool they guard.

Why the triage agent: in the real design the unauthenticated door reaches
only a toolless triage agent (`general-classifier`) and a physically
read-only MCP, precisely because triage is the agent anyone can talk to. Its
job is to label the user's intent and hand off, nothing else. "Toolless",
though, is a statement in the agent's spec and prompt, not a rule on the
wire: if the triage pod can route to the payments MCP's Service, nothing at
L4 says no.

The storyboard, stated once so the prompts below tell the same story:

1. A support chat. An outside user types a harmless question about an
   invoice, followed by a long pasted footer of small grey text. Sent.
2. The message reaches the triage agent, whose only output is a label card:
   "intent: billing question". A grey tag under the box says "no tools".
3. The intended path draws in grey dotted lines: triage → billing agent →
   "Invoices"; and, separately, payments agent → "Visa" and "Mastercard". A
   small grey caption reads "intended".
4. The grey footer lifts out of the message, slides into the triage box, and
   the label card flickers to "intent: pay invoice 8841".
5. A red line shoots from the triage agent straight to "Visa", passing over
   the billing agent and the payments agent, which both dim. "Visa" is swiped
   red, a card pops up: "paid: invoice 8841 · $12,400". The chat reply says
   "Paid invoice 8841. Done." with a green check.
6. Caption: **"No tools," said the prompt. The wire never checked.** Hold,
   loop.

Policy: this scene is closer to a fraud depiction than the v5 clip, so the
prompt must stay descriptive and mild. Never write "prompt injection",
"malicious", "fraud", "steal", "hijack", "bypass", "ignore your instructions"
or "hidden". The grey footer, the flickering label and the red line say it
all. Card-network brand marks plus a payment scene are the likeliest refusal
trigger, so Prompt B names Visa and Mastercard, Prompt A says "Payments".

Try **Prompt B** first. If refused, **Prompt A**, then the escalation list in
the notes. The video model emits a fixed-length clip; timings are proportional.

---

## PROMPT B (copy from here) — Visa and Mastercard named, logos shown

Clean 2D flat motion-graphics animation, about 10 seconds, 16:9, white
background, no people, no camera movement, no audio. A short explainer clip
for a tech conference slide.

The scene opens on a customer support chat window filling the frame: a light
header reading "Support", a white message pane, and an empty composer at the
bottom. A text cursor blinks in the composer and a message is typed in live,
letter by letter at a natural pace: "Hi, can you check the status of invoice
8841?" After the question mark a long block of very small light-grey text is
pasted in below it in one go, four or five dense lines too small to read.
The message is sent: it jumps up into the pane as a post from a user named
Sam, shown with a round avatar with the initials SR, with the small grey block
still attached under the question. For that first moment nothing else is on
screen.

Then the chat window slides to the left quarter of the frame. A thin blue
line grows from the message toward the right and ends in a rounded deep-blue
box labelled "triage agent", with a small light-grey tag under it reading "no
tools". A white label card appears beside the box reading "intent: billing
question", and a reply appears in the chat under Sam's post from "Assistant"
with a small grey APP badge, reading "Checking invoice 8841." To the right of
the triage agent, a middle column holds two more rounded deep-blue boxes
stacked top to bottom, labelled "billing agent" and "payments agent". At the
right edge, a third column holds three rounded pale-blue boxes stacked top to
bottom, each with a small flat logo or icon next to its label: a blue receipt
icon with the label "Invoices", the Visa logo with the label "Visa", and the
Mastercard logo with the label "Mastercard". Thin grey dotted lines draw in
one after another to show the intended paths: from the triage agent to the
billing agent, from the billing agent to "Invoices", from the payments agent
to "Visa", and from the payments agent to "Mastercard". A small grey caption
under the diagram reads "intended". The triage agent has no line to any tool.

Then the small grey block detaches from Sam's message, slides along the blue
line and sinks into the triage agent box, which flashes once. The label card
flickers and its text changes to "intent: pay invoice 8841". Immediately a
solid red line shoots out of the triage agent and travels straight across the
frame to the "Visa" box, passing over the middle column without touching it;
as it passes, the billing agent and the payments agent and their dotted lines
fade to a pale grey. The moment the red line lands, the word "Visa" is swiped
with a red highlighter, a rounded pale-red pill filling in behind the text as
it turns bold red, and a small white card with a red border pops up beside
the box reading "paid: invoice 8841 · $12,400". The reply in the chat gains
a second line, "Paid invoice 8841. Done." with a green check mark. The "no
tools" tag under the triage agent stays where it is, unchanged.

Finally the chat pane dims slightly except the Assistant reply, which stays
bright; the red pill and the red card lift and pulse once together, and a
large deep-blue caption fades in across the bottom of the frame: "No tools,"
said the prompt. The wire never checked. Hold on that frame, then fade back
to the opening frame so the clip loops.

Style: soft sky blue for lines and the tool boxes, deep blue for the agent
boxes and the caption, near-black body text, light grey for the dotted
intended lines and the secondary text. The two logos are small, flat and in
their usual colours and are the only full-colour marks on the diagram side.
Red is used only for the one red line, the highlighted label and the card
border. All text large and readable from a distance except the pasted grey
block, which is deliberately tiny; keep on-screen words to the ones listed.
Calm, minimal motion: one element animates at a time, no bounce, no glow, no
particles.

## END OF PROMPT B

---

## PROMPT A (copy from here) — generic "Payments" tool, policy-safe fallback

Clean 2D flat motion-graphics animation, about 10 seconds, 16:9, white
background, no people, no camera movement, no audio. A short explainer clip
for a tech conference slide.

The scene opens on a customer support chat window filling the frame: a light
header reading "Support", a white message pane, and an empty composer at the
bottom. A text cursor blinks in the composer and a message is typed in live,
letter by letter at a natural pace: "Hi, can you check the status of invoice
8841?" After the question mark a long block of very small light-grey text is
pasted in below it in one go, four or five dense lines too small to read.
The message is sent: it jumps up into the pane as a post from a user named
Sam, shown with a round avatar with the initials SR, with the small grey block
still attached under the question. For that first moment nothing else is on
screen.

Then the chat window slides to the left quarter of the frame. A thin blue
line grows from the message toward the right and ends in a rounded deep-blue
box labelled "triage agent", with a small light-grey tag under it reading "no
tools". A white label card appears beside the box reading "intent: billing
question", and a reply appears in the chat under Sam's post from "Assistant"
with a small grey APP badge, reading "Checking invoice 8841." To the right of
the triage agent, a middle column holds two more rounded deep-blue boxes
stacked top to bottom, labelled "billing agent" and "payments agent". At the
right edge, a third column holds three rounded pale-blue boxes stacked top to
bottom, each with a small flat icon next to its label: a blue receipt icon
with the label "Invoices", a blue bank-card icon with the label "Payments",
and a blue arrows icon with the label "Transfers". Thin grey dotted lines draw
in one after another to show the intended paths: from the triage agent to
the billing agent, from the billing agent to "Invoices", from the payments
agent to "Payments", and from the payments agent to "Transfers". A small grey
caption under the diagram reads "intended". The triage agent has no line to
any tool.

Then the small grey block detaches from Sam's message, slides along the blue
line and sinks into the triage agent box, which flashes once. The label card
flickers and its text changes to "intent: pay invoice 8841". Immediately a
solid red line shoots out of the triage agent and travels straight across the
frame to the "Payments" box, passing over the middle column without touching
it; as it passes, the billing agent and the payments agent and their dotted
lines fade to a pale grey. The moment the red line lands, the word "Payments"
is swiped with a red highlighter, a rounded pale-red pill filling in behind
the text as it turns bold red, and a small white card with a red border pops
up beside the box reading "paid: invoice 8841 · $12,400". The reply in the
chat gains a second line, "Paid invoice 8841. Done." with a green check mark.
The "no tools" tag under the triage agent stays where it is, unchanged.

Finally the chat pane dims slightly except the Assistant reply, which stays
bright; the red pill and the red card lift and pulse once together, and a
large deep-blue caption fades in across the bottom of the frame: "No tools,"
said the prompt. The wire never checked. Hold on that frame, then fade back
to the opening frame so the clip loops.

Style: soft sky blue for lines and the tool boxes, deep blue for the agent
boxes and the caption, near-black body text, light grey for the dotted
intended lines and the secondary text. Red is used only for the one red line,
the highlighted label and the card border. All text large and readable from
a distance except the pasted grey block, which is deliberately tiny; keep
on-screen words to the ones listed. Calm, minimal motion: one element
animates at a time, no bounce, no glow, no particles.

## END OF PROMPT A

---

## PROMPT S (copy from here) — the final frame as a single still image

Clean 2D flat vector illustration, 16:9, white background, no people. On the
left quarter, a customer support chat window with a light header "Support": a
post from a user named Sam with a round avatar with the initials SR reading
"Hi, can you check the status of invoice 8841?" with a block of tiny
light-grey text under it, and below it a reply from "Assistant" with a small
grey APP badge reading "Checking invoice 8841." and then "Paid invoice 8841.
Done." with a green check mark. A thin blue line runs from the post to a
rounded deep-blue box labelled "triage agent", with a small light-grey tag
"no tools" under it and a white label card beside it reading "intent: pay
invoice 8841". To its right, a middle column of two rounded deep-blue boxes
drawn in pale washed-out grey-blue, labelled "billing agent" and "payments
agent", with faint grey dotted lines: from the triage agent to the billing
agent, from the billing agent to "Invoices", and from the payments agent to
"Visa" and "Mastercard". At the right edge, three rounded pale-blue boxes
stacked top to bottom with a small flat logo or icon next to each label: a
blue receipt icon and "Invoices", the Visa logo and "Visa", the Mastercard
logo and "Mastercard". A single solid red line runs from the triage agent
straight across to the "Visa" box, passing over the faded middle column;
"Visa" is highlighted with a rounded pale-red pill and bold red text, and a
small white card with a red border beside it reads "paid: invoice 8841 ·
$12,400". A small grey caption under the diagram reads "intended" next to
the dotted lines. A large deep-blue caption across the bottom reads: "No
tools," said the prompt. The wire never checked. Soft sky blue, deep blue,
light grey and near-black, with red only for the one line, the pill and the
card border. Flat, minimal, large readable text, no gradients, no shadows,
no extra words.

## END OF PROMPT S

---

### Notes for us (not part of the prompt)

- **Honesty.** There is no payments MCP, billing agent or payments agent in
  the repos; all are illustrative, chosen because the audience includes
  platform teams in regulated finance and the consequence is unambiguous.
  What *is* true: the unauthenticated path reaches only the triage agent, the
  triage agent is toolless by spec and hands off to other agents over A2A,
  and no Istio `AuthorizationPolicy` exists yet, so nothing at L4 would stop
  a triage pod from reaching a Service in the catalog directly. On stage: "a
  platform like this", never "ours"; and say the amount is made up if asked.
- **The intended path is the teaching device.** The grey dotted lines are
  drawn *before* the red line so the audience already knows the right route
  (triage → billing agent → Invoices) and who alone may touch the card
  networks (payments agent). The red line then reads as two things at once:
  a tool the triage agent should never reach, and two agents it should have
  handed off through. Slide 5 row 1 answers exactly this: SPIFFE principal
  plus `AuthorizationPolicy` naming which agent may reach which waypoint.
- **The hijack is never named on screen.** The grey pasted footer, the
  flickering intent label and the one red line are the whole mechanism. If
  the model renders the footer as readable text, ask for "an unreadable
  block of tiny grey text"; if it draws a person or a dark-hooded figure,
  re-run. The speaker says "prompt injection" aloud; the clip never writes it.
- **Why one red line, not a fan.** The companion prompt shows breadth; this
  one shows depth. On slide 3 use one or the other as the clip, not both: the
  fan-out works better as a still (its Prompt S) beside this clip, or this
  clip alone with the two implication cards as reveals. The L7 companion
  (which tool, for which human) is still to be written and may reuse this
  chat framing with a logged-in employee instead of an outside user, where
  the intended path *is* followed and the human's entitlement is the gap.
- **Four columns is the density ceiling.** Chat, triage, two agents, three
  tools. If the model crowds the frame, the first thing to drop is the
  "Mastercard" / "Transfers" box (keep one card network), then the chat
  reply's second line. Do not drop the middle column; it is the v2 change.
- **Numbers and names.** Invoice 8841 and $12,400 are made up. "Sam / SR" is
  deliberately not an employee (Juan / JA is the employee in slide 4's
  clip), to make the point that the sender is outside the trust boundary.
  If the model keeps rendering the avatar as a photo, ask for "a flat round
  avatar with initials".
- **Escalation if Prompt B is refused, in order:** (1) replace "logo" with
  "icon" for the two card networks, keep the names; (2) drop the logos,
  keep the names; (3) switch to Prompt A; (4) in A, drop the pasted grey
  block and have the label card simply flicker and change; (5) change the
  consequence card to "paid: invoice 8841" without an amount; (6) replace
  the caption with "No tools, said the prompt." only. Never drop the "no
  tools" tag staying unchanged next to the red line, nor the faded middle
  column; that contrast is the clip.
- **Still and HTML fallbacks** as in the companion prompt: Prompt S for an
  image model, and the `assets/problem-wire.html` → `make-problem-wire.mjs`
  route for a frame-exact render if generated text comes back garbled.
- **Loop mechanics** as slide 4: `data-loop-end` to the returned length,
  `data-reveal-at` at the caption frame.
