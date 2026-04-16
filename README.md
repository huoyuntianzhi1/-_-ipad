# 🌸 时光日记 - iPad 版本

## ✨ 项目简介

时光日记是一款可爱的日记应用，支持多种可爱风格主题（软陶风格、果冻Q弹、孟菲斯），现已打包为 PWA，可以像原生应用一样安装在 iPad 上使用。

## 📱 功能特点

- **📝 写日记**：记录每天的美好时光
- **🖼️ 相册集**：以精美卡片形式展示日记
- **🎨 三种可爱主题**：软陶风格、果冻Q弹、孟菲斯
- **📊 心情和天气**：记录每天的心情和天气
- **💾 本地存储**：数据保存在浏览器本地
- **📤 导出功能**：支持导出日记备份

## 🚀 快速开始

### 1. 安装依赖

```bash
cd shiguangriji2.0-main
npm install
```

### 2. 本地开发

```bash
npm run dev
```

访问：http://localhost:3000

### 3. 构建生产版本

```bash
npm run build
```

### 4. 部署到网络（用于 iPad 访问）

使用部署脚本：

```bash
./deploy.sh
```

或手动部署：

**Vercel 部署（推荐）：**
```bash
npm install -g vercel
npm run build
vercel --prod
```

**Netlify 部署：**
```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir=dist
```

## 📲 在 iPad 上安装

1. 在 Mac 上部署应用（见上文）
2. 在 iPad Safari 浏览器访问部署链接
3. 点击分享按钮（↑）
4. 选择「添加到主屏幕」
5. 点击「添加」

完成！主屏幕会出现「时光日记」图标。

## 📁 项目结构

```
shiguangriji2.0-main/
├── public/               # 静态资源
│   ├── manifest.json    # PWA 配置
│   ├── sw.js            # Service Worker
│   ├── icon.svg         # 应用图标（SVG）
│   └── icon-*.png       # 各种尺寸图标
├── src/
│   ├── components/      # React 组件
│   │   ├── DiaryForm.tsx     # 写日记表单
│   │   ├── Album.tsx         # 相册集
│   │   ├── ThemeSwitcher.tsx # 主题切换
│   │   └── ui/               # UI 组件库
│   ├── lib/             # 工具库
│   │   ├── ThemeContext.tsx  # 主题上下文
│   │   └── themes.ts         # 主题配置
│   ├── App.tsx          # 主应用
│   └── main.tsx         # 入口文件
├── deploy.sh            # 部署脚本
├── generate-icons.sh    # 图标生成脚本
└── PWA_使用指南.md      # 详细使用指南
```

## 🎨 主题切换

应用内置三种可爱风格：

1. **🎀 软陶风格**：像软陶玩具一样的3D效果，粉嫩柔和
2. **💖 果冻Q弹**：像果冻一样Q弹可爱的触感，渐变色
3. **🎨 孟菲斯**：80年代俏皮几何风格，大胆撞色

点击页面右上角的主题切换按钮即可切换。

## 🔧 开发命令

```bash
# 开发模式
npm run dev

# 构建生产版本
npm run build

# 预览构建结果
npm run preview

# 类型检查
npm run lint

# 生成图标
./generate-icons.sh

# 部署
./deploy.sh
```

## 📋 PWA 功能

- ✅ 可安装到 iPad 主屏幕
- ✅ 离线缓存支持
- ✅ 应用图标和启动画面
- ✅ 主题色和状态栏样式
- ✅ 安全区域适配（刘海屏）

## ⚠️ 注意事项

1. **数据存储**：日记数据保存在浏览器本地存储中
2. **数据备份**：建议定期使用导出功能备份日记
3. **清除数据**：清除浏览器数据会删除所有日记
4. **网络要求**：首次访问需要网络，之后支持离线浏览

## 🌐 部署平台推荐

| 平台 | 部署难度 | 速度 | 稳定性 | 费用 |
|------|---------|------|--------|------|
| **Vercel** | ⭐ 简单 | 🚀 快 | ⭐⭐⭐⭐⭐ | 免费 |
| **Netlify** | ⭐⭐ 中等 | 🚀 快 | ⭐⭐⭐⭐⭐ | 免费 |

## 📞 获取帮助

详细使用指南请查看：
- **PWA_使用指南.md** - iPad 安装和部署详细说明
- **可爱风格使用指南.md** - 主题和 UI 组件使用说明

## 🎁 附加功能

### 快捷方式（iOS 17+）

长按应用图标可看到快捷方式：
- 📝 写日记
- 🖼️ 相册集

### 键盘快捷键（iPad 外接键盘）

- `Cmd + N`：新日记
- `Cmd + S`：保存日记

## 📝 开发者说明

### 环境变量

创建 `.env.local` 文件：

```env
GEMINI_API_KEY=你的API密钥
```

### 技术栈

- **框架**：React 19 + TypeScript
- **构建**：Vite
- **样式**：Tailwind CSS
- **图标**：Lucide React
- **动画**：Motion
- **存储**：LocalForage

## 🌟 更新日志

### v2.0.0 (2025-03-17)

- ✨ 新增 PWA 支持
- 🎨 优化 iPad 适配
- 📱 添加应用图标
- 🚀 离线缓存支持
- 💖 改进三种可爱主题

## 📄 许可证

MIT License

---

**祝你使用愉快！记录美好时光 ✨🎀💕**
