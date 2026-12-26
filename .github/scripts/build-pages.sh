#!/usr/bin/env bash
set -euo pipefail
# Build revision 3: gzip the large JSON payload to stay below Cloudflare Pages per-file limit.

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
WORK="$(mktemp -d)"
OUT="$ROOT/dist"
trap 'rm -rf "$WORK"' EXIT

ARCHIVE="$ROOT/AutoLogic_PWA_MVP_0.4.0_OBDeX_9533_DTC.zip"
test -s "$ARCHIVE"
test -s "$ROOT/releases/0.4.1/index.html"
test -s "$ROOT/releases/0.4.1/app.js"
test -s "$ROOT/website/index.html"

mkdir -p "$WORK/extract"
unzip -q "$ARCHIVE" -d "$WORK/extract"
APP_INDEX="$(find "$WORK/extract" -name index.html -type f -print -quit)"
test -n "$APP_INDEX"
APP_SOURCE="$(dirname "$APP_INDEX")"

rm -rf "$OUT"
mkdir -p "$OUT/app"
cp -a "$APP_SOURCE/." "$OUT/app/"
cp "$ROOT/releases/0.4.1/index.html" "$OUT/app/index.html"
cp "$ROOT/releases/0.4.1/app.js" "$OUT/app/app.js"

DATA="$OUT/app/data/generic.min.json"
test -s "$DATA"
python3 - "$DATA" <<'PY'
import json,sys
with open(sys.argv[1],encoding="utf-8") as f:
    data=json.load(f)
count=len(data) if isinstance(data,(list,dict)) else 0
print(f"Diagnostic records: {count}")
if count != 9533:
    raise SystemExit(f"Expected 9533 diagnostic records, found {count}")
PY

# Cloudflare Pages rejects individual assets larger than 25 MiB. Preserve the
# original URL and JSON payload, but store the file gzip-compressed. Browsers
# transparently decompress it because Pages serves the explicit encoding header.
gzip -9 -f "$DATA"
mv "$DATA.gz" "$DATA"
COMPRESSED_BYTES="$(wc -c < "$DATA")"
echo "Gzip-compressed DTC dataset: $COMPRESSED_BYTES bytes"
if [ "$COMPRESSED_BYTES" -ge $((24 * 1024 * 1024)) ]; then
  echo "ERROR: compressed DTC dataset is still too large for Cloudflare Pages."
  exit 1
fi
cat > "$OUT/_headers" <<'HEADERS'
/app/data/generic.min.json
  Content-Type: application/json; charset=utf-8
  Content-Encoding: gzip
  Cache-Control: public, max-age=3600
HEADERS

# Publish the complete TraceMethod website at the root without overwriting /app.
cp -a "$ROOT/website/." "$OUT/"
test -s "$OUT/index.html"
test -s "$OUT/code-reader/index.html"
test -s "$OUT/app/index.html"
test -s "$OUT/app/app.js"
test -s "$OUT/app/sw.js"
test -s "$OUT/app/data/generic.min.json"
test -s "$OUT/assets/E175ECAE-7041-4A0F-B69A-F7EFB58748DD.png"

# Ensure the mobile Code Reader submits directly to the real diagnostic application.
grep -q 'window.location.assign("/app/?code="+encodeURIComponent(code))' "$OUT/code-reader/index.html"
grep -q 'requestedCode' "$OUT/app/app.js"
echo "Cloudflare Pages output ready: TraceMethod homepage + /app/ + Code Reader + 9,533 records (gzip encoded dataset)."
