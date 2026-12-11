#!/usr/bin/env node
/* Drives the built site in a real headless browser and checks that it
   behaves: the menu, arrow keys, pager and deep links, the language and
   theme switches, every download, every button on every screen, every slide
   deck in its viewer, and the phone menu.

   Nothing here names a screen or a language. Everything is read from the
   page, so the checks keep working when the content changes.

     node interact.mjs --url http://127.0.0.1:4179/ [--chrome /path/to/browser]

   capture.sh runs this against its own preview server; run it by hand only
   against a server you started yourself (npm run preview).
   Needs Node 22 or newer. Exit status: 0 passed, 1 a check failed, 2 could
   not start. */

import { spawn } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const option = (name) => {
  const at = process.argv.indexOf(`--${name}`);
  return at === -1 ? undefined : process.argv[at + 1];
};

const base = (option("url") ?? "").replace(/[?#].*$/, "");
const chromePath = option("chrome") ?? process.env.CHROME;
if (!/^https?:\/\/.+\/$/.test(base) || !chromePath) {
  console.error("Usage: node interact.mjs --url http://127.0.0.1:4179/ --chrome /path/to/browser");
  process.exit(2);
}

const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

/* ---------- browser ---------- */

const dataDir = mkdtempSync(join(tmpdir(), "profile-qa-"));
const chrome = spawn(
  chromePath,
  [
    "--headless=new", "--disable-gpu", "--hide-scrollbars", "--no-first-run",
    "--force-prefers-reduced-motion", "--remote-debugging-port=0",
    `--user-data-dir=${dataDir}`, "--window-size=1440,900", "about:blank",
  ],
  { stdio: ["ignore", "ignore", "pipe"] },
);

let closing = false;
function shutDown(status) {
  if (closing) return;
  closing = true;
  chrome.kill();
  /* The browser may still be writing its profile for a moment. */
  setTimeout(() => {
    rmSync(dataDir, { recursive: true, force: true, maxRetries: 5 });
    process.exit(status);
  }, 300);
}

const endpoint = await new Promise((found) => {
  let log = "";
  const timer = setTimeout(() => found(null), 15000);
  chrome.stderr.on("data", (chunk) => {
    log += chunk;
    const match = log.match(/DevTools listening on (ws:\/\/\S+)/);
    if (match) {
      clearTimeout(timer);
      found(match[1]);
    }
  });
  chrome.on("exit", () => found(null));
});
if (!endpoint) {
  console.error("The browser did not start.");
  shutDown(2);
  await sleep(1000);
}

const socket = new WebSocket(endpoint);
await new Promise((opened, failed) => {
  socket.addEventListener("open", opened, { once: true });
  socket.addEventListener("error", failed, { once: true });
});

let lastId = 0;
const waiting = new Map();
const problems = [];

socket.addEventListener("message", (event) => {
  const message = JSON.parse(event.data);
  if (message.id) {
    const call = waiting.get(message.id);
    waiting.delete(message.id);
    if (message.error) call?.reject(new Error(message.error.message));
    else call?.resolve(message.result);
    return;
  }
  /* Anything the page reports as an error counts against the run. */
  const { method, params } = message;
  if (method === "Runtime.exceptionThrown") {
    const details = params.exceptionDetails;
    problems.push(details.exception?.description?.split("\n")[0] ?? details.text);
  } else if (method === "Runtime.consoleAPICalled" && params.type === "error") {
    problems.push(params.args.map((arg) => arg.value ?? arg.description ?? "").join(" ").slice(0, 200));
  } else if (method === "Log.entryAdded" && params.entry.level === "error") {
    problems.push(`${params.entry.text} ${params.entry.url ?? ""}`.trim());
  }
});

let session;
const send = (method, params = {}) =>
  new Promise((resolve, reject) => {
    const id = ++lastId;
    waiting.set(id, { resolve, reject });
    socket.send(JSON.stringify({ id, method, params, ...(session ? { sessionId: session } : {}) }));
  });

const { targetId } = await send("Target.createTarget", { url: "about:blank" });
session = (await send("Target.attachToTarget", { targetId, flatten: true })).sessionId;
await Promise.all([send("Page.enable"), send("Runtime.enable"), send("Log.enable")]);

/* ---------- helpers ---------- */

async function page(expression) {
  const { result, exceptionDetails } = await send("Runtime.evaluate", {
    expression,
    returnByValue: true,
    awaitPromise: true,
  });
  if (exceptionDetails) throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text);
  return result.value;
}

async function until(expression, ms = 3000) {
  const end = Date.now() + ms;
  for (;;) {
    if (await page(expression)) return true;
    if (Date.now() > end) return false;
    await sleep(40);
  }
}

/** A real page load (not a same-page hash change). */
async function load(path = "") {
  await send("Page.navigate", { url: "about:blank" });
  await send("Page.navigate", { url: base + path });
  return until(`document.readyState === "complete" && !!document.querySelector(".app")`, 8000);
}

async function press(key, keyCode) {
  for (const type of ["keyDown", "keyUp"]) {
    await send("Input.dispatchKeyEvent", { type, key, code: key, windowsVirtualKeyCode: keyCode });
  }
}

const quote = (value) => JSON.stringify(value);
const onScreen = (id) => `document.querySelector(".app")?.dataset.screen === ${quote(id)}`;
const click = (selector) => page(`document.querySelector(${quote(selector)})?.click()`);
const fitsWidth = `(() => {
  const root = document.documentElement, stage = document.querySelector(".stage");
  return root.scrollWidth <= root.clientWidth + 1 && stage.scrollWidth <= stage.clientWidth + 1;
})()`;

let failures = 0;
function check(name, passed, detail = "") {
  if (!passed) failures += 1;
  console.log(`${passed ? "ok   " : "FAIL "} ${name}${passed || !detail ? "" : `  (${detail})`}`);
}

/* ---------- slide decks ---------- */

/* A deck's link is marked data-deck, and shows only once its item is picked.
   The viewer is the page's one open dialog, with the deck in a frame. */
const deckLinks = `[...document.querySelectorAll("main a[data-deck]")]`;
const deckLink = (href) => `${deckLinks}.find((a) => a.getAttribute("href") === ${quote(href)})`;
const viewer = `document.querySelector("dialog[open]")`;
const deckFrame = `document.querySelector("dialog[open] iframe")`;
const viewerFits = `(() => {
  const box = ${viewer}.getBoundingClientRect(), frame = ${deckFrame}.getBoundingClientRect();
  return frame.width > 0 && frame.height > 0 && box.left >= -1 && box.top >= -1
    && box.right <= innerWidth + 1 && box.bottom <= innerHeight + 1;
})()`;

async function reopen(id, away) {
  await click(`.nav a[href="#/${away}"]`);
  await until(onScreen(away));
  await click(`.nav a[href="#/${id}"]`);
  return until(onScreen(id));
}

/** Presses the buttons of screen `id` until none is left untried, calling
    `visit` when the screen opens and after every press; it stops as soon as
    `visit` answers true. A press can hide buttons not yet tried (a filter
    does), so when none is left the screen is opened afresh and looked at
    again, until a fresh screen has nothing new. */
async function walkButtons(id, away, visit) {
  const tried = [];
  let fresh = await reopen(id, away);
  if (await visit()) return;
  for (let presses = 0; presses < 600; presses += 1) {
    const pressed = await page(`(() => {
      const tried = new Set(${quote(tried)});
      const buttons = [...document.querySelectorAll("main button")];
      const texts = buttons.map((b) => b.innerText.trim().replace(/\s+/g, " "));
      /* A button is known by its text, and by its turn among those that share it. */
      const names = texts.map((text, i) => text + " #" + texts.slice(0, i).filter((other) => other === text).length);
      const at = names.findIndex((name) => !tried.has(name));
      if (at === -1) return null;
      buttons[at].click();
      return names[at];
    })()`);
    if (pressed === null) {
      if (fresh) return;
      fresh = await reopen(id, away);
    } else {
      tried.push(pressed);
      fresh = false;
      await sleep(60);
      if (!(await page(onScreen(id)))) fresh = await reopen(id, away);
    }
    if (await visit()) return;
  }
}

async function openDeck(href) {
  await page(`(() => { const link = ${deckLink(href)}; link.focus(); link.click(); })()`);
  return until(`!!${deckFrame}`);
}

const closeDeck = async () => {
  await page(`[...document.querySelectorAll("dialog[open] button")].at(-1)?.click()`);
  return until(`!${viewer}`);
};

/** Opens the deck behind the link `href` on screen `id` and tries it.
    Answers what went wrong, or "" when nothing did. */
async function tryDeck(href, id) {
  if (!(await openDeck(href))) return "the viewer did not open";
  const loaded = await until(`(() => {
    try {
      const view = ${deckFrame}.contentWindow;
      return view.document.readyState === "complete" && view.document.body.childElementCount > 0
        && view.location.pathname === new URL(${deckLink(href)}.href).pathname;
    } catch { return false; }
  })()`, 20000);
  if (!loaded) return "the deck did not load in the viewer";
  if (!(await page(viewerFits))) return "the viewer does not fit in the window";

  /* Keys reach the deck, from inside it and from the viewer's bar, and the
     page behind stays on its screen. A deck that answered a key by loading
     another page has lost the list of keys; that counts as having heard it. */
  const listen = `(() => {
    const view = ${deckFrame}.contentWindow;
    view.qaKeys = [];
    view.addEventListener("keydown", (event) => view.qaKeys.push(event.key), true);
  })()`;
  const heard = `(() => { const keys = ${deckFrame}?.contentWindow.qaKeys; return !keys || keys.includes("ArrowRight"); })()`;
  const still = `!!${viewer} && ${onScreen(id)}`;

  await page(listen);
  await press("ArrowRight", 39);
  if (!(await until(heard, 1000))) return "an arrow key pressed in the deck did not reach it";
  if (!(await page(still))) return "an arrow key pressed in the deck moved the page behind it";

  await page(`(() => { ${listen}; document.querySelector("dialog[open] button").focus(); })()`);
  await press("ArrowRight", 39);
  if (!(await until(heard, 1000))) return "an arrow key pressed on the viewer's bar was not passed to the deck";
  if (!(await page(still))) return "an arrow key pressed on the viewer's bar moved the page behind it";

  /* Escape closes it from inside the deck, and so does the last button of the
     bar; both put the focus back on the link that opened it. */
  const focusBack = `document.activeElement === ${deckLink(href)}`;
  await page(`${deckFrame}.contentWindow.focus()`);
  await press("Escape", 27);
  if (!(await until(`!${viewer}`))) return "Escape did not close the viewer";
  if (!(await until(focusBack, 1000))) return "the focus did not return to the link after Escape";

  if (!(await openDeck(href))) return "the viewer did not open a second time";
  if (!(await closeDeck())) return "the close button did not close the viewer";
  if (!(await until(focusBack, 1000))) return "the focus did not return to the link after closing";
  return "";
}

/* ---------- checks ---------- */

try {
  check("the page loads", await load());
  const ids = await page(`[...document.querySelectorAll(".nav a")].map((a) => a.getAttribute("href").slice(2))`);
  const [first, second] = ids;
  const last = ids.at(-1);
  const owner = await page(`document.querySelector(".brand-name").textContent`);
  check(`it opens on the first screen (${first})`, await page(onScreen(first)));

  /* The first language leads, whatever language this browser asks for. */
  const leading = await page(`document.querySelector(".seg button")?.lang ?? document.documentElement.lang`);
  check(
    `it opens in the first language (${leading})`,
    await page(`document.documentElement.lang === ${quote(leading)}`),
    `browser languages: ${await page(`navigator.languages.join(", ")`)}`,
  );

  /* Arrow keys step through the screens and wrap around at both ends. */
  await press("ArrowRight", 39);
  check("→ goes to the next screen", await until(onScreen(second)));
  await press("ArrowLeft", 37);
  check("← goes back", await until(onScreen(first)));
  await press("ArrowLeft", 37);
  check("← on the first screen goes round to the last", await until(onScreen(last)));
  await press("ArrowRight", 39);
  check("→ on the last screen goes round to the first", await until(onScreen(first)));

  /* The menu opens every screen and each one is a complete page. */
  for (const id of ids) {
    await click(`.nav a[href="#/${id}"]`);
    const arrived = await until(onScreen(id));
    const state = arrived
      ? await page(`(() => {
          const marked = [...document.querySelectorAll('.nav a[aria-current="page"]')];
          return {
            marked: marked.length === 1 && marked[0].getAttribute("href") === ${quote(`#/${id}`)},
            headings: document.querySelectorAll("h1").length,
            title: document.title,
            top: document.querySelector(".stage").scrollTop,
            fits: ${fitsWidth},
          };
        })()`)
      : {};
    const wrong = !arrived
      ? "did not open"
      : !state.marked
        ? "menu does not mark it as current"
        : state.headings !== 1
          ? `${state.headings} main headings, expected 1`
          : !state.title.includes(owner)
            ? `tab title "${state.title}" lacks the owner's name`
            : state.top !== 0
              ? "does not start at the top"
              : !state.fits
                ? "content is wider than the window"
                : "";
    check(`menu opens ${id}`, wrong === "", wrong);
  }

  /* The pager in the bottom bar walks the same order, and round again. */
  await click(`.nav a[href="#/${first}"]`);
  await until(onScreen(first));
  let walked = true;
  for (const id of ids.slice(1)) {
    await click(".pager-next");
    walked = walked && (await until(onScreen(id)));
  }
  check("the pager walks every screen in order", walked);
  await click(".pager-next");
  check("next on the last screen goes round to the first", await until(onScreen(first)));
  await click(".pager-previous");
  check("previous on the first screen goes round to the last", await until(onScreen(last)));

  /* The marker in the menu ends up behind the current item (it may glide there). */
  check(
    "the menu marker follows the current screen",
    await until(`(() => {
      const item = document.querySelector('.nav a[aria-current="page"]').getBoundingClientRect();
      const bar = document.querySelector(".nav-bar").getBoundingClientRect();
      const middle = bar.left + bar.width / 2;
      return bar.width > 0 && Math.abs(middle - (item.left + item.width / 2)) < 3;
    })()`),
  );

  /* Addresses can be shared: a hash opens its screen, a bad one opens the first. */
  await load(`#/${last}`);
  check(`the address #/${last} opens that screen`, await page(onScreen(last)));
  await load("#/no-such-screen");
  check("an unknown address opens the first screen", await page(onScreen(first)));

  /* Language switch: changes the text, is remembered, and ?lang= overrides it. */
  const codes = await page(`[...document.querySelectorAll(".seg button")].map((b) => b.lang)`);
  if (codes.length > 1) {
    const seen = new Set();
    for (const code of [...codes].reverse()) {
      await click(`.seg button[lang="${code}"]`);
      const switched = await until(`document.documentElement.lang === ${quote(code)}`);
      const state = await page(`({
        pressed: document.querySelector('.seg button[lang="${code}"]').getAttribute("aria-pressed"),
        stored: localStorage.getItem("profile:lang"),
        sample: document.querySelector(".skip").textContent,
      })`);
      const fresh = !seen.has(state.sample);
      seen.add(state.sample);
      check(
        `the ${code.toUpperCase()} button switches the language`,
        switched && state.pressed === "true" && state.stored === code && fresh,
        !switched ? "page language did not change" : !fresh ? "interface text did not change" : "not marked or not stored",
      );
    }
    await load();
    check("the language choice survives a reload", await page(`document.documentElement.lang === ${quote(codes[0])}`));
    await load(`?lang=${codes[1]}`);
    check("?lang= in the address overrides it", await page(`document.documentElement.lang === ${quote(codes[1])}`));
  } else {
    check("one language: no language switch is shown", codes.length === 0);
  }

  /* Theme switch: repaints, is remembered, and ?theme= overrides it. */
  await load();
  const paint = `getComputedStyle(document.body).backgroundColor`;
  const before = await page(`({ theme: document.documentElement.dataset.theme, paint: ${paint} })`);
  await click(".prefs .icon-btn");
  const flipped = await until(`document.documentElement.dataset.theme !== ${quote(before.theme)}`);
  const after = await page(`({
    theme: document.documentElement.dataset.theme,
    paint: ${paint},
    stored: localStorage.getItem("profile:theme"),
  })`);
  check(
    "the theme button switches light and dark",
    flipped && after.paint !== before.paint && after.stored === after.theme,
    !flipped ? "theme did not change" : after.paint === before.paint ? "colours did not change" : "not stored",
  );
  await load();
  check("the theme choice survives a reload", await page(`document.documentElement.dataset.theme === ${quote(after.theme)}`));
  await load(`?theme=${before.theme}`);
  check("?theme= in the address overrides it", await page(`document.documentElement.dataset.theme === ${quote(before.theme)}`));
  await page(`localStorage.clear()`);

  /* A download (the CV) is a file of this site: it has to be there, in
     whichever language offers it. One kept on another site is not fetched. */
  const downloads = new Map();
  for (const code of codes.length > 1 ? codes : [""]) {
    await load(code && `?lang=${code}`);
    for (const id of ids) {
      await click(`.nav a[href="#/${id}"]`);
      await until(onScreen(id));
      const links = await page(`[...document.querySelectorAll("main a[download]")]
        .filter((a) => a.origin === location.origin)
        .map((a) => ({ href: a.href, name: decodeURIComponent(a.getAttribute("href")) }))`);
      for (const { href, name } of links) downloads.set(href, name);
    }
  }
  for (const [href, name] of downloads) {
    const answer = await page(`fetch(${quote(href)}, { method: "HEAD" }).then(
      (response) => ({ ok: response.ok, type: response.headers.get("content-type") ?? "" }),
      () => ({ ok: false, type: "" }),
    )`);
    check(
      `the download is there: ${name}`,
      answer.ok && !answer.type.startsWith("text/html"),
      answer.ok ? "its address leads to a page, not to a file" : "no such file on the site",
    );
  }
  await page(`localStorage.clear()`);

  /* Every button on every screen does what its state says. */
  await load();
  for (const id of ids) {
    await click(`.nav a[href="#/${id}"]`);
    await until(onScreen(id));
    const count = await page(`document.querySelectorAll("main button").length`);
    const wrong = [];
    for (let i = 0; i < count; i += 1) {
      const button = `document.querySelectorAll("main button")[${i}]`;
      /* A filter can shorten the list of buttons after it; those that are
         gone were exercised by their neighbours of the same kind. */
      const was = await page(`(() => {
        const b = ${button};
        if (!b) return null;
        const state = { expanded: b.getAttribute("aria-expanded"), pressed: b.getAttribute("aria-pressed") };
        b.click();
        return state;
      })()`);
      if (was === null) break;
      await sleep(60);
      const now = await page(`(() => {
        const b = ${button};
        const panel = document.getElementById(b?.getAttribute("aria-controls") ?? "");
        return {
          label: (b?.innerText ?? "").trim().replace(/\\s+/g, " ").slice(0, 28),
          expanded: b?.getAttribute("aria-expanded") ?? null,
          pressed: b?.getAttribute("aria-pressed") ?? null,
          panelInert: panel ? panel.inert : null,
        };
      })()`);
      if (was.expanded !== null && now.expanded === was.expanded) wrong.push(`"${now.label}" did not open or close`);
      if (now.panelInert !== null && now.panelInert !== (now.expanded === "false")) {
        wrong.push(`"${now.label}" panel is ${now.panelInert ? "locked while open" : "reachable while closed"}`);
      }
      if (was.pressed === "false" && now.pressed !== "true") wrong.push(`"${now.label}" did not become selected`);
    }
    if (!(await page(fitsWidth))) wrong.push("content is wider than the window afterwards");
    check(`controls on ${id} (${count} button${count === 1 ? "" : "s"})`, wrong.length === 0, wrong.slice(0, 3).join("; "));
  }

  /* Slide decks kept beside the profile open over the page, in a viewer. */
  const decks = new Map();
  for (const id of ids) {
    const away = ids.find((other) => other !== id);
    await walkButtons(id, away, async () => {
      for (const href of await page(`${deckLinks}.map((a) => a.getAttribute("href"))`)) {
        if (decks.has(href)) continue;
        decks.set(href, id);
        const wrong = await tryDeck(href, id);
        check(`slides open on the page: ${decodeURIComponent(href)}`, wrong === "", wrong);
        if (wrong !== "") await load(`#/${id}`);
      }
      return false;
    });
  }
  if (decks.size === 0) check("no slide decks to open", true);

  /* Phone width: nothing spills sideways and the menu keeps the current item in view. */
  await send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  await load();
  const narrow = [];
  for (const id of ids) {
    await click(`.nav a[href="#/${id}"]`);
    if (!(await until(onScreen(id)))) narrow.push(`${id} did not open`);
    await sleep(80);
    const state = await page(`(() => {
      const menu = document.querySelector(".nav").getBoundingClientRect();
      const item = document.querySelector('.nav a[aria-current="page"]').getBoundingClientRect();
      return {
        inView: item.left >= menu.left - 1 && item.right <= menu.right + 1,
        fits: ${fitsWidth},
      };
    })()`);
    if (!state.inView) narrow.push(`${id} is cut off in the menu`);
    if (!state.fits) narrow.push(`${id} is wider than the phone`);
  }
  check("phone width: every screen fits and the menu follows", narrow.length === 0, narrow.slice(0, 3).join("; "));

  /* …and so does a deck's viewer, with the page behind it still fitting. */
  if (decks.size > 0) {
    const [href, id] = decks.entries().next().value;
    let wrong = "its link could not be reached";
    await walkButtons(id, ids.find((other) => other !== id), async () => {
      if (!(await page(`!!${deckLink(href)}`))) return false;
      wrong = !(await openDeck(href))
        ? "the viewer did not open"
        : !(await page(viewerFits))
          ? "the viewer is larger than the phone"
          : !(await page(fitsWidth))
            ? "the page behind the viewer is wider than the phone"
            : !(await closeDeck())
              ? "the close button did not close the viewer"
              : "";
      return true;
    });
    check("phone width: the slides viewer fits", wrong === "", wrong);
  }

  const unique = [...new Set(problems)];
  check("no errors in the browser console", unique.length === 0, unique.slice(0, 3).join(" | "));
} catch (error) {
  check("the run completed", false, error.message.split("\n")[0]);
}

console.log(failures ? `${failures} interaction check(s) failed.` : "Interaction checks passed.");
socket.close();
shutDown(failures ? 1 : 0);
