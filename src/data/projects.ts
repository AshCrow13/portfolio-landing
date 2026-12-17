import type { Locale } from './site';

export interface LocalizedProjectCopy {
  tagline: string;
  problem: string;
  achievements: [string, string, string];
  vertical?: string;
  imageAlt: string;
}

export type ProjectCategory = 'fullstack' | 'mobile' | 'vision' | 'web';

export interface ProjectItem {
  id: string;
  name: string;
  tier: 1 | 2;
  category: ProjectCategory;
  repoName: string;
  repoUrl: string;
  liveDemoUrl?: string;
  releaseUrl?: string;
  releaseLabel?: Record<Locale, string>;
  demoNote?: Record<Locale, string>;
  image: string | Record<Locale, string>;
  stack: string[];
  highlightMetric: Record<Locale, string>;
  copy: Record<Locale, LocalizedProjectCopy>;
}

export const PROJECTS: ProjectItem[] = [
  // =========================================================================
  // TIER 1 — 4 FLAGSHIP PROJECTS
  // =========================================================================
  {
    id: 'agoracampus',
    name: 'AgoraCampus',
    tier: 1,
    category: 'fullstack',
    repoName: 'AgoraCampus',
    repoUrl: 'https://github.com/AshCrow13/AgoraCampus',
    image: '/images/projects/agoracampus.png',
    stack: ['NestJS 11', 'React 19', 'Prisma 6', 'PostgreSQL 16', 'BullMQ / Redis', 'Socket.IO', 'MinIO S3', 'pnpm Monorepo'],
    highlightMetric: {
      es: 'Multi-tenant RBAC + Voto Secreto SHA-256',
      en: 'Multi-tenant RBAC + SHA-256 Secret Ballot'
    },
    copy: {
      es: {
        tagline: 'Plataforma SaaS multi-tenant para gestión integral de Centros de Estudiantes universitarios.',
        problem:
          'Digitalizar elecciones, asambleas con quórum y comunicaciones institucionales garantizando secreto del voto, aislamiento por organización y auditabilidad.',
        achievements: [
          'Separación transaccional entre VotingReceipt y Ballot (UUIDv4 sin vínculo de identidad ni timestamp) con actas PDF verificables vía SHA-256 en S3/MinIO.',
          'Asambleas en tiempo real con códigos QR rotativos firmados con HMAC-SHA256, validación timingSafeEqual y barra de quórum viva por Socket.IO.',
          'Monorepo pnpm con contratos Zod compartidos (@agora/shared), colas BullMQ para cierre programado de elecciones y pipeline CI completo.'
        ],
        imageAlt: 'Captura real del panel de AgoraCampus mostrando analítica multi-tenant, quórum y métricas del Centro de Estudiantes'
      },
      en: {
        tagline: 'Multi-tenant SaaS platform for university Student Council governance, elections, and live assemblies.',
        problem:
          'Digitize student elections, assembly quorum tracking, and institutional workflows while guaranteeing ballot secrecy, tenant isolation, and auditability.',
        achievements: [
          'Transactional separation between VotingReceipt and anonymous Ballot (UUIDv4 with zero identity/timestamp link) plus SHA-256 verifiable PDF acts in S3/MinIO.',
          'Real-time assemblies using HMAC-SHA256 rotating QR tokens, timingSafeEqual verification, and live tenant-scoped quorum updates via Socket.IO.',
          'pnpm monorepo with shared Zod contracts (@agora/shared), BullMQ scheduled election closing jobs, and full GitHub Actions CI.'
        ],
        imageAlt: 'Real screenshot of AgoraCampus dashboard showing multi-tenant analytics, quorum, and Student Council metrics'
      }
    }
  },
  {
    id: 'muvra',
    name: 'Muvra',
    tier: 1,
    category: 'mobile',
    repoName: 'Muvra',
    repoUrl: 'https://github.com/AshCrow13/Muvra',
    liveDemoUrl: 'https://muvra.ashcrow13.workers.dev',
    image: '/images/projects/muvra-progress.png',
    stack: ['React Native', 'Expo SDK 58', 'TypeScript Strict', 'SQLite + Drizzle ORM', 'Zustand', 'NativeWind v4', 'Jest'],
    highlightMetric: {
      es: '100% Offline-First • 120 Ejercicios • 17 Suites Jest',
      en: '100% Offline-First • 120 Exercises • 17 Jest Suites'
    },
    copy: {
      es: {
        tagline: 'Diario de entrenamiento físico 100% offline (local-first) para fuerza, cardio y movilidad.',
        problem:
          'Registrar entrenamientos complejos (superseries, RIR, sobrecarga progresiva y fatiga muscular) sin depender de conectividad ni suscripciones en la nube.',
        achievements: [
          'Persistencia local-first con expo-sqlite + Drizzle ORM (9 tablas y migraciones SQL versionadas) con recuperación automática de sesiones interrumpidas.',
          'Catálogo curado clean-room de 120 ejercicios en 17 grupos musculares, mapa corporal SVG interactivo (carga 96h / volumen 7d) y respaldo JSON + CSV (RFC 4180).',
          'Módulo i18n propio cero-dependencias con paridad ES/EN verificada en compilación y 17 suites Jest cubriendo dominio e integración end-to-end.'
        ],
        imageAlt: 'Captura real de Muvra mostrando progreso semanal, volumen muscular y mapa corporal interactivo'
      },
      en: {
        tagline: '100% offline-first fitness logbook for strength, cardio, and mobility tracking.',
        problem:
          'Track structured workouts (supersets, RIR, progressive overload, and muscle fatigue) without relying on cloud connectivity or subscriptions.',
        achievements: [
          'Local-first persistence on expo-sqlite + Drizzle ORM (9 tables, versioned SQL migrations) with automatic recovery of interrupted sessions.',
          'Clean-room catalog of 120 exercises across 17 muscle groups, interactive SVG body map (96h load / 7d volume), and atomic JSON + RFC 4180 CSV export.',
          'Zero-dependency typed ES/EN i18n module verified at build time alongside 17 Jest suites covering domain logic and end-to-end integration.'
        ],
        imageAlt: 'Real screenshot of Muvra showing weekly progress, muscle volume, and interactive body map'
      }
    }
  },
  {
    id: 'visual-parts-catalog',
    name: 'visual-parts-catalog',
    tier: 1,
    category: 'vision',
    repoName: 'visual-parts-catalog',
    repoUrl: 'https://github.com/AshCrow13/visual-parts-catalog',
    image: '/images/projects/visual-parts-catalog.png',
    stack: ['Python 3.11', 'FastAPI', 'OpenCV (SIFT/RANSAC)', 'React 18', 'TypeScript', 'SQLite', 'Docker Compose', 'Pytest'],
    highlightMetric: {
      es: 'Invariante a Rotación 20° • Clasificación Macho/Hembra',
      en: '20° Rotation Invariant • Male/Female Classification'
    },
    copy: {
      es: {
        tagline: 'Reconocimiento visual, clasificación geométrica y catálogo CRUD de piezas industriales.',
        problem:
          'Consolidar algoritmos de visión artificial de escritorio y flujos móviles heredados (Chaquopy) en una arquitectura web desacoplada y verificable.',
        achievements: [
          'Motor híbrido SIFT + BFMatcher (ratio test de Lowe) + Homografía RANSAC con respaldo de momentos invariantes de Hu para siluetas de baja resolución.',
          'Clasificador estructural automático (Macho / Hembra / Indeterminado) mediante jerarquía de contornos RETR_TREE y rectangularidad minAreaRect.',
          'API REST en FastAPI + SQLite con escáner dual (cámara web getUserMedia y drag-and-drop), 4 piezas reales del Lab CIM (UBB) y tests con Pytest/HTTPX.'
        ],
        imageAlt: 'Captura real del escáner de visual-parts-catalog mostrando análisis OpenCV SIFT/RANSAC, máscara umbralizada y coincidencia en catálogo'
      },
      en: {
        tagline: 'Visual recognition, geometric classification, and CRUD catalog for industrial mechanical parts.',
        problem:
          'Consolidate legacy desktop computer vision scripts and tightly coupled mobile wrappers (Chaquopy) into a clean, decoupled full-stack web architecture.',
        achievements: [
          'Hybrid SIFT + BFMatcher (Lowe ratio test) + RANSAC homography engine with Hu Moments fallback for low-resolution binary silhouettes.',
          'Automatic structural classifier (Male / Female / Indeterminate) using RETR_TREE contour hierarchy and minAreaRect geometry.',
          'FastAPI + SQLite REST backend with dual scanner (getUserMedia webcam + drag-and-drop), 4 real CIM Lab (UBB) sample parts, and Pytest/HTTPX tests.'
        ],
        imageAlt: 'Real screenshot of visual-parts-catalog scanner showing OpenCV SIFT/RANSAC analysis, threshold mask, and catalog match'
      }
    }
  },
  {
    id: 'purplenobreak',
    name: 'PurpleNoBreak',
    tier: 1,
    category: 'web',
    repoName: 'PurpleNoBreak',
    repoUrl: 'https://github.com/AshCrow13/PurpleNoBreak',
    releaseUrl: 'https://github.com/AshCrow13/PurpleNoBreak/releases/tag/v0.3.1',
    releaseLabel: {
      es: 'Release v0.3.1',
      en: 'Release v0.3.1'
    },
    image: {
      es: '/images/projects/purplenobreak-es.png',
      en: '/images/projects/purplenobreak-en.png'
    },
    stack: ['JavaScript', 'Manifest V3', 'Web Workers', 'HLS (.m3u8)', 'Firefox WebExt', 'Chromium MV3'],
    highlightMetric: {
      es: 'Cross-Browser MV3 • Cero Telemetría',
      en: 'Cross-Browser MV3 • Zero Telemetry'
    },
    copy: {
      es: {
        tagline: 'Extensión Manifest V3 independiente para bloquear anuncios en streams en vivo de Twitch.',
        problem:
          'Mitigar interrupciones publicitarias en reproductores HLS en vivo sin depender de gestores externos de userscripts ni recopilar datos del usuario.',
        achievements: [
          'Motor modularizado basado en estrategia vaft que intercepta window.Worker y fetch en document_start (world: "MAIN") para priorizar playlists limpias.',
          'Empaquetado unificado Manifest V3 compatible con Firefox 128+ (.xpi) y navegadores Chromium 111+ desde un único código fuente.',
          'Popup reactivo bilingüe ES/EN con contadores por pestaña y globales, lista blanca por canal en vivo y modo de logs de depuración.'
        ],
        imageAlt: 'Captura real del popup de PurpleNoBreak en español sobre un canal activo de Twitch'
      },
      en: {
        tagline: 'Standalone Manifest V3 browser extension for blocking ads on live Twitch HLS streams.',
        problem:
          'Mitigate mid-stream ad interruptions on live HLS players without requiring external userscript managers or collecting any user telemetry.',
        achievements: [
          'Modularized vaft-based interception engine hooking window.Worker and fetch at document_start (world: "MAIN") to request clean stream playlists.',
          'Unified Manifest V3 build targeting both Firefox 128+ (.xpi) and Chromium 111+ browsers from a single codebase.',
          'Bilingual ES/EN popup UI with per-tab and global block counters, per-channel allowlist toggle, and live debug logging.'
        ],
        imageAlt: 'Real screenshot of PurpleNoBreak popup in English on an active Twitch channel'
      }
    }
  },

  // =========================================================================
  // TIER 2 — 4 SUPPORT & R&D PROJECTS
  // =========================================================================
  {
    id: 'nexocomanda',
    name: 'NexoComanda',
    tier: 2,
    category: 'fullstack',
    repoName: 'NexoComanda',
    repoUrl: 'https://github.com/AshCrow13/NexoComanda',
    liveDemoUrl: 'https://nexocomanda.onrender.com',
    demoNote: {
      es: 'Demo en Render Free: puede tardar ~30–50 s en despertar tras inactividad.',
      en: 'Render Free demo: may take ~30–50s to wake up after inactivity.'
    },
    image: '/images/projects/nexocomanda.png',
    stack: ['React 18', 'Express 4', 'TypeORM', 'PostgreSQL 16', 'Swagger', 'Vitest'],
    highlightMetric: {
      es: 'RBAC 4 Roles • KDS FIFO • Descuento de Stock',
      en: '4-Role RBAC • KDS FIFO • Auto Stock Deduction'
    },
    copy: {
      es: {
        vertical: 'Full-Stack Operativo',
        tagline: 'Sistema integral para restaurantes con carta pública, KDS Kanban y control de inventario por receta.',
        problem:
          'Unificar la toma de comandas multi-plato con la pantalla de cocina y el descuento automático de ingredientes en bodega.',
        achievements: [
          'Autenticación JWT en cookie HttpOnly con matriz RBAC de 4 roles (Administrador, JefeCocina, Chef, Mesero).',
          'Descuento y reposición automática de stock según receta al crear o cancelar pedidos.',
          'Dual DB PostgreSQL 16 / sql.js para tests de integración rápidos con Vitest + Supertest.'
        ],
        imageAlt: 'Captura real de la Pantalla de Cocina (KDS) Kanban de NexoComanda con comandas activas en tiempo real'
      },
      en: {
        vertical: 'Operational Full-Stack',
        tagline: 'End-to-end restaurant operations system with public menu, FIFO kitchen display, and recipe stock control.',
        problem:
          'Connect multi-dish order taking with kitchen Kanban execution and automatic ingredient inventory deduction.',
        achievements: [
          'HttpOnly JWT authentication with a 4-role RBAC matrix (Admin, Head Chef, Chef, Waiter).',
          'Automatic recipe-based ingredient stock deduction and restoration on order updates.',
          'Dual PostgreSQL 16 / sql.js setup enabling fast Vitest + Supertest integration suites.'
        ],
        imageAlt: 'Real screenshot of NexoComanda Kanban Kitchen Display System (KDS) showing live active orders'
      }
    }
  },
  {
    id: 'clasificador-arte-cnn',
    name: 'clasificador-arte-cnn',
    tier: 2,
    category: 'vision',
    repoName: 'clasificador-arte-cnn',
    repoUrl: 'https://github.com/AshCrow13/clasificador-arte-cnn',
    image: '/images/projects/clasificador-arte-cnn.png',
    stack: ['Python', 'TensorFlow 2.15', 'ResNet50V2', 'Grad-CAM', 'Gradio', 'Docker'],
    highlightMetric: {
      es: '72.15% Accuracy • 12,274 Obras WikiArt',
      en: '72.15% Accuracy • 12,274 WikiArt Works'
    },
    copy: {
      es: {
        vertical: 'Deep Learning / Grad-CAM',
        tagline: 'Clasificación de 6 movimientos artísticos con Transfer Learning, Fine-Tuning y mapas de atención Grad-CAM.',
        problem:
          'Clasificar estilos pictóricos con desbalance de clases ofreciendo explicabilidad visual sobre qué regiones influyen en la predicción.',
        achievements: [
          'Fine-tuning de ResNet50V2 sobre 12,274 obras de WikiArt (72.15% accuracy vs 53.83% VGG16 base).',
          'Mapas de calor Grad-CAM superpuestos en interfaz web interactiva con Gradio.',
          'Comparativa sistemática contra modelos híbridos SVM (RBF) y RandomForest.'
        ],
        imageAlt: 'Gráfica real comparativa de modelos CNN e híbridos en clasificador-arte-cnn'
      },
      en: {
        vertical: 'Deep Learning / Grad-CAM',
        tagline: 'Art style classifier across 6 movements using ResNet50V2 Fine-Tuning and Grad-CAM visual explainability.',
        problem:
          'Classify imbalanced fine-art datasets while providing visual attribution maps explaining model predictions.',
        achievements: [
          'Fine-tuned ResNet50V2 across 12,274 WikiArt paintings (72.15% accuracy vs 53.83% frozen VGG16).',
          'Interactive Grad-CAM attention heatmap overlays served through a Gradio web UI.',
          'Systematic benchmark against hybrid SVM (RBF) and RandomForest classifiers.'
        ],
        imageAlt: 'Real model comparison chart from clasificador-arte-cnn experiments'
      }
    }
  },
  {
    id: 'industrial-vision-lab',
    name: 'industrial-vision-lab',
    tier: 2,
    category: 'vision',
    repoName: 'industrial-vision-lab',
    repoUrl: 'https://github.com/AshCrow13/industrial-vision-lab',
    image: '/images/projects/industrial-vision-lab.png',
    stack: ['Python 3.11', 'OpenCV', 'uv', 'Pytest', 'Ruff', 'CLI'],
    highlightMetric: {
      es: '6 Matchers × 9 Perturbaciones • Plugin Registry',
      en: '6 Matchers × 9 Perturbations • Plugin Registry'
    },
    copy: {
      es: {
        vertical: 'R&D Benchmark CV',
        tagline: 'Laboratorio modular y benchmark reproducible de algoritmos de visión artificial bajo perturbaciones controladas.',
        problem:
          'Medir objetivamente la degradación de algoritmos clásicos e híbridos ante rotación, escala, ruido, desenfoque y oclusión parcial.',
        achievements: [
          'Matriz reproducible de 6 matchers (Template, Histogram, ORB, SIFT, Hu, Hybrid) × 9 escenarios.',
          'Arquitectura extensible mediante decorador @register_matcher y contrato BaseMatcher.',
          'CLI vision-lab con exportación automática a Markdown, CSV, JSON y gráficos PNG.'
        ],
        imageAlt: 'Esquema de matriz de benchmark y escenarios de perturbación de industrial-vision-lab'
      },
      en: {
        vertical: 'R&D Benchmark CV',
        tagline: 'Modular laboratory and reproducible computer vision benchmark under controlled image perturbations.',
        problem:
          'Objectively measure how classical and hybrid vision matchers degrade under rotation, scale, noise, blur, and partial occlusion.',
        achievements: [
          'Reproducible evaluation matrix across 6 matchers (Template, Histogram, ORB, SIFT, Hu, Hybrid) × 9 scenarios.',
          'Extensible plugin architecture powered by @register_matcher and BaseMatcher.',
          'vision-lab CLI exporting structured Markdown, CSV, JSON, and PNG reports.'
        ],
        imageAlt: 'Schematic benchmark matrix and perturbation scenarios of industrial-vision-lab'
      }
    }
  },
  {
    id: 'servicios-limpieza-concepcion',
    name: 'servicios-limpieza-concepcion',
    tier: 2,
    category: 'web',
    repoName: 'servicios-limpieza-concepcion',
    repoUrl: 'https://github.com/AshCrow13/servicios-limpieza-concepcion',
    liveDemoUrl: 'https://servicios-limpieza-concepcion.ashcrow13.workers.dev',
    image: '/images/projects/servicios-limpieza.png',
    stack: ['Astro 7', 'Tailwind CSS v4', 'TypeScript Strict', 'node:test', 'Schema.org'],
    highlightMetric: {
      es: 'SSG Cero Runtime • Cotizador Puro • SEO Local',
      en: 'Zero-Runtime SSG • Pure Estimator • Local SEO'
    },
    copy: {
      es: {
        vertical: 'Frontend SSG & SEO',
        tagline: 'Landing estática con simulador interactivo de cotización CLP y SEO geográfico para el Gran Concepción.',
        problem:
          'Entregar una web comercial ultrarrápida, accesible y con estimación de precios transparente sin runtime JS innecesario.',
        achievements: [
          'Lógica de cotización CLP aislada en funciones puras TypeScript cubiertas por node:test.',
          'HTML estático con astro:assets (WebP), Schema.org local (CL-BI) y diálogo nativo.',
          'Accesibilidad verificada: contraste WCAG AA, aria-live y soporte prefers-reduced-motion.'
        ],
        imageAlt: 'Imagen OpenGraph de servicios-limpieza-concepcion'
      },
      en: {
        vertical: 'Frontend SSG & SEO',
        tagline: 'Static landing page with an interactive CLP quote estimator and local SEO for Greater Concepción.',
        problem:
          'Deliver an ultra-fast, accessible commercial web experience with transparent pricing estimation and zero framework runtime overhead.',
        achievements: [
          'CLP quote estimation logic isolated in pure TypeScript functions tested with node:test.',
          'Static HTML with astro:assets (WebP), local Schema.org (CL-BI), and native <dialog> viewer.',
          'Verified accessibility: WCAG AA contrast, aria-live updates, and prefers-reduced-motion.'
        ],
        imageAlt: 'OpenGraph preview image of servicios-limpieza-concepcion'
      }
    }
  }
];

export const TIER_1_PROJECTS = PROJECTS.filter((p) => p.tier === 1);
export const TIER_2_PROJECTS = PROJECTS.filter((p) => p.tier === 2);
