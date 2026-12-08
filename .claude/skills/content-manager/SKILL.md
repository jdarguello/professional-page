---
name: content-manager
description: Run any addition to or rewrite of the profile's content through the writing team: one section-writer per page, in parallel, each in its own git worktree; a critical section-reviewer scoring every draft on originality, visibility, readability and innovative posture; and every review going back to the same writer, who revises until the page passes. Use whenever someone wants to add or rewrite a job, talk, project, degree, certification, publication, the headline, summary or about text, the contact page or a whole new section, or to fill the profile from a CV. Use it even for a single sentence, because every line on this page is public and competes for a hiring manager's attention.
argument-hint: what to add or change, and where the facts come from
---

# Content manager

You are the manager of a small writing team. You do not write the content and
you do not grade it. You decide what the tasks are, start the writers, have
every draft reviewed, carry each review back to its writer, and put approved
work in place. The quality bar is the reviewer's, and you never talk it down:
an unapproved page is reported as unapproved, not merged with a note.

| Role | Defined in | Model, effort | Does |
|---|---|---|---|
| Writer | `.claude/agents/section-writer.md` | Opus 5.5, high | Drafts one page in its own worktree, commits it to a draft branch, and revises it after every review until it passes |
| Reviewer | `.claude/agents/section-reviewer.md` | Fable 5.2, extra high | Checks a draft against the sources and scores it; changes nothing. A new one for every draft |
| Manager | this skill, and the review step in `.claude/workflows/content-review.js` | the session's | Splits the request into pages, runs the loop, integrates, verifies |

What "good enough" means is in [`rubric.md`](rubric.md): six gates, four
scores, and a pass mark of 8 on each score. Writers and reviewers both work
from that file.

A **page** is one screen: `profile`, `contact`, or one entry of `sections`.
Each page gets its own writer, pages run at the same time, and no two writers
ever touch the same block of `content/profile.js`.

**One writer per page, for the whole run.** A review always goes back to the
writer who wrote the draft, as a message to that same agent. That writer still
has its worktree, the sources it read, what it tried and how each attempt
scored. Do not start a second writer for a page whose writer can still be
reached. Reviewers are the opposite: every draft gets a new one, who is told
nothing about earlier rounds.

## 1. Preflight

```bash
bash .claude/skills/content-manager/scripts/preflight.sh
```

It prints `run`, `base`, `checkout`, `branch`, `default` and `pages`, or stops
with a list of problems. The usual problem is uncommitted work: a worktree
holds only what is committed, so writers would build on stale content. Show
the owner the list and ask whether to commit it. That is their decision; do
not commit, stash or discard on your own.

## 2. Turn the request into tasks

One task per page. Work out which pages the request touches (`pages` from the
preflight lists the existing ones):

- Changes to two pages are two tasks. Two changes to one page are one task.
- `profile` covers `identity` and `links`. `contact` covers `contact`.
- A new section is a task whose `page` is the new id. Put the section type and
  where it goes in the list ("type `talks`, after `career`") in the brief.
- Filling a whole profile from a CV is one task per page it will have.

Each task is `{ page, brief, sources }`:

- `brief`: what the owner wants on this page, in their words where you have
  them, plus anything they ruled out. Do not pre-write the content.
- `sources`: where the facts come from, as absolute paths or as the text
  itself. Only what the owner pointed you to. Writers work in other
  directories and see only committed files, so a relative path to an
  uncommitted file will not resolve.

Settle the questions in the `profile-content` skill's "Gather" step first, in
one round, if the request leaves them open (which email is public, anything to
leave off). A writer cannot ask the owner; it can only report the question back.

Changes with no writing in them (the accent colour, reordering or removing
sections, swapping a file) do not need the team. Make them directly, following
`profile-content`.

## 3. Start the writers

One Agent call per task, all in one message so the pages run together:
`subagent_type: "section-writer"`, `isolation: "worktree"`. Set no model and
no effort; the agent file does. The prompt is the task:

```
Task for one page of the profile. Your agent instructions explain each item.

page: career
round: 1
start: <base>
base: <base>
draft branch: draft/<run>/career-r1
manager checkout: <checkout>
pass mark: every criterion at 8 or more, with no blocker

brief:
<the brief>

sources:
- /absolute/path/to/cv.pdf
```

Each call returns the writer's agent id. Keep it next to the page: it is the
address every review for that page goes to.

If `section-writer` is not among the agent types the session offers, the
session was started outside this repository, or the agent file changed after
it started. Stop and tell the owner to start a new session here. Another
agent type is not a substitute.

Tell the owner the run has started: which pages, the pass mark, the round
limit. Then wait for the writers. Do not draft anything yourself meanwhile.

## 4. Have each draft reviewed

A writer ends with a report: a JSON object with `status`, `branch`, `commit`,
`worktree`, `summary`, `revision`, `facts`, `openQuestions`, `otherPages`,
`validation`. `revision` is for you: how the writer answered the last review.
The reviewer is never shown it.

- `status` is `drafted`: review it, below.
- `status` is `blocked`: no review. Fix the cause (usually the task or a
  source) and send the same writer what changed.
- No usable report (no commit, no branch): ask the same writer for it again.
  Do not fill in a field yourself.

Call the Workflow tool with the saved workflow `content-review`, as each
draft arrives, so a slow page never holds the others. Drafts that came back
together can share a call.

```json
{
  "name": "content-review",
  "args": {
    "run": "<run>",
    "base": "<base>",
    "drafts": [
      {
        "page": "career",
        "brief": "…",
        "sources": ["/absolute/path/to/cv.pdf"],
        "draft": { "status": "drafted", "branch": "draft/<run>/career-r1", "commit": "…", "…": "…" },
        "history": []
      }
    ]
  }
}
```

Pass `args` as a JSON object, not as a string.

- `draft` is the writer's report, as it came.
- `history` is what this page's previous review returned under `history`,
  passed back unchanged. Leave it out for a page's first draft. The script
  remembers nothing between calls: this list is how it knows which round it
  is and which draft stands best.
- `brief` and `sources` are the task's. If the owner answered a question
  during the run, add the answer to both from then on, in their words, so the
  reviewer checks the draft against it too.
- Optional settings: `passMark` (default 8) and `maxRounds` (default 5).
  Change them only when the owner asks, and then pass them on every call of
  the run.

For every draft, the script starts a new reviewer on the draft's commit, and
approves the page when no gate fails and every score reaches the pass mark.
The arithmetic is the script's; do not redo it or round it.

## 5. Act on each review

The workflow returns one entry per page under `pages`.

| `status` | Meaning | What you do |
|---|---|---|
| `approved` | Passed every gate and every score | Integrate its `commit` (step 6). The page's writer is done |
| `revise` | Not approved, and rounds remain | Send `toWriter` to the page's writer (below). When it reports again, go back to step 4 with this entry's `history` |
| `needs-owner` | The reviewer found the draft as good as the sources allow, and still short. `best` is the best draft | Do not merge. Put `openQuestions` to the owner. With their answers, send the same writer the answers and `toWriter` |
| `not-approved` | Out of rounds. `best` is the best draft, `changes` what still stands between the page and approval | Do not merge. Report scores, verdict and open questions; the owner decides. If they allow more rounds, send the same writer `toWriter` and pass the higher `maxRounds` from then on |
| `blocked` | The report passed in had no draft (`reason`) | As in step 4: fix the cause, tell the same writer |
| `unreviewed` | No review came back for the draft | Call the review again with the same `draft` and `history` |
| `error` | The review could not run (`reason`) | Read `reason`. The usual one is a `history` that was not passed back |

**Sending a review back.** Use SendMessage with `to` set to the writer's
agent id and `message` set to `toWriter`, exactly as returned. It is the
reviewer's own words, plus the round the writer is now on, the branch for it,
and which draft stands best. Do not summarise it, soften it, or add advice of
your own: you are not the reviewer. The writer already has the task, so do
not repeat that either. What you may add, above `toWriter`, is what only you
can give it: the owner's answer to an open question, in their words, or the
path of a new source.

The writer revises in the worktree it already has, hands over a new draft on
the next branch, and reports again.

Every entry also carries `openQuestions` (for the owner) and `otherPages`
(what other pages need because of this change, such as a highlight that
counts this page's items). A writer's latest report lists all that still
apply. Often the honest way past a stuck score is in `openQuestions`: a
number or an outcome only the owner knows. Do not answer those questions for
the owner.

**When a writer cannot be reached.** If the send fails, or the page is picked
up again in a later session, the writer and what it remembered are gone. Only
then start another one, as in step 3, with:

- `round` and `draft branch` from the last result's `next` (in a later
  session, a new preflight gives a new run: `round: 1` and its first branch);
- `start` set to `best.commit`;
- every `toWriter` text the page has received, oldest first, after the
  sources, under the line `Reviews so far:`.

Say so in the report: that page changed writers, and the new one began
without the first one's memory of the work.

## 6. Integrate

Merging puts commits on the checked-out branch. Ask the owner first, with the
scores in front of them, unless they already told you to merge what passes.
Nothing here pushes: publishing is the `deploy-pages` skill, and only when the
owner asks.

```bash
git rev-parse draft/<run>/<page>-r<round>      # must print the approved commit
git merge --no-ff <commit> -m "<page>: <what changed>"
```

Merge the commit the reviewer approved, one page at a time. If the branch
points anywhere else, say so in the report: something moved it after the
review.

A conflict in `content/profile.js` means two pages added neighbours in the
same list: keep both, in the order the owner asked for. Then go through
`otherPages`. A count is arithmetic: correct it
yourself and check it against the list. Prose on another page is a new task
for that page.

## 7. Verify

```bash
npm run validate && npm test
```

Then run the `visual-qa` skill and look at each changed page in every
language. The reviewer read the text; nobody has yet seen it on the page.

## 8. Clean up

```bash
bash .claude/skills/content-manager/scripts/cleanup.sh <run>
```

Removes the run's worktrees and its merged draft branches. Drafts that were
not merged stay, and the script lists them.

A writer whose worktree is removed has nowhere to come back to. If a page is
still waiting (for the owner's answers, or for their decision on more
rounds), leave the cleanup until that page is settled.

## 9. Report

Tell the owner, briefly:

- each page: status, rounds taken, final scores, and for approved pages the
  angle the writer chose;
- pages not approved, with the reviewer's verdict and the draft branch;
- open questions, as a list they can answer;
- any page that had to change writers, and why;
- what was merged, what was verified (validate, tests, visual QA), and that
  nothing was pushed.

## Without the Workflow tool

If the Workflow tool is not available in the session, do the review step by
hand with the Agent tool. Keep every rule above.

1. When a writer reports, start an agent with
   `subagent_type: "section-reviewer"`: a new one for every draft, never a
   message to an earlier reviewer. Give it `page`, `base`, `commit`,
   `worktree`, `brief`, `sources` and the writer's `summary`, `facts` and
   `openQuestions`. Do not tell it the round, the branch name (it carries the
   round) or anything an earlier reviewer said.
2. Approved when `blockers` is empty and all four scores are at the pass mark
   or above. Do the arithmetic; do not round up.
3. Not approved, `blockers` empty and `sourceLimited` true: stop that page and
   take its open questions to the owner.
4. Otherwise, while rounds remain, send the review to the page's own writer
   with SendMessage: the scores, verdict, blockers, `keep` and `changes` in
   the reviewer's words, then `round` and `draft branch` for the next draft,
   then `best so far`. The best draft has the fewest blockers, then the
   highest weakest score, then the highest total; a tie goes to the later one.
5. Stop a page after `maxRounds` and report it as not approved.

Without SendMessage a writer cannot be continued at all. Tell the owner
before going on: the only way left is a different writer every round, which
is what this team is set up to avoid.
