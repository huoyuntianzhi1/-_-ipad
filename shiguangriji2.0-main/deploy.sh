#!/bin/bash
# 时光日记 - 部署脚本

echo "🌸 时光日记 - 部署助手"
echo "========================"
echo ""

# 检查是否安装了必要的工具
check_command() {
  if command -v $1 &> /dev/null; then
    return 0
  else
    return 1
  fi
}

# 清理并构建
build_project() {
  echo "🔨 正在构建项目..."
  npm run build
  if [ $? -eq 0 ]; then
    echo "✅ 构建成功！"
    return 0
  else
    echo "❌ 构建失败！"
    return 1
  fi
}

# Vercel 部署
deploy_vercel() {
  if ! check_command vercel; then
    echo "⚠️  未安装 Vercel CLI"
    echo "   安装命令: npm install -g vercel"
    return 1
  fi

  echo ""
  echo "🚀 部署到 Vercel..."
  vercel --prod
}

# Netlify 部署
deploy_netlify() {
  if ! check_command netlify; then
    echo "⚠️  未安装 Netlify CLI"
    echo "   安装命令: npm install -g netlify-cli"
    return 1
  fi

  echo ""
  echo "🚀 部署到 Netlify..."
  netlify deploy --prod --dir=dist
}

# 本地预览
preview_local() {
  if ! check_command npx; then
    echo "❌ 无法使用 npx"
    return 1
  fi

  echo ""
  echo "🔍 启动本地预览服务器..."
  echo "   访问: http://localhost:4173"
  npx serve dist -l 4173
}

# 主菜单
show_menu() {
  echo "请选择部署方式："
  echo "  1. Vercel 部署（推荐）"
  echo "  2. Netlify 部署"
  echo "  3. 本地预览"
  echo "  4. 仅构建"
  echo "  5. 退出"
  echo ""
  read -p "请输入选项 (1-5): " choice

  case $choice in
    1)
      build_project && deploy_vercel
      ;;
    2)
      build_project && deploy_netlify
      ;;
    3)
      build_project && preview_local
      ;;
    4)
      build_project
      ;;
    5)
      echo "👋 再见！"
      exit 0
      ;;
    *)
      echo "❌ 无效选项"
      ;;
  esac
}

# 检查依赖
if [ ! -d "node_modules" ]; then
  echo "⚠️  未安装依赖"
  read -p "是否现在安装? (y/n): " install_deps
  if [ "$install_deps" = "y" ]; then
    npm install
  else
    echo "❌ 请先运行: npm install"
    exit 1
  fi
fi

# 运行主菜单
while true; do
  show_menu
  echo ""
  read -p "按 Enter 继续..."
  clear
done
