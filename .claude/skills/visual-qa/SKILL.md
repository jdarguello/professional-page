---
name: visual-qa
description: Build the profile site, screenshot every screen in each language, theme and size, and drive it in a real browser (menu, arrow keys, pager, language and theme switches, every button). Use after any change to content/profile.js, styles, components, screens, interface strings or assets; when someone reports clipping, overflow, contrast, overlap or a control that does nothing; and before saying a visible change is done. Passing tests and a clean build do not show that the page looks right, so use this even when they pass.
---

# Visual QA

`npm test` proves the content is well formed and every screen renders. It cannot
see a title that wraps badly, a photo cropped at the forehead, or a chip row
that pushes a card off a phone. This skill produces the evidence for that, and
you are the one who has to look at it.

## Run

From the repository root:

```bash
bash .claude/skills/visual-qa/scripts/capture.sh
```

One command builds the site, serves it on a temporary local port, and stops the
server when it finishes. It does three things:

1. **Screenshots** of every screen at desktop (1440×900) and phone (390×844)
   size. The first language is captured in light and dark, other languages in
   light only, since colour does not depend on language.
2. **Layout check.** Each capture also asks the page whether anything sticks out
   past the edge of its container. Offenders are named in the output.
3. **Interaction check.** A headless browser clicks through the menu, arrow
   keys, pager, shared links (`#/id`), language and theme switches, every
   button on every screen, and the phone menu, and reports any error the page
   logs. Every download the site holds (the CV, in each language) has to be
   there. Every slide deck is opened in its viewer: it has to load, take the
   arrow keys without moving the page behind it, close with Escape and with
   its button, hand the focus back, open again at once, and fit a phone.
   The check shows that a deck opens, not that its slides look right; open
   one and step through it yourself after changing a deck or the viewer.

Screens and languages are read from the content, so the script never needs
editing when sections change.

Output goes to `.artifacts/visual-qa/` (ignored by git):

```
.artifacts/visual-qa/
  report.txt                      one line per capture and per interaction check
  en/light/desktop/<screen>.png
  en/light/phone/<screen>.png
  en/dark/…
  es/light/…
```

Exit status: `0` clean, `1` a layout or interaction check failed, `2` could not
start (the message says why: no browser found, port in use, dependencies
missing).

### Useful options

| Option | When |
|---|---|
| `--screens "career contact"` | Iterating on one or two screens. |
| `--langs es` / `--themes dark` | Narrowing a rerun. |
| `--tall` | Adds very tall captures so you can see below the fold on long screens. Use it when a screen scrolls and the change is in its lower half. |
| `--profile tests/fixtures/every-type.js` | Checks the template rather than this owner's content: a profile that uses every section type and field. `tests/fixtures/minimal.js` is the opposite extreme: one language, no sections, no optional fields. |
| `--no-interact` | Screenshots and layout check only. |
| `--port N`, `--out DIR` | Port 4179 is taken, or you want to keep two runs side by side. |

A browser is found automatically (Chrome, Chromium, Edge or Brave). Set
`CHROME=/path/to/browser` if it is somewhere unusual.

## Which runs a change needs

- **Content only** (`content/profile.js`, files in `public/`): the default run.
- **Anything in `src/`**: the default run, plus `--profile
  tests/fixtures/every-type.js` and `--profile tests/fixtures/minimal.js`. The
  template has to hold for profiles that look nothing like this one, and those
  two fixtures are the extremes. For the CV button or its file, add
  `--profile tests/fixtures/with-cv.js`: every-type has no CV.

## Look at the screenshots

A clean exit means nothing sticks out and nothing is broken. It does not mean
the page looks good. Open the PNGs with the Read tool: every screen you touched
at both sizes, and at least a skim of the rest, because shared styles leak.

Look for:

- **Text fit.** Names, titles and headlines that wrap to one orphaned word,
  collide with their neighbours, or are cut off. Spanish runs longer than
  English, so a line that fits in one language may not in the other.
- **Contrast.** Every piece of text against what is actually behind it, in
  both themes. Pay attention to text over artwork or photos.
- **Images.** Portraits cropped through a face, logos that vanish on their
  tile, stretched or blurry pictures, a broken-image icon.
- **Rhythm.** Uneven gaps, a card much taller than its row, a lonely last item,
  a screen that is nearly empty or impossibly dense.
- **Phone layout.** The top bar, the scrolling menu at the bottom with the
  current screen in view, tap targets that are not tiny, nothing running under
  the menu.
- **Leftovers.** `undefined`, raw field names, sample content that should have
  been replaced, text in the wrong language.

When something reads oddly at screenshot size, rerun with `--tall` or
`--screens` and look again before deciding it is fine.

## Fix and rerun

Fix what you find where it belongs: wording and data in `content/profile.js`,
appearance in `src/styles/`, structure in `src/screens/`. Then rerun, narrowed
with `--screens` while iterating and in full once before you finish. If a
content problem is really a template problem (any long name would break this
layout), fix the template and check it with the fixtures.

## Report

Say what you ran and what you saw, in this shape:

- which runs (default, fixtures, `--tall`) and how many captures;
- the result of the layout and interaction checks;
- what you looked at yourself and what you fixed;
- anything you did not look at, or that still looks off.

Do not describe a screen as verified unless you opened its screenshot.

## How it works, for when it misbehaves

- The layout check lives in `src/lib/qa.js` and only loads when the address
  contains `?qa`. It writes its result to `<html data-qa-overflow="…">`, which
  the script reads from the browser's DOM dump.
- Headless Chrome will not lay a window out narrower than 500px, so phone
  captures load the site inside a 390px frame (`scripts/phone-frame.html`,
  copied into `dist/` for the run and removed afterwards).
- Captures run with reduced motion forced, so they show the settled state of
  every animation.
- `scripts/interact.mjs` can be run on its own against a server you started
  (`npm run build && npm run preview`, then
  `node .claude/skills/visual-qa/scripts/interact.mjs --url http://localhost:4173/ --chrome "$CHROME"`).
- If a new kind of control should be exercised differently (not a plain
  button), extend `interact.mjs`. Keep it free of screen ids and languages.
