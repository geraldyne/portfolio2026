import type { Locale } from '@/lib/i18n';

export type Job = {
  id: string;
  company: string;
  place: string;
  period: Record<Locale, string>;
  role: Record<Locale, string>;
  points: Record<Locale, string[]>;
  extra?: { title: Record<Locale, string>; points: Record<Locale, string[]> }; // bloque aparte, p. ej. infraestructura
  project?: { slug: string; name: string }; // proyecto de lib/projects.ts que se enlaza aquí
};

export const experience: Job[] = [
  {
    id: 'onebullex',
    company: 'OneBullEx',
    place: 'Dubai, UAE',
    period: { en: '09/2025 – Present', es: '09/2025 – Presente' },
    role: { en: 'Senior Frontend Engineer', es: 'Ingeniera Frontend Senior' },
    points: {
      en: [
        'Points Center, Rewards Hub and a prize wheel with full reward lifecycle handling.',
        'Reusable campaign template managed from WordPress, with a URL for each language.',
        'Multi-language architecture in 5 languages, with i18n routing and localized content.',
        'Headless WordPress with custom REST endpoints, and server-side SEO in Next.js (hreflang, JSON-LD, sitemaps, ISR).',
        'Trust Centre with live on-chain balances, and Zendesk content synchronized with WordPress for the Help Center.',
      ],
      es: [
        'Points Center, Rewards Hub y una ruleta de premios con ciclo completo de recompensas.',
        'Template de campañas reutilizable gestionado desde WordPress, con una URL por idioma.',
        'Arquitectura multilenguaje en 5 idiomas, con rutas i18n y contenido localizado.',
        'WordPress headless con endpoints REST a medida y SEO en el servidor con Next.js (hreflang, JSON-LD, sitemaps, ISR).',
        'Trust Centre con saldos on-chain en vivo y contenido de Zendesk sincronizado con WordPress para el Centro de ayuda.',
      ],
    },
    extra: {
      title: { en: 'CMS infrastructure & servers', es: 'Infraestructura del CMS y servidores' },
      points: {
        en: [
          'Set up and maintained WordPress on Linux servers in Alibaba Cloud, with Nginx, PHP-FPM and MariaDB.',
          'Managed separate testing and production environments, multiple domains, SSL certificates and PHP upgrades.',
          'Handled WordPress hardening, security monitoring and log analysis, working with DevOps, backend and QA.',
        ],
        es: [
          'Instalé y mantuve WordPress en servidores Linux de Alibaba Cloud, con Nginx, PHP-FPM y MariaDB.',
          'Gestioné entornos separados de pruebas y producción, varios dominios, certificados SSL y actualizaciones de PHP.',
          'Me encargué del hardening de WordPress, el monitoreo de seguridad y el análisis de logs, junto a DevOps, backend y QA.',
        ],
      },
    },
  },
  {
    id: 'creed-bear',
    company: 'Creed&Bear',
    place: 'Dubai, UAE',
    period: { en: '05/2023 – 07/2025', es: '05/2023 – 07/2025' },
    role: { en: 'Frontend Developer', es: 'Desarrolladora Frontend' },
    points: {
      en: [
        'Led the frontend of a crypto investment platform with Vue 3 and Vite.',
        'Defined the frontend architecture, mentored juniors and ran code reviews.',
        'Built a shared UI library and worked in a micro-frontend setup.',
        'Performance work with Lighthouse, Sentry monitoring and unit tests with Jest.',
      ],
      es: [
        'Lideré el frontend de una plataforma de inversión crypto con Vue 3 y Vite.',
        'Definí la arquitectura frontend, mentoré juniors e hice code reviews.',
        'Construí una librería UI compartida y trabajé en micro-frontends.',
        'Optimización con Lighthouse, monitoreo con Sentry y tests unitarios con Jest.',
      ],
    },
    project: { slug: 'amaia', name: 'AMAIA' },
  },
  {
    id: 'athmos',
    company: 'Athmos',
    place: 'Venezuela',
    period: { en: '02/2021 – 01/2022', es: '02/2021 – 01/2022' },
    role: { en: 'Full Stack Developer', es: 'Desarrolladora Full Stack' },
    points: {
      en: [
        'Custom CMS in Laravel for an educational platform.',
        'Student-facing enrollment platform with Vue.js and Laravel.',
        'SEO, performance work and deployment.',
      ],
      es: [
        'CMS a medida en Laravel para una plataforma educativa.',
        'Plataforma de matrícula para estudiantes con Vue.js y Laravel.',
        'SEO, optimización de rendimiento y despliegue.',
      ],
    },
  },
  {
    id: 'guayanadev',
    company: 'GuayanaDev',
    place: 'Venezuela',
    period: { en: '05/2020 – 07/2020', es: '05/2020 – 07/2020' },
    role: { en: 'Frontend Developer', es: 'Desarrolladora Frontend' },
    points: {
      en: ['Admin interface in Vue.js for a bottled water distribution system.'],
      es: ['Interfaz administrativa en Vue.js para un sistema de distribución de agua embotellada.'],
    },
  },
];
