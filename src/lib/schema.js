/* Content validator for content/profile.js.
   Returns { errors, warnings }, each a list of { path, message }.
   Errors would break or misrender the page; warnings are worth a look
   (ordering, text that looks private). The field reference a person reads is
   content/README.md — keep the two in step. */

import { CV_ROOT, isCvFile } from "./cv.js";
import { DECK_ROOT, isDeck } from "./decks.js";
import { RESERVED_IDS, SECTION_TYPES, TALK_CATEGORIES } from "./screens.js";

const ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATE = /^\d{4}(?:-(?:0[1-9]|1[0-2]))?$/;
const LINK = /^(?:https?:\/\/|mailto:)\S+$/;
const EMAIL = /^[^\s@:]+@[^\s@]+\.[^\s@]+$/;
const COUNTRY = /^[A-Z]{2}$/;
const LANGUAGE = /^[a-z]{2,3}(?:-[A-Za-z0-9]+)*$/;
const PHONE_LIKE = /\+?\d[\d\s().-]{7,}\d/g;

/** Every field a profile may contain, by object. This is the single list:
    the validator rejects anything else, and tests check that
    content/README.md documents each name and that the every-type fixture
    uses each one. */
export const FIELDS = {
  profile: ["site", "identity", "links", "sections", "contact"],
  site: ["languages", "theme", "url"],
  theme: ["hue", "mode"],
  identity: [
    "name", "monogram", "headline", "location", "availability", "photo",
    "roles", "summary", "about", "highlights", "skills",
  ],
  name: ["given", "family"],
  highlight: ["value", "label"],
  skillGroup: ["name", "items"],
  links: ["email", "cv", "profiles"],
  profileLink: ["label", "url"],
  section: ["id", "type", "label", "intro"],
  timeline: ["groups"],
  timelineGroup: ["name", "items"],
  timelineItem: ["id", "title", "org", "start", "end", "kind", "location", "notes", "tags", "logo", "url"],
  talks: ["items"],
  talk: ["id", "event", "title", "date", "category", "city", "country", "coords", "desc", "image", "links"],
  talkLinks: ["slides", "talk", "video", "event"],
  projects: ["items"],
  project: ["id", "name", "tag", "desc", "tech", "url", "repo", "image"],
  education: ["items"],
  educationItem: ["id", "title", "org", "start", "end", "award", "notes", "logo", "url"],
  credentials: ["categories"],
  credentialCategory: ["id", "name", "items"],
  credential: ["name", "issuer", "year", "level", "url", "featured"],
  publications: ["items"],
  publication: ["id", "title", "authors", "venue", "date", "kind", "url"],
  contact: ["heading", "sub", "meta"],
};

const isObject = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
const missing = (value) => value === undefined || value === null;
const sortable = (date) => String(date ?? "").padEnd(7, "-00");

export function validateProfile(profile, options = {}) {
  const {
    assetExists = () => true,
    nearestAsset = () => null,
    deckExists = () => true,
    nearestDeck = () => null,
    cvExists = () => true,
    nearestCv = () => null,
    uiLanguages = null,
  } = options;
  const errors = [];
  const warnings = [];
  const fail = (path, message) => errors.push({ path, message });
  const warn = (path, message) => warnings.push({ path, message });

  if (!isObject(profile)) {
    fail("profile", "must be the default export of content/profile.js");
    return { errors, warnings };
  }

  const languages = Array.isArray(profile.site?.languages)
    ? profile.site.languages.filter((code) => typeof code === "string")
    : [];

  /* ---------- field checks ---------- */

  function object(path, value, allowed, { required = true } = {}) {
    if (missing(value)) {
      if (required) fail(path, "is required");
      return false;
    }
    if (!isObject(value)) {
      fail(path, "must be an object");
      return false;
    }
    for (const key of Object.keys(value)) {
      if (!allowed.includes(key)) {
        fail(`${path}.${key}`, `is not a known field here (known: ${allowed.join(", ")})`);
      }
    }
    return true;
  }

  function list(path, value, { required = false, min = 0 } = {}) {
    if (missing(value)) {
      if (required) fail(path, "is required");
      return [];
    }
    if (!Array.isArray(value)) {
      fail(path, "must be a list");
      return [];
    }
    if (value.length < min) fail(path, `needs at least ${min} ${min === 1 ? "entry" : "entries"}`);
    return value;
  }

  function looksPrivate(path, value) {
    for (const match of value.match(PHONE_LIKE) ?? []) {
      if (match.replace(/\D/g, "").length >= 9) {
        warn(path, `contains "${match.trim()}", which looks like a phone or ID number; this page is public`);
      }
    }
  }

  /** Text that may be translated: a string, or { en: "...", es: "..." }. */
  function text(path, value, { required = false } = {}) {
    if (missing(value)) {
      if (required) fail(path, "is required");
      return;
    }
    if (typeof value === "string") {
      if (!value.trim()) fail(path, "must not be empty");
      else looksPrivate(path, value);
      return;
    }
    if (!isObject(value)) {
      fail(path, "must be text, or an object keyed by language such as { en, es }");
      return;
    }
    for (const lang of languages) {
      if (typeof value[lang] !== "string" || !value[lang].trim()) {
        fail(`${path}.${lang}`, `is missing (site.languages includes "${lang}")`);
      } else {
        looksPrivate(`${path}.${lang}`, value[lang]);
      }
    }
    for (const key of Object.keys(value)) {
      if (!languages.includes(key)) {
        fail(`${path}.${key}`, `is not in site.languages (${languages.join(", ") || "none"})`);
      }
    }
  }

  function plain(path, value, { required = false } = {}) {
    if (missing(value)) {
      if (required) fail(path, "is required");
      return;
    }
    if (typeof value !== "string" || !value.trim()) fail(path, "must be non-empty text");
  }

  function link(path, value, { required = false } = {}) {
    if (missing(value)) {
      if (required) fail(path, "is required");
      return;
    }
    if (typeof value !== "string" || !LINK.test(value)) {
      fail(path, "must be a full URL starting with https://, http:// or mailto:");
    }
  }

  function date(path, value, { required = false, nullable = false } = {}) {
    if (value === null && nullable) return;
    if (missing(value)) {
      if (required) fail(path, nullable ? "is required (use null for ongoing)" : "is required");
      return;
    }
    if (!DATE.test(String(value))) fail(path, 'must look like "2024" or "2024-03"');
  }

  /** A file under public/ ("assets/profile.jpg") or a full https URL. */
  function file(path, value) {
    if (missing(value)) return;
    if (typeof value !== "string" || !value.trim()) {
      fail(path, "must be a path under public/, such as assets/profile.jpg");
      return;
    }
    if (/^https?:\/\//.test(value)) return;
    if (value.startsWith("/") || value.startsWith("public/")) {
      fail(path, 'must be relative to public/ with no leading slash, such as "assets/profile.jpg"');
      return;
    }
    if (assetExists(value)) return;
    const near = nearestAsset(value);
    fail(
      path,
      near
        ? `points to public/${value}, but the file is public/${near}; capital letters must match once published`
        : `points to public/${value}, which does not exist`,
    );
  }

  /** A talk's slides: a link, or a deck — an HTML file under slides/, beside
      the profile file, that the page shows in a viewer. */
  function slides(path, value) {
    if (missing(value)) return;
    if (typeof value === "string" && LINK.test(value)) return;
    if (!isDeck(value)) {
      fail(path, `must be a full URL, or the path of a deck such as "${DECK_ROOT}/my-talk/index.html"`);
      return;
    }
    if (value.split("/").some((part) => part === "" || part === "." || part === "..")) {
      fail(path, `must be a plain path under ${DECK_ROOT}/, with no "./", "../" or doubled slash in it`);
      return;
    }
    if (deckExists(value)) return;
    const near = nearestDeck(value);
    fail(
      path,
      near
        ? `points to ${value}, but the file is ${near}; capital letters must match once published`
        : `points to ${value}, which does not exist (decks are kept beside the profile file, in ${DECK_ROOT}/)`,
    );
  }

  /** The CV: a file like any other, or one kept beside the profile file,
      under cv/. A path under cv/ with no file there is looked for under
      public/, where a profile may have kept it all along. */
  function cvFile(path, value) {
    if (!isCvFile(value)) {
      file(path, value);
      return;
    }
    if (value.split("/").some((part) => part === "" || part === "." || part === "..")) {
      fail(path, `must be a plain path under ${CV_ROOT}/, with no "./", "../" or doubled slash in it`);
      return;
    }
    if (cvExists(value)) {
      /* Only a caller that can see public/ knows whether it holds one too. */
      if (options.assetExists?.(value)) {
        fail(
          path,
          `is two files: ${value} beside the profile file, and public/${value}; ` +
            "the site has one file at that address, so remove or rename one of them",
        );
      }
      return;
    }
    if (assetExists(value)) return;
    const near = nearestCv(value);
    const nearPublic = nearestAsset(value);
    fail(
      path,
      near
        ? `points to ${value}, but the file is ${near}; capital letters must match once published`
        : nearPublic
          ? `points to public/${value}, but the file is public/${nearPublic}; capital letters must match once published`
          : `points to ${value}, which does not exist (a CV is kept beside the profile file, in ${CV_ROOT}/, or under public/)`,
    );
  }

  function localizedFile(path, value, check = file) {
    if (!isObject(value)) {
      check(path, value);
      return;
    }
    for (const lang of languages) {
      if (missing(value[lang])) fail(`${path}.${lang}`, `is missing (site.languages includes "${lang}")`);
      else check(`${path}.${lang}`, value[lang]);
    }
    for (const key of Object.keys(value)) {
      if (!languages.includes(key)) fail(`${path}.${key}`, `is not in site.languages (${languages.join(", ")})`);
    }
  }

  function id(path, value, seen) {
    if (typeof value !== "string" || !ID.test(value)) {
      fail(path, 'is required and must be lowercase words joined by hyphens, such as "data-platform"');
      return;
    }
    if (seen.has(value)) fail(path, `"${value}" is used more than once`);
    seen.add(value);
  }

  function period(path, item, { requireStart = true } = {}) {
    date(`${path}.start`, item.start, { required: requireStart });
    date(`${path}.end`, item.end, { required: true, nullable: true });
    if (
      DATE.test(String(item.start)) &&
      DATE.test(String(item.end)) &&
      sortable(item.end) < sortable(item.start)
    ) {
      fail(`${path}.end`, `is before start (${item.start})`);
    }
  }

  function newestFirst(path, entries, key) {
    for (let i = 1; i < entries.length; i += 1) {
      const previous = entries[i - 1]?.[key];
      const current = entries[i]?.[key];
      if (previous && current && sortable(current) > sortable(previous)) {
        warn(`${path}[${i}]`, `is newer than the entry above it; lists read best newest first`);
        return;
      }
    }
  }

  /* ---------- site ---------- */

  if (object("site", profile.site, FIELDS.site)) {
    const declared = list("site.languages", profile.site.languages, { required: true, min: 1 });
    declared.forEach((code, i) => {
      if (typeof code !== "string" || !LANGUAGE.test(code)) {
        fail(`site.languages[${i}]`, 'must be a language code such as "en" or "es"');
      } else if (uiLanguages && !uiLanguages.includes(code)) {
        fail(
          `site.languages[${i}]`,
          `"${code}" has no interface strings yet; add a "${code}" block to src/i18n/ui.js`,
        );
      }
    });
    if (new Set(declared).size !== declared.length) fail("site.languages", "lists a language twice");

    if (object("site.theme", profile.site.theme, FIELDS.theme, { required: false })) {
      const { hue, mode } = profile.site.theme;
      if (!missing(hue) && !(typeof hue === "number" && hue >= 0 && hue <= 360)) {
        fail("site.theme.hue", "must be a number from 0 to 360");
      }
      if (!missing(mode) && !["auto", "light", "dark"].includes(mode)) {
        fail("site.theme.mode", 'must be "auto", "light" or "dark"');
      }
    }
    link("site.url", profile.site.url);
  }

  /* ---------- identity ---------- */

  const identity = profile.identity;
  if (object("identity", identity, FIELDS.identity)) {
    if (object("identity.name", identity.name, FIELDS.name)) {
      plain("identity.name.given", identity.name.given, { required: true });
      plain("identity.name.family", identity.name.family, { required: true });
    }
    if (!missing(identity.monogram)) {
      const length = typeof identity.monogram === "string" ? Array.from(identity.monogram).length : 0;
      if (length < 1 || length > 3) fail("identity.monogram", "must be 1 to 3 characters");
    }
    text("identity.headline", identity.headline, { required: true });
    text("identity.location", identity.location);
    text("identity.availability", identity.availability);
    file("identity.photo", identity.photo);
    list("identity.roles", identity.roles).forEach((role, i) =>
      text(`identity.roles[${i}]`, role, { required: true }),
    );
    text("identity.summary", identity.summary, { required: true });
    list("identity.about", identity.about).forEach((paragraph, i) =>
      text(`identity.about[${i}]`, paragraph, { required: true }),
    );
    if (Array.isArray(identity.highlights) && identity.highlights.length > 4) {
      warn("identity.highlights", "has more than four entries; the row is designed for up to four");
    }
    list("identity.highlights", identity.highlights).forEach((stat, i) => {
      const path = `identity.highlights[${i}]`;
      if (!object(path, stat, FIELDS.highlight)) return;
      plain(`${path}.value`, stat.value, { required: true });
      text(`${path}.label`, stat.label, { required: true });
    });
    list("identity.skills", identity.skills).forEach((group, i) => {
      const path = `identity.skills[${i}]`;
      if (!object(path, group, FIELDS.skillGroup)) return;
      text(`${path}.name`, group.name, { required: true });
      list(`${path}.items`, group.items, { required: true, min: 1 }).forEach((item, j) =>
        text(`${path}.items[${j}]`, item, { required: true }),
      );
    });
  }

  /* ---------- links ---------- */

  if (object("links", profile.links, FIELDS.links, { required: false })) {
    const { email, cv, profiles } = profile.links;
    if (!missing(email) && !(typeof email === "string" && EMAIL.test(email))) {
      fail("links.email", 'must be a plain address such as "name@example.com" (no mailto:)');
    }
    if (!missing(cv)) localizedFile("links.cv", cv, cvFile);
    list("links.profiles", profiles).forEach((entry, i) => {
      const path = `links.profiles[${i}]`;
      if (!object(path, entry, FIELDS.profileLink)) return;
      plain(`${path}.label`, entry.label, { required: true });
      link(`${path}.url`, entry.url, { required: true });
    });
  }

  /* ---------- sections ---------- */

  const within = (type) => [...FIELDS.section, ...FIELDS[type]];

  const rules = {
    timeline(path, section) {
      if (!object(path, section, within("timeline"))) return;
      const seen = new Set();
      list(`${path}.groups`, section.groups, { required: true, min: 1 }).forEach((group, g) => {
        const groupPath = `${path}.groups[${g}]`;
        if (!object(groupPath, group, FIELDS.timelineGroup)) return;
        text(`${groupPath}.name`, group.name);
        list(`${groupPath}.items`, group.items, { required: true, min: 1 }).forEach((item, i) => {
          const itemPath = `${groupPath}.items[${i}]`;
          if (!object(itemPath, item, FIELDS.timelineItem)) return;
          id(`${itemPath}.id`, item.id, seen);
          text(`${itemPath}.title`, item.title, { required: true });
          text(`${itemPath}.org`, item.org, { required: true });
          period(itemPath, item);
          text(`${itemPath}.kind`, item.kind);
          text(`${itemPath}.location`, item.location);
          list(`${itemPath}.notes`, item.notes).forEach((note, n) =>
            text(`${itemPath}.notes[${n}]`, note, { required: true }),
          );
          list(`${itemPath}.tags`, item.tags).forEach((tag, n) =>
            text(`${itemPath}.tags[${n}]`, tag, { required: true }),
          );
          file(`${itemPath}.logo`, item.logo);
          link(`${itemPath}.url`, item.url);
        });
      });
    },

    talks(path, section) {
      if (!object(path, section, within("talks"))) return;
      const seen = new Set();
      const items = list(`${path}.items`, section.items, { required: true, min: 1 });
      items.forEach((item, i) => {
        const itemPath = `${path}.items[${i}]`;
        if (!object(itemPath, item, FIELDS.talk)) return;
        id(`${itemPath}.id`, item.id, seen);
        text(`${itemPath}.event`, item.event, { required: true });
        text(`${itemPath}.title`, item.title, { required: true });
        date(`${itemPath}.date`, item.date, { required: true });
        if (!TALK_CATEGORIES.includes(item.category)) {
          fail(`${itemPath}.category`, `is required and must be one of: ${TALK_CATEGORIES.join(", ")}`);
        }
        text(`${itemPath}.city`, item.city);
        if (!missing(item.country) && !COUNTRY.test(String(item.country))) {
          fail(`${itemPath}.country`, 'must be a two-letter country code such as "CO" (omit it for online talks)');
        }
        if (!missing(item.coords)) {
          const [lat, lon] = Array.isArray(item.coords) ? item.coords : [];
          const inRange = (value, limit) => typeof value === "number" && Math.abs(value) <= limit;
          if (!Array.isArray(item.coords) || item.coords.length !== 2 || !inRange(lat, 90) || !inRange(lon, 180)) {
            fail(`${itemPath}.coords`, "must be [latitude, longitude] in degrees, such as [4.71, -74.07]");
          }
        }
        text(`${itemPath}.desc`, item.desc);
        file(`${itemPath}.image`, item.image);
        if (object(`${itemPath}.links`, item.links, FIELDS.talkLinks, { required: false })) {
          for (const key of Object.keys(item.links)) {
            const check = key === "slides" ? slides : link;
            check(`${itemPath}.links.${key}`, item.links[key]);
          }
        }
      });
      newestFirst(`${path}.items`, items, "date");
    },

    projects(path, section) {
      if (!object(path, section, within("projects"))) return;
      const seen = new Set();
      list(`${path}.items`, section.items, { required: true, min: 1 }).forEach((item, i) => {
        const itemPath = `${path}.items[${i}]`;
        if (!object(itemPath, item, FIELDS.project)) return;
        id(`${itemPath}.id`, item.id, seen);
        text(`${itemPath}.name`, item.name, { required: true });
        text(`${itemPath}.tag`, item.tag);
        text(`${itemPath}.desc`, item.desc, { required: true });
        list(`${itemPath}.tech`, item.tech).forEach((tech, n) =>
          plain(`${itemPath}.tech[${n}]`, tech, { required: true }),
        );
        link(`${itemPath}.url`, item.url);
        link(`${itemPath}.repo`, item.repo);
        file(`${itemPath}.image`, item.image);
      });
    },

    education(path, section) {
      if (!object(path, section, within("education"))) return;
      const seen = new Set();
      list(`${path}.items`, section.items, { required: true, min: 1 }).forEach((item, i) => {
        const itemPath = `${path}.items[${i}]`;
        if (!object(itemPath, item, FIELDS.educationItem)) return;
        id(`${itemPath}.id`, item.id, seen);
        text(`${itemPath}.title`, item.title, { required: true });
        text(`${itemPath}.org`, item.org, { required: true });
        period(itemPath, item, { requireStart: false });
        text(`${itemPath}.award`, item.award);
        list(`${itemPath}.notes`, item.notes).forEach((note, n) =>
          text(`${itemPath}.notes[${n}]`, note, { required: true }),
        );
        file(`${itemPath}.logo`, item.logo);
        link(`${itemPath}.url`, item.url);
      });
    },

    credentials(path, section) {
      if (!object(path, section, within("credentials"))) return;
      const seen = new Set();
      list(`${path}.categories`, section.categories, { required: true, min: 1 }).forEach((category, c) => {
        const categoryPath = `${path}.categories[${c}]`;
        if (!object(categoryPath, category, FIELDS.credentialCategory)) return;
        id(`${categoryPath}.id`, category.id, seen);
        text(`${categoryPath}.name`, category.name, { required: true });
        list(`${categoryPath}.items`, category.items, { required: true, min: 1 }).forEach((item, i) => {
          const itemPath = `${categoryPath}.items[${i}]`;
          if (!object(itemPath, item, FIELDS.credential)) return;
          text(`${itemPath}.name`, item.name, { required: true });
          plain(`${itemPath}.issuer`, item.issuer, { required: true });
          if (!/^\d{4}$/.test(String(item.year ?? ""))) fail(`${itemPath}.year`, "is required and must be a year such as 2024");
          text(`${itemPath}.level`, item.level);
          link(`${itemPath}.url`, item.url);
          if (!missing(item.featured) && typeof item.featured !== "boolean") {
            fail(`${itemPath}.featured`, "must be true or false");
          }
        });
      });
    },

    publications(path, section) {
      if (!object(path, section, within("publications"))) return;
      const seen = new Set();
      const items = list(`${path}.items`, section.items, { required: true, min: 1 });
      items.forEach((item, i) => {
        const itemPath = `${path}.items[${i}]`;
        if (!object(itemPath, item, FIELDS.publication)) return;
        id(`${itemPath}.id`, item.id, seen);
        text(`${itemPath}.title`, item.title, { required: true });
        plain(`${itemPath}.authors`, item.authors);
        text(`${itemPath}.venue`, item.venue);
        date(`${itemPath}.date`, item.date, { required: true });
        text(`${itemPath}.kind`, item.kind);
        link(`${itemPath}.url`, item.url);
      });
      newestFirst(`${path}.items`, items, "date");
    },
  };

  const sectionIds = new Set();
  list("sections", profile.sections).forEach((section, i) => {
    const path = `sections[${i}]`;
    if (!isObject(section)) {
      fail(path, "must be an object");
      return;
    }
    id(`${path}.id`, section.id, sectionIds);
    if (RESERVED_IDS.includes(section.id)) {
      fail(`${path}.id`, `"${section.id}" is reserved for the built-in ${section.id} screen`);
    }
    text(`${path}.label`, section.label, { required: true });
    text(`${path}.intro`, section.intro);
    if (!SECTION_TYPES.includes(section.type)) {
      fail(`${path}.type`, `must be one of: ${SECTION_TYPES.join(", ")}`);
      return;
    }
    rules[section.type](path, section);
  });

  /* ---------- contact ---------- */

  if (object("contact", profile.contact, FIELDS.contact, { required: false })) {
    text("contact.heading", profile.contact.heading);
    text("contact.sub", profile.contact.sub);
    list("contact.meta", profile.contact.meta).forEach((line, i) =>
      text(`contact.meta[${i}]`, line, { required: true }),
    );
  }

  for (const key of Object.keys(profile)) {
    if (!FIELDS.profile.includes(key)) {
      fail(key, `is not a known top-level field (known: ${FIELDS.profile.join(", ")})`);
    }
  }

  return { errors, warnings };
}
