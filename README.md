# Portafolio — Omar Castro González (`AshCrow13`)

**Idioma / Language:** **Español** | [English](README.en.md)

Landing page bilingüe (**ES / EN**) de ingeniería de software enfocada en roles **Full-Stack & Software Engineer** (Concepción, Chile).

## Stack Técnico

- **Astro 7** (Static Site Generation, rutas `/` y `/en/` + `404.astro`)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **TypeScript** (`astro/tsconfigs/strict`)
- **Testing:** `node:test` (`tests/portfolio.test.mjs`)

## Estructura

```text
portfolio-landing/
├── public/
│   ├── favicon.svg
│   └── images/projects/       # Capturas reales y diagramas SVG de arquitectura
├── src/
│   ├── components/            # Navbar, Hero, FlagshipSection, SupportSection, StackSection, ContactFooter
│   ├── data/
│   │   ├── site.ts            # Configuración centralizada ES/EN, contacto y stack
│   │   └── projects.ts        # Catálogo tipado Tier 1 (4) y Tier 2 (4) con liveDemoUrl opcional
│   ├── layouts/
│   │   └── Layout.astro       # SEO, hreflang, OpenGraph, skip-link y JSON-LD Person
│   ├── pages/
│   │   ├── index.astro        # Versión Español (/)
│   │   ├── en/index.astro     # Versión English (/en/)
│   │   └── 404.astro          # Página 404 bilingüe
│   └── styles/global.css
└── tests/portfolio.test.mjs
```

## Configuración y despliegue

El proyecto está configurado con `base: '/portfolio-landing/'` en `astro.config.mjs` para servir correctamente bajo GitHub Pages:

- **Español:** `https://ashcrow13.github.io/portfolio-landing/`
- **English:** `https://ashcrow13.github.io/portfolio-landing/en/`

### Activar GitHub Pages (`.github/workflows/deploy.yml`)

1. Abre **Settings → Pages** en el repositorio `AshCrow13/portfolio-landing`.
2. En **Build and deployment → Source**, selecciona **GitHub Actions**.
3. El workflow `Deploy to GitHub Pages` compila (`npm run check`, `npm run build`, `npm test`) y publica `dist/` automáticamente en cada push a `main` (o manualmente con **Run workflow**).

Cuando despliegues demos en vivo de tus proyectos, agrega `liveDemoUrl` en `src/data/projects.ts` para activar automáticamente el botón de demo.

## Comandos

```bash
npm install
ASTRO_TELEMETRY_DISABLED=1 npm run dev
ASTRO_TELEMETRY_DISABLED=1 npm run check
ASTRO_TELEMETRY_DISABLED=1 npm run build
ASTRO_TELEMETRY_DISABLED=1 npm run preview
npm test
```

## Licencia

MIT — Copyright (c) 2026 Omar Castro González (`LICENSE`).
