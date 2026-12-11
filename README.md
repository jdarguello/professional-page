# professional-page

Perfil profesional público.

A professional profile site for GitHub Pages: one screen per chapter of your
career (experience, talks, projects, education, certifications, publications),
in as many languages as you write it in, with a light and a dark theme. It is
also a template. All of the content lives in a single file, so making it yours
means editing that file and nothing else.

> The profile that ships in `content/profile.js` is a fictional sample.

## What you get

- **One content file.** `content/profile.js` holds your name, story, roles,
  talks and links. The menu, the screens, the page title, the link preview and
  the browser icon are all built from it.
- **Sections you choose.** Six section types (timeline, talks, projects,
  education, credentials, publications). Use any of them, in any order, more
  than once if it helps, or none at all.
- **Languages.** Write each text once per language; visitors switch with one
  click and get dates and country names in their language. Everyone starts in
  the first language you list, whatever their browser is set to. English and
  Spanish interface strings are included.
- **One screen at a time.** The menu sits at the bottom, the current screen's
  title at the top, and screens slide into each other; the arrow keys go round
  all of them. Visitors who ask for reduced motion get plain changes.
- **Talks as a console.** Each talk is international, local or an interview,
  and visitors can filter by that. The selected talk shows its slides, talk
  page, recording and event links, and a globe turns to where it was given.
  Slides written as a web page open on the page itself, in a viewer.
- **Your CV, for people who prefer a PDF.** Point `links.cv` at a file, or at
  one per language, and it becomes the main button on the first screen, saved
  under your name, with the way to the Contact screen beside it.
- **Your colour.** One number (`site.theme.hue`) sets the palette for both
  themes: green by default. Text stays legible at every hue; the tests check.
- **Mistakes caught early.** `npm run validate` names the exact field that is
  missing, misspelled or pointing at a file that does not exist, and warns
  about anything that looks like a phone or ID number.
- **Free hosting.** A push to `main` checks, builds and publishes the site to
  GitHub Pages. It works at `you.github.io/your-repo/` and at a custom domain
  with no configuration.
- **Finished without assets.** No photo, no logos, no images? The page draws
  a monogram, initials and generated artwork instead.

## Make it yours

You need [Node.js](https://nodejs.org) 22.12 or newer and a GitHub account.

1. **Copy the repository** to your account (the *Use this template* button, or
   a fork) and clone it.
2. **Install and preview:**

   ```bash
   npm install
   npm run dev
   ```

3. **Replace the sample with you** in [`content/profile.js`](content/profile.js).
   Every field is explained in [`content/README.md`](content/README.md). Put
   your photo and logos under `public/assets/` and your CV in `content/cv/`,
   and delete the sample logos.
4. **Check it:**

   ```bash
   npm run validate
   npm test
   ```

5. **Publish:** in your repository, open *Settings → Pages* and set *Source*
   to **GitHub Actions**. Then push to `main`. A minute or two later your page
   is at `https://<you>.github.io/<repository>/`.

The page is public. Leave out phone numbers, your home address, ID numbers and
anything else you would not print on a poster.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Local preview that reloads as you edit |
| `npm run validate` | Checks `content/profile.js` and the files it points to |
| `npm test` | Content, rendering in every language, colour contrast, template rules |
| `npm run build` | Production build in `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run decks` | Lists the slide decks and the files each one publishes |

## How it is organised

```
content/profile.js     your content: the only file you need to edit
content/README.md      every field, explained
content/slides/        slide decks your talks open on the page (optional)
content/cv/            your CV, one file per language if you like (optional)
public/                your photo and logos, published as-is
src/                   the template: shell, one component per section type, styles
tests/                 rules that keep the template reusable
.claude/skills/        step-by-step guides for AI coding agents
.claude/agents/        the writer and the reviewer every new text goes through
.github/workflows/     checks every push; publishes main to GitHub Pages
```

Changing how the site looks or behaves (as opposed to what it says) is covered
in [`AGENTS.md`](AGENTS.md): the rules the template follows, how to add a
section type, a field or a language.

## Working with an AI coding agent

The repository is set up to be edited by an agent such as Claude Code.
[`AGENTS.md`](AGENTS.md) is the working agreement, and four skills in
`.claude/skills/` cover the recurring jobs:

| Skill | Ask for it like this |
|---|---|
| `content-manager` | "Fill in my profile from this CV", "add this talk", "rewrite my summary" |
| `profile-content` | "Add my photo", "offer my CV as a download", "change the accent colour" |
| `visual-qa` | "Check every screen still looks right" |
| `deploy-pages` | "Publish the site", "why isn't my change live?" |

`content-manager` does not write the text itself. It hands each page to a
writer agent working in its own git worktree, has a second, critical agent
score the draft (originality, visibility, readability, innovative posture, and
whether every fact is in your source), and sends each review back to that
same writer, who revises until the page passes. Pages are worked on in
parallel. The agents are in `.claude/agents/`, the review step in
`.claude/workflows/`, and what "passes" means in
[`.claude/skills/content-manager/rubric.md`](.claude/skills/content-manager/rubric.md).

`visual-qa` screenshots every screen in each language, theme and size and then
uses the page like a visitor would (menu, arrow keys, language and theme
switches, every button). It needs Chrome, Chromium, Edge or Brave installed:

```bash
bash .claude/skills/visual-qa/scripts/capture.sh
```

## Custom domain

Set the domain under *Settings → Pages*, point your DNS at GitHub Pages, and
set `site.url` in `content/profile.js`. The details, and what to do when a
deploy goes wrong, are in
[`.claude/skills/deploy-pages/SKILL.md`](.claude/skills/deploy-pages/SKILL.md).

## Credits

The approach (a screen per section, one content file, a written agreement for
AI agents and a visual QA skill) was learned from
[0vas/personal-page](https://github.com/0vas/personal-page). This is an
independent implementation with its own design; no code or assets come from
that project.

Typefaces: Bricolage Grotesque, Inter and JetBrains Mono, via
[Fontsource](https://fontsource.org), each under the SIL Open Font License.

## Licence

The template code is released under the [MIT licence](LICENSE). The content of
a published profile (the text in `content/profile.js` and the files in
`public/`) belongs to the person it describes and is not covered by it.
