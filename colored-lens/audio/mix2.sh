#!/bin/bash
# mix2.sh vo.wav music.wav sfx.wav out.wav — VO normalised; score ducked under VO (sidechain); SFX on top; master -14 LUFS
set -e
VO=$1; MU=$2; FX=$3; OUT=$4
ffmpeg -v error -y -i "$VO" -ar 48000 -ac 2 -af "highpass=f=70,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120,loudnorm=I=-16:TP=-2:LRA=9" /tmp/vo48.wav
ffmpeg -v error -y -i /tmp/vo48.wav -i "$MU" -i "$FX" -filter_complex \
 "[1:a]volume=-9dB[m];[2:a]volume=-11dB[x];[0:a]asplit=2[v][sc];[m][sc]sidechaincompress=threshold=0.02:ratio=5:attack=40:release=450:makeup=1[md];[v][md][x]amix=inputs=3:normalize=0:duration=longest,alimiter=limit=0.89[o]" \
 -map "[o]" -ar 48000 /tmp/mix_pre.wav
ffmpeg -v error -y -i /tmp/mix_pre.wav -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 "$OUT"
echo mixed "$OUT"
