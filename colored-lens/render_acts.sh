#!/bin/bash
# Renders one MP4 per act with identical encoder settings, writes to a temp name, renames on success.
cd /home/claude/film
while read name a b; do
  npx remotion render build Film renders/${name}.tmp.mp4 --frames=$a-$b --codec=h264 --crf=17 --x264-preset=veryfast --pixel-format=yuv420p --muted --concurrency=2 > renders/${name}.log 2>&1 && mv renders/${name}.tmp.mp4 renders/${name}.mp4 && echo "$name done"
done < /tmp/acts.txt
