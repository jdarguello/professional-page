/* Layout self-check, loaded only when the URL carries ?qa.
   It looks for content that sticks out past the right or left edge of the
   stage (or of the window, for the surrounding chrome) and writes the result
   to <html data-qa-overflow="…">: "none", or a short list of offenders.
   The visual-qa skill reads that attribute from a headless browser, so a
   clipped layout fails loudly instead of hiding in a screenshot. */

function describe(element) {
  const name = element.tagName.toLowerCase();
  const classes = [...element.classList].slice(0, 2).map((c) => `.${c}`).join("");
  const text = (element.textContent ?? "").trim().replace(/\s+/g, " ").slice(0, 32);
  return `${name}${classes}${text ? ` "${text}"` : ""}`;
}

/** True when a box that itself fits clips or scrolls `element` on purpose
    (a card cropping its artwork, the phone menu scrolling sideways).
    `stopAt` is the first ancestor not considered: the stage passes itself, so
    its own clipping never excuses anything. */
function containedByDesign(element, stopAt, left, right) {
  for (let node = element.parentElement; node && node !== stopAt; node = node.parentElement) {
    if (getComputedStyle(node).overflowX !== "visible") {
      const box = node.getBoundingClientRect();
      if (box.left >= left - 1 && box.right <= right + 1) return true;
    }
  }
  return false;
}

function offenders(root, stopAt, left, right) {
  const found = [];
  for (const element of root.querySelectorAll("*")) {
    if (element.closest('[aria-hidden="true"], svg, .sr-only, .skip')) continue;
    const box = element.getBoundingClientRect();
    if (box.width === 0 || box.height === 0) continue;
    if (box.right <= right + 1 && box.left >= left - 1) continue;
    if (containedByDesign(element, stopAt, left, right)) continue;
    found.push(describe(element));
  }
  return found;
}

export function reportOverflow() {
  const found = [];
  const stage = document.querySelector(".stage");
  if (stage) {
    const box = stage.getBoundingClientRect();
    found.push(...offenders(stage, stage, box.left, box.left + stage.clientWidth));
  }
  for (const chrome of document.querySelectorAll(".brand, .nav, .prefs")) {
    found.push(...offenders(chrome, chrome.parentElement, 0, document.documentElement.clientWidth));
  }
  document.documentElement.dataset.qaOverflow = found.length
    ? [...new Set(found)].slice(0, 6).join(" | ")
    : "none";
}
