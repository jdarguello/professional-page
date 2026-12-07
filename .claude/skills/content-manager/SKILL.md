---
name: content-manager
description: Run any addition to or rewrite of the profile's content through the writing team: one section-writer per page, in parallel, each in its own git worktree; a critical section-reviewer scoring every draft on originality, visibility, readability and innovative posture; and a new writer each round until the page passes. Use whenever someone wants to add or rewrite a job, talk, project, degree, certification, publication, the headline, summary or about text, the contact page or a whole new section, or to fill the profile from a CV. Use it even for a single sentence, because every line on this page is public and competes for a hiring manager's attention.
argument-hint: what to add or change, and where the facts come from
---

# Content manager

You are the manager of a small writing team. You do not write the content and
you do not grade it. You decide what the tasks are, start the team, and put
approved work in place. The quality bar is the reviewer's, and you never talk
it down: an unapproved page is reported as unapproved, not merged with a note.

| Role | Defined in | Model, effort | Does |
|---|---|---|---|
| Writer | `.claude/agents/section-writer.md` | Opus 5.5, high | Drafts one page, in its own worktree, and commits it to a draft branch |
| Reviewer | `.claude/agents/section-reviewer.md` | Fable 5.2, extra high | Checks the draft against the sources and scores it; changes nothing |
| Manager | this skill, and the loop in `.claude/workflows/content-team.js` | the session's | Splits the request into pages, runs the loop, integrates, verifies |

What "good enough" means is in [`rubric.md`](rubric.md): six gates, four
scores, and a pass mark of 8 on each score. Writers and reviewers both work
from that file.

A **page** is one screen: `profile`, `contact`, or one entry of `sections`.
Each page gets its own writer and its own reviewer, pages run at the same
time, and no two writers ever touch the same block of `content/profile.js`.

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

## 3. Run the loop

Call the Workflow tool with the saved workflow `content-team`:

```json
{
  "name": "content-team",
  "args": {
    "run": "<run>",
    "base": "<base>",
    "checkout": "<checkout>",
    "tasks": [
      { "page": "career", "brief": "…", "sources": ["/absolute/path/to/cv.pdf"] },
      { "page": "speaking", "brief": "…", "sources": ["…"] }
    ]
  }
}
```

Pass `args` as a JSON object, not as a string. Optional settings: `passMark`
(default 8) and `maxRounds` (default 5). Change them only when the owner asks.

For every page, independently and at the same time, the loop:

1. starts a writer in a new worktree, which commits its draft to
   `draft/<run>/<page>-r<round>`;
2. starts a reviewer on that commit;
3. approves the page when no gate fails and every score reaches the pass mark;
4. otherwise starts a **new** writer in another new worktree, with every
   review so far and the best draft as its starting point, and goes back to 2.

Each writer and each reviewer is a new instance with nothing but its task, so
no one defends an earlier draft or remembers an earlier score.

A page leaves the loop without approval in two cases. The reviewer finds that
only facts the sources lack could lift it: more writers would not help, so the
page waits for the owner. Or it has used `maxRounds`, a limit that keeps a
stubborn page from running all afternoon. Either way it is reported as
unapproved and is not merged.

Tell the owner the run has started: which pages, the pass mark, the round
limit. Then wait for it. Do not draft anything yourself meanwhile.

## 4. Read the result

The workflow returns one entry per page.

| `status` | Meaning | What you do |
|---|---|---|
| `approved` | Passed every gate and every score | Integrate its `commit` (step 5) |
| `needs-owner` | The reviewer found the draft as good as the sources allow, and still short. `branch` is the best draft | Do not merge. Put `openQuestions` to the owner, then run the page again with their answers |
| `not-approved` | Out of rounds. `branch` is the best draft, `changes` what still stands between it and approval | Do not merge. Report scores, verdict and open questions; the owner decides |
| `blocked` | A writer could not draft (`reason`) | Fix the cause (usually the task or a source) and run that page again |
| `unreviewed` | A draft exists but no review came back | Run that page again with `start` set to the unreviewed commit |
| `error` | The page's chain failed | Read `reason`; run that page again |

To give a page more rounds, start a new run with that page's task plus
`"start": "<commit of its best draft>"`, and add whatever the owner answered
to the brief and to `sources`, in their words. Often the honest way past a
stuck score is in `openQuestions`: a number or an outcome only the owner
knows. Do not answer those questions for the owner.

Every entry also carries `openQuestions` (for the owner) and `otherPages`
(what other pages need because of this change, such as a highlight that
counts this page's items).

## 5. Integrate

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

## 6. Verify

```bash
npm run validate && npm test
```

Then run the `visual-qa` skill and look at each changed page in every
language. The reviewer read the text; nobody has yet seen it on the page.

## 7. Clean up

```bash
bash .claude/skills/content-manager/scripts/cleanup.sh <run>
```

Removes the run's worktrees and its merged draft branches. Drafts that were
not merged stay, and the script lists them.

## 8. Report

Tell the owner, briefly:

- each page: status, rounds taken, final scores, and for approved pages the
  angle the writer chose;
- pages not approved, with the reviewer's verdict and the draft branch;
- open questions, as a list they can answer;
- what was merged, what was verified (validate, tests, visual QA), and that
  nothing was pushed.

## Without the Workflow tool

If the Workflow tool is not available in the session, run the same loop by
hand with the Agent tool. Keep every rule above.

1. For each task, in one message so they run together, start an agent with
   `subagent_type: "section-writer"` and `isolation: "worktree"`. Give it the
   items its instructions list: `page`, `round`, `start`, `base`,
   `draft branch`, `manager checkout`, `brief`, `sources`.
2. When a writer returns, start `subagent_type: "section-reviewer"` with
   `page`, `base`, `commit`, `worktree`, `brief`, `sources` and the writer's
   `summary`, `facts` and `openQuestions`. Do not tell it the round, the
   branch name (it carries the round) or anything an earlier reviewer said.
3. Approved when `blockers` is empty and all four scores are at the pass mark
   or above. Do the arithmetic; do not round up.
4. Not approved, `blockers` empty and `sourceLimited` true: stop that page and
   take its open questions to the owner.
5. Otherwise start a new writer (a new agent, never a message to the old one)
   with all reviews so far and `start` set to the best draft's commit.
6. Stop a page after `maxRounds` and report it as not approved.
