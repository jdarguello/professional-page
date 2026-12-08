#!/bin/zsh
# Rebuild presentation.pdf from presentation.html.
#
# The deck's ?print mode expands every interactive state (hover popups,
# magnifier steps on the architecture/sequence diagrams, DAG tabs, rail
# builds) into its own static 1280×720 page, so presenting the PDF walks
# the same beats one click at a time. Run this after editing any slide.
cd "$(dirname "$0")"
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless=new --disable-gpu --hide-scrollbars --no-pdf-header-footer \
  --virtual-time-budget=30000 \
  --print-to-pdf="presentation.pdf" \
  "file://$(pwd)/presentation.html?print=1"
mdls -name kMDItemNumberOfPages presentation.pdf
