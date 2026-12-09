#!/usr/bin/env python3
"""Merge Juan David's slides 3–15 into Oscar's deck after Oscar's slide 11.

  Oscar's presentation.html slides 1–11  (kept byte for byte)
+ Juan David's presentation.html slides 3–15  (→ 12–24, with the JUAN DAVID · TECHNICAL badge)
→ innersource-summit-2026/presentation-final.html  (+ the assets it references)

The player is Juan David's current shell (a superset of the snapshot Oscar built on) with the same
additions Oscar's tools/build.py makes: opening CSS, illustration symbols, hidden-slide navigation,
the presenter map and the opening motion script.

Usage (from anywhere): python3 deck/tools/merge-final.py [--out path] [--no-assets]
Re-run it after changing either presentation.html; it never writes to the two source files.
Slides listed in HIDDEN stay in the file with data-hidden="true": skipped by navigation and print, numbering preserved.
They are also marked data-detour: pressing H during the talk puts them in the run (H again takes them out).
"""
import re
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]            # InnerSource Summit 2026/
REPO = ROOT / 'innersource-summit-2026'
args = sys.argv[1:]
OUT = Path(args[args.index('--out') + 1]).resolve() if '--out' in args else REPO / 'presentation-final.html'
COPY_ASSETS = '--no-assets' not in args

mine = (ROOT / 'presentation.html').read_text()
oscar = (REPO / 'presentation.html').read_text()

OPENING = 11            # Oscar's slides 1–11 (9 is hidden from navigation, numbering preserved)
FIRST, LAST = 3, 15     # Juan David's on-screen slides to bring over
SECTION = re.compile(r'<section class="slide\b[^>]*>')
BANNER = re.compile(r'<!-- ══════════════ (\d{2}[a-z]?\d?) · (.*?) ══════════════ -->')


def banner_pos(text, n):
    """Start of the n-th slide (1-based): its banner comment when it has one, else its <section>."""
    starts = [m.start() for m in SECTION.finditer(text)]
    s = starts[n - 1]
    prev = text.rfind('<!-- ══════════════', 0, s)
    if prev >= 0 and not text[prev:s].count('</section>') and text[text.index('-->', prev) + 3:s].strip() == '':
        return prev
    return s


def once(text, a, b):
    assert text.count(a) == 1, f'anchor not unique ({text.count(a)}×): {a[:70]!r}'
    return text.replace(a, b)


# ───────────────────────── 1 · head: current shell + Oscar's opening style and illustration symbols
assert len(SECTION.findall(oscar)) == 30 and len(SECTION.findall(mine)) == 30
head = mine[:banner_pos(mine, 1)]
style = '<style id="opening-visual-style">' + (REPO / 'deck/opening.css').read_text() + '</style>'
symbols = (REPO / 'deck/illustrations.svg').read_text() + '\n'
assert style in oscar and symbols in oscar, "Oscar's presentation.html is not the build of his sources"
# Oscar's CSS paints Juan David's label yellow, but his dark-canvas badge rule outranks it (0,4,0 vs 0,3,0) while the dot rule
# still applies, so on dark slides the pill went teal with an invisible dot. One rule keeps the label the same on every slide.
merge_style = ('<style id="final-merge-style">/* presentation-final: the JUAN DAVID · TECHNICAL label stays yellow on dark slides too */\n'
               '.slide.content.dark .speaker-badge[data-speaker="JUAN DAVID"]{background:var(--yellow);border-color:var(--yellow);color:var(--teal-900)}\n'
               '/* presentation-final: just after H the presenter counter shows for a moment, to confirm the key */\n'
               'body.detour-flash #counter{opacity:1}\n'
               '</style>')
head = once(head, '</head>', style + merge_style + '</head>')
a = '         1–9 pin the n-th hover preview of the slide (a click on the preview cell pins it too)\n'
head = once(head, a, a + '         H (presentation-final) the optional slides (hidden, data-detour) in or out of the run; the counter and the notes header show the state\n')
head = once(head, '<div id="deck">', symbols + '<div id="deck">')

# ───────────────────────── 2 · Oscar's slides 1–11, untouched
o_slides = oscar[banner_pos(oscar, 1):banner_pos(oscar, OPENING + 1)]
assert len(SECTION.findall(o_slides)) == OPENING and o_slides.rstrip().endswith('</section>')

# ───────────────────────── 3 · Juan David's slides 3–15 → 12–24
m_slides = mine[banner_pos(mine, FIRST):banner_pos(mine, LAST + 1)]
count = LAST - FIRST + 1
assert len(SECTION.findall(m_slides)) == count and m_slides.rstrip().endswith('</section>')
OFFSET = OPENING + 1 - FIRST                                   # 3 → 12
TOTAL = OPENING + count                                        # 24

BADGE = ('<div class="speaker-badge" data-speaker="JUAN DAVID"><span class="speaker-dot"></span>'
         '<span>JUAN DAVID</span><span class="speaker-scope">TECHNICAL</span></div>')   # as tools/build.py writes it

# split into "banner + section" chunks
cuts = [m.start() for m in BANNER.finditer(m_slides)] + [len(m_slides)]
assert len(cuts) == count + 1 and cuts[0] == 0
chunks = [m_slides[a:b] for a, b in zip(cuts, cuts[1:])]

# explicit "slide N" cross-references whose target is in the merged deck (per section, exact counts)
RENUMBER = {
    'p04': [('ones from slide 03 (', f'ones from slide {3 + OFFSET} (', 1)],
    'p07': [("are slide 04's levels", f"are slide {4 + OFFSET}'s levels", 1)],
    'p08f': [("slide 14", f"slide {14 + OFFSET}", 6), ("Slide 14's", f"Slide {14 + OFFSET}'s", 1)],
    # on screen: the target (the Kustomize-overlay slide) is not part of the merged deck, so the pointer goes
    'p05': [("will reference later (slide 12).</li>", "will reference later.</li>", 1)],
}
# slides that stay in the file but are hidden from navigation and print, the way Oscar's tools/build.py hides his slide 9
# (data-hidden="true"; the numbering is preserved, so the slides after a hidden one keep their numbers).
# final number → the class it must be, so a change of order in the source fails here instead of hiding another slide
HIDDEN = {22: 'p08d'}
mapping, out_chunks, seen = [], [], set()
for k, chunk in enumerate(chunks):
    final = FIRST + k + OFFSET
    b = BANNER.match(chunk)
    src_id, title = b.group(1), b.group(2)
    sec = SECTION.search(chunk)
    cls = re.search(r'\bp\d{2}[a-z]?\d?\b', sec.group(0)).group(0)
    assert cls == 'p' + src_id, (cls, src_id)
    assert chunk.count('<section') == 1 and 'speaker-badge' not in chunk
    for a, bb, n in RENUMBER.get(cls, []):
        assert chunk.count(a) == n, f'{cls}: expected {n}× {a!r}, found {chunk.count(a)}'
        chunk = chunk.replace(a, bb)
        seen.add(cls)
    hidden = final in HIDDEN
    tag = sec.group(0)
    if hidden:
        assert HIDDEN[final] == cls, f'slide {final} is {cls}, not {HIDDEN[final]}: the source order changed'
        assert 'data-hidden' not in tag
        tag = tag[:-1] + ' data-hidden="true" data-detour="true">'     # data-detour: the H key can put it back in the run, live
    chunk = chunk.replace(b.group(0), f'<!-- ══════════════ {final:02d} · {title} · Juan David (source {src_id})'
                          f'{" · HIDDEN" if hidden else ""} ══════════════ -->', 1)
    chunk = chunk.replace(sec.group(0), tag + BADGE, 1)
    mapping.append((final, FIRST + k, cls, title + (' · HIDDEN' if hidden else '')))
    out_chunks.append(chunk)
assert seen == set(RENUMBER), seen ^ set(RENUMBER)
assert set(HIDDEN) <= {f for f, *_ in mapping}, f'HIDDEN names a slide outside {FIRST + OFFSET}–{LAST + OFFSET}'
legend = ('<!-- ══════════════ JUAN DAVID · TECHNICAL · slides %d–%d ══════════════\n'
          '     From Juan David\'s presentation.html, slides %d–%d. The pNN class of each slide keeps its source id.\n%s\n-->\n'
          % (FIRST + OFFSET, LAST + OFFSET, FIRST, LAST,
             '\n'.join(f'     {f:02d} ← {s:02d} · {c:<6} {t}' for f, s, c, t in mapping)))
m_out = legend + ''.join(out_chunks).rstrip('\n') + '\n'

# ───────────────────────── 4 · tail: current player + Oscar's hidden-slide navigation, presenter map, motion
tail = mine[mine.rindex('</section>') + len('</section>'):]
hidden_navigation = """  function skipHidden(n, direction = 1) {
    n = clamp(n, 0, slides.length - 1);
    const shown = slides.map((s, k) => s.hasAttribute('data-hidden') ? -1 : k).filter(k => k >= 0);
    return direction < 0 ? (shown.filter(k => k <= n).at(-1) ?? shown[0]) : (shown.find(k => k >= n) ?? shown.at(-1));
  }
"""
assert hidden_navigation in oscar
a = '  /* ---------- state → DOM ---------- */'
# the detour key: the slides in HIDDEN (data-detour) can be put back in the run live with H; Oscar's hidden slide 9 has no data-detour
detour_js = """  /* ---------- detour (presentation-final): H puts the optional slides (data-detour) in or out of the run ----------
     They start hidden (data-hidden, like any hidden slide: skipped by navigation and print, numbering preserved). H un-hides them for
     this session without moving, so the next → reaches them in order. H again hides them; standing on one, it goes on to the next slide. */
  const detours = slides.filter(s => s.hasAttribute('data-detour'));
  const detourOpen = () => detours.some(s => !s.hasAttribute('data-hidden'));
  const detourNote = () => {   // presenter-only text (counter, notes header): shown while open, on the slide before a detour, and just after H
    if (!detours.length) return '';
    const open = detourOpen(), near = detours.some(s => slides.indexOf(s) === i + 1);
    if (!open && !near && !document.body.classList.contains('detour-flash')) return '';
    return ' · H: slide ' + detours.map(s => slides.indexOf(s) + 1).join(', ') + (open ? ' on' : ' off');
  };
  const counterText = () => (i + 1) + ' / ' + slides.length + (motion.reduced ? ' · motion off' : '') + detourNote();
  let detourTimer;
  function detour() {
    if (!detours.length || document.body.classList.contains('print-mode')) return;
    const open = !detourOpen();
    detours.forEach(s => open ? s.removeAttribute('data-hidden') : s.setAttribute('data-hidden', 'true'));
    document.body.classList.add('detour-flash');   // the counter shows for a moment: the presenter sees the key registered
    clearTimeout(detourTimer);
    detourTimer = setTimeout(() => { document.body.classList.remove('detour-flash'); counter.textContent = counterText(); paintHead(); }, 2400);
    if (slides[i].hasAttribute('data-hidden')) render(i, 0, { fade: true, enter: true });   // hidden while standing on it: on to the next slide
    else { counter.textContent = counterText(); paintHead(); }
  }
"""
tail = once(tail, a, hidden_navigation + detour_js + a)
tail = once(tail, "counter.textContent = (i + 1) + ' / ' + slides.length + (motion.reduced ? ' · motion off' : '');", 'counter.textContent = counterText();')
tail = once(tail, 'talk ${timer.text()}</span>`;', 'talk ${timer.text()}${detourNote()}</span>`;')
tail = once(tail, "else if (kl === 'f') fullscreen();", "else if (kl === 'f') fullscreen();\n    else if (kl === 'h') detour();")
a = '    motion.cancel();\n    const from = slides[i];'
tail = once(tail, a, '    n = skipHidden(n, n < i ? -1 : 1);\n' + a)
tail = once(tail, 'let i = clamp((parseInt(location.hash.slice(1), 10) || 1) - 1, 0, slides.length - 1);',
            'let i = skipHidden(clamp((parseInt(location.hash.slice(1), 10) || 1) - 1, 0, slides.length - 1));')
tail = once(tail, "slides.forEach(s => { s.classList.add('active'); applyState(s, maxOf(s)); });",
            "slides.filter(s => !s.hasAttribute('data-hidden')).forEach(s => { s.classList.add('active'); applyState(s, maxOf(s)); });")
tail = once(tail, 'const n = clamp((a || 1) - 1, 0, slides.length - 1), s = b || 0;',
            'const n = skipHidden(clamp((a || 1) - 1, 0, slides.length - 1)), s = b || 0;')
tail = once(tail, 'if (n !== i || s !== step) render(n, s,', 'if (n !== i || s !== step || n !== (a || 1) - 1) render(n, s,')
motion_js = (REPO / 'deck/opening-motion.js').read_text()
assert motion_js in oscar
addon = (f'<nav class="speaker-map" aria-label="Presenter sections"><a href="#2"><b>Oscar</b> · 1–{OPENING}</a>'
         f'<a href="#{OPENING + 1}"><b>Juan David</b> · {OPENING + 1}–{TOTAL}</a></nav>'
         '<script id="opening-visual-motion">' + motion_js + '</script>')
tail = once(tail, '</body>', addon + '\n</body>')

result = head + o_slides + m_out + tail
assert len(SECTION.findall(result)) == TOTAL
assert result.count('class="speaker-badge"') == TOTAL
OUT.write_text(result)
print(f'wrote {OUT} · {TOTAL} slides · {len(result.encode())} bytes')
for f, s, c, t in mapping:
    print(f'  {f:02d} ← {s:02d} {c:<6} {t}')

# ───────────────────────── 5 · assets the merged deck references
# only what the page loads: quoted attribute / script values and CSS url(); file names merely mentioned in notes or comments don't count
refs = sorted(set(re.findall(r'''["'](assets/[^"'\s]+)["']''', result)) | set(re.findall(r'''url\(\s*["']?(assets/[^"')\s]+)''', result)))
missing = []
for r in refs:
    src, dst = ROOT / r, REPO / r
    if dst.exists():
        state = 'present'
    elif src.exists():
        state = 'copied' if COPY_ASSETS else 'to copy'
        if COPY_ASSETS:
            dst.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(src, dst)
    else:
        state = 'MISSING'
        missing.append(r)
    print(f'  asset {state:8} {r}')
print(f'{len(refs)} asset references' + (f' · MISSING: {missing}' if missing else ' · all resolved'))
sys.exit(1 if missing else 0)
