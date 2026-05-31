#!/bin/zsh

set -euo pipefail

ROOT="/Users/Taitspace/Documents/Fisherman"
OUT_DIR="$ROOT/exports"
TMP_DIR="$OUT_DIR/seaweed-gif-build"
TRANSPARENT_DIR="$TMP_DIR/transparent"
WATER_DIR="$TMP_DIR/water"
TRANSPARENT_GIF="$OUT_DIR/seaweed-loop-transparent.gif"
WATER_GIF="$OUT_DIR/seaweed-loop-water.gif"

FRAME_W=402
FRAME_H=265
TOTAL_FRAMES=24
DELAY=6

mkdir -p "$TRANSPARENT_DIR" "$WATER_DIR"
find "$TRANSPARENT_DIR" -type f -name '*.png' -delete
find "$WATER_DIR" -type f -name '*.png' -delete

interpolate_pose() {
  local progress="$1"
  awk -v p="$progress" '
    function lerp(a, b, t) { return a + (b - a) * t }
    BEGIN {
      split("0,0,0;0.25,-2.2,-2;0.5,1.6,1;0.75,3,2;1,0,0", poses, ";")
      for (i = 1; i <= 4; i++) {
        split(poses[i], a, ",")
        split(poses[i + 1], b, ",")
        if (p >= a[1] && p <= b[1]) {
          span = b[1] - a[1]
          t = span == 0 ? 0 : (p - a[1]) / span
          angle = lerp(a[2], b[2], t)
          shift = lerp(a[3], b[3], t)
          printf("%.4f %.4f\n", angle, shift)
          exit
        }
      }
      print "0.0000 0.0000"
    }
  '
}

render_weed() {
  local src="$1"
  local width="$2"
  local left="$3"
  local bottom="$4"
  local angle="$5"
  local shift="$6"
  local target="$7"

  local pad_h=320

  magick "$src" \
    -filter point \
    -resize "${width}x" \
    -background none \
    -gravity south \
    -extent "${width}x${pad_h}" \
    -distort SRT "$(printf "%.2f,%.2f 1,1 %.4f %.4f,0" "$(awk -v w="$width" 'BEGIN{print w/2}')" "$pad_h" "$angle" "$shift")" \
    -background none \
    -gravity southwest \
    -extent "${FRAME_W}x${FRAME_H}" \
    -repage "+${left}+0" \
    "$target"
}

compose_frame() {
  local mode="$1"
  local frame_file="$2"

  local canvas=()
  if [[ "$mode" == "water" ]]; then
    canvas=(
      -size "${FRAME_W}x${FRAME_H}"
      xc:'#a8ecff'
    )
  else
    canvas=(-size "${FRAME_W}x${FRAME_H}" xc:none)
  fi

  magick \
    "${canvas[@]}" \
    "$TMP_DIR/weed-left-a.png" -composite \
    "$TMP_DIR/weed-left-b.png" -composite \
    "$TMP_DIR/weed-center.png" -composite \
    "$TMP_DIR/weed-right-a.png" -composite \
    "$TMP_DIR/weed-right-b.png" -composite \
    "$ROOT/public-home-decor/reef-left.png" -filter point -resize 56x -background none -gravity southwest -extent "${FRAME_W}x${FRAME_H}" -repage "+98+0" -composite \
    "$ROOT/public-home-decor/reef-right.png" -filter point -resize 60x -background none -gravity southeast -extent "${FRAME_W}x${FRAME_H}" -repage "+0+2" -composite \
    -background none \
    -flatten \
    +repage \
    "$frame_file"
}

for frame in $(seq 0 $((TOTAL_FRAMES - 1))); do
  progress=$(awk -v f="$frame" -v total="$TOTAL_FRAMES" 'BEGIN { printf("%.8f\n", f / total) }')

  read -r angle shift <<<"$(interpolate_pose "$(awk -v p="$progress" -v ph="$(awk 'BEGIN{print 1.2/5.4}')" 'BEGIN { v = p + ph; v -= int(v); printf("%.8f\n", v) }')")"
  render_weed "$ROOT/public-home-decor/weed-left.png" 88 -10 -2 "$angle" "$shift" "$TMP_DIR/weed-left-a.png"

  read -r angle shift <<<"$(interpolate_pose "$(awk -v p="$progress" -v ph="$(awk 'BEGIN{print 2.4/4.1}')" 'BEGIN { v = p + ph; v -= int(v); printf("%.8f\n", v) }')")"
  render_weed "$ROOT/public-home-decor/weed-right.png" 42 64 24 "$(awk -v v="$angle" 'BEGIN{printf("%.4f", v * 0.92)}')" "$(awk -v v="$shift" 'BEGIN{printf("%.4f", v * 0.9)}')" "$TMP_DIR/weed-left-b.png"

  read -r angle shift <<<"$(interpolate_pose "$(awk -v p="$progress" -v ph="$(awk 'BEGIN{print 0.8/4.9}')" 'BEGIN { v = p + ph; v -= int(v); printf("%.8f\n", v) }')")"
  render_weed "$ROOT/public-home-decor/weed-center.png" 56 174 -4 "$(awk -v v="$angle" 'BEGIN{printf("%.4f", v * 1.04)}')" "$shift" "$TMP_DIR/weed-center.png"

  read -r angle shift <<<"$(interpolate_pose "$(awk -v p="$progress" -v ph="$(awk 'BEGIN{print 3.1/4.3}')" 'BEGIN { v = p + ph; v -= int(v); printf("%.8f\n", v) }')")"
  render_weed "$ROOT/public-home-decor/weed-right.png" 44 286 18 "$(awk -v v="$angle" 'BEGIN{printf("%.4f", v * 0.96)}')" "$(awk -v v="$shift" 'BEGIN{printf("%.4f", v * 0.95)}')" "$TMP_DIR/weed-right-a.png"

  read -r angle shift <<<"$(interpolate_pose "$(awk -v p="$progress" -v ph="$(awk 'BEGIN{print 1.9/5.8}')" 'BEGIN { v = p + ph; v -= int(v); printf("%.8f\n", v) }')")"
  render_weed "$ROOT/public-home-decor/weed-left.png" 92 310 -3 "$(awk -v v="$angle" 'BEGIN{printf("%.4f", v * 1.08)}')" "$(awk -v v="$shift" 'BEGIN{printf("%.4f", v * 1.05)}')" "$TMP_DIR/weed-right-b.png"

  frame_name=$(printf "frame-%02d.png" "$frame")
  compose_frame transparent "$TRANSPARENT_DIR/$frame_name"
  compose_frame water "$WATER_DIR/$frame_name"
done

magick "$TRANSPARENT_DIR"/frame-*.png -dispose previous -delay "$DELAY" -loop 0 -layers OptimizeTransparency "$TRANSPARENT_GIF"
magick "$WATER_DIR"/frame-*.png -dispose previous -delay "$DELAY" -loop 0 -layers Optimize "$WATER_GIF"

echo "$TRANSPARENT_GIF"
echo "$WATER_GIF"
