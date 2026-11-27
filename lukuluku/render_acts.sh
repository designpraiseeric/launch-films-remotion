#!/bin/bash
# Render picture-only chunks, one per act (same encoder settings so they can be joined without re-encoding).
set -e
cd "$(dirname "$0")"
F=(0 $(node -e "const b=require('./src/beats.json');console.log(b.act2,b.act3,b.total)"))
O="--gl=angle --browser-executable=/usr/bin/google-chrome --codec=h264 --crf=14 --pixel-format=yuv420p --x264-preset=slow --concurrency=2 --log=error"
for i in 1 2 3; do
  a=${F[$((i-1))]}; b=$((${F[$i]}-1))
  [ -f out/acts/act$i.mp4 ] || npx remotion render LukulukuPicture out/acts/act$i.mp4 --frames=$a-$b $O
  echo "act$i done ($a-$b)"
done
