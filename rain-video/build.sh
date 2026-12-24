#!/bin/sh
# 「비 오는 날」 30초 다시 만들기. 필요: node + playwright, ffmpeg, python3 (numpy scipy soundfile pillow opencv-python-headless numba fonttools brotli)
set -e
cd "$(dirname "$0")"; PY=${PY:-python3}; mkdir -p baked
[ -f notokr900.ttf ] || $PY -c "from fontTools.ttLib import TTFont as T;f=T('noto900.woff2');f.flavor=None;f.save('notokr900.ttf')"
python3 -m http.server 8766 --bind 127.0.0.1 >/dev/null 2>&1 & S=$!; trap 'kill $S' EXIT; sleep 1
node bake.js village 2.8; node bake.js hall 1.9; node bake.js room 3; node bake.js people 1.4; node bake.js rooms 1; node bake.js npc 5
[ "$1" = bake ] && exit 0
seq 0 31 | xargs -P4 -I{} $PY film.py video {} 32
$PY mix.py; printf 'file part%d.mp4\n' $(seq 0 31) > l.txt
ffmpeg -y -loglevel error -f concat -i l.txt -i mix.wav -map 0:v -map 1:a -c:v libx264 -crf 18 -pix_fmt yuv420p -af "loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000" -c:a aac -b:a 192k -movflags +faststart out.mp4
