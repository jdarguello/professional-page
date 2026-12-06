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
  `content/` and `public/`. Use the `profile-content` skill.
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
PROFILE=tests/fixtures/every-type.js npm run dev   # preview another profile file
```

Node 22.12 or newer (`.nvmrc` pins the version CI uses). React 19, Vite,
Vitest. No CSS framework, no chart or animation library.

## Where things are

```
content/profile.js      the owner's content: the only file most edits touch
content/README.md       every field, explained
public/                 files published as-is (photo, logos, CV)
index.html              empty shell; identity is injected at build time
vite.config.js          build config + the plugin that writes title, description,
                        icon and no-JavaScript fallback from the profile
src/App.jsx             shell: menu, language and theme switches, routing by #/id
src/screens/            one component per section type; index.js is the registry
src/components/         shared pieces (icons, logo tile, generated artwork, pager)
src/lib/schema.js       content rules; FIELDS is the single list of allowed fields
src/lib/screens.js      section types and the screen list derived from content
src/lib/text.js         language lookup, dates, names, asset URLs
src/i18n/ui.js          interface strings, one dictionary per language
src/styles/tokens.css   every colour, derived from one hue; fonts; sizes
src/styles/app.css      layout and components
scripts/                validate-content, list-screens, public-files
tests/                  rules as tests; fixtures/ holds profiles used only by tests
.claude/skills/         visual-qa, profile-content, deploy-pages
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
   `tests/fixtures/` (minimal, every-type, with-files). The only test that
   reads `content/profile.js` checks that it is valid and renders.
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

## Verifying

- `npm run validate && npm test` after any change.
- The `visual-qa` skill after any change that can be seen. Tests cannot tell
  whether a page looks right; screenshots and the interaction check can. For
  template changes, run it against the fixtures as well as the real content.
- Say what you verified and what you did not.

## Skills

Instructions for the three recurring jobs live in `.claude/skills/`. Claude
Code loads them by name; any other agent can read the `SKILL.md` directly.

| Skill | Use it to |
|---|---|
| `profile-content` | Fill in or update the profile from a CV or notes, safely for a public page |
| `visual-qa` | Screenshot every screen and drive the page in a real browser |
| `deploy-pages` | Set up GitHub Pages, release, add a domain, check the live site |

## Privacy and publishing

- The site is public. Phone numbers, home addresses, ID numbers, birth dates
  and referees' details do not belong in `content/` or `public/`, whatever the
  source document contains.
- Everything in `public/` is published, linked or not. `npm run validate`
  lists files nothing refers to; remove them or ask.
- Do not commit, push, enable Pages or change repository settings unless the
  owner asks for that step. A push to the default branch publishes the site.
- Screenshots and other QA output go in `.artifacts/` (ignored by git).
