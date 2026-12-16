export type Locale = 'es' | 'en';

export interface MetricItem {
  value: string;
  label: string;
  detail: string;
}

export interface StackCategory {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
  principle: string;
}

export interface SiteConfig {
  author: {
    name: string;
    handle: string;
    role: string;
    location: string;
    githubUrl: string;
    // PERSONALIZACIÓN: Reemplaza con tu correo real antes de desplegar
    email: string;
    // PERSONALIZACIÓN: Reemplaza con tu URL real de LinkedIn antes de desplegar
    linkedinUrl: string;
    isContactPlaceholder: boolean;
  };
  seo: Record<
    Locale,
    {
      title: string;
      description: string;
      ogImage: string;
    }
  >;
  nav: Record<
    Locale,
    {
      skipToContent: string;
      flagship: string;
      support: string;
      stack: string;
      contact: string;
      switchLangLabel: string;
      switchLangHref: string;
    }
  >;
  hero: Record<
    Locale,
    {
      badge: string;
      headline: string;
      subheadline: string;
      primaryCta: string;
      secondaryCta: string;
      metrics: MetricItem[];
    }
  >;
  sections: Record<
    Locale,
    {
      flagshipEyebrow: string;
      flagshipTitle: string;
      flagshipDescription: string;
      problemLabel: string;
      achievementsLabel: string;
      repoCta: string;
      demoCta: string;
      supportEyebrow: string;
      supportTitle: string;
      supportDescription: string;
      stackEyebrow: string;
      stackTitle: string;
      stackDescription: string;
      contactEyebrow: string;
      contactTitle: string;
      contactDescription: string;
      contactGithubCta: string;
      contactEmailCta: string;
      contactLinkedinCta: string;
      contactPlaceholderNote: string;
      footerRights: string;
      footerBuiltWith: string;
    }
  >;
  stackCategories: Record<Locale, StackCategory[]>;
}

export const SITE_CONFIG: SiteConfig = {
  author: {
    name: 'Omar Castro González',
    handle: 'AshCrow13',
    role: 'Full-Stack & Software Engineer',
    location: 'Concepción, Chile',
    githubUrl: 'https://github.com/AshCrow13',
    // TODO: Personalizar con correo y LinkedIn definitivos
    email: 'contacto@ashcrow13.dev',
    linkedinUrl: 'https://www.linkedin.com/in/ashcrow13',
    isContactPlaceholder: true
  },
  seo: {
    es: {
      title: 'Omar Castro González (AshCrow13) — Full-Stack & Software Engineer',
      description:
        'Portafolio de ingeniería de software de Omar Castro González en Concepción, Chile. Sistemas SaaS multi-tenant, apps offline-first, visión artificial industrial y extensiones Web.',
      ogImage: '/images/projects/servicios-limpieza.png'
    },
    en: {
      title: 'Omar Castro González (AshCrow13) — Full-Stack & Software Engineer',
      description:
        'Software engineering portfolio of Omar Castro González based in Concepción, Chile. Multi-tenant SaaS platforms, offline-first mobile apps, industrial computer vision, and browser extensions.',
      ogImage: '/images/projects/servicios-limpieza.png'
    }
  },
  nav: {
    es: {
      skipToContent: 'Saltar al contenido principal',
      flagship: 'Proyectos Flagship',
      support: 'Especializados',
      stack: 'Stack & Principios',
      contact: 'Contacto',
      switchLangLabel: 'EN',
      switchLangHref: '/en/'
    },
    en: {
      skipToContent: 'Skip to main content',
      flagship: 'Flagship Projects',
      support: 'Specialized',
      stack: 'Stack & Principles',
      contact: 'Contact',
      switchLangLabel: 'ES',
      switchLangHref: '/'
    }
  },
  hero: {
    es: {
      badge: 'Concepción, Chile • Disponible para roles Full-Stack / Software Engineer',
      headline: 'Construyo sistemas confiables de extremo a extremo.',
      subheadline:
        'Ingeniero de software enfocado en arquitectura TypeScript/Node.js, aplicaciones móviles offline-first y visión artificial aplicada. Diseño productos auditables, tipados y listos para producción.',
      primaryCta: 'Explorar Proyectos Flagship',
      secondaryCta: 'Ver GitHub (@AshCrow13)',
      metrics: [
        {
          value: '8',
          label: 'Repositorios curados',
          detail: '4 Flagship + 4 verticales especializadas'
        },
        {
          value: '4 Dominios',
          label: 'Arquitectura diversa',
          detail: 'SaaS, Mobile Offline, Computer Vision, WebExt'
        },
        {
          value: '100% MIT',
          label: 'Código verificable',
          detail: 'Tests automatizados, CI y documentación'
        },
        {
          value: 'ES / EN',
          label: 'Entrega bilingüe',
          detail: 'Productos y docs orientados a equipos globales'
        }
      ]
    },
    en: {
      badge: 'Concepción, Chile • Open to Full-Stack / Software Engineer roles',
      headline: 'I build reliable end-to-end software systems.',
      subheadline:
        'Software engineer focused on TypeScript/Node.js architecture, offline-first mobile applications, and applied computer vision. I design auditable, strictly typed, production-ready products.',
      primaryCta: 'Explore Flagship Projects',
      secondaryCta: 'View GitHub (@AshCrow13)',
      metrics: [
        {
          value: '8',
          label: 'Curated repositories',
          detail: '4 Flagship + 4 specialized verticals'
        },
        {
          value: '4 Domains',
          label: 'Broad systems depth',
          detail: 'SaaS, Offline Mobile, Computer Vision, WebExt'
        },
        {
          value: '100% MIT',
          label: 'Verifiable codebase',
          detail: 'Automated test suites, CI & documentation'
        },
        {
          value: 'ES / EN',
          label: 'Bilingual delivery',
          detail: 'Products and docs built for global teams'
        }
      ]
    }
  },
  sections: {
    es: {
      flagshipEyebrow: 'Tier 1 // Casos de Ingeniería',
      flagshipTitle: 'Proyectos Flagship',
      flagshipDescription:
        'Cuatro sistemas completos que representan mi estándar de arquitectura, seguridad, rendimiento y experiencia de usuario.',
      problemLabel: 'Problema resuelto',
      achievementsLabel: 'Logros de ingeniería',
      repoCta: 'Repositorio',
      demoCta: 'Demo en vivo',
      supportEyebrow: 'Tier 2 // Profundidad Técnica',
      supportTitle: 'Proyectos de Soporte & I+D',
      supportDescription:
        'Sistemas operativos, pipelines de Deep Learning, benchmarks reproducibles de visión artificial y frontend estático de alto rendimiento.',
      stackEyebrow: 'Capacidades & Criterio',
      stackTitle: 'Stack Técnico y Principios de Ingeniería',
      stackDescription:
        'Herramientas seleccionadas por confiabilidad, tipado estricto y mantenibilidad a largo plazo.',
      contactEyebrow: 'Hablemos',
      contactTitle: '¿Construimos algo sólido juntos?',
      contactDescription:
        'Abierto a oportunidades Full-Stack, Backend/Frontend con TypeScript o proyectos de Visión Artificial aplicada.',
      contactGithubCta: 'GitHub (@AshCrow13)',
      contactEmailCta: 'Enviar correo',
      contactLinkedinCta: 'LinkedIn',
      contactPlaceholderNote:
        'Nota de configuración: actualiza email y LinkedIn en src/data/site.ts antes de publicar.',
      footerRights: 'Todos los derechos reservados.',
      footerBuiltWith: 'Construido con Astro + Tailwind CSS v4 + TypeScript strict.'
    },
    en: {
      flagshipEyebrow: 'Tier 1 // Engineering Case Studies',
      flagshipTitle: 'Flagship Projects',
      flagshipDescription:
        'Four end-to-end systems that represent my engineering bar across architecture, security, performance, and user experience.',
      problemLabel: 'Problem solved',
      achievementsLabel: 'Engineering highlights',
      repoCta: 'Repository',
      demoCta: 'Live Demo',
      supportEyebrow: 'Tier 2 // Technical Breadth',
      supportTitle: 'Support & R&D Projects',
      supportDescription:
        'Operational full-stack systems, Deep Learning explainability pipelines, reproducible computer vision benchmarks, and high-speed static web.',
      stackEyebrow: 'Capabilities & Standards',
      stackTitle: 'Tech Stack & Engineering Principles',
      stackDescription:
        'Tools chosen for reliability, strict type safety, and long-term maintainability.',
      contactEyebrow: 'Get in Touch',
      contactTitle: 'Let’s build something solid together.',
      contactDescription:
        'Open to Full-Stack, TypeScript Backend/Frontend engineering roles, or applied Computer Vision projects.',
      contactGithubCta: 'GitHub (@AshCrow13)',
      contactEmailCta: 'Send Email',
      contactLinkedinCta: 'LinkedIn',
      contactPlaceholderNote:
        'Config note: update placeholder email and LinkedIn in src/data/site.ts before deploying.',
      footerRights: 'All rights reserved.',
      footerBuiltWith: 'Built with Astro + Tailwind CSS v4 + strict TypeScript.'
    }
  },
  stackCategories: {
    es: [
      {
        id: 'backend',
        title: 'Backend / Arquitectura',
        subtitle: 'APIs, colas asíncronas y modelado relacional',
        items: ['NestJS 11', 'Express 4', 'FastAPI', 'Prisma 6 / TypeORM', 'PostgreSQL 16', 'Redis + BullMQ', 'Socket.IO', 'Zod / Joi'],
        principle: 'Contratos compartidos, aislamiento multi-tenant y validación estricta en frontera.'
      },
      {
        id: 'frontend',
        title: 'Frontend / Mobile',
        subtitle: 'Interfaces reactivas, offline-first y SSG',
        items: ['React 19', 'TypeScript Strict', 'Astro 7', 'Tailwind CSS v4', 'React Native (Expo)', 'SQLite + Drizzle ORM', 'Zustand', 'TanStack Query'],
        principle: 'Cero fricción en UX, estado predecible y accesibilidad nativa.'
      },
      {
        id: 'vision',
        title: 'Visión Artificial / ML',
        subtitle: 'Inspección geométrica y Deep Learning explicable',
        items: ['OpenCV', 'SIFT + RANSAC', 'Hu Moments', 'TensorFlow / Keras', 'ResNet50V2', 'Grad-CAM', 'NumPy', 'Gradio'],
        principle: 'Benchmarks reproducibles bajo perturbaciones y explicabilidad visual.'
      },
      {
        id: 'quality',
        title: 'Calidad / DevOps',
        subtitle: 'Verificación automatizada y portabilidad',
        items: ['Jest / Vitest', 'Pytest / node:test', 'GitHub Actions CI', 'Docker & Compose', 'Ruff / ESLint', 'MinIO / S3', 'Swagger / OpenAPI', 'Manifest V3'],
        principle: 'Cada repositorio debe poder probarse y ejecutarse de forma determinista.'
      }
    ],
    en: [
      {
        id: 'backend',
        title: 'Backend / Architecture',
        subtitle: 'APIs, async queues, and relational modeling',
        items: ['NestJS 11', 'Express 4', 'FastAPI', 'Prisma 6 / TypeORM', 'PostgreSQL 16', 'Redis + BullMQ', 'Socket.IO', 'Zod / Joi'],
        principle: 'Shared contracts, multi-tenant isolation, and strict boundary validation.'
      },
      {
        id: 'frontend',
        title: 'Frontend / Mobile',
        subtitle: 'Reactive UIs, offline-first mobile, and SSG',
        items: ['React 19', 'TypeScript Strict', 'Astro 7', 'Tailwind CSS v4', 'React Native (Expo)', 'SQLite + Drizzle ORM', 'Zustand', 'TanStack Query'],
        principle: 'Frictionless UX, predictable state, and native web accessibility.'
      },
      {
        id: 'vision',
        title: 'Computer Vision / ML',
        subtitle: 'Geometric inspection and explainable Deep Learning',
        items: ['OpenCV', 'SIFT + RANSAC', 'Hu Moments', 'TensorFlow / Keras', 'ResNet50V2', 'Grad-CAM', 'NumPy', 'Gradio'],
        principle: 'Reproducible benchmarks under perturbations and visual explainability.'
      },
      {
        id: 'quality',
        title: 'Quality / DevOps',
        subtitle: 'Automated verification and portability',
        items: ['Jest / Vitest', 'Pytest / node:test', 'GitHub Actions CI', 'Docker & Compose', 'Ruff / ESLint', 'MinIO / S3', 'Swagger / OpenAPI', 'Manifest V3'],
        principle: 'Every repository should be deterministic to test, build, and run.'
      }
    ]
  }
};
