#!/bin/zsh
# Renders build/page.html at 1024x1024 with headless Chrome and measures the
# layout, so a clipped block is caught before the image is looked at.
set -e
cd "$(dirname "$0")"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
PROFILE=$(mktemp -d)
node page.mjs

"$CHROME" --headless=new --disable-gpu --hide-scrollbars \
  --user-data-dir="$PROFILE" --window-size=1024,1024 \
  --screenshot="$PWD/page.png" "file://$PWD/page.html" >/dev/null 2>&1

"$CHROME" --headless=new --disable-gpu --user-data-dir="$PROFILE" --window-size=1024,1024 \
  --dump-dom "file://$PWD/page.html" 2>/dev/null | grep -o 'M page=[0-9]*' || true
rm -rf "$PROFILE"
sips -g pixelWidth -g pixelHeight page.png 2>/dev/null | tail -2
ls -l page.png | awk '{print "bytes", $5}'
