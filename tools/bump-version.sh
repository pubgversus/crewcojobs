#!/usr/bin/env bash
# Stamps a new ?v= on the CSS/JS links so browsers and GitHub's cache fetch fresh copies. Run before each commit.
cd "$(dirname "$0")/.." && V=$(date +%Y%m%d%H%M)
for f in index.html hire.html work.html; do sed -i -E "s|(assets/(site\.css\|site\.js\|scenes\.js))(\?v=[0-9]+)?|\1?v=$V|g" "$f"; done; echo "stamped $V"
