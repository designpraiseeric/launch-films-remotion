#!/bin/bash
cd /home/claude/film
while read name a b; do
  npx remotion render build Film renders/${name}.tmp.mp4 --frames=$a-$b --codec=h264 --crf=17 --x264-preset=veryfast --pixel-format=yuv420p --color-space=bt709 --muted --concurrency=2 --gl=swangle > renders/${name}.log 2>&1 && mv renders/${name}.tmp.mp4 renders/${name}.mp4 && echo "$name done $(date +%T)"
done < /tmp/acts.txt
