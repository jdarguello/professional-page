/* The content team: writer, reviewer and the manager's loop.

   A page keeps one writer for the whole run, started and continued by the
   content-manager skill. The step between two drafts, the review and the
   decision it leads to (.claude/workflows/content-review.js), decides what
   gets approved, so its rules are tested here with stand-in agents: no model
   is called. The agent files are checked too, because a misspelled setting in
   one is ignored without an error and the team would quietly run on the wrong
   model. */
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const read = (path) => readFileSync(resolve(root, path), "utf8");

/* The settings between the two `---` lines at the top of an agent file. */
function settings(path) {
  const [, block = ""] = read(path).match(/^---\n([\s\S]*?)\n---/) ?? [];
  return Object.fromEntries(
    block
      .split("\n")
      .map((line) => line.match(/^([A-Za-z]+):\s*(.*)$/))
      .filter(Boolean)
      .map(([, key, value]) => [key, value]),
  );
}

const writerFile = settings(".claude/agents/section-writer.md");
const reviewerFile = settings(".claude/agents/section-reviewer.md");

/* Runs the workflow script the way the Workflow tool does: as the body of an
   async function, with agent(), pipeline() and log() supplied from outside. */
const AsyncFunction = (async () => {}).constructor;
const script = read(".claude/workflows/content-review.js").replace("export const meta", "const meta");

const BASE = "0".repeat(40);
const commitOf = (page, round) => `${round}${page.length}`.padEnd(40, "a");
const branchOf = (page, round) => `draft/test-run/${page}-r${round}`;
const good = { originality: 9, visibility: 8, readability: 9, innovativePosture: 8 };
const weak = { originality: 6, visibility: 7, readability: 8, innovativePosture: 5 };
const review = (scores, extra = {}) => ({
  scores,
  blockers: [],
  keep: ["the opening line"],
  changes: [{ where: "summary (en)", quote: "results-driven", problem: "stock phrase", direction: "name the system" }],
  openQuestions: [],
  sourceLimited: false,
  verdict: `verdict for ${JSON.stringify(scores)}`,
  ...extra,
});

/* What a writer reports when it hands over its draft of a round. */
const report = (page, round, extra = {}) => ({
  status: "drafted",
  branch: branchOf(page, round),
  commit: commitOf(page, round),
  worktree: `/somewhere/${page}`,
  summary: `the angle of ${page}, attempt ${round}`,
  revision: round > 1 ? "answered the earlier review: dropped the stock phrase" : "",
  facts: [{ claim: "a claim", source: "cv, page 1" }],
  openQuestions: [`a question from the writer, attempt ${round}`],
  otherPages: [],
  validation: "content/profile.js is valid.",
  ...extra,
});

/* One entry of `drafts`: the page's task, its writer's report and, after the
   first round, the history the page's last review returned. */
const handover = (page, { round = 1, history, draft, ...task } = {}) => ({
  page,
  brief: `Write the ${page} page.`,
  sources: ["/abs/cv.pdf"],
  draft: draft ?? report(page, round),
  ...(history ? { history } : {}),
  ...task,
});

/* `reviews` maps a page to what its reviewers return, attempt by attempt. */
async function runReview({ drafts, reviews = {}, ...settingsForRun }) {
  const calls = [];
  const logs = [];
  const given = Object.fromEntries(Object.entries(reviews).map(([page, list]) => [page, [...list]]));

  async function agent(prompt, options) {
    const page = prompt.match(/^page: (.+)$/m)[1];
    calls.push({ prompt, options, page });
    await Promise.resolve();
    return given[page]?.shift() ?? null;
  }

  const pipeline = (items, ...stages) =>
    Promise.all(
      items.map(async (item, index) => {
        let value = item;
        for (const stage of stages) value = await stage(value, item, index);
        return value;
      }),
    );

  const args = { run: "test-run", base: BASE, drafts, ...settingsForRun };
  const body = new AsyncFunction("agent", "pipeline", "log", "args", script);
  const result = await body(agent, pipeline, (message) => logs.push(message), args);
  const by = (type, page) => calls.filter((call) => call.options.agentType === type && (!page || call.page === page));
  return { result, logs, calls, reviewers: (page) => by("section-reviewer", page), page: (name) => result.pages.find((entry) => entry.page === name) };
}

/* A page from first draft to the end, played the way the manager plays it:
   the writer hands over, the draft is reviewed, and while the answer is
   `revise` the same writer hands over its next round with the history the
   review returned. Returns every round's review call. */
async function playPage(page, reviewsByRound, settingsForRun = {}) {
  const rounds = [];
  let history;
  for (const [index, verdict] of reviewsByRound.entries()) {
    const team = await runReview({ drafts: [handover(page, { round: index + 1, history })], reviews: { [page]: [verdict] }, ...settingsForRun });
    rounds.push(team);
    if (team.page(page).status !== "revise") break;
    history = team.page(page).history;
  }
  return { rounds, last: rounds.at(-1).page(page), reviewerPrompts: rounds.flatMap((team) => team.reviewers().map((call) => call.prompt)) };
}

describe("the agents are who they were asked to be", () => {
  it("the writer runs on Opus 5.5 at high effort", () => {
    expect(writerFile).toMatchObject({ name: "section-writer", model: "claude-opus-5-5", effort: "high" });
  });

  it("the reviewer runs on Fable 5.2 at extra-high effort, and cannot edit", () => {
    expect(reviewerFile).toMatchObject({ name: "section-reviewer", model: "claude-fable-5-2", effort: "xhigh" });
    for (const tool of ["Edit", "Write"]) expect(reviewerFile.disallowedTools.split(/,\s*/)).toContain(tool);
  });

  it("a review starts the reviewer with the same model and effort as its file", async () => {
    const team = await runReview({ drafts: [handover("career")], reviews: { career: [review(good)] } });
    expect(team.reviewers()[0].options).toMatchObject({ model: reviewerFile.model, effort: reviewerFile.effort });
  });

  it("the rubric, the reviewer and the review score the same four things", async () => {
    const rubric = read(".claude/skills/content-manager/rubric.md");
    const reviewer = read(".claude/agents/section-reviewer.md");
    const team = await runReview({ drafts: [handover("career")], reviews: { career: [review(good)] } });
    const criteria = team.reviewers()[0].options.schema.properties.scores.required;
    expect(criteria).toEqual(["originality", "visibility", "readability", "innovativePosture"]);
    for (const name of criteria) {
      const words = name.replace(/[A-Z]/g, (letter) => ` ${letter.toLowerCase()}`);
      expect(rubric.toLowerCase(), `rubric.md has no "${words}" heading`).toContain(`### ${words}`);
      expect(reviewer, `the reviewer never reports "${name}"`).toContain(`\`${name}\``);
    }
    expect(rubric).toContain(`**${team.result.passMark} or more**`);
  });
});

describe("one writer per page", () => {
  it("a review never starts a writer: a failed draft goes back to the one who wrote it", async () => {
    const page = await playPage("career", [review(weak), review(weak), review(good)]);
    const started = page.rounds.flatMap((team) => team.calls.map((call) => call.options.agentType));
    expect(started).toEqual(["section-reviewer", "section-reviewer", "section-reviewer"]);
    expect(page.rounds[0].page("career").toWriter).toEqual(expect.any(String));
  });

  it("the skill that runs the loop continues the page's writer instead of starting another", () => {
    const skill = read(".claude/skills/content-manager/SKILL.md");
    expect(skill).toContain("SendMessage");
    expect(skill).toContain("content-review");
  });
});

describe("the review of a draft", () => {
  it("approves a draft that passes, with one reviewer", async () => {
    const team = await runReview({ drafts: [handover("career")], reviews: { career: [review(good)] } });
    expect(team.reviewers()).toHaveLength(1);
    expect(team.page("career")).toMatchObject({
      status: "approved",
      round: 1,
      branch: branchOf("career", 1),
      commit: commitOf("career", 1),
      scores: good,
      changes: [],
      next: null,
      toWriter: null,
    });
  });

  it("answers a failed draft with a message for its writer: the review, the next round and its branch", async () => {
    const team = await runReview({ drafts: [handover("career")], reviews: { career: [review(weak)] } });
    const page = team.page("career");
    expect(page).toMatchObject({ status: "revise", round: 1, next: { round: 2, branch: branchOf("career", 2) } });
    expect(page.toWriter.split("\n")[0]).toBe('Review of your round 1 draft of "career": not approved. Revise it as round 2.');
    expect(page.toWriter).toContain("originality 6 · visibility 7 · readability 8 · innovative posture 5");
    expect(page.toWriter).toContain("pass mark: every criterion at 8 or more, with no blocker");
    expect(page.toWriter).toContain("- the opening line");
    expect(page.toWriter).toContain("quote: results-driven");
    expect(page.toWriter).toContain("direction: name the system");
    expect(page.toWriter).toContain("round: 2");
    expect(page.toWriter).toContain(`draft branch: ${branchOf("career", 2)}`);
    expect(page.toWriter).toContain("best so far: round 1, the draft just reviewed");
  });

  it("takes the page through its rounds with the history each review returns", async () => {
    const page = await playPage("career", [review(weak), review(good)]);
    expect(page.rounds).toHaveLength(2);
    expect(page.last).toMatchObject({ status: "approved", round: 2, branch: branchOf("career", 2), commit: commitOf("career", 2) });
    expect(page.last.history.map((entry) => [entry.round, entry.commit, entry.blockers])).toEqual([
      [1, commitOf("career", 1), 0],
      [2, commitOf("career", 2), 0],
    ]);
  });

  it("fails a draft on a single score under the pass mark", async () => {
    const nearly = { originality: 9, visibility: 9, readability: 9, innovativePosture: 7 };
    const team = await runReview({ drafts: [handover("career")], reviews: { career: [review(nearly)] } });
    expect(team.page("career").status).toBe("revise");
  });

  it("fails a draft with a blocker, whatever it scores", async () => {
    const perfect = { originality: 10, visibility: 10, readability: 10, innovativePosture: 10 };
    const invented = review(perfect, { blockers: ["The 40% figure is not in the source."] });
    const team = await runReview({ drafts: [handover("career")], reviews: { career: [invented] } });
    expect(team.page("career").status).toBe("revise");
    expect(team.page("career").toWriter).toContain("The 40% figure is not in the source.");
  });

  it("honours a pass mark the owner raised", async () => {
    const page = await playPage("career", [review(good), review(good)], { passMark: 9, maxRounds: 2 });
    expect(page.rounds).toHaveLength(2);
    expect(page.last.status).toBe("not-approved");
    expect(page.rounds[0].page("career").toWriter).toContain("pass mark: every criterion at 9 or more");
  });

  it("stops at the round limit and reports the page as not approved", async () => {
    const page = await playPage("career", [review(weak), review(weak), review(weak), review(good)], { maxRounds: 3 });
    expect(page.rounds).toHaveLength(3);
    expect(page.last).toMatchObject({ status: "not-approved", round: 3 });
    expect(page.last.changes).not.toEqual([]);
    expect(page.rounds[2].logs.join("\n")).toContain("not to be merged: career (not-approved)");
    // If the owner allows more rounds, the same writer can still be sent the review.
    expect(page.last.toWriter).toContain(`draft branch: ${branchOf("career", 4)}`);
  });

  it("stops a page that only new facts could lift, and waits for the owner instead of another round", async () => {
    const stuck = review(weak, { sourceLimited: true, openQuestions: ["What came of the migration?"] });
    const team = await runReview({
      drafts: [handover("career"), handover("contact")],
      reviews: { career: [stuck], contact: [review(good)] },
    });
    expect(team.page("career")).toMatchObject({ status: "needs-owner", round: 1, best: { round: 1, branch: branchOf("career", 1) } });
    expect(team.page("career").openQuestions).toContain("What came of the migration?");
    expect(team.page("contact").status).toBe("approved");
    expect(team.logs.join("\n")).toContain("not to be merged: career (needs-owner)");
  });

  it("still sends a source-limited draft back to its writer when it has a blocker to fix", async () => {
    const stuck = review(weak, { sourceLimited: true, blockers: ["The Spanish summary is missing."] });
    const team = await runReview({ drafts: [handover("career")], reviews: { career: [stuck] } });
    expect(team.page("career").status).toBe("revise");
  });

  it("approves a passing draft even if the reviewer calls it source-limited", async () => {
    const team = await runReview({ drafts: [handover("career")], reviews: { career: [review(good, { sourceLimited: true })] } });
    expect(team.page("career").status).toBe("approved");
  });

  it("tells the writer to go back to its best draft when a round made things worse", async () => {
    const better = { originality: 7, visibility: 7, readability: 8, innovativePosture: 7 };
    const page = await playPage("career", [review(better), review(weak), review(good)]);
    const second = page.rounds[1].page("career");
    expect(second.best).toMatchObject({ round: 1, commit: commitOf("career", 1) });
    expect(second.toWriter).toContain(`best so far: round 1, commit ${commitOf("career", 1)}`);
    expect(second.toWriter).toContain("start round 3 from that one");
    // The review it is answering is still the latest one.
    expect(second.toWriter).toContain("originality 6 · visibility 7 · readability 8 · innovative posture 5");
  });

  it("ranks a draft with a blocker below a clean one, whatever it scores", async () => {
    const perfect = { originality: 10, visibility: 10, readability: 10, innovativePosture: 10 };
    const page = await playPage("career", [review(weak), review(perfect, { blockers: ["The 40% figure is not in the source."] })]);
    expect(page.last.best.round).toBe(1);
  });

  it("does not tell a reviewer the round or what earlier reviewers said", async () => {
    const page = await playPage("career", [review(weak), review(good)]);
    const second = page.reviewerPrompts[1];
    expect(second).toContain(`commit: ${commitOf("career", 2)}`);
    expect(second).not.toMatch(/round/i);
    expect(second).not.toContain("draft/test-run"); // the branch name carries the round
    expect(second).not.toContain("results-driven");
    expect(second).not.toContain("verdict");
    // Nor how the writer answered the last review.
    expect(second).not.toContain("answered the earlier review");
    // It does hear the writer's angle, and what it could not write for lack of a fact.
    expect(second).toContain("the angle of career, attempt 2");
    expect(second).toContain("- a question from the writer, attempt 2");
  });

  it("reviews every draft at once, each with its own reviewer", async () => {
    const team = await runReview({
      drafts: [handover("career"), handover("speaking"), handover("contact")],
      reviews: { career: [review(good)], speaking: [review(weak)], contact: [review(good)] },
    });
    // All three reviewers are started before any review comes back.
    expect(team.calls.slice(0, 3).map((call) => call.page)).toEqual(["career", "speaking", "contact"]);
    expect(team.result.pages.map((page) => [page.page, page.status])).toEqual([
      ["career", "approved"],
      ["speaking", "revise"],
      ["contact", "approved"],
    ]);
  });

  it("spends no reviewer on a writer that could not draft, and keeps the other pages going", async () => {
    const team = await runReview({
      drafts: [
        handover("career"),
        handover("speaking", { draft: { status: "blocked", summary: "the source file is missing", openQuestions: [], otherPages: [] } }),
      ],
      reviews: { career: [review(good)] },
    });
    expect(team.reviewers("speaking")).toHaveLength(0);
    expect(team.page("career").status).toBe("approved");
    expect(team.page("speaking")).toMatchObject({ status: "blocked", reason: "the source file is missing" });
  });

  it("never approves a draft nobody reviewed", async () => {
    const team = await runReview({ drafts: [handover("career")], reviews: { career: [] } });
    expect(team.reviewers()).toHaveLength(2); // asked twice
    expect(team.page("career")).toMatchObject({ status: "unreviewed", round: 1, commit: commitOf("career", 1), history: [] });
  });

  it("stops before reviewing when the writer's branch and the history disagree about the round", async () => {
    // The writer is on round 2, and the history of round 1 was not passed back.
    const team = await runReview({ drafts: [handover("career", { round: 2 })], reviews: { career: [review(good)] } });
    expect(team.reviewers()).toHaveLength(0);
    expect(team.page("career").status).toBe("error");
    expect(team.page("career").reason).toContain(branchOf("career", 1));
    expect(team.page("career").reason).toContain("history");
  });

  it("passes on what the writer could not confirm and what other pages need", async () => {
    const asks = review(weak, { openQuestions: ["How large was the team?"] });
    const draft = report("career", 1, { otherPages: ["profile: the highlight counts four roles, now five"] });
    const team = await runReview({ drafts: [handover("career", { draft })], reviews: { career: [asks] } });
    expect(team.page("career").openQuestions).toEqual(["a question from the writer, attempt 1", "How large was the team?"]);
    expect(team.page("career").otherPages).toEqual(["profile: the highlight counts four roles, now five"]);
  });

  it("refuses two drafts for one page: a page has one writer", async () => {
    await expect(runReview({ drafts: [handover("career"), handover("career")] })).rejects.toThrow(/two drafts for the page "career"/);
  });

  it("refuses to start without a run, a base commit, a brief, a writer's report and a sound history", async () => {
    await expect(runReview({ drafts: [handover("career")], run: "Not An Id" })).rejects.toThrow(/`run`/);
    await expect(runReview({ drafts: [handover("career")], base: "main" })).rejects.toThrow(/`base`/);
    await expect(runReview({ drafts: [{ page: "career", draft: report("career", 1) }] })).rejects.toThrow(/no brief/);
    await expect(runReview({ drafts: [{ page: "career", brief: "Write it." }] })).rejects.toThrow(/report its writer returned/);
    await expect(runReview({ drafts: [handover("career", { round: 2, history: [{ round: 1 }] })] })).rejects.toThrow(/pass that list back unchanged/);
    await expect(runReview({ drafts: [] })).rejects.toThrow(/at least one page/);
  });
});
