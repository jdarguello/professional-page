# Content rubric

The one definition of "good enough" for anything written into
`content/profile.js`. The writer aims at it, the reviewer scores against it,
and the review step of the manager's loop
(`.claude/workflows/content-review.js`) enforces the pass mark in code.

The reader to write for and judge as: someone deciding whether to contact this
person about a job. A recruiter gives a page about ten seconds before deciding
to read on; a hiring manager reads on only if those seconds showed something
they need. The page exists to earn that second look and the message that
follows it.

## Gates

A draft that fails any gate is not approved, whatever it scores. The reviewer
lists each failure as a blocker.

| Gate | Fails when |
|---|---|
| **True** | Any employer, date, title, number, technology, outcome or award is not in the source material the task named. The profile as it stood before the run counts as a source: what the owner already published is theirs to keep. Rounding up and "roughly" count as invention. A missing fact is left out or raised as an open question, never guessed. |
| **Private** | The draft adds a phone number, home address, ID number, birth date, referee details, or a client or project the source marks as confidential. |
| **Valid** | `npm run validate` reports an error in the draft's tree, or a new warning the draft introduced. |
| **Complete in every language** | A localized field lacks an entry for a language in `site.languages`, or one language says something another leaves out: a fact, a request, an offer. Visitors in every language get the same page. The same thing worded better in one language than the other is a readability fault, not a gate failure. |
| **In its lane** | The draft changes anything outside the page it was given: another page's block, `src/`, tests, configuration. |
| **Counts agree** | A number the draft states about the page (a highlight, "five talks") does not match what the page lists. |

## Scores

Four criteria, each a whole number from 0 to 10. Score the page as a visitor
meets it, in every language, and let the weaker language set the score.

Any page can be the first one a visitor opens: from the menu, from a shared
link, from a button on another screen. Judge it standing on its own, not as
the last chapter of a profile read in order.

The criteria apply to every page, in proportion to what the page is for. On a
page of two or three fields, such as Contact, visibility means the reader sees
at once what to write about and that they are invited to; innovative posture
means the invitation points at the work this person wants next. One result
borrowed from another page to make that point is not repetition.

Anchors, the same for all four:

- **3**: hurts the candidate. A reader thinks less of them for it.
- **5**: a competent CV line. True, clear, and interchangeable with a thousand
  others. This is where unedited first drafts usually land.
- **7**: good. Nothing wrong, and nothing a reader would repeat to a colleague.
- **8**: a hiring manager stops scrolling. Specific enough that they could
  not have read it on anyone else's page.
- **9–10**: rare. The line gets quoted in the message that offers the interview.

### Originality

Could this sentence appear on someone else's profile? If yes, it scores 5 or
below. Original content names the particular thing: the system, the decision,
the constraint, the number, the consequence. It has a point of view about the
work and a voice that sounds like one person.

Costs points: stock phrases ("results-driven", "passionate about",
"responsible for", "apasionado por", "encargado de"), duty lists that describe
the job instead of what this person did in it, adjectives standing in for
evidence, every note built on the same template.

### Visibility

Does the strongest fact reach a reader who gives the page ten seconds, and a
search engine that reads only the first lines? The page surfaces some fields
far more than others: the headline (top bar, browser tab, link previews),
the summary (search-engine description), highlights, titles, the first note of
the first item, tags. What matters most belongs there, stated in the words a
recruiter would type into a search box: the role, the domain, the technology.

Costs points: the best result buried in a third note, a headline that is clever
instead of findable, tags that repeat the title, internal project names nobody
outside the company knows, a summary that would be truncated before its point.

### Readability

Read each language aloud. It has to sound like a fluent professional wrote it
in that language, not like a translation of the other one. One idea per
sentence, the verb early, concrete nouns, consistent person and tense across a
list, lengths that fit the layout (a note is one sentence; a description is one
or two). Where `content/README.md` gives a field a size ("a sentence", "two or
three sentences", "a few words"), hold the draft to roughly that: the layout
was built for those sizes, and nobody has seen the draft on a phone yet.

Costs points: translated syntax, false friends and anglicisms where the
language has its own normal word, stacked nouns, unexplained acronyms, a list
whose items change grammatical shape, any sentence a reader has to take twice.

### Innovative posture

Does the page show someone who changes how the work is done, or someone who
did what the role required? Evidence only: what they introduced, replaced,
questioned, built first, taught others, or left better than they found it, and
what followed from it. The reader should finish with a picture of where this
person is heading, not only where they have been.

Costs points: the words "innovative", "cutting-edge", "disruptive",
"innovador", "vanguardia" (claims, not evidence), technology lists with no
judgment about why, outcomes described as the team's with no sign of the
person's own initiative, a profile that only looks backwards.

## Pass mark

Approved when every gate passes and every criterion scores **8 or more**. The
loop takes the pass mark as a setting (`passMark`), so the owner can raise it
for a page that matters more.

## When the sources are the limit

Sometimes a page is as good as its sources allow and still under the pass
mark: the role has no stated outcome, the profile never says what the person
is looking for. More rounds cannot fix that, and pressure to score higher
without new facts is how invention starts. The reviewer says so
(`sourceLimited`), the loop stops that page, and the manager takes the open
questions to the owner. It is true only when nothing left to change can be
done with the sources as they are.

## Feedback the writer can use

Every review goes back to the writer of the draft, who revises the same page.
A score without a reason sends that writer in circles. For each criterion
under the pass mark the reviewer gives: the exact words at fault, what is wrong
with them, and the direction of the fix. The reviewer does not rewrite the
page, and never suggests a fact the source does not contain.

What already works is named too, so the revision keeps it.
