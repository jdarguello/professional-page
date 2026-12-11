#!/usr/bin/env bash
# Rebuilds cv-english.pdf and cv-spanish.pdf from their HTML sources with
# headless Chrome. Works from any directory and needs no network:
#
#   content/cv/build.sh
#
# Set CHROME=/path/to/chrome to use another Chrome or Chromium binary.

set -euo pipefail

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
PAGES=2 # a US résumé: exactly two Letter pages per language

fail() {
  echo "build.sh: $*" >&2
  exit 1
}

[ -x "$CHROME" ] || fail "Chrome not found at \"$CHROME\". Install Google Chrome, or set CHROME to the binary to use."

# A file:// URL for an absolute path. Every byte a URL cannot carry as it is
# (spaces, accents, #, ?, %) is percent-encoded, so the folder can be anywhere.
file_url() {
  local path="$1" out="" i ch code
  local LC_ALL=C
  for ((i = 0; i < ${#path}; i++)); do
    ch="${path:i:1}"
    case "$ch" in
      [a-zA-Z0-9/._~-]) out+="$ch" ;;
      *)
        printf -v code '%d' "'$ch"
        printf -v ch '%%%02X' "$((code & 255))"
        out+="$ch"
        ;;
    esac
  done
  printf 'file://%s' "$out"
}

# A throwaway browser profile, so the build neither reads nor changes the real one
# and still runs while Chrome is open.
PROFILE="$(mktemp -d "${TMPDIR:-/tmp}/cv-build.XXXXXX")"
trap 'rm -rf "$PROFILE"' EXIT

for name in cv-english cv-spanish; do
  src="$DIR/$name.html"
  out="$DIR/$name.pdf"
  [ -f "$src" ] || fail "missing source: $src"

  rm -f "$out"
  # --no-pdf-header-footer: without it Chrome prints the date and the local file
  # path, which contains the account name, on every page.
  "$CHROME" \
    --headless \
    --disable-gpu \
    --no-first-run \
    --no-default-browser-check \
    --disable-extensions \
    --disable-background-networking \
    --disable-component-update \
    --disable-sync \
    --user-data-dir="$PROFILE" \
    --no-pdf-header-footer \
    --print-to-pdf="$out" \
    "$(file_url "$src")" >/dev/null 2>"$PROFILE/chrome.log" ||
    { cat "$PROFILE/chrome.log" >&2; fail "Chrome could not print $src"; }

  [ -s "$out" ] || { cat "$PROFILE/chrome.log" >&2; fail "Chrome wrote no PDF for $src"; }

  if command -v pdfinfo >/dev/null 2>&1; then
    pages="$(pdfinfo "$out" | awk '/^Pages:/ {print $2}')"
    [ "$pages" = "$PAGES" ] ||
      fail "$name.pdf has $pages pages; it must have exactly $PAGES. Shorten or lengthen $name.html and build again."
    echo "$name.pdf: $pages pages"
  else
    echo "$name.pdf: written (pdfinfo not found, page count not checked)"
  fi
done
