#!/bin/bash
# usage: stills.sh name:frame ...
mkdir -p review
npx remotion bundle src/index.ts --out-dir=build >/dev/null 2>&1 || { echo bundle fail; npx remotion bundle src/index.ts --out-dir=build 2>&1 | tail -20; exit 1; }
for nf in "$@"; do n=${nf%%:*}; fr=${nf##*:}; npx remotion still build Film review/$n.jpg --frame=$fr --image-format=jpeg --jpeg-quality=85 2>&1 | grep -E "Error|error|miss" | head -5; done
