#!/usr/bin/env bash

set -euo pipefail

ROOT_DIR="/Users/Taitspace/Documents/Fisherman"
SRC_DIR="$ROOT_DIR/UI"
OUT_DIR="$ROOT_DIR/ui-assets"
MANIFEST="$OUT_DIR/manifest.csv"

mkdir -p "$OUT_DIR"
mkdir -p "$OUT_DIR/home" "$OUT_DIR/map" "$OUT_DIR/encyclopedia" "$OUT_DIR/dialogs" "$OUT_DIR/hud"

cat > "$MANIFEST" <<'CSV'
source_path,output_path,category,variant,original_size,final_size,notes
CSV

process_copy() {
  local src="$1"
  local out="$2"
  local notes="$3"

  mkdir -p "$(dirname "$out")"
  magick "$src" "$out"

  local original_size
  local final_size
  original_size=$(magick identify -format '%wx%h' "$src")
  final_size=$(magick identify -format '%wx%h' "$out")
  printf '%s,%s,%s,%s,%s,%s,%s\n' \
    "$src" "$out" "$4" "$5" "$original_size" "$final_size" "$notes" >> "$MANIFEST"
}

process_trimmed_canvas() {
  local src="$1"
  local out="$2"
  local canvas="$3"
  local gravity="$4"
  local notes="$5"

  mkdir -p "$(dirname "$out")"
  magick "$src" -trim +repage -background none -gravity "$gravity" -extent "$canvas" "$out"

  local original_size
  local final_size
  original_size=$(magick identify -format '%wx%h' "$src")
  final_size=$(magick identify -format '%wx%h' "$out")
  printf '%s,%s,%s,%s,%s,%s,%s\n' \
    "$src" "$out" "$6" "$7" "$original_size" "$final_size" "$notes" >> "$MANIFEST"
}

process_transparent_bg() {
  local src="$1"
  local out="$2"
  local canvas="$3"
  local fuzz="$4"
  local key="$5"
  local notes="$6"

  mkdir -p "$(dirname "$out")"
  magick "$src" -fuzz "$fuzz" -transparent "$key" -trim +repage -background none -gravity center -extent "$canvas" "$out"

  local original_size
  local final_size
  original_size=$(magick identify -format '%wx%h' "$src")
  final_size=$(magick identify -format '%wx%h' "$out")
  printf '%s,%s,%s,%s,%s,%s,%s\n' \
    "$src" "$out" "$7" "$8" "$original_size" "$final_size" "$notes" >> "$MANIFEST"
}

rm -f "$OUT_DIR/.DS_Store"
find "$OUT_DIR" -type f -name '*.png' -delete

process_copy \
  "$SRC_DIR/首页/背景.png" \
  "$OUT_DIR/home/home-background.png" \
  "full-screen background kept at original resolution" \
  "home" \
  "background"

process_copy \
  "$SRC_DIR/地图/地图.png" \
  "$OUT_DIR/map/map-overlay.png" \
  "transparent map artwork kept at original resolution" \
  "map" \
  "overlay"

process_copy \
  "$SRC_DIR/图鉴/图鉴背景.png" \
  "$OUT_DIR/encyclopedia/encyclopedia-background.png" \
  "transparent encyclopedia panel kept at original resolution" \
  "encyclopedia" \
  "background"

process_copy \
  "$SRC_DIR/图鉴/鱼详细信息弹窗.png" \
  "$OUT_DIR/encyclopedia/fish-detail-modal.png" \
  "transparent detail modal kept at original resolution" \
  "encyclopedia" \
  "fish-detail-modal"

process_trimmed_canvas \
  "$SRC_DIR/首页/图鉴按钮.png" \
  "$OUT_DIR/home/nav-button-encyclopedia.png" \
  "360x166" \
  "center" \
  "trimmed then centered into shared navigation button canvas" \
  "home" \
  "nav-button-encyclopedia"

process_trimmed_canvas \
  "$SRC_DIR/首页/地图按钮.png" \
  "$OUT_DIR/home/nav-button-map.png" \
  "360x166" \
  "center" \
  "trimmed then centered into shared navigation button canvas" \
  "home" \
  "nav-button-map"

process_trimmed_canvas \
  "$SRC_DIR/首页/背包按钮.png" \
  "$OUT_DIR/home/nav-button-bag.png" \
  "360x166" \
  "center" \
  "trimmed then centered into shared navigation button canvas" \
  "home" \
  "nav-button-bag"

process_trimmed_canvas \
  "$SRC_DIR/HUD/金币图标.png" \
  "$OUT_DIR/hud/icon-coin.png" \
  "160x160" \
  "center" \
  "centered into shared HUD icon canvas" \
  "hud" \
  "icon-coin"

process_trimmed_canvas \
  "$SRC_DIR/HUD/鱼塘图标.png" \
  "$OUT_DIR/hud/icon-pond.png" \
  "160x160" \
  "center" \
  "centered into shared HUD icon canvas" \
  "hud" \
  "icon-pond"

process_trimmed_canvas \
  "$SRC_DIR/HUD/等级图标（星星）.png" \
  "$OUT_DIR/hud/icon-level-star.png" \
  "160x160" \
  "center" \
  "centered into shared HUD icon canvas" \
  "hud" \
  "icon-level-star"

process_trimmed_canvas \
  "$SRC_DIR/对话框/无内容对话框1.png" \
  "$OUT_DIR/dialogs/dialog-empty-wide.png" \
  "604x240" \
  "center" \
  "trimmed and normalized to shared wide empty dialog canvas" \
  "dialogs" \
  "empty-wide"

process_trimmed_canvas \
  "$SRC_DIR/对话框/无内容对话框2.png" \
  "$OUT_DIR/dialogs/dialog-empty-medium.png" \
  "492x348" \
  "center" \
  "trimmed and normalized to medium empty dialog canvas" \
  "dialogs" \
  "empty-medium"

process_trimmed_canvas \
  "$SRC_DIR/对话框/无内容对话框3.png" \
  "$OUT_DIR/dialogs/dialog-empty-compact.png" \
  "336x360" \
  "center" \
  "trimmed and normalized to compact empty dialog canvas" \
  "dialogs" \
  "empty-compact"

process_transparent_bg \
  "$SRC_DIR/对话框/有内容对话框（OK）.png" \
  "$OUT_DIR/dialogs/dialog-expression-ok.png" \
  "280x280" \
  "6%" \
  "#f6f6f6" \
  "removed flat light background and normalized to shared expression canvas" \
  "dialogs" \
  "expression-ok"

process_transparent_bg \
  "$SRC_DIR/对话框/有内容对话框（微笑）.png" \
  "$OUT_DIR/dialogs/dialog-expression-smile.png" \
  "280x280" \
  "6%" \
  "#f6f6f6" \
  "removed flat light background and normalized to shared expression canvas" \
  "dialogs" \
  "expression-smile"

process_transparent_bg \
  "$SRC_DIR/对话框/有内容对话框（爱心）.png" \
  "$OUT_DIR/dialogs/dialog-expression-heart.png" \
  "280x280" \
  "6%" \
  "#f6f6f6" \
  "removed flat light background and normalized to shared expression canvas" \
  "dialogs" \
  "expression-heart"

process_transparent_bg \
  "$SRC_DIR/对话框/有内容对话框（感叹号）.png" \
  "$OUT_DIR/dialogs/dialog-expression-alert.png" \
  "280x280" \
  "6%" \
  "#f6f6f6" \
  "removed flat light background and normalized to shared expression canvas" \
  "dialogs" \
  "expression-alert"

process_transparent_bg \
  "$SRC_DIR/对话框/有内容对话框（省略号）.png" \
  "$OUT_DIR/dialogs/dialog-expression-ellipsis.png" \
  "280x280" \
  "6%" \
  "#f6f6f6" \
  "removed flat light background and normalized to shared expression canvas" \
  "dialogs" \
  "expression-ellipsis"

process_transparent_bg \
  "$SRC_DIR/对话框/有内容对话框（哭脸）.png" \
  "$OUT_DIR/dialogs/dialog-expression-cry.png" \
  "280x280" \
  "6%" \
  "#f6f6f6" \
  "removed flat light background and normalized to shared expression canvas" \
  "dialogs" \
  "expression-cry"

process_transparent_bg \
  "$SRC_DIR/对话框/有内容对话框（害羞）.png" \
  "$OUT_DIR/dialogs/dialog-expression-shy.png" \
  "280x280" \
  "6%" \
  "#f6f6f6" \
  "removed flat light background and normalized to shared expression canvas" \
  "dialogs" \
  "expression-shy"

