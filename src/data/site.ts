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

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  summary: string;
  tags: string[];
}

export interface EducationItem {
  period: string;
  title: string;
  institution: string;
  detail: string;
}

export interface LanguageItem {
  name: string;
  level: string;
}

export interface SnapshotItem {
  label: string;
  value: string;
}

export interface SiteConfig {
  author: {
    name: string;
    shortName: string;
    handle: string;
    role: string;
    location: string;
    availability: Record<Locale, string>;
    githubUrl: string;
    linkedinUrl: string;
    email: string;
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
      home: string;
      projects: string;
      about: string;
      github: string;
      switchLangLabel: string;
    }
  >;
  pages: Record<
    Locale,
    {
      featuredEyebrow: string;
      featuredTitle: string;
      viewAllProjectsCta: string;
      aboutCta: string;
      caseStudyCta: string;
      projectsPageTitle: string;
      projectsPageLead: string;
      filters: {
        all: string;
        live: string;
        fullstack: string;
        mobile: string;
        vision: string;
        web: string;
      };
      emptyFilter: string;
      backToProjects: string;
      prevProject: string;
      nextProject: string;
      stackLabel: string;
      overviewLabel: string;
      aboutPageTitle: string;
      aboutPageLead: string;
      experienceEyebrow: string;
      experienceTitle: string;
      educationEyebrow: string;
      educationTitle: string;
      languagesLabel: string;
      principlesTitle: string;
      contactTitle: string;
      linkedinCta: string;
      emailCta: string;
      copyEmailCta: string;
      copiedEmailFeedback: string;
      releaseCta: string;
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
  homeSnapshots: Record<Locale, SnapshotItem[]>;
  aboutBio: Record<Locale, [string, string]>;
  experience: Record<Locale, ExperienceItem[]>;
  education: Record<Locale, EducationItem[]>;
  languages: Record<Locale, LanguageItem[]>;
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
      footerRights: string;
      footerBuiltWith: string;
    }
  >;
  stackCategories: Record<Locale, StackCategory[]>;
}

export const SITE_CONFIG: SiteConfig = {
  author: {
    name: 'Omar Ignacio Castro González',
    shortName: 'Omar Castro González',
    handle: 'AshCrow13',
    role: 'Full-Stack · Backend · DevOps & AppSec',
    location: 'Concepción, Chile',
    availability: {
      es: 'Concepción, Chile · Remoto (Chile / Global)',
      en: 'Concepción, Chile · Remote (Chile / Global)'
    },
    githubUrl: 'https://github.com/AshCrow13',
    linkedinUrl: 'https://www.linkedin.com/in/omar-castro-dev/',
    email: 'oi.castro.g@hotmail.com'
  },
  seo: {
    es: {
      title: 'Omar Castro González (AshCrow13) — Full-Stack · Backend · DevOps',
      description:
        'Portafolio de ingeniería de software de Omar Ignacio Castro González (Concepción, Chile). Plataformas SaaS multi-tenant, apps offline-first, visión artificial, DevOps y seguridad desde el diseño.',
      ogImage: '/images/og-cover.png'
    },
    en: {
      title: 'Omar Castro González (AshCrow13) — Full-Stack · Backend · DevOps',
      description:
        'Software engineering portfolio of Omar Ignacio Castro González (Concepción, Chile). Multi-tenant SaaS platforms, offline-first mobile apps, computer vision, DevOps, and security by design.',
      ogImage: '/images/og-cover.png'
    }
  },
  nav: {
    es: {
      skipToContent: 'Saltar al contenido principal',
      home: 'Inicio',
      projects: 'Proyectos',
      about: 'Sobre mí',
      github: 'GitHub',
      switchLangLabel: 'EN'
    },
    en: {
      skipToContent: 'Skip to main content',
      home: 'Home',
      projects: 'Projects',
      about: 'About',
      github: 'GitHub',
      switchLangLabel: 'ES'
    }
  },
  pages: {
    es: {
      featuredEyebrow: 'Selección // 01–04',
      featuredTitle: 'Proyectos Destacados',
      viewAllProjectsCta: 'Ver los 8 proyectos y filtros',
      aboutCta: 'Sobre mí & Trayectoria',
      caseStudyCta: 'Ver detalle',
      projectsPageTitle: 'Archivo de Proyectos',
      projectsPageLead:
        '8 repositorios curados entre plataformas SaaS, aplicaciones offline-first, visión artificial y herramientas web. Filtra por dominio o demos en vivo.',
      filters: {
        all: 'Todos',
        live: 'Con Demo',
        fullstack: 'Full-Stack',
        mobile: 'Mobile',
        vision: 'Visión & IA',
        web: 'Web / Ext'
      },
      emptyFilter: 'No hay proyectos en esta categoría.',
      backToProjects: 'Volver a proyectos',
      prevProject: 'Anterior',
      nextProject: 'Siguiente',
      stackLabel: 'Stack técnico',
      overviewLabel: 'Resumen',
      aboutPageTitle: 'Sobre mí & Trayectoria',
      aboutPageLead:
        'Estudiante de último año de Ingeniería Civil en Informática (UBB, Concepción) en desarrollo de tesis con LLMs. Enfocado en software Full-Stack/Backend, DevOps y seguridad aplicada.',
      experienceEyebrow: 'Trayectoria // Prácticas',
      experienceTitle: 'Experiencia Práctica',
      educationEyebrow: 'Formación & Tesis',
      educationTitle: 'Educación Académica y Especialización',
      languagesLabel: 'Idiomas',
      principlesTitle: 'Stack & Principios',
      contactTitle: 'Contacto directo',
      linkedinCta: 'LinkedIn',
      emailCta: 'Enviar correo',
      copyEmailCta: 'Copiar correo',
      copiedEmailFeedback: '¡Correo copiado!',
      releaseCta: 'Release v0.3.1'
    },
    en: {
      featuredEyebrow: 'Selected // 01–04',
      featuredTitle: 'Featured Work',
      viewAllProjectsCta: 'View all 8 projects & filters',
      aboutCta: 'About & Experience',
      caseStudyCta: 'Case study',
      projectsPageTitle: 'Project Archive',
      projectsPageLead:
        '8 curated repositories across multi-tenant SaaS, offline-first mobile, computer vision, and web tools. Filter by domain or live demos.',
      filters: {
        all: 'All',
        live: 'Live Demo',
        fullstack: 'Full-Stack',
        mobile: 'Mobile',
        vision: 'Vision & AI',
        web: 'Web / Ext'
      },
      emptyFilter: 'No projects match this filter.',
      backToProjects: 'Back to projects',
      prevProject: 'Previous',
      nextProject: 'Next',
      stackLabel: 'Tech Stack',
      overviewLabel: 'Overview',
      aboutPageTitle: 'About & Experience',
      aboutPageLead:
        'Final-year Computer Engineering student (UBB, Concepción) writing an LLM thesis. Focused on Full-Stack/Backend engineering, DevOps, and security by design.',
      experienceEyebrow: 'Background // Internships',
      experienceTitle: 'Practical Experience',
      educationEyebrow: 'Education & Thesis',
      educationTitle: 'Academic Background & Training',
      languagesLabel: 'Languages',
      principlesTitle: 'Stack & Principles',
      contactTitle: 'Direct Contact',
      linkedinCta: 'LinkedIn',
      emailCta: 'Send email',
      copyEmailCta: 'Copy email',
      copiedEmailFeedback: 'Email copied!',
      releaseCta: 'Release v0.3.1'
    }
  },
  hero: {
    es: {
      badge: 'Concepción, Chile · Disponible para roles Full-Stack / Backend / DevOps',
      headline: 'Software Full-Stack, Backend y Visión Artificial en producción.',
      subheadline:
        'Estudiante de último año de Ingeniería Civil en Informática (UBB, en tesis con LLMs). Construyo plataformas TypeScript/Node.js, apps offline-first, visión artificial y pipelines CI/CD con seguridad desde el diseño.',
      primaryCta: 'Explorar Proyectos Flagship',
      secondaryCta: 'Ver GitHub (@AshCrow13)',
      metrics: [
        {
          value: '8',
          label: 'Repositorios curados',
          detail: '4 Flagship + 4 verticales especializadas'
        },
        {
          value: '3 Demos',
          label: 'En vivo ($0 USD)',
          detail: 'Muvra, NexoComanda, Servicios + Release v0.3.1'
        },
        {
          value: '100% MIT',
          label: 'Código verificable',
          detail: 'Tests automatizados, CI y documentación'
        },
        {
          value: 'ES / EN',
          label: 'Entrega bilingüe',
          detail: '10 repositorios documentados en español e inglés'
        }
      ]
    },
    en: {
      badge: 'Concepción, Chile · Open to Full-Stack / Backend / DevOps roles',
      headline: 'Production Full-Stack, Backend & Computer Vision software.',
      subheadline:
        'Final-year Computer Engineering student (UBB, LLM thesis in progress). I build TypeScript/Node.js platforms, offline-first apps, computer vision systems, and CI/CD pipelines with security by design.',
      primaryCta: 'Explore Flagship Projects',
      secondaryCta: 'View GitHub (@AshCrow13)',
      metrics: [
        {
          value: '8',
          label: 'Curated repositories',
          detail: '4 Flagship + 4 specialized verticals'
        },
        {
          value: '3 Demos',
          label: 'Live ($0 USD)',
          detail: 'Muvra, NexoComanda, Servicios + Release v0.3.1'
        },
        {
          value: '100% MIT',
          label: 'Verifiable codebase',
          detail: 'Automated test suites, CI & documentation'
        },
        {
          value: 'ES / EN',
          label: 'Bilingual delivery',
          detail: '10 repositories documented in English & Spanish'
        }
      ]
    }
  },
  homeSnapshots: {
    es: [
      {
        label: '3 prácticas reales',
        value: 'MasterBase® · CIM Lab UBB · FIF Falabella'
      },
      {
        label: 'Tesis ICINF (UBB)',
        value: 'Traductor de SQL espacial a lenguaje natural con LLMs'
      },
      {
        label: '3 demos en vivo',
        value: 'Muvra · NexoComanda · Servicios Concepción'
      }
    ],
    en: [
      {
        label: '3 real internships',
        value: 'MasterBase® · CIM Lab UBB · FIF Falabella'
      },
      {
        label: 'ICINF Thesis (UBB)',
        value: 'Spatial SQL to natural language translator with LLMs'
      },
      {
        label: '3 live demos · $0',
        value: 'Muvra · NexoComanda · Servicios Concepción + Release v0.3.1'
      }
    ]
  },
  aboutBio: {
    es: [
      'Transité desde integraciones de robótica, sensores y visión artificial hacia la arquitectura de software full-stack, automatización y prácticas de seguridad aplicada. Me gusta que cada proyecto tenga contratos claros, datos validados en frontera y pruebas reproducibles.',
      'Busco oportunidades como desarrollador Full-Stack, Backend o DevOps Junior (presencial en el Gran Concepción o remoto), donde pueda aportar rigor técnico, aprendizaje rápido y código mantenible desde el primer día.'
    ],
    en: [
      'I transitioned from robotics, hardware integration, and computer vision into full-stack software architecture, automation, and applied AppSec. I care deeply about clear contracts, strict boundary validation, and deterministic test suites.',
      'I am open to Junior Full-Stack, Backend, or DevOps roles (on-site in Greater Concepción or remote), contributing strong engineering fundamentals, fast iteration, and maintainable codebases from day one.'
    ]
  },
  experience: {
    es: [
      {
        period: 'Ene 2026 – Feb 2026',
        role: 'Practicante de Automatización de Procesos',
        organization: 'MasterBase® (Programa Academia)',
        summary:
          'Modelado de procesos empresariales y configuración de autómatas digitales en plataforma configware. Proyecto final: diseño e implementación de un mini-ERP funcional.',
        tags: ['Configware', 'Automatización', 'Autómatas Digitales', 'Mini-ERP']
      },
      {
        period: 'Sep 2024 – Mar 2025',
        role: 'Practicante de Desarrollo y Robótica',
        organization: 'CIM / Laboratorio de Robótica — Universidad del Bío-Bío',
        summary:
          'Apoyo a proyectos de tesis con app móvil Android para control robótico y monitoreo ambiental, módulos en Python e integración Arduino con sensores y actuadores (origen de visual-parts-catalog).',
        tags: ['Android', 'Python', 'Arduino', 'Visión Artificial']
      },
      {
        period: 'Mar 2023 – Jun 2023',
        role: 'Practicante de Desarrollo de Software',
        organization: 'FIF Falabella',
        summary:
          'Participación en el desarrollo de una aplicación web de pagos en entorno productivo real, pruebas de módulos backend, code reviews y trabajo bajo metodologías ágiles.',
        tags: ['Web de Pagos', 'Backend Testing', 'Code Reviews', 'Agile']
      }
    ],
    en: [
      {
        period: 'Jan 2026 – Feb 2026',
        role: 'Process Automation Intern',
        organization: 'MasterBase® (Academy Program)',
        summary:
          'Business process modeling and digital automata configuration on the MasterBase® configware platform. Capstone project: designed and built a functional mini-ERP.',
        tags: ['Configware', 'Process Automation', 'Digital Automata', 'Mini-ERP']
      },
      {
        period: 'Sep 2024 – Mar 2025',
        role: 'Software & Robotics Intern',
        organization: 'CIM / Robotics Lab — Universidad del Bío-Bío',
        summary:
          'Supported thesis systems by building an Android control & environmental monitoring app, Python modules, and Arduino sensor/actuator integrations (foundation for visual-parts-catalog).',
        tags: ['Android', 'Python', 'Arduino', 'Computer Vision']
      },
      {
        period: 'Mar 2023 – Jun 2023',
        role: 'Software Engineering Intern',
        organization: 'FIF Falabella',
        summary:
          'Contributed to a production web payments application, backend module testing, peer code reviews, and agile delivery workflows.',
        tags: ['Payments Web App', 'Backend Testing', 'Code Reviews', 'Agile']
      }
    ]
  },
  education: {
    es: [
      {
        period: '2020 – Presente',
        title: 'Ingeniería Civil en Informática',
        institution: 'Universidad del Bío-Bío · Concepción, Chile',
        detail:
          'Último año (en desarrollo de tesis): Prototipo traductor de SQL espacial a lenguaje natural utilizando LLMs. Formación sólida en Bases de Datos, Ingeniería de Software, Redes, Sistemas Operativos y Seguridad Informática.'
      },
      {
        period: '2.º Semestre 2025',
        title: 'DevOps Crash Course',
        institution: 'Especialización Práctica',
        detail:
          'Integración y entrega continua (CI/CD), contenerización con Docker, fundamentos de orquestación con Kubernetes, automatización y despliegue reproducible.'
      }
    ],
    en: [
      {
        period: '2020 – Present',
        title: 'B.Sc. / Civil Engineering in Computer Science',
        institution: 'Universidad del Bío-Bío · Concepción, Chile',
        detail:
          'Final year (thesis in progress): Prototype translating spatial SQL queries into natural language using LLMs. Strong foundation in Databases, Software Engineering, Networks, OS, and Cybersecurity.'
      },
      {
        period: 'H2 2025',
        title: 'DevOps Crash Course',
        institution: 'Hands-on Specialization',
        detail:
          'Continuous Integration & Delivery (CI/CD), Docker containerization, Kubernetes fundamentals, automation, and reproducible deployments.'
      }
    ]
  },
  languages: {
    es: [
      { name: 'Español', level: 'Nativo' },
      { name: 'Inglés', level: 'Intermedio (B1) · Documentación y código bilingüe' }
    ],
    en: [
      { name: 'Spanish', level: 'Native' },
      { name: 'English', level: 'Intermediate (B1) · Bilingual docs & codebase' }
    ]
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
      contactTitle: 'Disponible para roles Full-Stack, Backend o DevOps Junior.',
      contactDescription:
        'Abierto a oportunidades Full-Stack, Backend con TypeScript/Python o roles DevOps Junior en Concepción o remoto.',
      contactGithubCta: 'GitHub (@AshCrow13)',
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
      contactTitle: 'Open to Junior Full-Stack, Backend, or DevOps roles.',
      contactDescription:
        'Open to Full-Stack, TypeScript/Python Backend, or Junior DevOps roles in Concepción or remote.',
      contactGithubCta: 'GitHub (@AshCrow13)',
      footerRights: 'All rights reserved.',
      footerBuiltWith: 'Built with Astro + Tailwind CSS v4 + strict TypeScript.'
    }
  },
  stackCategories: {
    es: [
      {
        id: 'backend',
        title: 'Backend / Arquitectura & AppSec',
        subtitle: 'APIs, colas asíncronas, modelado relacional y seguridad',
        items: [
          'NestJS 11',
          'Express 4',
          'FastAPI',
          'Prisma 6 / TypeORM',
          'PostgreSQL 16',
          'Redis + BullMQ',
          'JWT HttpOnly / RBAC',
          'Helmet / Rate Limit',
          'Zod / Joi'
        ],
        principle: 'Contratos compartidos, aislamiento multi-tenant y validación estricta en frontera.'
      },
      {
        id: 'frontend',
        title: 'Frontend / Mobile',
        subtitle: 'Interfaces reactivas, offline-first y SSG',
        items: ['React 19', 'TypeScript Strict', 'Astro 7', 'Tailwind CSS v4', 'React Native (Expo)', 'SQLite + Drizzle ORM', 'Zustand', 'TanStack Query'],
        principle: 'HTML estático sin JS innecesario, estado predecible y accesibilidad WCAG AA.'
      },
      {
        id: 'vision',
        title: 'Visión Artificial / IA',
        subtitle: 'Inspección geométrica y Deep Learning explicable',
        items: ['OpenCV', 'SIFT + RANSAC', 'Hu Moments', 'TensorFlow / Keras', 'ResNet50V2', 'Grad-CAM', 'NumPy', 'Gradio'],
        principle: 'Benchmarks reproducibles bajo perturbaciones y explicabilidad visual.'
      },
      {
        id: 'quality',
        title: 'DevOps / Calidad',
        subtitle: 'Contenedores, CI/CD y verificación automatizada',
        items: ['Docker & Compose', 'GitHub Actions CI/CD', 'Nginx', 'Linux', 'Jest / Vitest', 'Pytest / node:test', 'Ruff / ESLint', 'Swagger / OpenAPI'],
        principle: 'Cada repositorio debe poder probarse y desplegarse de forma determinista.'
      }
    ],
    en: [
      {
        id: 'backend',
        title: 'Backend / Architecture & AppSec',
        subtitle: 'APIs, async queues, relational modeling, and security',
        items: [
          'NestJS 11',
          'Express 4',
          'FastAPI',
          'Prisma 6 / TypeORM',
          'PostgreSQL 16',
          'Redis + BullMQ',
          'JWT HttpOnly / RBAC',
          'Helmet / Rate Limit',
          'Zod / Joi'
        ],
        principle: 'Shared contracts, multi-tenant isolation, and strict boundary validation.'
      },
      {
        id: 'frontend',
        title: 'Frontend / Mobile',
        subtitle: 'Reactive UIs, offline-first mobile, and SSG',
        items: ['React 19', 'TypeScript Strict', 'Astro 7', 'Tailwind CSS v4', 'React Native (Expo)', 'SQLite + Drizzle ORM', 'Zustand', 'TanStack Query'],
        principle: 'Minimal client JavaScript, predictable state, and WCAG AA accessibility.'
      },
      {
        id: 'vision',
        title: 'Computer Vision / AI',
        subtitle: 'Geometric inspection and explainable Deep Learning',
        items: ['OpenCV', 'SIFT + RANSAC', 'Hu Moments', 'TensorFlow / Keras', 'ResNet50V2', 'Grad-CAM', 'NumPy', 'Gradio'],
        principle: 'Reproducible benchmarks under perturbations and visual explainability.'
      },
      {
        id: 'quality',
        title: 'DevOps / Quality',
        subtitle: 'Containers, CI/CD, and automated verification',
        items: ['Docker & Compose', 'GitHub Actions CI/CD', 'Nginx', 'Linux', 'Jest / Vitest', 'Pytest / node:test', 'Ruff / ESLint', 'Swagger / OpenAPI'],
        principle: 'Every repository should be deterministic to test, build, and deploy.'
      }
    ]
  }
};
