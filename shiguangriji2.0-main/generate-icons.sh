#!/bin/bash
# 图标生成脚本 - 为 PWA 生成所需尺寸的图标

PUBLIC_DIR="./public"
SVG_ICON="$PUBLIC_DIR/icon.svg"

# 确保使用项目目录
cd "$(dirname "$0")"

# 创建临时 PNG
TEMP_PNG="$PUBLIC_DIR/icon-temp.png"

echo "🎨 正在生成 PWA 图标..."

# 使用 sips 将 SVG 转换为各种尺寸的 PNG
# sips 是 macOS 内置工具

sizes=(
  "16"
  "32"
  "72"
  "96"
  "128"
  "144"
  "152"
  "180"
  "192"
  "384"
  "512"
)

for size in "${sizes[@]}"; do
  echo "生成 ${size}x${size} 图标..."

  # 使用 qlmanage 或 sips 转换 SVG
  # macOS 方法：先转大尺寸，再缩放
  if [ "$size" -ge "180" ]; then
    sips -s format png -z $size $size "$SVG_ICON" --out "$PUBLIC_DIR/icon-${size}x${size}.png" >/dev/null 2>&1
  fi
done

# 特殊处理 apple-touch-icon
if [ -f "$PUBLIC_DIR/icon-180x180.png" ]; then
  cp "$PUBLIC_DIR/icon-180x180.png" "$PUBLIC_DIR/apple-touch-icon.png"
  echo "✅ 生成 apple-touch-icon.png"
fi

echo "✅ 图标生成完成！"
echo ""
echo "生成的图标文件："
ls -1 "$PUBLIC_DIR"/icon-*.png 2>/dev/null || echo "（没有找到生成的图标，可能需要手动转换）"
ls -1 "$PUBLIC_DIR"/apple-touch-icon.png 2>/dev/null || true
echo ""
echo "💡 提示：如果图标没有生成，请使用在线工具转换："
echo "   https://cloudconvert.com/svg-to-png"
echo "   将 icon.svg 转换为各种尺寸的 PNG 文件"
