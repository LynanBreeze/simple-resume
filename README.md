# Simple Resume

English | [简体中文](./README.zh-CN.md)

A clean, lightweight, minimalist resume web app built with Svelte and Vite — ready for web viewing, A4 PDF printing, and Markdown export.

![](https://i.imgur.com/M5Cj6rJ.jpeg)

## Features

- **Minimalist & Modern UI** — Clean ink-monochrome typography with automatic light/dark mode (`prefers-color-scheme`) and semantic HTML.
- **Responsive Layout** — Paper-card layout on desktop and full-width layout with a dedicated top toolbar on mobile.
- **Multi-language Support** — Built-in Chinese (`zh`) and English (`en`) switching, synced with `?locale=` URL query parameters.
- **Print-ready A4 PDF** — Dedicated `@media print` styling that locks light mode, hides UI controls/avatar, avoids awkward page breaks, and reveals masked phone digits (`magicCode`) only when printing.
- **Export as Markdown** — One-click `.md` export with inline link conversion and visual confirmation feedback.
- **Fast & Lightweight** — ~18 KB gzipped total bundle (`index.js` + `index.css`) with preloaded avatar and SVG favicon.

## Quick Start

```shell
pnpm install
pnpm dev
```

## Customization

- **Resume content**: Edit `src/data.js` (supports `zh`, `en`, and inline `linksMap` auto-linking).
- **UI labels**: Edit `src/translations.json`.
- **Avatar & Favicon**: Replace `public/avatar.jpg` and `public/favicon.svg`.
- **Styling & Theme Tokens**: Edit CSS variables in `src/style/global.css` and layout rules in `src/style/app.scss`.

## Build & Preview

Builds static production assets into `docs/` (ready for GitHub Pages):

```shell
pnpm build
pnpm preview
```
