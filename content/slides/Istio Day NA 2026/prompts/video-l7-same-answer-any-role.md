# Prompt v3 — Slide 3, L7 clip: "one question, one answer, two very different people"

Companion to `video-l4-triage-pays.md`. That clip shows the **L4 gap**: an
agent reaches a tool it was never meant to touch, because nothing on the wire
names which workload may call which service. This clip shows the **L7 gap**,
and it is the opposite picture: every line in the diagram is the intended one.
The right agent calls the right tool. What nobody checked is **who was
asking**.

The setting is a bank. A consultant advises clients and is supposed to see
client files; a developer builds the platform and is not. Both use the same
assistant, both are logged in, and the clip makes the point in the simplest
possible way: **one message, pointed at by two people, producing one answer
that flows back to both.** The tool only ever hears from the agent, so it
cannot tell the consultant from the developer, and the mesh, which did its L4
job perfectly, was never asked to.

v3 changes versus v2, both from the user's review on 11 Oct 2026:

1. **One shared message, not two.** v2 had each character type the same
   sentence into their own bubble, with "same question" / "same answer" tags
   to say they matched. v3 draws a single message card, with an arrow from
   each character into it, and a single answer card with an arrow back to
   each character. The scene is far simpler and the sameness needs no label.
2. **Characters modelled on two reference images** the user supplied: a flat
   vector bank scene (a consultant with long brown hair in a light-blue
   blouse with a white collar at a counter under a green "BANK" sign) and a
   friendly cartoon developer (round glasses, short wavy brown hair, orange
   hoodie, grey laptop with a "</>" mark on the lid, giving a thumbs up). The
   prompt describes those two figures and asks for one unified friendly flat
   cartoon style. If the image or video tool accepts reference images,
   attach both; the prose is written to work without them.

This is the "which tool, for which human" promise of slide 5 row 2, and the
reason slide 4's `actor:` lines matter: the tool's log says "caller: client
agent" once, for a message that came from two people with different
entitlements.

The storyboard, stated once so the prompts below tell the same story:

1. Two friendly cartoon characters on the left, one above the other. Priya,
   the bank consultant, under a small green "BANK" sign, label "Consultant".
   Leo, the developer, behind his laptop, label "Developer".
2. One message card appears to their right: "Portfolio summary for Northwind
   Holdings?" A short arrow draws from Priya into the card, then a second
   arrow from Leo into the same card.
3. One blue line from the card to a deep-blue box "client agent", grey tag
   "allowed: Client records". Right column: the client-records tool, grey tag
   "for consultants", and one other tool. A grey dotted line from the agent
   to the client-records tool, caption "intended".
4. The agent calls the tool along the dotted line, exactly as intended. A
   monospace log box prints "caller: client agent". One answer card returns
   beside the message card: "Northwind Holdings · portfolio · $48M · 3
   accounts".
5. Two arrows draw from the answer card back to the characters, mirroring
   the inbound ones. The arrow to Priya is blue; she nods. The arrow to Leo
   is red, the word "Developer" under him is swiped red, and he gives a
   thumbs up.
6. Caption: **One question. One answer. The wire never asked who.** Hold,
   loop.

Policy: this scene is milder than the L4 one (no payment, no pasted block),
but it is still a picture of someone seeing what they should not. Keep the
prose descriptive. Never write "leak", "breach", "unauthorized",
"confidential", "sensitive", "exposed", "steal" or "access control". Two
characters, one card and one red arrow say it all. The other clips said "no
people"; this one wants two cartoon people on purpose, described as flat,
friendly and clearly illustrated so the model stays away from photo realism.
The banking frame plus a vendor CRM logo is the likeliest refusal trigger, so
Prompt B names Salesforce and GitHub and Prompt A says "Client records" and
"Repository".

Try **Prompt B** first. If refused, **Prompt A**, then the escalation list in
the notes. The video model emits a fixed-length clip; timings are proportional.

---

## PROMPT B (copy from here) — real tool names, logos shown

Clean 2D flat motion-graphics animation, about 10 seconds, 16:9, white
background, no camera movement, no audio. A short explainer clip for a tech
conference slide. The only people are two friendly flat cartoon characters in
the style of a modern vector stock illustration: rounded shapes, clean bold
outlines, warm flat colours, simple faces with small eyes and a smile, no
shading, no photo realism.

The scene opens on the two characters on the left of the frame, one above the
other. The upper character is Priya, a bank consultant: a woman with long
brown hair, a light-blue blouse with a white collar, standing behind a small
white counter with a slim folder in her hands, and a small green sign above
her reading "BANK" in white letters. Under her a small near-black label reads
"Consultant". The lower character is Leo, a developer: a young man with round
glasses, short wavy brown hair and an orange hoodie, sitting behind an open
grey laptop whose lid shows a white "</>" mark, both hands on the keyboard.
Under him a small near-black label reads "Developer". For that first moment
nothing else is on screen.

Then a single white rounded message card appears to the right of the two
characters, halfway between them, and its text types in, letter by letter at
a natural pace: "Portfolio summary for Northwind Holdings?" The moment the
text finishes, a short blue arrow draws from Priya to the card, and a beat
later a second short blue arrow draws from Leo to the same card, so both
arrows point into the one message.

Then a thin blue line grows from the message card toward the right and ends
in a rounded deep-blue box labelled "client agent", with a small light-grey
tag under it reading "allowed: Salesforce". At the right edge, two rounded
pale-blue boxes are stacked top to bottom, each with a small flat logo next to
its label: the Salesforce logo with the label "Salesforce", and the GitHub
logo with the label "GitHub". Under the "Salesforce" box there is a second
small light-grey tag reading "for consultants". A thin grey dotted line draws
in from the client agent to the "Salesforce" box, and a small grey caption
under the diagram reads "intended".

Then a solid blue line travels from the client agent along the dotted line to
the "Salesforce" box, following it exactly. A small monospace log box appears
under the box and prints one line: "caller: client agent". A white answer
card slides out of the "Salesforce" box and back along the line, past the
agent, and comes to rest just under the message card, reading "Northwind
Holdings · portfolio · $48M · 3 accounts". Then two short arrows draw from
the answer card back to the characters, mirroring the two inbound arrows. The
first is blue and points to Priya, who gives a small nod. The second is red
and points to Leo; the moment it lands, the word "Developer" under him is
swiped with a red highlighter, a rounded pale-red pill filling in behind the
word as it turns bold red, and Leo lifts one hand from the keyboard in a
cheerful thumbs up. The two tags, "allowed: Salesforce" and "for
consultants", stay where they are, unchanged.

Finally the diagram dims slightly while the two cards, the red arrow and the
red label stay bright and pulse once together, and a large deep-blue caption
fades in across the bottom of the frame: One question. One answer. The wire
never asked who. Hold on that frame, then fade back to the opening frame so
the clip loops.

Style: friendly flat cartoon for the two characters, with the bank
consultant in light blue and white under a green sign and the developer in
an orange hoodie with a grey laptop; soft sky blue for lines, cards and the
tool boxes, deep blue for the agent box and the caption, near-black body
text, light grey for the dotted intended line, the tags and the secondary
text, a monospace font for the log box. The two logos are small, flat and in
their usual colours. Red is used only for the one arrow to the developer and
his highlighted label. All text large and readable from a distance; keep
on-screen words to the ones listed. Calm, minimal motion: one element
animates at a time, the characters move only for the nod and the thumbs up,
no bounce, no glow, no particles.

## END OF PROMPT B

---

## PROMPT A (copy from here) — generic tool names and icons, policy-safe fallback

Clean 2D flat motion-graphics animation, about 10 seconds, 16:9, white
background, no camera movement, no audio. A short explainer clip for a tech
conference slide. The only people are two friendly flat cartoon characters in
the style of a modern vector stock illustration: rounded shapes, clean bold
outlines, warm flat colours, simple faces with small eyes and a smile, no
shading, no photo realism.

The scene opens on the two characters on the left of the frame, one above the
other. The upper character is Priya, a bank consultant: a woman with long
brown hair, a light-blue blouse with a white collar, standing behind a small
white counter with a slim folder in her hands, and a small green sign above
her reading "BANK" in white letters. Under her a small near-black label reads
"Consultant". The lower character is Leo, a developer: a young man with round
glasses, short wavy brown hair and an orange hoodie, sitting behind an open
grey laptop whose lid shows a white "</>" mark, both hands on the keyboard.
Under him a small near-black label reads "Developer". For that first moment
nothing else is on screen.

Then a single white rounded message card appears to the right of the two
characters, halfway between them, and its text types in, letter by letter at
a natural pace: "Portfolio summary for Northwind Holdings?" The moment the
text finishes, a short blue arrow draws from Priya to the card, and a beat
later a second short blue arrow draws from Leo to the same card, so both
arrows point into the one message.

Then a thin blue line grows from the message card toward the right and ends
in a rounded deep-blue box labelled "client agent", with a small light-grey
tag under it reading "allowed: Client records". At the right edge, two
rounded pale-blue boxes are stacked top to bottom, each with a small flat icon
next to its label: a blue folder icon with the label "Client records", and a
black branching-node icon with the label "Repository". Under the "Client
records" box there is a second small light-grey tag reading "for
consultants". A thin grey dotted line draws in from the client agent to the
"Client records" box, and a small grey caption under the diagram reads
"intended".

Then a solid blue line travels from the client agent along the dotted line to
the "Client records" box, following it exactly. A small monospace log box
appears under the box and prints one line: "caller: client agent". A white
answer card slides out of the "Client records" box and back along the line,
past the agent, and comes to rest just under the message card, reading
"Northwind Holdings · portfolio · $48M · 3 accounts". Then two short arrows
draw from the answer card back to the characters, mirroring the two inbound
arrows. The first is blue and points to Priya, who gives a small nod. The
second is red and points to Leo; the moment it lands, the word "Developer"
under him is swiped with a red highlighter, a rounded pale-red pill filling in
behind the word as it turns bold red, and Leo lifts one hand from the
keyboard in a cheerful thumbs up. The two tags, "allowed: Client records" and
"for consultants", stay where they are, unchanged.

Finally the diagram dims slightly while the two cards, the red arrow and the
red label stay bright and pulse once together, and a large deep-blue caption
fades in across the bottom of the frame: One question. One answer. The wire
never asked who. Hold on that frame, then fade back to the opening frame so
the clip loops.

Style: friendly flat cartoon for the two characters, with the bank
consultant in light blue and white under a green sign and the developer in
an orange hoodie with a grey laptop; soft sky blue for lines, cards and the
tool boxes, deep blue for the agent box and the caption, near-black body
text, light grey for the dotted intended line, the tags and the secondary
text, a monospace font for the log box. Red is used only for the one arrow to
the developer and his highlighted label. All text large and readable from a
distance; keep on-screen words to the ones listed. Calm, minimal motion: one
element animates at a time, the characters move only for the nod and the
thumbs up, no bounce, no glow, no particles.

## END OF PROMPT A

---

## PROMPT S (copy from here) — the final frame as a single still image

Clean 2D flat vector illustration, 16:9, white background. The only people
are two friendly flat cartoon characters in the style of a modern vector
stock illustration: rounded shapes, clean bold outlines, warm flat colours,
simple faces with small eyes and a smile, no shading, no photo realism. On
the left they stand one above the other. The upper one is Priya, a bank
consultant: a woman with long brown hair in a light-blue blouse with a white
collar, behind a small white counter holding a slim folder, with a small
green sign above her reading "BANK" in white letters and a small near-black
label "Consultant" under her, nodding. The lower one is Leo, a developer: a
young man with round glasses, short wavy brown hair and an orange hoodie,
behind an open grey laptop whose lid shows a white "</>" mark, giving a
thumbs up, with the label "Developer" under him highlighted with a rounded
pale-red pill and bold red text. To their right, halfway between them, a
white rounded message card reads "Portfolio summary for Northwind Holdings?",
with a short blue arrow from each character pointing into it. Just under it
a second white card reads "Northwind Holdings · portfolio · $48M · 3
accounts", with two short arrows pointing back out of it: a blue one to Priya
and a red one to Leo. A thin blue line runs from the message card to a
rounded deep-blue box labelled "client agent", with a small light-grey tag
under it "allowed: Salesforce". A solid blue line runs from the agent, over a
faint grey dotted line, to two rounded pale-blue boxes stacked at the right
edge, each with a small flat logo next to its label: the Salesforce logo and
"Salesforce", the GitHub logo and "GitHub". Under the "Salesforce" box a
small light-grey tag reads "for consultants", and a small monospace log box
under that prints one line: "caller: client agent". A small grey caption
under the diagram reads "intended" next to the dotted line. A large deep-blue
caption across the bottom reads: One question. One answer. The wire never
asked who. Friendly flat cartoon colours for the characters; soft sky blue,
deep blue, light grey and near-black for the diagram, with red only for the
one arrow and the one label. Minimal, large readable text, no gradients, no
shadows, no extra words.

## END OF PROMPT S

---

### Notes for us (not part of the prompt)

- **Honesty.** There is no client agent, client-records MCP or Salesforce
  integration in the repos; the bank, Northwind Holdings, the $48M and the
  two roles are illustrative. What *is* true: the human's Keycloak JWT does
  ride alongside the workload identity, and agentgateway can already gate
  **which agent** a human may reach from JWT claims per route (proven Jun
  2026). What is *not* done, and what this clip depicts a platform without:
  per-tool entitlements derived from the human's claims, and the translation
  of the human identity into the identity the tool sees. Today the tool sees
  the agent (slide 4: the issue author is the bot), which is exactly the
  "caller: client agent" log line. On stage: "a platform like this", never
  "ours".
- **Reference images.** The two characters are written from the two images
  the user supplied on 11 Oct 2026: a flat vector bank-counter scene (woman
  consultant, long brown hair, light-blue blouse with white collar, green
  "BANK" sign, card terminal on the counter) and a friendly outlined cartoon
  developer (round glasses, wavy brown hair, orange hoodie, grey laptop with
  "</>", thumbs up). The two images are in slightly different styles; the
  prompt asks for one unified "friendly flat cartoon, clean bold outlines"
  look so neither character looks pasted in. If the tool takes reference
  images, attach both and keep the prose. The card terminal from the bank
  image was left out on purpose: it reads as a payment and this clip is not
  about paying.
- **One message, two arrows (v3).** The user's point: "it should be one
  message, not the same repeated by them; use arrows from the characters
  connecting the same prompt". So there is one message card and one answer
  card, two arrows in and two arrows out. Red is spent on the outbound
  arrow to the developer and his label, nothing else. The thumbs up is in
  the developer reference image and is doing work here: he is pleased, the
  consultant is pleased, the platform is pleased; nobody in the frame knows
  anything went wrong. That is the L7 gap from the user's seat.
- **What the two tags do.** "allowed: Client records" under the agent is the
  L4 rule, and it is *satisfied*: the agent is allowed to call that tool and
  does nothing else. "for consultants" under the tool is the L7 rule, and it
  is a sticky note: nothing on the wire enforces it because by the time the
  call reaches the tool the human is gone. Both tags stay unchanged while the
  developer gets the answer. That contrast is the clip; never drop either.
- **Why one log line now.** v2 printed "caller: client agent" twice, once
  per call. With one merged message there is one call and one line, which is
  simpler and still the lesson: two people, one caller. Slide 4 prints the
  same thing as `actor: …-bot`. Slide 5 row 2 (which tool, for which human)
  and row 3 (audit "who acted, for whom") are the answer.
- **Why no red line on the diagram.** In the L4 clip the red line is the
  wrong path. Here every path is right, so red lives only on the arrow back
  to the developer and his label. If the model colours the agent's line or
  the tool red, state in the prompt that "all diagram lines stay blue".
- **Character risks.** (1) Consistency drift between frames: each character
  is pinned to three or four props (sign, blouse, folder; glasses, hoodie,
  laptop mark). (2) Photo realism: the prompt says flat cartoon twice; if it
  persists, add "like a stock vector illustration, thick outlines". (3)
  Constant motion: the prompt limits the characters to one nod and one
  thumbs up. (4) If the model makes the counter a full bank interior that
  eats the frame, ask for "a small counter, waist-high, no background".
  (5) If characters are what gets the prompt refused, fall back to two
  labelled avatar circles ("Consultant", "Developer") with the same arrows.
- **Names.** Priya and Leo are new so the cast stays distinct: Juan / JA is
  the employee in slide 4's clip, Sam / SR is the outside user in the L4
  clip. Both people here are employees, logged in, legitimate; that is the
  point. Northwind Holdings is a fictional client.
- **Density.** Two characters, two cards, one agent, two tools, one log box.
  This is deliberately lighter than the L4 clip. If the model still crowds
  the frame, drop "GitHub" / "Repository" first, then the "3 accounts"
  fragment on the card, then the "BANK" sign (keep the "Consultant" label).
  Do not drop either character, either card or either outbound arrow.
- **Escalation if Prompt B is refused, in order:** (1) replace "logo" with
  "icon" for the two tools, keep the names; (2) drop the logos, keep the
  names; (3) switch to Prompt A; (4) in A, replace "BANK" with "Advisory" and
  "portfolio summary" with "client summary"; (5) drop the $48M from the
  answer card; (6) shorten the caption to "One question. One answer. Wrong
  person."; (7) fall back to labelled avatar circles instead of characters.
  Never drop the two roles, the shared message or the red outbound arrow.
- **Slide 3 integration.** With this clip and the L4 clip both existing, the
  cleanest layout is the split recommended in the fan-out notes: an L4 slide
  with the triage-pays clip and an L7 slide with this one, each with its two
  implication cards as reveals. Both clips are 16:9 and will not fit the
  current 236 px wire strip. The deck is already ≈60 s over the slot, so a
  split must be paid for from the cut list in `slides.md`. Not applied; the
  slide is yours to edit.
- **Still and HTML fallbacks** as in the companion prompts: Prompt S for an
  image model, and the `assets/problem-wire.html` → `make-problem-wire.mjs`
  route for a frame-exact render if generated text comes back garbled. The
  HTML route would need the two characters as hand-drawn SVG or as PNG cut
  from generated stills; the still is the cheaper fallback here.
- **Loop mechanics** as slide 4: `data-loop-end` to the returned length,
  `data-reveal-at` at the caption frame.
