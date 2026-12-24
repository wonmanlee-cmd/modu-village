#!/bin/bash
# 앱을 띄워 강의 화면을 다시 찍는다 -> ../lecture/<과목>-<a첫화면 b듣기 c읽기 d말하기>.jpg
# 틀은 lecture-frame.js 안의 css 로 영상에서만 맞춘다(앱 코드는 그대로). 앱의 강의 구조가 바뀌면 그 css 를 고칠 것.
# 과목, b 로 찍을 장면 번호, c 에서 펼칠 카드 번호. (607 미술사: "607 5 1", 지금 영상에는 안 씀)
set -e
cd "$(dirname "$0")"; T=$(mktemp -d); R=$(cd ../.. && pwd)
(cd $T && npm pack --silent @fontsource-variable/noto-sans-kr@5.3.2 >/dev/null && tar xzf *.tgz)
python3 -m http.server 8765 --bind 127.0.0.1 -d "$R" >/dev/null 2>&1 & s=$!; trap "kill $s" EXIT; sleep 1
for a in "901 8 2" "802 8 0" "701 2 0"; do set -- $a
  node lecture-frame.js $1 $T $2 $3 $T/package
  for k in a b c d; do ffmpeg -y -loglevel error -i $T/$1-$k.png -vf scale=1600:900:flags=area -q:v 3 ../lecture/$1-$k.jpg; done
done
