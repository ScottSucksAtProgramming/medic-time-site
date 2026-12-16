#!/bin/sh
# Renders share-card/card.html into public/share-card.png (1200x630) with headless Chrome.
set -e
cd "$(dirname "$0")"
dwebp -quiet ../public/app-screenshot.webp -o shot.png
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --disable-gpu --hide-scrollbars \
  --force-device-scale-factor=1 --window-size=1200,630 --allow-file-access-from-files \
  --screenshot="$PWD/../public/share-card.png" "file://$PWD/card.html" 2>/dev/null
rm shot.png
echo "Wrote public/share-card.png"
