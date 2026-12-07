/* The content team: writer, reviewer and the manager's loop.

   The loop (.claude/workflows/content-team.js) decides what gets approved, so
   its rules are tested here with stand-in agents: no model is called. The
   agent files are checked too, because a misspelled setting in one is ignored
   without an error and the team would quietly run on the wrong model. */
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
const script = read(".claude/workflows/content-team.js").replace("export const meta", "const meta");

const BASE = "0".repeat(40);
const commitOf = (page, round) => `${round}${page.length}`.padEnd(40, "a");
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

/* `reviews` maps a page to what its reviewers return, round by round. */
async function runTeam({ tasks, reviews, writers = {}, ...settingsForRun }) {
  const calls = [];
  const logs = [];
  const given = Object.fromEntries(Object.entries(reviews ?? {}).map(([page, list]) => [page, [...list]]));
  const drafted = {};

  async function agent(prompt, options) {
    const page = prompt.match(/^page: (.+)$/m)[1];
    calls.push({ prompt, options, page });
    await Promise.resolve();
    if (options.agentType === "section-writer") {
      drafted[page] = (drafted[page] ?? 0) + 1;
      const override = writers[page]?.[drafted[page] - 1];
      if (override !== undefined) return override;
      return {
        status: "drafted",
        branch: prompt.match(/^draft branch: (.+)$/m)[1],
        commit: commitOf(page, drafted[page]),
        worktree: `/somewhere/${page}-${drafted[page]}`,
        summary: `draft ${drafted[page]} of ${page}`,
        facts: [{ claim: "a claim", source: "cv, page 1" }],
        openQuestions: [`a question from writer ${drafted[page]}`],
        otherPages: [],
        validation: "content/profile.js is valid.",
      };
    }
    return given[page].shift() ?? null;
  }

  const pipeline = (items, ...stages) =>
    Promise.all(
      items.map(async (item, index) => {
        let value = item;
        for (const stage of stages) value = await stage(value, item, index);
        return value;
      }),
    );

  const args = { run: "test-run", base: BASE, checkout: "/the/checkout", tasks, ...settingsForRun };
  const body = new AsyncFunction("agent", "pipeline", "log", "args", script);
  const result = await body(agent, pipeline, (message) => logs.push(message), args);
  const by = (type, page) => calls.filter((call) => call.options.agentType === type && (!page || call.page === page));
  return { result, logs, calls, writers: (page) => by("section-writer", page), reviewers: (page) => by("section-reviewer", page) };
}

const task = (page, extra = {}) => ({ page, brief: `Write the ${page} page.`, sources: ["/abs/cv.pdf"], ...extra });

describe("the agents are who they were asked to be", () => {
  it("the writer runs on Opus 5.5 at high effort", () => {
    expect(writerFile).toMatchObject({ name: "section-writer", model: "claude-opus-5-5", effort: "high" });
  });

  it("the reviewer runs on Fable 5.2 at extra-high effort, and cannot edit", () => {
    expect(reviewerFile).toMatchObject({ name: "section-reviewer", model: "claude-fable-5-2", effort: "xhigh" });
    for (const tool of ["Edit", "Write"]) expect(reviewerFile.disallowedTools.split(/,\s*/)).toContain(tool);
  });

  it("the loop starts them with the same model and effort as their files", async () => {
    const team = await runTeam({ tasks: [task("career")], reviews: { career: [review(good)] } });
    expect(team.writers()[0].options).toMatchObject({ model: writerFile.model, effort: writerFile.effort });
    expect(team.reviewers()[0].options).toMatchObject({ model: reviewerFile.model, effort: reviewerFile.effort });
  });

  it("the rubric, the reviewer and the loop score the same four things", async () => {
    const rubric = read(".claude/skills/content-manager/rubric.md");
    const reviewer = read(".claude/agents/section-reviewer.md");
    const team = await runTeam({ tasks: [task("career")], reviews: { career: [review(good)] } });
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

describe("the manager's loop", () => {
  it("approves a page whose first draft passes, with one writer and one reviewer", async () => {
    const team = await runTeam({ tasks: [task("career")], reviews: { career: [review(good)] } });
    expect(team.writers()).toHaveLength(1);
    expect(team.reviewers()).toHaveLength(1);
    expect(team.result.approved).toEqual([
      { page: "career", branch: "draft/test-run/career-r1", commit: commitOf("career", 1), round: 1, scores: good },
    ]);
    expect(team.result.unfinished).toEqual([]);
  });

  it("gives every writer its own worktree", async () => {
    const team = await runTeam({ tasks: [task("career")], reviews: { career: [review(weak), review(good)] } });
    for (const call of team.writers()) expect(call.options.isolation).toBe("worktree");
  });

  it("answers a failed review with a new writer who gets that review and starts from that draft", async () => {
    const team = await runTeam({ tasks: [task("career")], reviews: { career: [review(weak), review(good)] } });
    const [first, second] = team.writers();
    expect(team.writers()).toHaveLength(2);
    expect(first.prompt).toContain(`start: ${BASE}`);
    expect(first.prompt).not.toContain("Earlier rounds");
    expect(second.prompt).toContain(`start: ${commitOf("career", 1)}`);
    expect(second.prompt).toContain("draft branch: draft/test-run/career-r2");
    expect(second.prompt).toContain("originality 6 · visibility 7 · readability 8 · innovative posture 5");
    expect(second.prompt).toContain("quote: results-driven");
    expect(second.prompt).toContain("direction: name the system");
    expect(team.result.pages[0]).toMatchObject({ status: "approved", round: 2, rounds: 2 });
  });

  it("fails a draft on a single score under the pass mark", async () => {
    const nearly = { originality: 9, visibility: 9, readability: 9, innovativePosture: 7 };
    const team = await runTeam({ tasks: [task("career")], reviews: { career: [review(nearly), review(good)] } });
    expect(team.result.pages[0].round).toBe(2);
  });

  it("fails a draft with a blocker, whatever it scores", async () => {
    const perfect = { originality: 10, visibility: 10, readability: 10, innovativePosture: 10 };
    const invented = review(perfect, { blockers: ["The 40% figure is not in the source."] });
    const team = await runTeam({ tasks: [task("career")], reviews: { career: [invented, review(good)] } });
    expect(team.writers()).toHaveLength(2);
    expect(team.writers()[1].prompt).toContain("The 40% figure is not in the source.");
    expect(team.result.pages[0].round).toBe(2);
  });

  it("honours a pass mark the owner raised", async () => {
    const team = await runTeam({ tasks: [task("career")], reviews: { career: [review(good), review(good)] }, passMark: 9, maxRounds: 2 });
    expect(team.result.approved).toEqual([]);
    expect(team.result.pages[0].status).toBe("not-approved");
  });

  it("stops at the round limit and reports the page as not approved", async () => {
    const team = await runTeam({ tasks: [task("career")], reviews: { career: [review(weak), review(weak), review(weak)] }, maxRounds: 3 });
    expect(team.writers()).toHaveLength(3);
    expect(team.result.approved).toEqual([]);
    expect(team.result.unfinished).toEqual([{ page: "career", status: "not-approved" }]);
    expect(team.result.pages[0].changes).not.toEqual([]);
    expect(team.logs.join("\n")).toContain("not to be merged: career");
  });

  it("stops a page that only new facts could lift, and waits for the owner instead of another writer", async () => {
    const stuck = review(weak, { sourceLimited: true, openQuestions: ["What came of the migration?"] });
    const team = await runTeam({ tasks: [task("career"), task("contact")], reviews: { career: [stuck, review(good)], contact: [review(good)] } });
    expect(team.writers("career")).toHaveLength(1);
    expect(team.result.pages[0]).toMatchObject({ status: "needs-owner", branch: "draft/test-run/career-r1", rounds: 1 });
    expect(team.result.pages[0].openQuestions).toContain("What came of the migration?");
    expect(team.result.unfinished).toEqual([{ page: "career", status: "needs-owner" }]);
    expect(team.result.approved.map((page) => page.page)).toEqual(["contact"]);
  });

  it("still sends a source-limited draft to a new writer when it has a blocker to fix", async () => {
    const stuck = review(weak, { sourceLimited: true, blockers: ["The Spanish summary is missing."] });
    const team = await runTeam({ tasks: [task("career")], reviews: { career: [stuck, review(good)] } });
    expect(team.writers()).toHaveLength(2);
    expect(team.result.pages[0].status).toBe("approved");
  });

  it("approves a passing draft even if the reviewer calls it source-limited", async () => {
    const team = await runTeam({ tasks: [task("career")], reviews: { career: [review(good, { sourceLimited: true })] } });
    expect(team.result.pages[0].status).toBe("approved");
  });

  it("starts the next writer from the best draft when a round made things worse", async () => {
    const better = { originality: 7, visibility: 7, readability: 8, innovativePosture: 7 };
    const team = await runTeam({ tasks: [task("career")], reviews: { career: [review(better), review(weak), review(good)] } });
    expect(team.writers()[2].prompt).toContain(`start: ${commitOf("career", 1)}`);
    expect(team.writers()[2].prompt).toContain("You start from round 1's draft");
  });

  it("does not tell a reviewer the round or what earlier reviewers said", async () => {
    const team = await runTeam({ tasks: [task("career")], reviews: { career: [review(weak), review(good)] } });
    const second = team.reviewers()[1].prompt;
    expect(second).toContain(`commit: ${commitOf("career", 2)}`);
    expect(second).not.toMatch(/round/i);
    expect(second).not.toContain("draft/test-run"); // the branch name carries the round
    expect(second).not.toContain("results-driven");
    expect(second).not.toContain("verdict");
    // It does hear what the writer could not write for lack of a fact.
    expect(second).toContain("a question from writer 2");
  });

  it("works on every page at once, each with its own writers and reviewers", async () => {
    const team = await runTeam({
      tasks: [task("career"), task("speaking"), task("contact")],
      reviews: { career: [review(good)], speaking: [review(weak), review(good)], contact: [review(good)] },
    });
    // All three first writers are started before any draft comes back.
    expect(team.calls.slice(0, 3).map((call) => [call.page, call.options.agentType])).toEqual([
      ["career", "section-writer"],
      ["speaking", "section-writer"],
      ["contact", "section-writer"],
    ]);
    expect(team.result.approved.map((page) => [page.page, page.round])).toEqual([["career", 1], ["speaking", 2], ["contact", 1]]);
    expect(team.writers("speaking")).toHaveLength(2);
    expect(team.writers("career")).toHaveLength(1);
  });

  it("keeps one page's failure from sinking the others", async () => {
    const team = await runTeam({
      tasks: [task("career"), task("speaking")],
      reviews: { career: [review(good)], speaking: [] },
      writers: { speaking: [{ status: "blocked", summary: "the source file is missing", openQuestions: [], otherPages: [] }] },
    });
    expect(team.result.approved.map((page) => page.page)).toEqual(["career"]);
    expect(team.result.pages[1]).toMatchObject({ page: "speaking", status: "blocked", reason: "the source file is missing" });
  });

  it("never approves a draft nobody reviewed", async () => {
    const team = await runTeam({ tasks: [task("career")], reviews: { career: [] } });
    expect(team.reviewers()).toHaveLength(2); // asked twice
    expect(team.result.approved).toEqual([]);
    expect(team.result.pages[0]).toMatchObject({ status: "unreviewed", unreviewed: { commit: commitOf("career", 1) } });
  });

  it("replaces a writer that returns nothing", async () => {
    const team = await runTeam({ tasks: [task("career")], reviews: { career: [review(good)] }, writers: { career: [null] } });
    expect(team.writers()).toHaveLength(2);
    expect(team.result.pages[0]).toMatchObject({ status: "approved", round: 2 });
  });

  it("collects the questions only the owner can answer", async () => {
    const asks = review(weak, { openQuestions: ["How large was the team?"] });
    const team = await runTeam({ tasks: [task("career")], reviews: { career: [asks, review(good)] } });
    expect(team.result.pages[0].openQuestions).toEqual([
      "a question from writer 1",
      "How large was the team?",
      "a question from writer 2",
    ]);
  });

  it("can continue a page from an earlier draft", async () => {
    const earlier = "b".repeat(40);
    const team = await runTeam({ tasks: [task("career", { start: earlier })], reviews: { career: [review(good)] } });
    expect(team.writers()[0].prompt).toContain(`start: ${earlier}`);
    expect(team.writers()[0].prompt).toContain(`base: ${BASE}`);
  });

  it("refuses two tasks for one page, so two writers never share a block", async () => {
    await expect(runTeam({ tasks: [task("career"), task("career")], reviews: {} })).rejects.toThrow(/two tasks for the page "career"/);
  });

  it("refuses to start without a run, a base commit, a checkout and a brief", async () => {
    await expect(runTeam({ tasks: [task("career")], reviews: {}, run: "Not An Id" })).rejects.toThrow(/`run`/);
    await expect(runTeam({ tasks: [task("career")], reviews: {}, base: "main" })).rejects.toThrow(/`base`/);
    await expect(runTeam({ tasks: [task("career")], reviews: {}, checkout: "relative/path" })).rejects.toThrow(/`checkout`/);
    await expect(runTeam({ tasks: [{ page: "career" }], reviews: {} })).rejects.toThrow(/no brief/);
    await expect(runTeam({ tasks: [], reviews: {} })).rejects.toThrow(/at least one page/);
  });
});
