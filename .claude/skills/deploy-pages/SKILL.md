---
name: deploy-pages
description: Publish the profile site to GitHub Pages and confirm the live site is right. Use for the first-time setup (turning Pages on, choosing the address), for every release after that, for adding a custom domain, and whenever the published site is missing, outdated, shows a 404 or blank page, or the deploy workflow fails. Use it any time someone says publish, deploy, go live, ship the site, "why isn't my change showing", or asks what their page's address is.
---

# Deploy to GitHub Pages

The repository publishes itself: `.github/workflows/deploy.yml` validates the
content, runs the tests, builds the site and hands it to GitHub Pages on every
push to the default branch. Pull requests get the same checks without being
published. Your job is the parts a workflow cannot do: the one-time setup,
deciding when to push, and checking what actually went live.

**Publishing is public and hard to undo.** Turning Pages on, pushing to the
default branch, and changing a domain are all visible to the world. Do each of
them only when the owner has asked for that step, and say what will become
public before you do it.

## Before anything is published

1. `npm run validate` and `npm test` pass.
2. The `visual-qa` skill has been run on the current content.
3. The owner has seen the page (`npm run dev`) and agrees it is ready.
4. `git status` shows only what is meant to go out. Everything in
   `content/profile.js` and `public/` becomes public, including files nothing
   links to.
5. If a talk opens a slide deck, `npm run decks` shows what each deck
   publishes and how many other files sit in `content/slides/`. The site
   needs the published files committed (the build fails without them). The
   others are working files: they stay off the site, but a commit puts them in
   this public repository, and GitHub refuses any file over 100 MB. Ask the
   owner before committing any of them.

## First-time setup

1. **The repository is on GitHub and public.** Pages on a private repository
   needs a paid GitHub plan. Check: `gh repo view --json visibility`.
2. **Actions are allowed to run.** A repository created with "Use this
   template" is ready. A fork has workflows switched off until someone opens
   its Actions tab and enables them.
3. **The default branch is `main`**, or the `branches:` line at the top of
   `.github/workflows/deploy.yml` names the branch you use.
4. **Turn Pages on with GitHub Actions as the source** (after the owner says
   go):

   ```bash
   gh api -X POST "repos/{owner}/{repo}/pages" -f build_type=workflow
   ```

   `gh` fills in `{owner}` and `{repo}` from the current repository. If Pages
   was already on with a branch as its source, switch it with `-X PUT` and the
   same field. In the browser this is Settings → Pages → Source → GitHub
   Actions.
5. Push to the default branch (next section). The first run publishes the site.

### The address

| Repository name | Address |
|---|---|
| anything, e.g. `professional-page` | `https://<owner>.github.io/professional-page/` |
| exactly `<owner>.github.io` | `https://<owner>.github.io/` |

The site is built with relative links, so it works at either address, and at
a custom domain, with no configuration.

Once the address is known, set `site.url` in `content/profile.js` (it is used
in link previews and by the live check), and offer to set it as the
repository's homepage: `gh repo edit --homepage <address>`.

## Each release

1. Commit and push when the owner asks:

   ```bash
   git status --short                   # read the list: all of it becomes public
   git add -A                           # with slide decks, see below instead
   git commit -m "<what changed>"
   git push origin main
   ```

   When `content/slides/` holds files no deck publishes, `git add -A` would
   commit those too. Add the decks' own files by name and everything else
   apart from that folder:

   ```bash
   npm run --silent decks -- --paths | git add --pathspec-from-file=-
   git add -A -- . ':(exclude)content/slides'
   ```

2. Watch the run to the end:

   ```bash
   gh run watch "$(gh run list --workflow deploy.yml --limit 1 --json databaseId --jq '.[0].databaseId')" --exit-status
   ```

3. Check the live site:

   ```bash
   node .claude/skills/deploy-pages/scripts/check-live.mjs --wait 180
   ```

   It confirms the address answers, that it is this owner's page, that the
   published build is the commit you just pushed, and that every file the page
   needs is there. `--wait` keeps trying while the new version spreads. Pass an
   address as the first argument to check somewhere other than `site.url` or
   the default Pages address.

4. Report the address and the result. If the check failed, say what failed;
   do not describe the release as live.

A green workflow does not prove the site is right: it proves the build was
handed over. The live check is the evidence.

## Custom domain

1. The owner buys or already has the domain and can edit its DNS.
2. Set it on the repository (browser: Settings → Pages → Custom domain):

   ```bash
   gh api -X PUT "repos/{owner}/{repo}/pages" -f cname=www.example.com
   ```

   With an Actions-based deploy, a `CNAME` file in the repository is not
   needed; GitHub ignores it.
3. DNS, at the domain's registrar:
   - a subdomain such as `www`: a `CNAME` record pointing to `<owner>.github.io`;
   - the bare domain (`example.com`): `A` records to GitHub Pages' addresses
     (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`,
     `185.199.111.153` when this was written; confirm the current list in
     GitHub's "Managing a custom domain for your GitHub Pages site").
4. Wait for DNS to settle and for GitHub to issue the certificate (minutes to
   a day), then turn on HTTPS:

   ```bash
   gh api -X PUT "repos/{owner}/{repo}/pages" -F https_enforced=true
   ```

5. Set `site.url` to the new address, release, and run the live check.

Recommend that the owner also verifies the domain in their GitHub account
settings (Pages → Add a domain), which stops anyone else claiming it if the
repository is ever renamed or removed.

## When it goes wrong

| What you see | Likely cause | What to do |
|---|---|---|
| Workflow fails at **validate** | A content problem; the log names the field | Fix `content/profile.js`, run `npm run validate` locally |
| Workflow fails at **test** | A template rule was broken, or interface strings are missing for a language | Run `npm test` locally and read the failing test's name |
| **Deploy** job fails with "Creating Pages deployment failed", "Get Pages site failed" or a 404, while the check job is green | Pages is off, or its source is a branch | First-time setup, step 4. Nothing is wrong with the site itself |
| **Deploy** job says the branch is "not allowed to deploy to github-pages" | The run came from a branch other than the default one | Push to the default branch, or adjust Settings → Environments → github-pages |
| No workflow run appears after a push | Actions disabled (fork), or the default branch is not the one in `deploy.yml` | First-time setup, steps 2 and 3 |
| The address shows GitHub's 404 | Wrong address (a project site needs the `/repo/` path), the first deploy has not finished, or the repository is private on a free plan | `gh api "repos/{owner}/{repo}/pages" --jq .html_url` gives the real address |
| The old version is still showing | The CDN keeps pages for a few minutes | `check-live.mjs --wait 180`; it compares the published revision with your commit |
| An image is missing live but fine locally | Letter case differs between the path and the file name | `npm run validate` reports it; rename the file or fix the path |
| Blank page | A script failed to load; open the browser console | Usually a hand-edited `base` in `vite.config.js`; it must stay `"./"` |

`gh run view --log-failed` prints the failing step's log for the latest run.

## What not to do

- Do not push, enable Pages, change a domain or edit repository settings on
  your own initiative, even when the owner approved an earlier release.
- Do not publish from a local build. The workflow is the only publisher, so
  what is live always matches a commit.
- Do not add a `gh-pages` branch or commit `dist/`.
