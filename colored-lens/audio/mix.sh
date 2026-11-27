#!/bin/bash
# mix.sh vo.wav music.wav out.wav  — VO normalised, score ducked under the voice (sidechain), final loudness -14 LUFS
set -e
VO=$1; MU=$2; OUT=$3
ffmpeg -v error -y -i "$VO" -ar 48000 -ac 2 -af "highpass=f=70,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120,loudnorm=I=-16:TP=-2:LRA=9" /tmp/vo48.wav
ffmpeg -v error -y -i /tmp/vo48.wav -i "$MU" -filter_complex \
 "[1:a]volume=-10dB[m];[0:a]asplit=2[v][sc];[m][sc]sidechaincompress=threshold=0.02:ratio=6:attack=40:release=500:makeup=1[md];[v][md]amix=inputs=2:normalize=0:duration=longest,alimiter=limit=0.89[o]" \
 -map "[o]" -ar 48000 /tmp/mix_pre.wav
ffmpeg -v error -y -i /tmp/mix_pre.wav -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 "$OUT"
echo mixed "$OUT"
