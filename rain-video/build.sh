#!/bin/bash
# 모두의 복지관 소개 영상 만들기. 설명은 HANDOFF.md
#   ./build.sh bake            그림 굽기 (펜과 수채, 약 2분)
#   ./build.sh still 5.5 31    정지 화면 -> st/, 모아 보기 sheet.jpg
#   ./build.sh film            소리 + 2,000장 렌더링 + 조립 + 검사 -> out.mp4 (약 6분)
#   ./build.sh                 bake 와 film 을 차례로
# 필요: node + playwright, ffmpeg, python3.13 + requirements.txt (다른 파이썬을 쓰려면 PY=경로)
set -e
cd "$(dirname "$0")"; PY=${PY:-python3}; mkdir -p baked st
[ -f notokr900.ttf ] || $PY -c "from fontTools.ttLib import TTFont as T;f=T('noto900.woff2');f.flavor=None;f.save('notokr900.ttf')"
bake(){ python3 -m http.server 8766 --bind 127.0.0.1 >/dev/null 2>&1 & local s=$!; trap "kill $s" EXIT; sleep 1
  for a in "village 2.8" "hall 1.9" "room 3" "people 1.4" "meet 1.4" "more 1.4" "rooms 1" "npc 5"; do node bake.js $a; done; kill $s; trap - EXIT; }
film(){ rm -f $(printf 'part%d.mp4 ' $(seq 0 31))      # 지난 조각은 장 수가 같아도 섞이면 안 된다
  $PY mix.py
  local N; N=$($PY -c "import re;s=open('film.py').read();print(round(24*eval(re.search(r'FPS,DUR=1920,1080,24,(\S+)',s)[1])))")
  chk(){ for k in $(seq 0 31); do w=$(python3 -c "print(round($N*($k+1)/32)-round($N*$k/32))"); n=$(ffprobe -v error -count_packets -show_entries stream=nb_read_packets -of csv=p=0 part$k.mp4 2>/dev/null || true); [ "$n" = "$w" ] || echo $k; done; }
  for r in 1 2 3; do B=$(chk); [ -z "$B" ] && break; echo "$B" | xargs -P4 -I{} $PY film.py video {} 32 >r.log 2>&1 || true; done   # 4개보다 많이 돌리면 메모리가 모자라 죽는다
  [ -z "$(chk)" ] || { echo "덜 된 조각: $(chk)"; exit 1; }
  printf 'file part%d.mp4\n' $(seq 0 31) > l.txt
  V=$(ffmpeg -hide_banner -i mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/{/,/}/p' | python3 -c "import json,sys;d=json.load(sys.stdin);print(f\"measured_I={d['input_i']}:measured_TP={d['input_tp']}:measured_LRA={d['input_lra']}:measured_thresh={d['input_thresh']}:offset={d['target_offset']}\")")
  ffmpeg -y -loglevel error -f concat -i l.txt -i mix.wav -map 0:v -map 1:a -c:v libx264 -preset medium -crf 19 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -af "loudnorm=I=-14:TP=-1.5:LRA=11:$V:linear=true,aresample=48000" -c:a aac -b:a 192k -movflags +faststart out.mp4
  ffprobe -v error -show_entries stream=codec_name,nb_frames,duration -of csv=p=0 out.mp4
  ffmpeg -hide_banner -nostats -i out.mp4 -af ebur128=peak=true -vf blackdetect=d=.04 -f null - 2>&1 | grep -E "^ +I: |Peak: |black_start"
  ffmpeg -y -loglevel error -i out.mp4 -vf "fps=1,scale=480:-1,tile=8x11" -frames:v 1 sheet.jpg; }   # 1초에 한 장
case "$1" in
  bake) bake;; film) film;;
  still) shift; $PY film.py still "$@"; $PY tools/tile.py 3 860;;
  *) bake; film;;
esac
