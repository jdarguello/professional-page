import { useEffect, useRef, useState } from "react";
import Icon from "./Icon.jsx";
import { useSite } from "../lib/site.jsx";

/* The keys a deck steps with. Pressed while the focus is on the viewer's own
   bar, they are handed to the deck, so the slides answer wherever the focus is. */
const DECK_KEYS = new Set(["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "]);

function Tool({ icon, label, onClick }) {
  return (
    <button type="button" className="icon-btn" onClick={onClick} aria-label={label} title={label}>
      <Icon id={icon} size={15} />
    </button>
  );
}

/** A slide deck shown over the page: the deck's own HTML in a frame, with a
    bar to step through it, fill the screen, open it in a tab of its own, or
    close it. The deck is a page of this site, so the viewer can pass it the
    arrow keys; it keeps its own controls and shortcuts as well. */
export default function DeckViewer({ src, title, onClose }) {
  const { ui } = useSite();
  const dialogRef = useRef(null);
  const frameRef = useRef(null);
  const [canFill, setCanFill] = useState(false);

  /* Opened as a modal, so the page behind is inert and Escape closes it.
     Closing goes through the dialog (close() below, or Escape), which puts
     the focus back on the button that opened it and then calls onClose. */
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) dialog.showModal();
    frameRef.current?.focus();
    setCanFill(document.fullscreenEnabled === true);
  }, []);

  const close = () => dialogRef.current?.close();

  const deckWindow = () => {
    try {
      /* Reading the document is what fails if the frame is not ours to drive. */
      const view = frameRef.current?.contentWindow;
      return view?.document ? view : null;
    } catch {
      return null;
    }
  };

  /* Only while the viewer is open: a deck that finishes loading just after
     the viewer was closed must not take the focus back from the page. */
  const focusDeck = () => {
    if (!dialogRef.current?.open) return;
    frameRef.current?.focus();
    deckWindow()?.focus();
  };

  /** Press `key` in the deck, as a visitor with the focus there would. */
  const press = (key) => {
    const view = deckWindow();
    if (!view) return;
    const target = view.document.body ?? view.document;
    target.dispatchEvent(
      new view.KeyboardEvent("keydown", { key, code: key === " " ? "Space" : key, bubbles: true, cancelable: true }),
    );
    focusDeck();
  };

  const onLoad = () => {
    /* Escape closes the viewer from inside the deck too. */
    deckWindow()?.addEventListener("keydown", (event) => {
      if (event.key === "Escape") close();
    });
    focusDeck();
  };

  const onKeyDown = (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || !DECK_KEYS.has(event.key)) return;
    /* Space on a button presses that button. */
    if (event.key === " " && event.target.closest("button, a")) return;
    event.preventDefault();
    press(event.key);
  };

  const fill = () => {
    const request = frameRef.current?.requestFullscreen?.();
    request?.then(focusDeck).catch(() => {});
  };

  return (
    <dialog
      className="deck"
      ref={dialogRef}
      aria-label={title}
      onClose={onClose}
      onKeyDown={onKeyDown}
      /* A click on the dimmed page around the viewer lands on the dialog itself. */
      onClick={(event) => event.target === dialogRef.current && close()}
    >
      <div className="deck-box">
        <header className="deck-bar">
          <p className="deck-title">
            <Icon id="slides" size={15} />
            <span>{title}</span>
          </p>
          <div className="deck-tools">
            <Tool icon="arrow-left" label={ui.talks.deck.previous} onClick={() => press("ArrowLeft")} />
            <Tool icon="arrow-right" label={ui.talks.deck.next} onClick={() => press("ArrowRight")} />
            {canFill && <Tool icon="expand" label={ui.talks.deck.fullScreen} onClick={fill} />}
            <a
              className="icon-btn"
              href={src}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={ui.talks.deck.newTab}
              title={ui.talks.deck.newTab}
            >
              <Icon id="arrow-up-right" size={15} />
            </a>
            <Tool icon="close" label={ui.talks.deck.close} onClick={close} />
          </div>
        </header>
        <iframe className="deck-frame" ref={frameRef} src={src} title={title} allow="fullscreen" onLoad={onLoad} />
      </div>
    </dialog>
  );
}
