#!/usr/bin/env bash
# Build the site, serve it locally, screenshot every screen, run the layout
# self-check, then drive the page like a visitor (interact.mjs).
# Run from the repository root.
#
#   bash .claude/skills/visual-qa/scripts/capture.sh [options]
#
#   --out DIR         where to write (default .artifacts/visual-qa)
#   --port N          local port (default 4179)
#   --screens "a b"   only these screen ids (default: all, from content)
#   --langs "en es"   only these languages (default: all, from content)
#   --themes "light"  themes for the first language (default "light dark")
#   --tall            also capture a tall window, to see below the fold
#   --profile FILE    capture another profile file instead of content/profile.js
#                     (tests/fixtures/every-type.js shows every section type)
#   --no-build        reuse the existing dist/
#   --no-interact     screenshots and layout check only
#
# Screens and languages are read from content/profile.js, so this script
# never needs editing when sections are added or removed.
# Exit status: 0 clean, 1 when a screen has content sticking out of the
# layout or an interaction check fails, 2 when the run could not start.
set -euo pipefail

OUT=".artifacts/visual-qa"
PORT=4179
SCREENS=""
LANGS=""
THEMES="light dark"
TALL=0
BUILD=1
INTERACT=1
OTHER_PROFILE=0

while [[ $# -gt 0 ]]; do
  case "$1" in
    --out) OUT="$2"; shift 2 ;;
    --port) PORT="$2"; shift 2 ;;
    --screens) SCREENS="$2"; shift 2 ;;
    --langs) LANGS="$2"; shift 2 ;;
    --themes) THEMES="$2"; shift 2 ;;
    --tall) TALL=1; shift ;;
    --profile) export PROFILE="$2"; OTHER_PROFILE=1; shift 2 ;;
    --no-build) BUILD=0; shift ;;
    --no-interact) INTERACT=0; shift ;;
    -h|--help) awk 'NR > 1 && /^#/ { sub(/^# ?/, ""); print; next } NR > 1 { exit }' "$0"; exit 0 ;;
    *) echo "Unknown option: $1 (try --help)" >&2; exit 2 ;;
  esac
done

ROOT="$(pwd)"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

if [[ ! -f "$ROOT/content/profile.js" || ! -f "$ROOT/package.json" ]]; then
  echo "Run this from the repository root (content/profile.js not found here)." >&2
  exit 2
fi
if [[ ! -d "$ROOT/node_modules" ]]; then
  echo "Dependencies are missing: run npm install first." >&2
  exit 2
fi

CHROME="${CHROME:-}"
if [[ -z "$CHROME" ]]; then
  for candidate in \
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
    "/Applications/Chromium.app/Contents/MacOS/Chromium" \
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge" \
    "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser" \
    google-chrome google-chrome-stable chromium chromium-browser microsoft-edge; do
    if [[ -x "$candidate" ]]; then CHROME="$candidate"; break; fi
    if command -v "$candidate" >/dev/null 2>&1; then CHROME="$(command -v "$candidate")"; break; fi
  done
fi
if [[ -z "$CHROME" ]]; then
  echo "No Chrome, Chromium, Edge or Brave found. Set CHROME=/path/to/browser." >&2
  exit 2
fi

if command -v lsof >/dev/null 2>&1 && lsof -iTCP:"$PORT" -sTCP:LISTEN -t >/dev/null 2>&1; then
  echo "Port $PORT is in use; pass --port with a free one." >&2
  exit 2
fi

[[ -n "$SCREENS" ]] || SCREENS="$(node scripts/list-screens.mjs | tr '\n' ' ')"
[[ -n "$LANGS" ]] || LANGS="$(node scripts/list-screens.mjs --languages | tr '\n' ' ')"
read -r -a SCREEN_LIST <<<"$SCREENS"
read -r -a LANG_LIST <<<"$LANGS"
read -r -a THEME_LIST <<<"$THEMES"

if [[ "$BUILD" == 1 ]]; then
  npm run --silent build >/dev/null
fi
if [[ ! -f "$ROOT/dist/index.html" ]]; then
  echo "dist/ is missing; run without --no-build." >&2
  exit 2
fi

mkdir -p "$OUT"
cp "$HERE/phone-frame.html" "$ROOT/dist/__phone-frame.html"

node node_modules/vite/bin/vite.js preview --host 127.0.0.1 --port "$PORT" --strictPort \
  >"$OUT/server.log" 2>&1 &
SERVER_PID=$!
cleanup() {
  kill "$SERVER_PID" >/dev/null 2>&1 || true
  rm -f "$ROOT/dist/__phone-frame.html"
  # A build of some other profile must not be mistaken for the real site.
  if [[ "$OTHER_PROFILE" == 1 && "$BUILD" == 1 ]]; then rm -rf "$ROOT/dist"; fi
}
trap cleanup EXIT INT TERM

BASE="http://127.0.0.1:$PORT"
for _ in $(seq 1 50); do
  if curl -fsS "$BASE/" >/dev/null 2>&1; then break; fi
  sleep 0.2
done
if ! curl -fsS "$BASE/" >/dev/null 2>&1; then
  echo "The preview server did not start; see $OUT/server.log" >&2
  exit 2
fi

REPORT="$OUT/report.txt"
: >"$REPORT"
FAILURES=0
SHOTS=0

# shoot <file> <window WxH> <url> — screenshot plus the layout self-check.
shoot() {
  local file="$1" size="$2" url="$3" dom result
  mkdir -p "$(dirname "$file")"
  dom="$("$CHROME" --headless=new --disable-gpu --hide-scrollbars \
    --force-prefers-reduced-motion --window-size="$size" --virtual-time-budget=5000 \
    --screenshot="$file" --dump-dom "$url" 2>/dev/null || true)"
  result="$(printf '%s' "$dom" | grep -o 'data-qa-overflow="[^"]*"' | head -1 | sed 's/^[^"]*"//; s/"$//; s/&quot;/"/g; s/&amp;/\&/g' || true)"
  SHOTS=$((SHOTS + 1))
  if [[ ! -s "$file" ]]; then
    echo "FAIL  ${file#"$OUT"/}  no screenshot was written" | tee -a "$REPORT"
    FAILURES=$((FAILURES + 1))
  elif [[ "$result" == "none" ]]; then
    echo "ok    ${file#"$OUT"/}" >>"$REPORT"
  elif [[ -z "$result" ]]; then
    echo "FAIL  ${file#"$OUT"/}  the layout check did not run" | tee -a "$REPORT"
    FAILURES=$((FAILURES + 1))
  else
    echo "FAIL  ${file#"$OUT"/}  sticks out: $result" | tee -a "$REPORT"
    FAILURES=$((FAILURES + 1))
  fi
}

for lang in "${LANG_LIST[@]}"; do
  # Colour does not change with language: the first language gets every
  # theme, the others only the first theme.
  if [[ "$lang" == "${LANG_LIST[0]}" ]]; then themes=("${THEME_LIST[@]}"); else themes=("${THEME_LIST[0]}"); fi
  for theme in "${themes[@]}"; do
    query="theme=$theme&lang=$lang&qa"
    encoded="theme%3D$theme%26lang%3D$lang%26qa"
    for screen in "${SCREEN_LIST[@]}"; do
      shoot "$OUT/$lang/$theme/desktop/$screen.png" "1440,900" "$BASE/?$query#/$screen"
      shoot "$OUT/$lang/$theme/phone/$screen.png" "390,844" \
        "$BASE/__phone-frame.html?w=390&h=844&screen=$screen&q=$encoded"
      if [[ "$TALL" == 1 ]]; then
        shoot "$OUT/$lang/$theme/desktop-tall/$screen.png" "1440,2600" "$BASE/?$query#/$screen"
        shoot "$OUT/$lang/$theme/phone-tall/$screen.png" "390,3600" \
          "$BASE/__phone-frame.html?w=390&h=3600&screen=$screen&q=$encoded"
      fi
    done
  done
done

INTERACTION_FAILED=0
if [[ "$INTERACT" == 1 ]]; then
  echo >>"$REPORT"
  if ! node "$HERE/interact.mjs" --url "$BASE/" --chrome "$CHROME" >"$OUT/interactions.txt" 2>&1; then
    INTERACTION_FAILED=1
  fi
  cat "$OUT/interactions.txt" >>"$REPORT"
  grep '^FAIL' "$OUT/interactions.txt" || true
  rm -f "$OUT/interactions.txt"
fi

echo
echo "$SHOTS captures in $OUT (${LANG_LIST[*]} · ${THEME_LIST[*]} · desktop 1440x900, phone 390x844)"
STATUS=0
if [[ "$FAILURES" -gt 0 ]]; then
  echo "Layout check: $FAILURES capture(s) have content sticking out; see $REPORT"
  STATUS=1
else
  echo "Layout check: nothing sticks out."
fi
if [[ "$INTERACT" == 1 ]]; then
  if [[ "$INTERACTION_FAILED" == 1 ]]; then
    echo "Interaction check: failed; see $REPORT"
    STATUS=1
  else
    echo "Interaction check: menu, keys, pager, language, theme, downloads, buttons and slide decks all respond."
  fi
fi
[[ "$STATUS" == 0 ]] && echo "Now look at the screenshots."
exit "$STATUS"
