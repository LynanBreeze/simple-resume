# Simple Resume

[English](./README.md) | 简体中文

一个简洁、轻量的现代极简简历网页应用（基于 Svelte + Vite），开箱支持网页浏览、A4 PDF 打印和 Markdown 导出。

![](https://i.imgur.com/M5Cj6rJ.jpeg)

## 特性

- **现代极简视觉** — 克制的墨黑排版体系，自动适配系统浅色 / 暗黑模式（`prefers-color-scheme`），采用完整语义化 HTML。
- **响应式布局** — 桌面端呈现精致纸张卡片，移动端自动切换全宽布局并收拢顶部工具栏。
- **中英文双语切换** — 内置中文（`zh`）与英文（`en`）切换，自动同步 `?locale=` URL 参数。
- **A4 打印优化** — 独立 `@media print` 样式，打印时自动锁定白底浅色、隐藏操作按钮与头像、避免异常断页，并自动还原脱敏手机号（`magicCode`）。
- **一键导出 Markdown** — 自动将内联链接转为标准 Markdown 语法，点击导出带轻提示反馈。
- **轻量极速** — 生产构建总包体约 18 KB（gzip），预加载首屏头像并内置极简 SVG Favicon。

## 快速开始

```shell
pnpm install
pnpm dev
```

## 自定义配置

- **简历内容**：编辑 `src/data.js`（支持 `zh`、`en` 双语及 `linksMap` 自动关键词加链）。
- **界面文案**：编辑 `src/translations.json`。
- **头像与图标**：替换 `public/avatar.jpg` 和 `public/favicon.svg`。
- **主题与样式**：在 `src/style/global.css` 中调整 CSS 变量，在 `src/style/app.scss` 中微调布局。

## 构建与预览

构建后的静态文件默认输出到 `docs/` 目录，可直接用于 GitHub Pages 部署：

```shell
pnpm build
pnpm preview
```
