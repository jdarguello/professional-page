import { dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { cvMiddleware, publishCv } from "./scripts/cv-files.mjs";
import { deckMiddleware, publishDecks } from "./scripts/slide-decks.mjs";
import { DEFAULT_HUE, oklchToHex } from "./src/lib/color.js";
import { fullName, monogramOf, tr } from "./src/lib/text.js";

/* The site is built from content/profile.js. Set PROFILE to preview another
   file, e.g. PROFILE=tests/fixtures/every-type.js npm run dev */
const profilePath = resolve(process.env.PROFILE ?? "content/profile.js");
const { default: profile } = await import(pathToFileURL(profilePath).href);

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/* Writes the owner's identity into index.html at build time, so crawlers,
   link previews and visitors without JavaScript see a real page, and so
   index.html itself never holds anything personal. */
function profileHead() {
  const lang = profile.site.languages[0];
  const t = (value) => tr(value, lang, lang);
  const { identity } = profile;
  const name = fullName(identity);
  const headline = t(identity.headline);
  const summary = t(identity.summary);
  const hue = profile.site.theme?.hue ?? DEFAULT_HUE;
  const mode = profile.site.theme?.mode ?? "auto";
  const monogram = monogramOf(identity);
  const profiles = profile.links?.profiles ?? [];

  const icon =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">` +
    `<rect width="64" height="64" rx="16" fill="${oklchToHex(0.55, 0.17, hue)}"/>` +
    `<text x="32" y="33" font-family="system-ui,sans-serif" font-weight="700" ` +
    `font-size="${Array.from(monogram).length > 2 ? 22 : 28}" fill="#fff" ` +
    `text-anchor="middle" dominant-baseline="central">${escapeHtml(monogram)}</text></svg>`;

  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name,
    jobTitle: headline,
    description: summary,
    ...(profile.site.url ? { url: profile.site.url } : {}),
    ...(identity.location ? { homeLocation: { "@type": "Place", name: t(identity.location) } } : {}),
    ...(profiles.length ? { sameAs: profiles.map((entry) => entry.url) } : {}),
  };

  const fallback =
    `<main style="max-width:40rem;margin:4rem auto;padding:0 1.5rem;font-family:system-ui,sans-serif">` +
    `<h1>${escapeHtml(name)}</h1><p><strong>${escapeHtml(headline)}</strong></p>` +
    `<p>${escapeHtml(summary)}</p><ul>` +
    profiles
      .map((entry) => `<li><a href="${escapeHtml(entry.url)}">${escapeHtml(entry.label)}</a></li>`)
      .join("") +
    `</ul></main>`;

  const meta = (attrs) => ({ tag: "meta", attrs, injectTo: "head" });
  /* Set by GitHub Actions; lets deploy-pages tell a fresh deploy from a stale one. */
  const revision = process.env.GITHUB_SHA?.slice(0, 12);

  return {
    name: "profile-head",
    transformIndexHtml: {
      order: "pre",
      handler(html) {
        return {
          html: html.replace(
            '<html lang="en">',
            `<html lang="${escapeHtml(lang)}" data-mode="${mode}" style="--hue: ${Number(hue)}">`,
          ),
          tags: [
            { tag: "title", children: escapeHtml(`${name} — ${headline}`), injectTo: "head" },
            meta({ name: "description", content: summary }),
            meta({ property: "og:type", content: "profile" }),
            meta({ property: "og:title", content: `${name} — ${headline}` }),
            meta({ property: "og:description", content: summary }),
            ...(profile.site.url ? [meta({ property: "og:url", content: profile.site.url })] : []),
            ...(revision ? [meta({ name: "revision", content: revision })] : []),
            {
              tag: "link",
              attrs: { rel: "icon", type: "image/svg+xml", href: `data:image/svg+xml,${encodeURIComponent(icon)}` },
              injectTo: "head",
            },
            {
              tag: "script",
              attrs: { type: "application/ld+json" },
              children: JSON.stringify(person).replace(/</g, "\\u003c"),
              injectTo: "head",
            },
            { tag: "noscript", children: fallback, injectTo: "body" },
          ],
        };
      },
    },
  };
}

/* Slide decks live beside the profile file, in slides/, each in a folder that
   also holds whatever else the talk needed. The build copies only the decks
   the talks open and the files those decks show, to the same paths; the dev
   server serves the same list and nothing more. */
function slideDecks() {
  let outDir;
  return {
    name: "slide-decks",
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    configureServer(server) {
      server.middlewares.use(deckMiddleware(profilePath));
    },
    writeBundle() {
      const { decks, files, bytes } = publishDecks(profile, dirname(profilePath), outDir);
      if (decks > 0) this.info(`slides: ${decks} deck(s), ${files} files, ${(bytes / 1048576).toFixed(1)} MB`);
    },
  };
}

/* The CV can live beside the profile file too, in cv/, with whatever it is
   made from. The build copies only the files links.cv names, to the same
   paths; the dev server serves the same list and nothing more. */
function cvFiles() {
  let outDir;
  return {
    name: "cv-files",
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    configureServer(server) {
      server.middlewares.use(cvMiddleware(profilePath));
    },
    writeBundle() {
      const { files, bytes } = publishCv(profile, dirname(profilePath), outDir);
      if (files > 0) this.info(`cv: ${files} file(s), ${Math.ceil(bytes / 1024)} KB`);
    },
  };
}

export default defineConfig({
  plugins: [react(), profileHead(), slideDecks(), cvFiles()],
  /* Relative URLs: the same build works at https://you.github.io/repo/,
     at a custom domain, and from a local file server. */
  base: "./",
  resolve: { alias: { "#profile": profilePath } },
  test: {
    environment: "node",
    include: ["tests/**/*.test.{js,jsx}"],
  },
});
