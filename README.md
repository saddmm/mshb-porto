# MSHB Engineering Portfolio

Technical portfolio for **Muhammad Saddam Heykal Bustomy** (Software Engineer: backend systems, desktop runtimes, hardware IoT integration). Built with Astro, TypeScript, and vanilla CSS under a Brutalist Engineering Journal aesthetic.

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Development Server
```bash
npm run dev
```
Serves default locale (EN) at `http://localhost:4321/` and Indonesian locale at `http://localhost:4321/id/`.

### 3. Type Checking
```bash
npm run check
```

### 4. Production Build
```bash
npm run build
```
Generates static assets and pre-rendered HTML into the `dist/` directory.

### 5. Preview Production Build
```bash
npm run preview
```

## Deployment Notes

- **Static Output:** Configured as `output: 'static'`, deployable directly to GitHub Pages, Cloudflare Pages, Vercel, or Netlify.
- **Base Path:** If deploying to a GitHub Pages repository sub-path (e.g. `https://saddmm.github.io/mshb-portfolio/`), set `base: '/mshb-portfolio'` in `astro.config.mjs`.
