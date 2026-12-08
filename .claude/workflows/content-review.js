export const meta = {
  name: 'content-review',
  description: 'Review drafted profile pages: a critical reviewer scores each draft against the rubric, and the pass mark decides whether the page is approved or goes back to its writer',
  whenToUse: 'Started by the content-manager skill each time a writer hands over a draft, with { run, base, drafts }. Not meant to be started by hand.',
  phases: [
    { title: 'Review', detail: 'a section-reviewer scores each draft against the rubric', model: 'claude-fable-5-2' },
  ],
}

/* The judging half of the manager's loop, as code, so the pass mark is
   arithmetic and not a mood.

   A page has ONE writer for the whole run. Every review goes back to that
   same writer, who still has its worktree, its reading of the sources and
   every earlier review in front of it. A workflow can only start agents, it
   cannot continue one, so no writer is started here. The content-manager
   skill starts the writers and sends each review back to its writer; this
   script is the step in between:

     writer hands over a draft → reviewer → passed? → approved
                                          → not passed? → `toWriter`, the
                                            review as a message for the same
                                            writer, who revises and hands
                                            over again

   A page leaves the loop unapproved in two cases: it has used its rounds, or
   the reviewer finds that only facts the sources lack could lift it, which is
   a question for the owner and not for another round.

   What this script must remember between two reviews of a page is `history`:
   one short line of scores per reviewed round. It returns it with every
   result, and the manager passes it back with the page's next draft. The
   round number is its length plus one, and the draft that stands best so far
   is worked out from it.

   Nothing here merges, pushes or touches the checked-out branch. Drafts stay
   on branches named draft/<run>/<page>-r<round>; the content-manager skill
   integrates the approved ones.

   A reviewer is new every round. It is told the commit to read and nothing
   about the rounds before it: not their number, not their scores, not even
   the branch name, which would give the round away. Of the writer's report
   it sees the summary, the facts and the open questions, never `revision`,
   where the writer says how it answered the last review. It judges the page
   a visitor would get.

   The rubric (.claude/skills/content-manager/rubric.md) defines the criteria
   and the gates. The agents are defined in .claude/agents/. The reviewer's
   model and effort are repeated below so a review never depends on the
   session's own model; tests/content-team.test.js fails if the two places
   disagree. */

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
    `content-review: ${message}. Start it through the content-manager skill, which builds { run, base, drafts }.`,
  )
}

let input = args
if (typeof input === 'string') {
  try {
    input = JSON.parse(input)
  } catch {
    refuse('the input is text, not a list of drafts')
  }
}
if (input === null || typeof input !== 'object' || Array.isArray(input)) refuse('no input')

const { run, base, drafts } = input
const passMark = input.passMark ?? DEFAULT_PASS_MARK
const maxRounds = input.maxRounds ?? DEFAULT_MAX_ROUNDS
const ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const COMMIT = /^[0-9a-f]{7,40}$/
const isScore = (value) => Number.isInteger(value) && value >= 0 && value <= 10

if (typeof run !== 'string' || !ID.test(run)) refuse('`run` must be lowercase letters, digits and hyphens')
if (typeof base !== 'string' || !COMMIT.test(base)) refuse('`base` must be a commit hash')
if (!Number.isInteger(passMark) || passMark < 1 || passMark > 10) refuse('`passMark` must be a whole number from 1 to 10')
if (!Number.isInteger(maxRounds) || maxRounds < 1 || maxRounds > 20) refuse('`maxRounds` must be a whole number from 1 to 20')
if (!Array.isArray(drafts) || drafts.length === 0) refuse('`drafts` must hold at least one page')

const pagesSeen = new Set()
for (const item of drafts) {
  if (item === null || typeof item !== 'object') refuse('every entry of `drafts` must be an object')
  if (typeof item.page !== 'string' || !ID.test(item.page)) refuse('every draft needs a `page`: profile, contact or a section id')
  if (pagesSeen.has(item.page)) refuse(`two drafts for the page "${item.page}"; a page has one writer and one draft at a time`)
  pagesSeen.add(item.page)
  if (typeof item.brief !== 'string' || item.brief.trim() === '') refuse(`the draft for "${item.page}" has no brief`)
  if (item.sources !== undefined && !Array.isArray(item.sources)) refuse(`the sources for "${item.page}" must be a list`)
  if (item.draft === null || typeof item.draft !== 'object' || Array.isArray(item.draft)) refuse(`the draft for "${item.page}" must be the report its writer returned`)
  if (item.history !== undefined && !Array.isArray(item.history)) refuse(`the history for "${item.page}" must be a list`)
  ;(item.history ?? []).forEach((earlier, index) => {
    const sound =
      earlier !== null &&
      typeof earlier === 'object' &&
      earlier.round === index + 1 &&
      COMMIT.test(earlier.commit ?? '') &&
      Number.isInteger(earlier.blockers) &&
      earlier.blockers >= 0 &&
      earlier.scores !== null &&
      typeof earlier.scores === 'object' &&
      CRITERIA.every((name) => isScore(earlier.scores[name]))
    if (!sound) refuse(`the history for "${item.page}" is not what this page's last review returned; pass that list back unchanged`)
  })
}

/* ---------- what the reviewer returns ---------- */

const TEXT_LIST = { type: 'array', items: { type: 'string' } }
const SCORE = { type: 'integer', minimum: 0, maximum: 10 }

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

/* Which draft stands best: fewest blockers, then the highest weakest score,
   then the highest total. A tie goes to the later one. Both sides are history
   lines, where `blockers` is a count. */
function betterDraft(later, earlier) {
  if (later.blockers !== earlier.blockers) return later.blockers < earlier.blockers
  if (lowest(later.scores) !== lowest(earlier.scores)) return lowest(later.scores) > lowest(earlier.scores)
  return total(later.scores) >= total(earlier.scores)
}

/* ---------- what the agents are told ---------- */

const texts = (items) => (Array.isArray(items) ? items.filter((item) => typeof item === 'string' && item.trim() !== '') : [])
const bullets = (items, empty) => (items && items.length ? items.map((item) => `- ${item}`) : [`- ${empty}`])
const sourcesOf = (item) => bullets(item.sources, 'none beyond the brief: every fact must come from the brief itself')
const factsOf = (draft) =>
  (Array.isArray(draft.facts) ? draft.facts : [])
    .map((fact) => (typeof fact === 'string' ? fact : fact && fact.claim ? `${fact.claim} ← ${fact.source ?? 'no source given'}` : ''))
    .filter(Boolean)

function reviewerTask(item) {
  const { draft } = item
  return [
    'Review one drafted page of the profile. Your agent instructions explain each item.',
    '',
    `page: ${item.page}`,
    `base: ${base}`,
    `commit: ${draft.commit}`,
    `worktree: ${draft.worktree ?? 'not reported'}`,
    '',
    'brief:',
    item.brief.trim(),
    '',
    'sources:',
    ...sourcesOf(item),
    '',
    "The writer's account of the draft. Claims to verify, not evidence:",
    typeof draft.summary === 'string' && draft.summary.trim() !== '' ? draft.summary.trim() : 'none given',
    '',
    'Where the writer says each fact comes from:',
    ...bullets(factsOf(draft), 'no list given: trace every fact yourself'),
    '',
    'What the writer says it left out for lack of a fact:',
    ...bullets(texts(draft.openQuestions), 'nothing'),
  ].join('\n')
}

/* The review, as the message the manager sends to the page's own writer.
   Its first line says what happened and what to do, because that line is all
   a preview shows. */
function writerMessage(page, status, entry, review, best, next) {
  const opening = {
    revise: `Review of your round ${entry.round} draft of "${page}": not approved. Revise it as round ${next.round}.`,
    'needs-owner': `Review of your round ${entry.round} draft of "${page}": not approved, and only facts the sources lack could lift it. The owner's answers come with this message: revise it as round ${next.round}.`,
    'not-approved': `Review of your round ${entry.round} draft of "${page}": not approved, and it was the last round allowed. The owner has allowed more: revise it as round ${next.round}.`,
  }[status]
  const standing =
    best.round === entry.round
      ? `best so far: round ${entry.round}, the draft just reviewed. Revise from where you are.`
      : `best so far: round ${best.round}, commit ${best.commit} (${scoreLine(best.scores)}${best.blockers ? `, ${best.blockers} blocker(s)` : ''}). The draft just reviewed scored lower: start round ${next.round} from that one, as your instructions describe.`
  return [
    opening,
    '',
    `round ${entry.round} · commit ${entry.commit} · ${scoreLine(review.scores)}`,
    `pass mark: every criterion at ${passMark} or more, with no blocker`,
    `verdict: ${review.verdict}`,
    'blockers:',
    ...bullets(review.blockers, 'none'),
    'keep:',
    ...bullets(review.keep, 'nothing singled out'),
    'changes:',
    ...(review.changes.length
      ? review.changes.flatMap((change) => [
          `- where: ${change.where}`,
          ...(change.quote ? [`  quote: ${change.quote}`] : []),
          `  problem: ${change.problem}`,
          `  direction: ${change.direction}`,
        ])
      : ['- none listed']),
    '',
    `round: ${next.round}`,
    `draft branch: ${next.branch}`,
    standing,
  ].join('\n')
}

/* ---------- one draft ---------- */

async function reviewPage(item) {
  const { page, draft } = item
  const history = item.history ?? [] // reviewed rounds of this page, oldest first
  const round = history.length + 1
  const branch = `draft/${run}/${page}-r${round}`
  const fromWriter = { openQuestions: texts(draft.openQuestions), otherPages: texts(draft.otherPages) }
  const unjudged = (status, extra) => ({ page, status, round, branch, commit: draft.commit ?? null, ...fromWriter, history, ...extra })

  if (draft.status !== 'drafted' || !COMMIT.test(draft.commit ?? '')) {
    log(`${page} · round ${round} · the writer could not draft: ${draft.summary ?? 'no reason given'}`)
    return unjudged('blocked', { reason: draft.summary ?? 'the writer reported no draft' })
  }
  if (draft.branch !== branch) {
    /* The writer names its branch after the round it was given. A different
       name here means the two counts have drifted, most often because the
       history was not passed back. Stop before a reviewer is spent on it. */
    log(`${page} · round ${round} · the draft is on ${draft.branch ?? 'no branch'}, not ${branch}; not reviewed`)
    return unjudged('error', {
      reason: `the writer reports the branch ${draft.branch ?? '(none)'}, and with the history given this is round ${round}, whose branch is ${branch}. Pass back the history this page's last review returned, or have the writer publish the draft under ${branch}`,
    })
  }

  let review = null
  for (let attempt = 1; attempt <= 2 && !review; attempt++) {
    review = await agent(reviewerTask(item), {
      ...REVIEWER,
      schema: REVIEW,
      phase: 'Review',
      label: `${page} · reviewer ${round}${attempt > 1 ? ' (again)' : ''}`,
    })
  }
  if (!review) {
    // A draft nobody scored is never approved.
    log(`${page} · round ${round} · no review came back; the draft stays unapproved`)
    return unjudged('unreviewed')
  }

  const entry = { round, branch, commit: draft.commit, scores: review.scores, blockers: review.blockers.length, verdict: review.verdict }
  const reviewed = [...history, entry]
  const best = reviewed.reduce((leader, candidate) => (betterDraft(candidate, leader) ? candidate : leader))

  const approved = passes(review)
  /* A clean draft that only new facts could lift: another round cannot help,
     and asking the writer to score higher anyway is how facts get invented.
     With a blocker the page still goes back to its writer, who can fix that. */
  const needsOwner = !approved && review.sourceLimited && review.blockers.length === 0
  const status = approved ? 'approved' : needsOwner ? 'needs-owner' : round < maxRounds ? 'revise' : 'not-approved'
  const next = approved ? null : { round: round + 1, branch: `draft/${run}/${page}-r${round + 1}` }

  const outcome = {
    revise: 'back to its writer',
    approved: 'approved',
    'needs-owner': 'waiting for the owner: only new facts can lift it',
    'not-approved': 'out of rounds',
  }[status]
  const blocked = review.blockers.length ? ` · ${review.blockers.length} blocker(s)` : ''
  log(`${page} · round ${round} · ${scoreLine(review.scores)}${blocked} → ${outcome}`)

  return {
    page,
    status,
    round,
    branch,
    commit: draft.commit,
    scores: review.scores,
    blockers: review.blockers,
    verdict: review.verdict,
    keep: review.keep,
    changes: approved ? [] : review.changes,
    openQuestions: [...new Set([...fromWriter.openQuestions, ...review.openQuestions])],
    otherPages: fromWriter.otherPages,
    best: { round: best.round, branch: best.branch, commit: best.commit, scores: best.scores, blockers: best.blockers },
    next,
    toWriter: approved ? null : writerMessage(page, status, entry, review, best, next),
    history: reviewed,
  }
}

/* ---------- every draft at once ---------- */

log(`${drafts.length} draft(s) · pass mark ${passMark} · at most ${maxRounds} round(s) a page · run ${run}`)

const settled = await pipeline(drafts, async (item) => {
  try {
    return await reviewPage(item)
  } catch (error) {
    return { page: item.page, status: 'error', reason: String(error?.message ?? error), history: item.history ?? [] }
  }
})
const pages = settled.map(
  (page, index) => page ?? { page: drafts[index].page, status: 'error', reason: 'the draft was skipped', history: drafts[index].history ?? [] },
)

const stopped = pages.filter((page) => page.status !== 'approved' && page.status !== 'revise')
if (stopped.length > 0) {
  log(`not approved, and not to be merged: ${stopped.map((page) => `${page.page} (${page.status})`).join(', ')}`)
}

return { run, base, passMark, maxRounds, pages }
