#!/bin/bash
# 찍은 영상(1600폭)을 사이트용으로 줄임: media.sh <원본.mp4> <이름> [첫 장을 뜰 초]
# → media/<이름>.mp4(1280폭, crf 27, 소리 없음, faststart)와 media/<이름>.jpg(첫 장)
set -e; cd "$(dirname "$0")"
ffmpeg -y -loglevel error -i "$1" -vf "scale=1280:-2,format=yuv420p" -c:v libx264 -crf 27 -preset slow -movflags +faststart -an "media/$2.mp4"
ffmpeg -y -loglevel error -ss "${3:-0.5}" -i "$1" -frames:v 1 -vf "scale=1280:-2" -q:v 6 "media/$2.jpg"
ls -la "media/$2.mp4" "media/$2.jpg" | awk '{print $5, $NF}'
