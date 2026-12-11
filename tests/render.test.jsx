/* Every screen renders, in every language, for the sample profile and for the
   smallest valid one. Rendering happens on the server, so this also proves no
   screen needs the browser just to draw itself. */
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import profile from "../content/profile.js";
import App from "../src/App.jsx";
import { Pager } from "../src/components/bits.jsx";
import { buildScreens, SECTION_TYPES } from "../src/lib/screens.js";
import { SiteContext, makeSite } from "../src/lib/site.jsx";
import { cvUrl } from "../src/lib/cv.js";
import { asset, fullName } from "../src/lib/text.js";
import { SCREEN_COMPONENTS } from "../src/screens/index.js";
import everyType from "./fixtures/every-type.js";
import minimal from "./fixtures/minimal.js";
import withCv from "./fixtures/with-cv.js";
import withFiles from "./fixtures/with-files.js";

function renderScreen(source, lang, id) {
  const screens = buildScreens(source);
  const screen = screens.find((entry) => entry.id === id);
  const Screen = SCREEN_COMPONENTS[screen.type];
  return renderToStaticMarkup(
    <SiteContext.Provider value={makeSite({ profile: source, lang, screens, current: id })}>
      <Screen section={screen.section} />
      <Pager />
    </SiteContext.Provider>,
  );
}

const BROKEN = /undefined|\[object Object\]|NaN|Invalid Date/;

/* The owner's real content, plus two fixtures that do not change when the
   owner edits their profile: nothing optional, and everything optional. */
describe.each([
  ["content/profile.js", profile],
  ["minimal fixture", minimal],
  ["every-type fixture", everyType],
  ["every-type fixture with files", withFiles],
])("%s", (_label, source) => {
  const cases = source.site.languages.flatMap((lang) =>
    buildScreens(source).map((screen) => [lang, screen.id]),
  );

  it.each(cases)("%s · %s renders cleanly", (lang, id) => {
    const html = renderScreen(source, lang, id);
    expect(html.length).toBeGreaterThan(80);
    expect(html).not.toMatch(BROKEN);
  });

  it("renders the whole shell with one navigation entry per screen", () => {
    const html = renderToStaticMarkup(<App profile={source} />);
    expect(html).not.toMatch(BROKEN);
    expect(html).toContain(fullName(source.identity));
    for (const screen of buildScreens(source)) expect(html).toContain(`href="#/${screen.id}"`);
  });
});

describe("languages and links", () => {
  it("shows a different page in each language", () => {
    expect(renderScreen(everyType, "en", "profile")).not.toBe(renderScreen(everyType, "es", "profile"));
    expect(renderScreen(everyType, "es", "work")).toContain("Rol actual");
  });

  it("offers the CV of the active language", () => {
    expect(renderScreen(withFiles, "es", "contact")).toContain("cv-es.pdf");
    expect(renderScreen(withFiles, "en", "contact")).not.toContain("cv-es.pdf");
  });

  it("makes the CV the one main button on the profile", () => {
    const html = renderScreen(withFiles, "es", "profile");
    const buttons = html.match(/<a class="btn primary"[^>]*>.*?<\/a>/g) ?? [];
    expect(buttons).toHaveLength(1);
    expect(buttons[0]).toContain('href="https://example.com/cv-es.pdf"');
    // Saved under the owner's name, and the file type is spelled out.
    expect(buttons[0]).toContain(`download="${fullName(withFiles.identity)} - CV.pdf"`);
    expect(buttons[0]).toContain(">PDF<");
  });

  it("keeps the way to Contact beside the CV, as a plain button after it", () => {
    for (const lang of withFiles.site.languages) {
      const html = renderScreen(withFiles, lang, "profile");
      const actions = html.match(/<div class="actions">(.*?)<\/div>/)?.[1] ?? "";
      expect(actions.match(/<a class="[^"]*"[^>]*>/g)?.map((tag) => tag.replace(/ download="[^"]*"/, ""))).toEqual([
        `<a class="btn primary" href="https://example.com/cv-${lang}.pdf">`,
        '<a class="btn" href="#/contact">',
      ]);
    }
  });

  it("leads to Contact from the profile when there is no CV", () => {
    const html = renderScreen(everyType, "en", "profile");
    expect(html.match(/<a class="btn primary"[^>]*>/g)).toEqual(['<a class="btn primary" href="#/contact">']);
    // It is the only button there.
    expect(html.match(/<div class="actions">(.*?)<\/div>/)?.[1].match(/<a /g)).toHaveLength(1);
    expect(html).not.toContain("download=");
  });

  it("downloads a CV kept beside the profile from its own path, on both screens", () => {
    for (const [lang, file] of Object.entries(withCv.links.cv)) {
      const href = `href="${cvUrl(file)}"`;
      expect(href).not.toContain(" de "); // spaces in a file name are encoded
      const profile = renderScreen(withCv, lang, "profile");
      expect(profile.match(/<a class="btn primary"[^>]*>/g)).toEqual([
        `<a class="btn primary" ${href} download="${fullName(withCv.identity)} - CV.pdf">`,
      ]);
      const contact = renderScreen(withCv, lang, "contact");
      expect(contact).toContain(`<a class="btn" ${href} download="${fullName(withCv.identity)} - CV.pdf">`);
      expect(contact).toContain(">PDF<");
    }
  });

  it("shows a deck on the page, and opens slides kept elsewhere in a new tab", () => {
    const html = renderScreen(everyType, "en", "talks");
    const deck = html.match(/<a [^>]*data-deck[^>]*>/)?.[0] ?? "";
    // A deck is a file of this site: addressed like its pictures, and no new tab.
    expect(deck).toContain(`href="${asset("slides/sample-deck/index.html")}"`);
    expect(deck).not.toContain("target=");
    // The viewer is drawn only once a visitor opens it.
    expect(html).not.toContain("<dialog");
    expect(html).not.toContain("<iframe");
    // The talk's other links still lead outside.
    expect(html).toContain('href="https://example.com/conf/talk" target="_blank"');
  });

  it("opens outside links safely", () => {
    for (const screen of buildScreens(withFiles)) {
      const html = renderScreen(withFiles, "en", screen.id);
      for (const [tag] of html.matchAll(/<a [^>]*href="https?:[^>]*>/g)) {
        if (tag.includes("download")) continue;
        expect(tag).toContain('target="_blank"');
        expect(tag).toContain('rel="noopener noreferrer"');
      }
    }
  });
});

describe("section types", () => {
  it.each(SECTION_TYPES)("%s has a component", (type) => {
    expect(SCREEN_COMPONENTS[type]).toBeTypeOf("function");
  });

  it("the every-type fixture really covers every type", () => {
    const used = new Set(everyType.sections.map((section) => section.type));
    expect([...used].sort()).toEqual([...SECTION_TYPES].sort());
  });
});
