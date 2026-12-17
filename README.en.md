# Portfolio — Omar Castro González (`AshCrow13`)

**Language / Idioma:** [Español](README.md) | **English**

Bilingual (**ES / EN**) multi-page software engineering portfolio focused on **Full-Stack & Software Engineer** roles (Concepción, Chile).

## Tech Stack

- **Astro 7** (Static Site Generation, multi-page ES routes `/`, `/sobre-mi/`, `/proyectos/`, `/proyectos/[id]/`, EN equivalents `/en/`, `/en/about/`, `/en/projects/`, `/en/projects/[id]/`, and `404.astro`)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **TypeScript** (`astro/tsconfigs/strict`)
- **Testing:** `node:test` (`tests/portfolio.test.mjs`)

## Project Structure

```text
portfolio-landing/
├── public/
│   ├── .nojekyll              # Disables Jekyll processing on GitHub Pages
│   ├── favicon.svg
│   ├── images/og-cover.png    # Open Graph / Twitter Card image
│   └── images/projects/       # Real PNG project screenshots
├── src/
│   ├── components/            # Navbar, HomeView, AboutView, ProjectsIndexView, ProjectDetailView, ContactFooter
│   ├── data/
│   │   ├── site.ts            # Centralized ES/EN config, experience, education, contact links, and stack
│   │   └── projects.ts        # Typed catalog: Tier 1 (4) and Tier 2 (4) with optional liveDemoUrl
│   ├── layouts/
│   │   └── Layout.astro       # SEO, canonical, hreflang, OpenGraph, skip-link, and Person JSON-LD
│   ├── pages/
│   │   ├── index.astro        # Spanish Home (/)
│   │   ├── sobre-mi.astro     # About & experience (/sobre-mi/)
│   │   ├── proyectos/         # Projects index (/proyectos/) and detail ([id].astro)
│   │   ├── en/                # English equivalents (/en/, /en/about/, /en/projects/, /en/projects/[id]/)
│   │   └── 404.astro          # Bilingual 404 page
│   ├── styles/global.css
│   └── utils/url.ts           # withBase() helper for basePath-aware routing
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
