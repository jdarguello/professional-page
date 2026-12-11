# AGENTS.md

Working agreement for AI agents (and people) changing this repository.
`CLAUDE.md` imports this file, so there is one set of rules.

## What this is

A professional profile site for GitHub Pages. One person's content
(`content/profile.js`) is rendered as a set of full-page screens: Profile, one
screen per entry in `sections`, and Contact. The same code is meant to serve
anyone's profile, so the repository has two kinds of change, and you should
know which one you are making:

- **Content change**: the owner's words, dates, links and files. Touches only
  `content/` and `public/`. New or rewritten text goes through the
  `content-manager` skill, which has it written and reviewed by the content
  team (below). The `profile-content` skill holds the rules that content
  follows, and covers changes with no writing in them.
- **Template change**: how any profile looks or behaves. Touches `src/`,
  `index.html`, `vite.config.js`, `scripts/`, `tests/`. Must keep working for
  profiles that look nothing like the current one.

## Commands

```bash
npm install          # once
npm run dev          # local preview with live reload
npm run validate     # check content/profile.js; names the field that is wrong
npm test             # content, rendering in every language, colour contrast, template rules
npm run build        # production build in dist/
npm run screens      # the screen ids, in order
npm run decks        # the slide decks, the files each one publishes, and what is left out
PROFILE=tests/fixtures/every-type.js npm run dev   # preview another profile file
```

Node 22.12 or newer (`.nvmrc` pins the version CI uses). React 19, Vite,
Vitest. No CSS framework, no chart or animation library.

## Where things are

```
content/profile.js      the owner's content: the only file most edits touch
content/README.md       every field, explained
content/slides/         slide decks a talk opens on the page; only a deck and the
                        files it names are published, the rest is working files
content/cv/             the CV download, one file per language; only the files
                        links.cv names are published, the rest is working files
public/                 files published as-is (photo, logos)
index.html              empty shell; identity is injected at build time
vite.config.js          build config + the plugins that write title, description,
                        icon and no-JavaScript fallback from the profile, and
                        that serve and publish the slide decks and the CV
src/App.jsx             shell: top bar (owner, screen title, language and theme
                        switches), the stage that shows one screen, bottom bar
                        (menu, pager); routing by #/id; moves between screens
src/screens/            one component per section type; index.js is the registry
src/components/         shared pieces (icons, logo tile, generated artwork, pager,
                        the talks globe, the slide-deck viewer)
src/lib/schema.js       content rules; FIELDS is the single list of allowed fields
src/lib/screens.js      section types, talk categories and the screen list
                        derived from content
src/lib/text.js         language lookup, dates, names, flags, asset URLs
src/lib/decks.js        what counts as a slide deck, and its address on the site
src/lib/cv.js           which CV is a file under content/cv/, and its address
src/lib/prefs.js        which language and theme a visitor starts in
src/lib/geo.js          the globe's geometry (projection, land outline, grid)
src/data/land.js        the globe's coastlines; generated, do not edit by hand
src/i18n/ui.js          interface strings, one dictionary per language
src/styles/tokens.css   every colour, derived from one hue; fonts; sizes
src/styles/app.css      layout and components
scripts/                validate-content, list-screens, public-files, build-land
                        (regenerates src/data/land.js), slide-decks (which
                        files a deck publishes; serves them in dev and copies
                        them into the build), list-decks, cv-files (the same
                        for the CV), beside-profile (what those two share)
tests/                  rules as tests; fixtures/ holds profiles used only by tests
.claude/skills/         content-manager, profile-content, visual-qa, deploy-pages
.claude/agents/         section-writer, section-reviewer: the content team
.claude/workflows/      content-review: the review step of the manager's loop
.github/workflows/      checks every push and PR; publishes the default branch
```

## Rules that keep this a template

Each of these exists because breaking it is what makes a personal site
impossible for the next person to reuse. `npm test` enforces most of them.

1. **Content lives in `content/` and `public/`, nowhere else.** No file in
   `src/`, `index.html`, `vite.config.js` or `tests/` may contain the owner's
   name, employer, email, or any sentence written for them.
2. **Never branch on a section's id.** Screens come from the `sections` list;
   behaviour depends on a section's `type`. An id is the owner's choice of
   address and can be anything.
3. **Every visible string is either content or an interface string.** Content
   is read with `t()` from `useSite()`. Interface strings come from
   `src/i18n/ui.js`, and every language there has the same keys. No English
   literals in components.
4. **Counts and dates are computed.** "5 talks", "since 2017", "Mar 2024" are
   derived from the data and formatted with `Intl` per language. Never type a
   number or a formatted date that the data already implies.
5. **Colours come from tokens.** `tokens.css` derives everything from `--hue`,
   which the owner sets in `site.theme.hue`. No colour literals in CSS or JSX
   (the white logo tile and black mask stops in `app.css` are the only ones).
   The contrast test sweeps every hue in both themes, so a token change that
   only looks right at the default hue will fail.
6. **Links are relative.** File paths go through `asset()`; `base` stays
   `"./"`. The same build has to work at `user.github.io/repo/`, at a custom
   domain and from a local server.
7. **Tests do not depend on the owner's content.** They run against
   `tests/fixtures/` (minimal, every-type, with-files, with-cv). The only
   test that reads `content/profile.js` checks that it is valid and renders.
8. **One list of fields.** `FIELDS` in `src/lib/schema.js` is the source of
   truth. A new field needs: the rule in `schema.js`, the component that shows
   it, a row in `content/README.md`, and a value in a fixture. Tests fail until
   all four agree.

## Common template changes

**Add a field.** Follow rule 8.

**Add a section type.**
1. Add the type to `SECTION_TYPES` in `src/lib/screens.js`.
2. Add its fields to `FIELDS` and its rules to `src/lib/schema.js`.
3. Write `src/screens/<Type>.jsx` (start from the closest existing one; use
   `ScreenHead` for the title block) and register it in `src/screens/index.js`.
4. Add its interface strings to every language in `src/i18n/ui.js`.
5. Add a section of that type to `tests/fixtures/every-type.js`.
6. Document it in `content/README.md` under a `type: "<name>"` heading.
7. Run the `visual-qa` skill with `--profile tests/fixtures/every-type.js`.

**Add an interface language.** Add a dictionary to `src/i18n/ui.js` with every
key the others have. Content languages are then chosen per profile in
`site.languages`.

**Change the look.** Tokens first (`tokens.css`), then `app.css`. Check both
themes, both sizes, and at least one hue far from the default
(`tests/fixtures/every-type.js` uses a blue).

**Change how screens move.** Going from one screen to another runs through
`withTransition` in `src/App.jsx` (the View Transitions API); the animations
are the `::view-transition-*` rules in `app.css`. Browsers without the API,
and visitors who ask for reduced motion, get an immediate change, so nothing
may depend on the animation having run. `visual-qa` captures with motion
reduced; check motion itself in `npm run dev`.

**Languages.** A visitor starts in the first language of `site.languages`,
whatever their browser is set to, until they pick another (`src/lib/prefs.js`).

## Verifying

- `npm run validate && npm test` after any change.
- The `visual-qa` skill after any change that can be seen. Tests cannot tell
  whether a page looks right; screenshots and the interaction check can. For
  template changes, run it against the fixtures as well as the real content.
- Say what you verified and what you did not.

## Skills

Instructions for the four recurring jobs live in `.claude/skills/`. Claude
Code loads them by name; any other agent can read the `SKILL.md` directly.

| Skill | Use it to |
|---|---|
| `content-manager` | Add or rewrite anything the page says, through the content team |
| `profile-content` | Know what may be published, where each piece of a CV goes, and how to handle photos, logos and CV files |
| `visual-qa` | Screenshot every screen and drive the page in a real browser |
| `deploy-pages` | Set up GitHub Pages, release, add a domain, check the live site |

## The content team

Text for the page is written and reviewed by subagents. Whoever receives the
request acts as manager and does not type prose into `content/profile.js`
directly.

| Role | Defined in | Runs on | Job |
|---|---|---|---|
| Writer | `.claude/agents/section-writer.md` | Opus 5.5, high effort | Drafts one page, in its own git worktree, and revises it after every review |
| Reviewer | `.claude/agents/section-reviewer.md` | Fable 5.2, extra-high effort | Checks the draft against its sources and scores it. Read-only |
| Manager | `.claude/skills/content-manager/`, `.claude/workflows/content-review.js` | the session's model | One task per page, all pages at once; has every draft reviewed and sends each review back to its writer until the page passes |

- A **page** is one screen: `profile`, `contact`, or one entry of `sections`.
  Pages are worked on in parallel, each by its own writer, and no two writers
  edit the same block of the profile.
- A draft is approved when it passes every gate (true to its sources, nothing
  private, valid, complete in every language) and scores 8 or more on each of
  originality, visibility, readability and innovative posture.
  `.claude/skills/content-manager/rubric.md` defines all of it.
- A page keeps **one writer** for the whole run. A draft that falls short
  goes back to the writer who wrote it, as a message to that same agent, so
  it revises with its worktree, its reading of the sources and every earlier
  review still in context. A page gets another writer only if the first can
  no longer be reached, and the manager reports it. Reviewers are the
  opposite: every draft gets a new one, who is not told earlier scores.
- A page leaves the loop unapproved, and unmerged, when it has not passed
  after five rounds or when the reviewer finds that only facts the sources
  lack could lift it. Those questions go to the owner; nobody answers them
  on the owner's behalf.
- A workflow script can start agents but cannot continue one, so the writers
  are started and continued by the manager (Agent, then SendMessage). The
  step in between is code: `content-review.js` starts the reviewer, applies
  the pass mark and writes the message that goes back to the writer.
- Drafts are commits on `draft/<run>/<page>-r<round>` branches, made in the
  writer's worktree under `.claude/worktrees/` (ignored by git), one worktree
  per page for the whole run. A worktree holds only committed files, so a run
  starts from a clean checkout.
- Changing the team is a template change. `tests/content-team.test.js` runs
  the review step with stand-in agents, checks that it never starts a writer,
  and checks that the reviewer's model and effort, which are set both in its
  agent file and in the workflow, agree.
- Agent files are read when a session starts. After adding or editing one,
  start a new session before relying on it.

## Privacy and publishing

- The site is public. Phone numbers, home addresses, ID numbers, birth dates
  and referees' details do not belong in `content/` or `public/`, whatever the
  source document contains.
- Everything in `public/` is published, linked or not. `npm run validate`
  lists files nothing refers to; remove them or ask.
- A slide deck is published as it is, with every file it names: presenter
  notes written into it are public too. The rest of `content/slides/` stays
  off the site, but a commit puts it in the repository, which is public.
  `npm run decks` lists both; commit only what a deck publishes unless the
  owner says otherwise.
- `content/cv/` works the same way: only the files `links.cv` names are on
  the site, but whatever is committed there is in the repository.
- Do not commit, push, enable Pages or change repository settings unless the
  owner asks for that step. A push to the default branch publishes the site.
  The content team's writers commit their drafts to `draft/…` branches in
  their own worktrees; that is part of a run the owner started. Merging an
  approved draft into the checked-out branch still needs the owner's yes, and
  nothing in the team pushes.
- Screenshots and other QA output go in `.artifacts/` (ignored by git).
