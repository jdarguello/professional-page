---
name: profile-content
description: The rules for the profile site's content (content/profile.js and the files in public/), whatever the source is, a CV, résumé, LinkedIn export, notes or a plain request. They cover what may go on a public page, where each piece of a CV belongs, how to write it in every language, and how to handle a photo, logos and a downloadable CV. Use it directly to add a photo, logo or CV file, reorder or remove sections, change the accent colour, or set the template up for a new owner. New or rewritten text (a job, talk, project, degree, certification, publication, summary, a new language) starts with the content-manager skill instead, whose writers work to these rules.
---

# Profile content

Everything the site says lives in `content/profile.js`; pictures and
downloads live in `public/`. This skill is about getting a person's real
history into that file accurately, in every language the site offers, without
publishing anything they would not want public.

`content/README.md` is the field reference. Read it before writing; do not work
from memory of the field names. `npm run validate` will name any field you get
wrong.

## Who does the writing

New and rewritten text goes through the `content-manager` skill: a writer for
each page, a reviewer who scores the draft, and that same writer revising it
until it passes. This skill is the rulebook those writers follow, and the
guide to everything around the writing: what to ask the owner, what stays off
a public page, files, and first-time setup.

If you were started as a `section-writer`, you are already inside that
process. Sections 2 to 4 are yours; gathering, files, verification and the
report to the owner are the manager's.

## Two things to hold on to

**The page is public, and published content is hard to take back.** Search
engines and archives copy it within days. A CV written for a recruiter is not
written for the open web, so you filter, and when in doubt you ask.

**You are writing someone's professional record.** Do not invent, round up or
embellish: no employers, dates, titles, numbers, degrees or outcomes that are
not in the source. When something is missing or ambiguous (an end date, the
exact name of a certificate), ask the owner or leave the field out. Optional
fields simply do not appear, and a shorter true page beats a fuller one with a
guess in it.

## 1. Gather

Work from what the owner gives you: a CV or résumé, a LinkedIn export, a list
of talks, links, notes. Open only the files they point you to. A folder of
personal documents is not an invitation to read all of it.

Settle these before writing, in one round of questions if they are not already
answered:

- Which languages the site should offer (`site.languages`; the first is the default).
- Which email address is public, if any. Not necessarily the one on the CV.
- Whether to show a photo, and whether to offer the CV as a download.
- Anything in the source they want left off the site.

## 2. Filter for a public page

| Leave out, always | Ask before including |
|---|---|
| Phone numbers, home address | Email address (which one?) |
| ID, passport, tax or licence numbers | Photo |
| Birth date, age, marital status, nationality papers | The CV file itself |
| Names and contacts of referees | Current employer, if they are job-hunting quietly |
| Signatures, grade transcripts, salary | Clients or projects that may be confidential |

City and country are enough for a location. `npm run validate` flags text that
looks like a phone or ID number, and files in `public/` that nothing links to.
Treat those warnings as stop signs, not noise.

## 3. Map the source to the page

| In the source | Goes to |
|---|---|
| Name, title line | `identity.name`, `identity.headline` |
| Profile paragraph | `identity.summary` (two or three sentences); longer narrative in `identity.about` |
| Jobs | a `timeline` section, one item per role. A promotion is its own item. |
| Community work, volunteering, teaching, boards | a second `timeline` section, or a second group in the first |
| Degrees and long programs | `education` |
| Courses, certificates, licences | `credentials`, in three to six categories that mean something (by topic or issuer) |
| Talks, panels, workshops, podcasts | `talks` |
| Papers, theses, articles, patents | `publications` |
| Products, open source, portfolio pieces | `projects` |
| Skills list | `identity.skills`: a few named groups, not one long list |
| Languages spoken, where they are based | `contact.meta` |
| Awards | `award` on the degree, a note on the role, or a highlight |

Include a section only when there is something to put in it, and order
sections by what the owner wants to lead with. The screens are built from the
list, so removing a section removes its screen and menu entry with no other
change.

## 4. Write

- **Headline**: what they are, in a handful of words. It appears in the top
  bar beside the name, the browser tab and link previews.
- **Summary**: two or three sentences a stranger can follow. It doubles as the
  search-engine description.
- **Notes** on a role: one sentence each, what they did and what came of it,
  with the source's own numbers. Three or four notes read better than eight.
- **Tags**: a few words each.
- **Highlights**: at most four numbers, and each must be true of the page:
  if it says "11 certifications", the credentials section lists eleven. Counts
  drift when content is edited later, so recheck them on every update.
- **Talks**: every talk has a `category`. `"international"` is an event held
  outside the owner's home country or drawing an international audience,
  `"local"` is one at home (a meetup, a company or university event), and
  `"interview"` is a podcast, panel or show where they were the guest. When a
  talk fits two, ask the owner. Give each talk its `slides` and its `talk`
  page in the programme whenever they exist, and check that every link opens
  and shows that talk. Add `coords` for talks given in person, so they appear
  on the globe.
- **Lists run newest first**, and an ongoing role has `end: null`.
- **Ids** are lowercase words joined by hyphens. A section's id is its public
  address (`#/career`), so do not rename one casually on a live site.

### Languages

Every piece of prose is an object with one entry per language:
`{ en: "…", es: "…" }`. Names of people, companies and products stay plain
strings. Write each language as a native speaker would say it instead of
translating word for word, and use the job titles that are normal in that
language. If the source exists in only one language, translate, and tell the
owner which language is your translation so they can review it.

To add a language: add its code to `site.languages`, give every localized
field an entry for it, and add its interface strings to `src/i18n/ui.js`
(`npm test` fails until that dictionary is complete).

## 5. Files

Paths in the profile are relative to `public/` with no leading slash
(`"assets/profile.jpg"`). Letter case must match exactly: the published site is
case-sensitive even if this computer is not.

- **Portrait.** About 4:5, at least 800px wide, no more than about 1600px.
  Photos from phones carry the place they were taken. Check and strip it
  (`exiftool -all= photo.jpg`, or `magick in.jpg -strip out.jpg`); if neither
  tool is installed, ask the owner to export a copy without location data
  instead of publishing the original.
- **Logos.** Optional. SVG or PNG, roughly square, from the organisation's own
  press or brand page. Without one the page draws the organisation's initials,
  which looks fine, so skip a logo you cannot find a clean copy of.
- **Talk and project images.** Landscape, about 1600px wide. Without one the
  page draws generated artwork. A talk's card shows a wide strip from the
  middle of its picture, taller when the talk has little text; look at the
  card at both sizes before calling a picture done.
- **Slide decks.** A talk's `slides` is a link, or a deck: slides written as a
  web page, kept in `content/slides/` (not `public/`) and opened on the page.
  The path starts at `slides/` and names the `.html` file. Only the deck and
  the files it names are published; `npm run decks` lists them and counts
  what is left out. Before pointing a talk at a deck, open it and go through
  it: presenter notes, rehearsal timers and anything it loads from another
  site are published with it, so tell the owner what a visitor will be able
  to see. Do not edit the owner's deck to change that without asking.
- **CV download.** `links.cv` becomes the main button on the Profile screen,
  so this file is the first thing many visitors open. Read the whole PDF
  before adding it. If it contains a phone number, address, ID number, birth
  date, signature or referees, say so and ask for a web version without them.
  Referees are other people: their names, emails and phone numbers are not the
  owner's to publish. If the owner has already named the file to use, you can
  put it in place so they can see the button working, but list exactly what it
  exposes and do not commit or publish it until they have decided. Check the
  PDF's document properties too (author, file path). The file can be kept in
  `content/cv/` instead of `public/`, beside whatever it is made from, one
  per language when the owner has both; its path then starts at `cv/`. Only
  the files `links.cv` names are published from that folder, but anything
  committed to it is in the repository.

Delete files that are no longer referenced; everything in `public/` is
published whether or not the page links to it.

## 6. Making the template yours (first time)

The repository starts with a fictional sample persona. When replacing it:

1. Rewrite `content/profile.js` completely. Do not edit the sample in place
   and leave fragments of it behind.
2. Remove the sample logos in `public/assets/orgs/`.
3. Set `site.theme.hue` if the owner wants another accent colour, and
   `site.url` once the public address is known.
4. Search for leftovers: `grep -rn "example.com" content/` and the sample
   persona's name should both come back empty.
5. Nothing in `src/`, `index.html` or the tests needs to change. If you feel
   the need to edit them to fit the content, that is a template change: see
   `AGENTS.md`.

## 7. Verify

```bash
npm run validate   # field-level problems, privacy warnings, unlinked files
npm test           # the page still renders in every language
```

Then run the `visual-qa` skill and look at the screens you changed in each
language: long titles, long names and unusually short or long lists are where
real content breaks a layout that the sample did not.

Show the owner the result (`npm run dev`) before anything is published.
Committing, pushing and publishing are the `deploy-pages` skill's job and
happen only when the owner asks.

## Report

Tell the owner, briefly:

- what you added or changed, section by section;
- what you left out on purpose, and why;
- anything you translated, inferred or could not confirm, as a list they can
  check;
- the validation, test and visual results.
