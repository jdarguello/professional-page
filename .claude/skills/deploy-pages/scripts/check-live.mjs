#!/usr/bin/env node
/* Checks the published site: it answers, it is this owner's page, it is the
   build of the current commit, and every file it needs is there.

     node .claude/skills/deploy-pages/scripts/check-live.mjs [URL] [--wait SECONDS]

   URL      defaults to site.url in content/profile.js, then to the GitHub
            Pages address of this repository (needs the gh CLI).
   --wait   keep trying for up to SECONDS until the live site shows the
            current commit. A fresh deploy takes a minute or two to appear.

   Run from the repository root. Exit status: 0 all good, 1 a check failed,
   2 could not work out what to check. */

import { execFileSync } from "node:child_process";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const args = process.argv.slice(2);
const waitAt = args.indexOf("--wait");
const waitSeconds = waitAt === -1 ? 0 : Number(args[waitAt + 1]) || 0;
const urlArg = args.find((arg) => /^https?:\/\//.test(arg));

const run = (command, commandArgs) => {
  try {
    return execFileSync(command, commandArgs, { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch {
    return "";
  }
};

let profile;
let text;
try {
  ({ default: profile } = await import(pathToFileURL(resolve(root, "content/profile.js")).href));
  text = await import(pathToFileURL(resolve(root, "src/lib/text.js")).href);
} catch {
  console.error("Run this from the repository root (content/profile.js not found here).");
  process.exit(2);
}
const { listPublicFiles } = await import(pathToFileURL(resolve(root, "scripts/public-files.mjs")).href);

function pagesAddress() {
  const slug = run("gh", ["repo", "view", "--json", "nameWithOwner", "--jq", ".nameWithOwner"]);
  if (!slug.includes("/")) return "";
  const [owner, repo] = slug.split("/");
  const host = `${owner.toLowerCase()}.github.io`;
  return repo.toLowerCase() === host ? `https://${host}/` : `https://${host}/${repo}/`;
}

const site = (urlArg ?? profile.site?.url ?? pagesAddress()).replace(/[?#].*$/, "").replace(/\/?$/, "/");
if (!/^https?:\/\//.test(site)) {
  console.error("No address to check. Pass one: check-live.mjs https://you.github.io/your-repo/");
  process.exit(2);
}

const head = run("git", ["rev-parse", "HEAD"]).slice(0, 12);
const uncommitted = head ? run("git", ["status", "--porcelain"]) !== "" : false;
const sleep = (ms) => new Promise((done) => setTimeout(done, ms));
const decode = (html) =>
  html.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'");

let failures = 0;
function check(name, passed, detail = "") {
  if (!passed) failures += 1;
  console.log(`${passed ? "ok   " : "FAIL "} ${name}${passed || !detail ? "" : `  (${detail})`}`);
}

async function get(url, method = "GET") {
  try {
    const response = await fetch(url, { method, redirect: "follow", cache: "no-store" });
    return {
      status: response.status,
      type: response.headers.get("content-type") ?? "",
      body: method === "GET" ? await response.text() : "",
    };
  } catch (error) {
    return { status: 0, body: "", error: error.cause?.code ?? error.message };
  }
}

const revisionOf = (html) => html.match(/<meta name="revision" content="([^"]+)"/)?.[1] ?? "";

console.log(`Checking ${site}`);

/* A unique query string asks the CDN for a fresh copy instead of a cached one. */
let page = await get(`${site}?v=${Date.now()}`);
const deadline = Date.now() + waitSeconds * 1000;
while (head && Date.now() < deadline && (page.status !== 200 || revisionOf(page.body) !== head)) {
  await sleep(10000);
  page = await get(`${site}?v=${Date.now()}`);
}

check("the address answers", page.status === 200, page.status ? `HTTP ${page.status}` : page.error);

if (page.status === 200) {
  const name = text.fullName(profile.identity);
  const title = decode(page.body.match(/<title>([^<]*)<\/title>/)?.[1] ?? "");
  check(`it is ${name}'s page`, title.includes(name), `the title is "${title}"`);

  const live = revisionOf(page.body);
  if (!head) {
    console.log("note  not a git repository here, so the published version was not compared");
  } else if (!live) {
    check("it is the build of the current commit", false, "the page carries no revision; it was not built by the deploy workflow");
  } else {
    check(
      "it is the build of the current commit",
      live === head,
      `live is ${live}, this folder is at ${head}${waitSeconds ? "" : "; a deploy may still be running, try --wait 180"}`,
    );
  }
  if (uncommitted) console.log("note  there are uncommitted changes here that the live site cannot have yet");

  /* Files the page itself loads, and files the profile points at. */
  const linked = [...page.body.matchAll(/\s(?:src|href)="([^"#]+)"/g)]
    .map((match) => decode(match[1]))
    .filter((url) => !/^(?:[a-z]+:|\/\/)/i.test(url));
  const published = new Set(listPublicFiles(root));
  const mentioned = [];
  (function collect(value) {
    if (typeof value === "string") published.has(value) && mentioned.push(value);
    else if (value !== null && typeof value === "object") Object.values(value).forEach(collect);
  })(profile);

  const wanted = [...new Set([...linked, ...mentioned])];
  const gone = [];
  for (const path of wanted) {
    const { status, type } = await get(new URL(path, site).href, "HEAD");
    /* Some servers answer a missing file with the home page instead of a 404. */
    const pageInstead = status === 200 && type.startsWith("text/html") && !/\.html?$/.test(path);
    if (status !== 200 || pageInstead) gone.push(`${path} (${pageInstead ? "missing" : status || "no answer"})`);
  }
  check(`its ${wanted.length} files are all there`, gone.length === 0, gone.slice(0, 5).join(", "));

  if (site.startsWith("http://") && !/\/\/(localhost|127\.0\.0\.1)/.test(site)) {
    console.log("note  the address is not https; turn on Enforce HTTPS in the Pages settings");
  }
}

console.log(failures ? `${failures} check(s) failed for ${site}` : `${site} is live and complete.`);
process.exit(failures ? 1 : 0);
