# Portfolio — Omar Castro González (`AshCrow13`)

**Language / Idioma:** [Español](README.md) | **English**

Bilingual (**ES / EN**) software engineering portfolio landing page focused on **Full-Stack & Software Engineer** roles (Concepción, Chile).

## Tech Stack

- **Astro 7** (Static Site Generation, `/` and `/en/` routes + `404.astro`)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **TypeScript** (`astro/tsconfigs/strict`)
- **Testing:** `node:test` (`tests/portfolio.test.mjs`)

## Project Structure

```text
portfolio-landing/
├── public/
│   ├── favicon.svg
│   └── images/projects/       # Real UI screenshots and project visuals
├── src/
│   ├── components/            # Navbar, Hero, FlagshipSection, SupportSection, StackSection, ContactFooter
│   ├── data/
│   │   ├── site.ts            # Centralized ES/EN config, contact links, and stack categories
│   │   └── projects.ts        # Typed catalog: Tier 1 (4) and Tier 2 (4) with optional liveDemoUrl
│   ├── layouts/
│   │   └── Layout.astro       # SEO, hreflang, OpenGraph, skip-link, and Person JSON-LD
│   ├── pages/
│   │   ├── index.astro        # Spanish version (/)
│   │   ├── en/index.astro     # English version (/en/)
│   │   └── 404.astro          # Bilingual 404 page
│   └── styles/global.css
└── tests/portfolio.test.mjs
```

## Configuration & Deployment

The project is configured with `base: '/portfolio-landing/'` in `astro.config.mjs` to serve cleanly under GitHub Pages:

- **Español:** `https://ashcrow13.github.io/portfolio-landing/`
- **English:** `https://ashcrow13.github.io/portfolio-landing/en/`

### Enable GitHub Pages (`.github/workflows/deploy.yml`)

1. Open **Settings → Pages** in the `AshCrow13/portfolio-landing` repository.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. The `Deploy to GitHub Pages` workflow runs (`npm run check`, `npm run build`, `npm test`) and publishes `dist/` automatically on every push to `main` (or manually via **Run workflow**).

When deploying live demos of your projects, add `liveDemoUrl` in `src/data/projects.ts` to automatically enable the demo button.

## Commands

```bash
npm install
ASTRO_TELEMETRY_DISABLED=1 npm run dev
ASTRO_TELEMETRY_DISABLED=1 npm run check
ASTRO_TELEMETRY_DISABLED=1 npm run build
ASTRO_TELEMETRY_DISABLED=1 npm run preview
npm test
```

## License

MIT — Copyright (c) 2026 Omar Castro González (`LICENSE`).
