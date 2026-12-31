#!/bin/bash
# bash render_r3d.sh <Komposisi> <nama-output> <ep> : render, normalisasi -14 LUFS (dua tahap), cover
set -e; cd "$(dirname "$0")"; O=../output/video/$2.mp4; R=/tmp/w/raw-$2.mp4
npx remotion render src/index.ts $1 $R --concurrency=${J:-4} --crf=18 --log=error
M=$(ffmpeg -hide_banner -i $R -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
g() { echo "$M" | python3 -c "import json,sys;print(json.load(sys.stdin)['$1'])"; }
ffmpeg -v error -y -i $R -c:v copy -af "loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true" -ar 48000 -c:a aac -b:a 192k -movflags +faststart $O
ffmpeg -v error -y -ss 0.5 -i $R -frames:v 1 -q:v 2 ../output/cover-reels/cover-$3.jpg
echo "$2 selesai"
