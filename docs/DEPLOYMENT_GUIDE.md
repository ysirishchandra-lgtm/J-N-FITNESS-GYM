# Static Deployment Guide — JN FIT&GYM

## Prerequisites

- Node.js 20+ and npm 10+
- Zero backend servers, runtime APIs, databases, or environment variables required.

## Build Commands

```bash
cd JN-FIT-GYM
npm install
npm run build
```

Generated static bundle output directory: `JN-FIT-GYM/dist`

## Supported Static Hosting Platforms

- **Cloudflare Pages**: Build command `npm run build`, Build output directory `dist`.
- **Vercel**: Framework Preset `Vite`, Build command `npm run build`, Output directory `dist`.
- **Netlify / GitHub Pages / Any Static CDN**: Upload or serve contents of `dist/`.

## Post-Deployment Domain Checklist

- Replace placeholder relative paths in `public/robots.txt` and `public/sitemap.xml` with the live production HTTPS domain once provisioned.
- Optionally add genuine high-resolution facility photos following `docs/ASSET_REQUIREMENTS.md`.
