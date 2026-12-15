#!/bin/bash
# Prints the A4 print page count of the built EN and FR resumes (expected: 1 each).
# Run `yarn build` first. Requires Google Chrome (macOS path).
set -e
ROOT="$(cd "$(dirname "$0")/../../.." && pwd)"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
OUT="$(mktemp -d)"
for f in index.html index.fr.html; do
  "$CHROME" --headless=new --disable-gpu --no-pdf-header-footer --virtual-time-budget=5000 \
    --print-to-pdf="$OUT/$f.pdf" "file://$ROOT/$f" >/dev/null 2>&1
  python3 -c "import re,sys;d=open(sys.argv[1],'rb').read();print(sys.argv[2], 'pages:', len(re.findall(rb'/Type\s*/Page[^s]',d)))" "$OUT/$f.pdf" "$f"
done
echo "PDFs in $OUT"
