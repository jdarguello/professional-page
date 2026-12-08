#!/bin/zsh
# Rebuild presentation.pdf from presentation.html (?print=1 stacks every slide as one 1280×720 page).
cd "$(dirname "$0")"
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless=new --disable-gpu --hide-scrollbars --no-pdf-header-footer \
  --virtual-time-budget=20000 \
  --print-to-pdf="presentation.pdf" \
  "file://$(pwd)/presentation.html?print=1"
mdls -name kMDItemNumberOfPages presentation.pdf
