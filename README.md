# Portafolio — Omar Castro González (`AshCrow13`)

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

## Personalización antes de publicar

Actualiza tu correo y URL real de LinkedIn en `src/data/site.ts` (`SITE_CONFIG.author`) y marca `isContactPlaceholder: false`. Cuando despliegues demos en vivo de tus proyectos, agrega `liveDemoUrl` en `src/data/projects.ts` para activar automáticamente el botón de demo.

## Comandos

```bash
npm install
npm run check
npm test
npm run build
```

## Licencia

MIT — Copyright (c) 2026 Omar Castro González (`LICENSE`).
