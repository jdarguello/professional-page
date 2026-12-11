# Content reference

Everything the page says comes from [`profile.js`](./profile.js). This file
lists every field. After editing, run `npm run validate`: it names the exact
field when something is missing or misspelled.

## Conventions

| Kind | How to write it |
|---|---|
| **Text** | A plain string, or one string per language: `{ en: "Career", es: "Carrera" }`. A plain string is shown as-is in every language (good for names and product names). If you use the object form, include every language in `site.languages`. |
| **Date** | `"2024"` or `"2024-03"`. The page formats it for each language. |
| **Period** | `start` and `end` dates. `end: null` means it is still going. |
| **File** | A path under `public/`, without a leading slash: `"assets/profile.jpg"`. A full `https://` URL also works. The file must exist. |
| **Link** | A full URL starting with `https://`, `http://` or `mailto:`. |
| **Deck** | Slides written as a web page and kept beside this file: `"slides/my-talk/index.html"`. See [Slide decks](#slide-decks). |
| **Id** | Lowercase words joined by hyphens: `"data-platform"`. Unique within its list. Section ids appear in the address bar (`#/career`). |

Anything marked *optional* can be left out; the page simply does not show it.

This page is public. Leave out phone numbers, home addresses, ID or passport
numbers, birth dates and anything else you would not put on a poster.
`npm run validate` warns about text that looks like a phone or ID number, and
about files in `public/` that nothing links to (they are published anyway).

## `site`

| Field | Kind | |
|---|---|---|
| `languages` | list of language codes | Required. The first is the language every visitor sees first, whatever their browser is set to; they switch with one click and the choice is remembered. Each needs interface strings in `src/i18n/ui.js` (`en` and `es` ship with the template). |
| `theme` | object | Optional. |
| `theme.hue` | number 0–360 | Optional; 155 (green) when left out. Accent colour on the OKLCH hue wheel: 28 vermilion, 60 amber, 130 leaf green, 155 green, 200 teal, 250 blue, 300 violet, 350 rose. The backgrounds and text take a faint tint of the same hue. Every hue keeps text legible; the tests check. |
| `theme.mode` | `"auto"`, `"light"`, `"dark"` | `auto` follows the visitor's system. Visitors can always switch. |
| `url` | link | Optional. Your public address, used in link previews. |

## `identity`

| Field | Kind | |
|---|---|---|
| `name` | object | Required. |
| `name.given` | string | Required. Shown light, on the first line. |
| `name.family` | string | Required. Shown bold, on the second line. |
| `monogram` | 1–3 characters | Optional. Defaults to your initials. Used in the corner mark, the browser icon and the portrait card. |
| `headline` | text | Required. Your one-line title. |
| `location` | text | Optional. City and country are enough. |
| `availability` | text | Optional. A short status with a green dot, such as "Open to speaking invitations". |
| `photo` | file | Optional. Portrait, about 4:5, at least 800px wide. Without it, a monogram card is drawn. |
| `roles` | list of text | Optional. Short phrases that rotate under your name. |
| `summary` | text | Required. Two or three sentences; also the page description for search engines. |
| `about` | list of text | Optional. Paragraphs for the About block. |
| `highlights` | list | Optional. Up to four headline numbers. |
| `highlights[].value` | string | The number as you want it shown: `"9"`, `"40+"`. |
| `highlights[].label` | text | What it counts. |
| `skills` | list | Optional. Groups of skills. |
| `skills[].name` | text | Group name. |
| `skills[].items` | list of text | Skills in the group. |

## `links`

| Field | Kind | |
|---|---|---|
| `email` | plain address | Optional. `"you@example.com"`, no `mailto:`. Shown on the Contact screen. |
| `cv` | file, or one file per language | Optional. Becomes the main button on the Profile screen ("Download CV", with the file type beside it), with the way to the Contact screen as a second button beside it, and is repeated on Contact. Visitors save it under your name, whatever the file is called here. `{ en: "cv/cv-en.pdf", es: "cv/cv-es.pdf" }` serves each visitor the right one. A path starting at `cv/` is a file in `content/cv/`; see below. Without a CV, the main button leads to the Contact screen instead. Check the file for private details first: a CV written to be sent to one employer often carries a phone number, a home address and referees' contact details. |
| `profiles` | list | Optional. Links to your other pages, in the order to show them. |
| `profiles[].label` | string | "GitHub", "LinkedIn", "Google Scholar", … |
| `profiles[].url` | link | |

A CV can be kept in `content/cv/`, beside this file, with whatever it is made
from: give `cv` its path starting at `cv/`. Only the files `cv` names are
published, at that same path. The rest of the folder stays off the site,
though whatever you commit there is in the repository. A path under `cv/`
with no file there is looked for under `public/`, like any other file; if
both places have it, `npm run validate` asks you to remove or rename one.

## `sections`

A list. Each entry becomes one screen, in order, between Profile and Contact.
Remove what you do not need, reorder freely, and use a type more than once if
it helps (a career timeline and a community timeline, for example).

Every section has:

| Field | Kind | |
|---|---|---|
| `id` | id | Required. Not `profile` or `contact`, which are built in. |
| `type` | one of the types below | Required. |
| `label` | text | Required. The screen title and menu entry. |
| `intro` | text | Optional. A sentence under the title. |

### `type: "timeline"` — roles over time

For careers, community work, volunteering, teaching.

| Field | Kind | |
|---|---|---|
| `groups` | list | Required. Use one group if you do not need headings. |
| `groups[].name` | text | Optional heading, such as "Professional experience". |
| `groups[].items` | list | Required. Newest first. |
| `…items[].id` | id | Required. |
| `…items[].title` | text | Required. Your role. |
| `…items[].org` | text | Required. The organisation. |
| `…items[].start`, `end` | period | Required. `end: null` marks the role as current. |
| `…items[].kind` | text | Optional. A small label: "Engineering", "Teaching". |
| `…items[].location` | text | Optional. |
| `…items[].notes` | list of text | Optional. What you did and what came of it, one sentence each. |
| `…items[].tags` | list of text | Optional. Short takeaways shown as chips. |
| `…items[].logo` | file | Optional. Square mark; initials are shown without it. |
| `…items[].url` | link | Optional. |

### `type: "talks"` — conference talks and appearances

The screen is a console: the selected talk in full, the list by year, and a
globe that turns to wherever the talk was given. A filter above it narrows all
three to one category.

| Field | Kind | |
|---|---|---|
| `items` | list | Required. Newest first. |
| `items[].id` | id | Required. |
| `items[].event` | text | Required. The conference or show. |
| `items[].title` | text | Required. The talk. |
| `items[].date` | date | Required. |
| `items[].category` | one of three words | Required. `"international"`, `"local"` or `"interview"`. Shown on the talk and used by the filter; the label is translated for you. |
| `items[].city` | text | Optional. |
| `items[].country` | two-letter code | Optional. `"CO"`, `"MX"`. The name and the flag come from it. Leave city and country out for online talks. |
| `items[].coords` | `[latitude, longitude]` | Optional. `[4.71, -74.07]`, in degrees, south and west negative. Puts the talk on the globe; talks in the same place share one marker. Leave it out for online talks. With no coordinates on any talk, the globe is not drawn. |
| `items[].desc` | text | Optional. One or two sentences. |
| `items[].image` | file | Optional. A photo, landscape. Generated artwork is drawn without it. The card shows a wide strip cut from the middle of it, taller when the talk has little text, so keep what matters away from all four edges. |
| `items[].links` | object | Optional. Any of `slides`, `talk` (the talk's own page in the programme), `video` and `event` (the event's site), each a link. They become buttons on the talk, in that order, and open in a new tab. |
| `items[].links.slides` | link or deck | A link opens in a new tab like the others. A deck opens on the page, in a viewer; see below. |

#### Slide decks

Slides written as a web page can be shown on the page itself. Put the deck's
folder in `content/slides/` and give the talk the path of its `.html` file,
starting at `slides/`:

```js
links: { slides: "slides/my-talk-2026/index.html" }
```

- **What is published.** The deck, and the files it names: its pictures,
  fonts, styles and scripts, and whatever those name in turn. They go to the
  same path on the site. Everything else in the folder (drafts, notes,
  recordings, exports) is left off the site. `npm run decks` lists what each
  deck publishes and how much is left out.
- **How files are found.** By their names as written in the deck's HTML, CSS
  and JavaScript, relative to the file that names them, with capital letters
  matching exactly. A name a script puts together while it runs cannot be
  found: mention that file in the HTML as well. `npm run validate` warns when
  a picture or script the deck asks for is not there.
- **In the viewer.** A visitor steps through the deck with its own controls
  and keys. The viewer's previous and next buttons press ← and → in the deck,
  so the deck has to answer to those, as most do. It can also fill the screen
  or open in a tab of its own.
- **A deck is published as it is.** Presenter notes, rehearsal timers and
  anything it loads from other sites come with it, and it runs as a page of
  your site. Publish only decks you wrote or trust, and go through each one
  once as a visitor would.
- **The repository.** The published site is built from what is committed, so
  commit the files a deck publishes (`npm run --silent decks -- --paths`
  prints them). The other files in the folder are not on the site, but if you
  commit them they are in the repository, which is public when the site is on
  GitHub Pages' free plan. Keep working files elsewhere, or leave them
  uncommitted.

### `type: "projects"` — things you built

| Field | Kind | |
|---|---|---|
| `items` | list | Required. |
| `items[].id` | id | Required. |
| `items[].name` | text | Required. |
| `items[].tag` | text | Optional. A small label over the artwork. |
| `items[].desc` | text | Required. One or two sentences. |
| `items[].tech` | list of strings | Optional. |
| `items[].url` | link | Optional. Shown as "Website". |
| `items[].repo` | link | Optional. Shown as "Repository". |
| `items[].image` | file | Optional. Generated artwork is drawn without it. |

### `type: "education"` — degrees and programs

| Field | Kind | |
|---|---|---|
| `items` | list | Required. Newest first. |
| `items[].id` | id | Required. |
| `items[].title` | text | Required. The degree or program. |
| `items[].org` | text | Required. The institution. |
| `items[].start` | date | Optional. |
| `items[].end` | date or `null` | Required. `null` shows "In progress". |
| `items[].award` | text | Optional. An honour, highlighted. |
| `items[].notes` | list of text | Optional. |
| `items[].logo` | file | Optional. |
| `items[].url` | link | Optional. |

### `type: "credentials"` — certifications and licences

| Field | Kind | |
|---|---|---|
| `categories` | list | Required. |
| `categories[].id` | id | Required. |
| `categories[].name` | text | Required. |
| `categories[].items` | list | Required. |
| `…items[].name` | text | Required. |
| `…items[].issuer` | string | Required. |
| `…items[].year` | year | Required. `2024`. |
| `…items[].level` | text | Optional. "Associate", "Professional". |
| `…items[].url` | link | Optional. A verification page. Shown as "Verify". |
| `…items[].featured` | `true` or `false` | Optional. Adds a star. |

### `type: "publications"` — papers, articles, theses

| Field | Kind | |
|---|---|---|
| `items` | list | Required. Newest first. |
| `items[].id` | id | Required. |
| `items[].title` | text | Required. |
| `items[].authors` | string | Optional. As cited. |
| `items[].venue` | text | Optional. Journal, conference or institution. |
| `items[].date` | date | Required. |
| `items[].kind` | text | Optional. "Journal article", "Thesis". |
| `items[].url` | link | Optional. Shown as "Read". |

## `contact`

All optional. The Contact screen also shows `links.email`, `links.cv` and
`links.profiles`.

| Field | Kind | |
|---|---|---|
| `heading` | text | The large closing line. Defaults to "Let's talk." |
| `sub` | text | A sentence under it. |
| `meta` | list of text | Footer lines: where you are based, languages you speak. |

## Where files go

| What | Suggested path | Notes |
|---|---|---|
| Portrait | `public/assets/profile.jpg` | Remove location data from the photo before adding it. |
| Organisation logos | `public/assets/orgs/<name>.svg` | SVG or PNG. Shown on a white tile in both themes. |
| Talk photos | `public/assets/talks/<id>.jpg` | Landscape, about 1600px wide. |
| Slide decks | `content/slides/<talk>/<deck>.html` | Not under `public/`: only the deck and the files it names are published. |
| Project images | `public/assets/projects/<id>.jpg` | Landscape. |
| CV | `content/cv/cv.pdf`, or `cv-en.pdf` and `cv-es.pdf` | Not under `public/`: only the files `links.cv` names are published. |

Paths are only suggestions; what matters is that the path in `profile.js`
matches the file.
