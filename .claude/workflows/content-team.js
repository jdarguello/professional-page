export const meta = {
  name: 'content-team',
  description: 'Write and review profile content page by page: one writer per page in its own git worktree, a critical reviewer, and a new writer every round until the page passes',
  whenToUse: 'Started by the content-manager skill, which checks the checkout, splits the request into one task per page and passes { run, base, checkout, tasks }. Not meant to be started by hand.',
  phases: [
    { title: 'Write', detail: 'one section-writer per page, each in a fresh git worktree', model: 'claude-opus-5-5' },
    { title: 'Review', detail: 'a section-reviewer scores every draft against the rubric', model: 'claude-fable-5-2' },
  ],
}

/* The manager's loop, as code, so the pass mark is arithmetic and not a mood.

   Every page runs its own chain, independent of the others:

     writer (new worktree) → reviewer → passed? → done
                                      → not passed? → a NEW writer, who gets
                                        the reviews and starts from the best
                                        draft so far, in another new worktree

   A page leaves the loop unapproved in two cases: it has used its rounds, or
   the reviewer finds that only facts the sources lack could lift it, which is
   a question for the owner and not for another writer.

   Nothing here merges, pushes or touches the checked-out branch. Drafts stay
   on branches named draft/<run>/<page>-r<round>; the content-manager skill
   integrates the approved ones.

   A reviewer is told the commit to read and nothing about the rounds before
   it: not their number, not their scores, not even the branch name, which
   would give the round away. It judges the page a visitor would get.

   The rubric (.claude/skills/content-manager/rubric.md) defines the criteria
   and the gates. The agents are defined in .claude/agents/. Model and effort
   are repeated below so a run never depends on the session's own model;
   tests/content-team.test.js fails if the two places disagree. */

const WRITER = { agentType: 'section-writer', model: 'claude-opus-5-5', effort: 'high', isolation: 'worktree' }
const REVIEWER = { agentType: 'section-reviewer', model: 'claude-fable-5-2', effort: 'xhigh' }

const CRITERIA = ['originality', 'visibility', 'readability', 'innovativePosture']
const CRITERION_NAMES = {
  originality: 'originality',
  visibility: 'visibility',
  readability: 'readability',
  innovativePosture: 'innovative posture',
}
const DEFAULT_PASS_MARK = 8
const DEFAULT_MAX_ROUNDS = 5

/* ---------- input ---------- */

function refuse(message) {
  throw new Error(
    `content-team: ${message}. Start it through the content-manager skill, which builds { run, base, checkout, tasks }.`,
  )
}

let input = args
if (typeof input === 'string') {
  try {
    input = JSON.parse(input)
  } catch {
    refuse('the input is text, not a task list')
  }
}
if (input === null || typeof input !== 'object' || Array.isArray(input)) refuse('no input')

const { run, base, checkout, tasks } = input
const passMark = input.passMark ?? DEFAULT_PASS_MARK
const maxRounds = input.maxRounds ?? DEFAULT_MAX_ROUNDS
const ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const COMMIT = /^[0-9a-f]{7,40}$/

if (typeof run !== 'string' || !ID.test(run)) refuse('`run` must be lowercase letters, digits and hyphens')
if (typeof base !== 'string' || !COMMIT.test(base)) refuse('`base` must be a commit hash')
if (typeof checkout !== 'string' || !checkout.startsWith('/')) refuse('`checkout` must be the absolute path of the manager\'s checkout')
if (!Number.isInteger(passMark) || passMark < 1 || passMark > 10) refuse('`passMark` must be a whole number from 1 to 10')
if (!Number.isInteger(maxRounds) || maxRounds < 1 || maxRounds > 20) refuse('`maxRounds` must be a whole number from 1 to 20')
if (!Array.isArray(tasks) || tasks.length === 0) refuse('`tasks` must hold at least one page')

const pagesSeen = new Set()
for (const task of tasks) {
  if (task === null || typeof task !== 'object') refuse('every task must be an object')
  if (typeof task.page !== 'string' || !ID.test(task.page)) refuse('every task needs a `page`: profile, contact or a section id')
  if (pagesSeen.has(task.page)) refuse(`two tasks for the page "${task.page}"; merge them, so two writers never edit the same block`)
  pagesSeen.add(task.page)
  if (typeof task.brief !== 'string' || task.brief.trim() === '') refuse(`the task for "${task.page}" has no brief`)
  if (task.sources !== undefined && !Array.isArray(task.sources)) refuse(`the sources for "${task.page}" must be a list`)
  if (task.start !== undefined && (typeof task.start !== 'string' || !COMMIT.test(task.start))) refuse(`the start for "${task.page}" must be a commit hash`)
}

/* ---------- what the agents return ---------- */

const TEXT_LIST = { type: 'array', items: { type: 'string' } }
const SCORE = { type: 'integer', minimum: 0, maximum: 10 }

const DRAFT = {
  type: 'object',
  properties: {
    status: { type: 'string', enum: ['drafted', 'blocked'] },
    branch: { type: 'string' },
    commit: { type: 'string' },
    worktree: { type: 'string' },
    summary: { type: 'string' },
    facts: {
      type: 'array',
      items: {
        type: 'object',
        properties: { claim: { type: 'string' }, source: { type: 'string' } },
        required: ['claim', 'source'],
      },
    },
    openQuestions: TEXT_LIST,
    otherPages: TEXT_LIST,
    validation: { type: 'string' },
  },
  required: ['status', 'summary', 'openQuestions', 'otherPages'],
}

const REVIEW = {
  type: 'object',
  properties: {
    scores: {
      type: 'object',
      properties: { originality: SCORE, visibility: SCORE, readability: SCORE, innovativePosture: SCORE },
      required: CRITERIA,
    },
    blockers: TEXT_LIST,
    keep: TEXT_LIST,
    changes: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          where: { type: 'string' },
          quote: { type: 'string' },
          problem: { type: 'string' },
          direction: { type: 'string' },
        },
        required: ['where', 'problem', 'direction'],
      },
    },
    openQuestions: TEXT_LIST,
    sourceLimited: { type: 'boolean' },
    verdict: { type: 'string' },
  },
  required: ['scores', 'blockers', 'keep', 'changes', 'openQuestions', 'sourceLimited', 'verdict'],
}

/* ---------- judging ---------- */

const lowest = (scores) => Math.min(...CRITERIA.map((name) => scores[name]))
const total = (scores) => CRITERIA.reduce((sum, name) => sum + scores[name], 0)
const passes = (review) => review.blockers.length === 0 && lowest(review.scores) >= passMark
const scoreLine = (scores) => CRITERIA.map((name) => `${CRITERION_NAMES[name]} ${scores[name]}`).join(' · ')

/* Which draft the next writer should start from: fewest blockers, then the
   highest weakest score, then the highest total. A tie goes to the later one. */
function betterStart(later, earlier) {
  if (later.blockers.length !== earlier.blockers.length) return later.blockers.length < earlier.blockers.length
  if (lowest(later.scores) !== lowest(earlier.scores)) return lowest(later.scores) > lowest(earlier.scores)
  return total(later.scores) >= total(earlier.scores)
}

/* ---------- what the agents are told ---------- */

const bullets = (items, empty) => (items && items.length ? items.map((item) => `- ${item}`) : [`- ${empty}`])
const sourcesOf = (task) => bullets(task.sources, 'none beyond the brief: every fact must come from the brief itself')

function reviewAsText(entry) {
  return [
    `Round ${entry.round} · commit ${entry.commit} · ${scoreLine(entry.scores)}`,
    `verdict: ${entry.verdict}`,
    'blockers:',
    ...bullets(entry.blockers, 'none'),
    'keep:',
    ...bullets(entry.keep, 'nothing singled out'),
    'changes:',
    ...(entry.changes.length
      ? entry.changes.flatMap((change) => [
          `- where: ${change.where}`,
          ...(change.quote ? [`  quote: ${change.quote}`] : []),
          `  problem: ${change.problem}`,
          `  direction: ${change.direction}`,
        ])
      : ['- none listed']),
  ]
}

function writerTask(task, round, branch, start, best, history) {
  const lines = [
    'Task for one page of the profile. Your agent instructions explain each item.',
    '',
    `page: ${task.page}`,
    `round: ${round}`,
    `start: ${start}`,
    `base: ${base}`,
    `draft branch: ${branch}`,
    `manager checkout: ${checkout}`,
    `pass mark: every criterion at ${passMark} or more, with no blocker`,
    '',
    'brief:',
    task.brief.trim(),
    '',
    'sources:',
    ...sourcesOf(task),
  ]
  if (history.length > 0) {
    lines.push(
      '',
      `Earlier rounds, each by a different writer and reviewer. You start from round ${best.round}'s draft, the best so far: answer its review first. The others show what was tried and how it scored.`,
    )
    for (const entry of history) lines.push('', ...reviewAsText(entry))
  }
  return lines.join('\n')
}

function reviewerTask(task, draft) {
  return [
    'Review one drafted page of the profile. Your agent instructions explain each item.',
    '',
    `page: ${task.page}`,
    `base: ${base}`,
    `commit: ${draft.commit}`,
    `worktree: ${draft.worktree ?? 'not reported'}`,
    '',
    'brief:',
    task.brief.trim(),
    '',
    'sources:',
    ...sourcesOf(task),
    '',
    "The writer's account of the draft. Claims to verify, not evidence:",
    draft.summary,
    '',
    'Where the writer says each fact comes from:',
    ...bullets((draft.facts ?? []).map((fact) => `${fact.claim} ← ${fact.source}`), 'no list given: trace every fact yourself'),
    '',
    'What the writer says it left out for lack of a fact:',
    ...bullets(draft.openQuestions, 'nothing'),
  ].join('\n')
}

/* ---------- one page, start to finish ---------- */

async function runPage(task) {
  const history = [] // reviewed rounds, oldest first
  const openQuestions = new Set()
  const otherPages = new Set()
  let best = null

  const outcome = (status, entry, extra = {}) => ({
    page: task.page,
    status,
    rounds: history.length,
    round: entry?.round ?? null,
    branch: entry?.branch ?? null,
    commit: entry?.commit ?? null,
    scores: entry?.scores ?? null,
    blockers: entry?.blockers ?? [],
    verdict: entry?.verdict ?? null,
    changes: status === 'approved' ? [] : (entry?.changes ?? []),
    openQuestions: [...openQuestions],
    otherPages: [...otherPages],
    history: history.map(({ round, branch, commit, scores, blockers, verdict }) => ({
      round,
      branch,
      commit,
      scores,
      blockers: blockers.length,
      verdict,
    })),
    ...extra,
  })

  for (let round = 1; round <= maxRounds; round++) {
    const branch = `draft/${run}/${task.page}-r${round}`
    const start = best ? best.commit : (task.start ?? base)

    const draft = await agent(writerTask(task, round, branch, start, best, history), {
      ...WRITER,
      schema: DRAFT,
      phase: 'Write',
      label: `${task.page} · writer ${round}`,
    })
    if (!draft) {
      log(`${task.page} · round ${round} · the writer returned nothing → new writer`)
      continue
    }
    draft.openQuestions.forEach((question) => openQuestions.add(question))
    draft.otherPages.forEach((note) => otherPages.add(note))
    if (draft.status !== 'drafted' || !COMMIT.test(draft.commit ?? '')) {
      log(`${task.page} · round ${round} · the writer could not draft: ${draft.summary}`)
      return outcome('blocked', best, { reason: draft.summary })
    }

    let review = null
    for (let attempt = 1; attempt <= 2 && !review; attempt++) {
      review = await agent(reviewerTask(task, draft), {
        ...REVIEWER,
        schema: REVIEW,
        phase: 'Review',
        label: `${task.page} · reviewer ${round}${attempt > 1 ? ' (again)' : ''}`,
      })
    }
    if (!review) {
      // A draft nobody scored is never approved.
      log(`${task.page} · round ${round} · no review came back; the draft stays unapproved`)
      return outcome('unreviewed', best, { unreviewed: { round, branch, commit: draft.commit } })
    }
    review.openQuestions.forEach((question) => openQuestions.add(question))

    const entry = { round, branch, commit: draft.commit, worktree: draft.worktree ?? null, ...review }
    history.push(entry)
    if (!best || betterStart(entry, best)) best = entry

    const approved = passes(review)
    /* A clean draft that only new facts could lift: another writer cannot
       help, and asking one to score higher anyway is how facts get invented.
       With a blocker the page still goes to a new writer, who can fix that. */
    const needsOwner = !approved && review.sourceLimited && review.blockers.length === 0
    const next = approved
      ? 'approved'
      : needsOwner
        ? 'waiting for the owner: only new facts can lift it'
        : round < maxRounds
          ? 'new writer'
          : 'out of rounds'
    const blocked = review.blockers.length ? ` · ${review.blockers.length} blocker(s)` : ''
    log(`${task.page} · round ${round} · ${scoreLine(review.scores)}${blocked} → ${next}`)
    if (approved) return outcome('approved', entry)
    if (needsOwner) return outcome('needs-owner', best)
  }

  return outcome('not-approved', best)
}

/* ---------- every page at once ---------- */

log(`${tasks.length} page(s) · pass mark ${passMark} · at most ${maxRounds} round(s) each · run ${run}`)

const settled = await pipeline(tasks, async (task) => {
  try {
    return await runPage(task)
  } catch (error) {
    return { page: task.page, status: 'error', reason: String(error?.message ?? error) }
  }
})
const pages = settled.map((page, index) => page ?? { page: tasks[index].page, status: 'error', reason: 'the page was skipped' })

const unfinished = pages.filter((page) => page.status !== 'approved')
if (unfinished.length > 0) {
  log(`not approved, and not to be merged: ${unfinished.map((page) => `${page.page} (${page.status})`).join(', ')}`)
}

return {
  run,
  base,
  passMark,
  maxRounds,
  approved: pages
    .filter((page) => page.status === 'approved')
    .map(({ page, branch, commit, round, scores }) => ({ page, branch, commit, round, scores })),
  unfinished: unfinished.map(({ page, status }) => ({ page, status })),
  pages,
}
