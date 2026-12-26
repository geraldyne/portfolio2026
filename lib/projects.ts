import type { Locale } from '@/lib/i18n';

export type Project = {
  slug: string;
  company: string;
  image: string;
  imageFit?: 'cover' | 'contain'; // 'contain' para portadas con fondo transparente
  size: 'large' | 'small';
  accent: string; // color de la paleta (clase Tailwind)
  tags: string[];
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
};

// El orden de esta lista es el orden en la home: por empresa (la más reciente primero)
// y, dentro de cada una, primero los de más peso técnico
export const projects: Project[] = [
  {
    slug: 'rewards-hub',
    company: 'OneBullEx',
    image: '/projects/rewards-hub.png',
    size: 'large',
    accent: 'border-terracotta',
    tags: ['Next.js', 'TypeScript', 'REST API', 'i18n'],
    title: {
      en: 'Rewards Hub & Prize Wheel',
      es: 'Rewards Hub y Ruleta de premios',
    },
    summary: {
      en: 'Points, vouchers, events and a prize wheel with full lifecycle handling: API integration, state sync, reward feedback and history.',
      es: 'Puntos, vouchers, eventos y una ruleta de premios con ciclo completo: integración con API, sincronización de estado, feedback de recompensa e historial.',
    },
  },
  {
    slug: 'campaign-template',
    company: 'OneBullEx',
    image: '/projects/campaigns-template/new-design.png',
    size: 'large',
    accent: 'border-coral',
    tags: ['Next.js', 'Headless WordPress', 'PHP', 'ACF Pro', 'Polylang', 'ISR'],
    title: {
      en: 'Campaign Template',
      es: 'Template de campañas',
    },
    summary: {
      en: 'One reusable template for every campaign, managed from a headless WordPress CMS so marketing can edit content and show or hide sections without code changes.',
      es: 'Un solo template para todas las campañas, gestionado desde un WordPress headless para que marketing edite el contenido y muestre u oculte secciones sin cambios de código.',
    },
  },
  {
    slug: 'headless-cms',
    company: 'OneBullEx',
    image: '/projects/headless-cms/blog.png',
    size: 'small',
    accent: 'border-cobalt',
    tags: ['Next.js', 'Headless WordPress', 'PHP', 'REST API', 'ACF', 'Polylang', 'SEO'],
    title: {
      en: 'Headless CMS with WordPress',
      es: 'Headless CMS con WordPress',
    },
    summary: {
      en: 'Headless WordPress with a custom API and crypto content recommendations for Blog, Spartans Academy, Explore and News, plus the Next.js interface for the first three.',
      es: 'WordPress headless con API a medida y recomendaciones de contenido crypto para Blog, Spartans Academy, Explore y News, además de la interfaz en Next.js de las tres primeras.',
    },
  },
  {
    slug: 'help-center',
    company: 'OneBullEx',
    image: '/projects/announcement/help-center.png',
    size: 'large',
    accent: 'border-mustard',
    tags: ['Next.js', 'WordPress', 'PHP', 'REST API', 'Zendesk', 'Google Analytics 4'],
    title: {
      en: 'Announcement & Help Center',
      es: 'Anuncios y Centro de ayuda',
    },
    summary: {
      en: 'Zendesk content synchronized with WordPress through custom services, so announcements and support articles are also available where Zendesk is restricted.',
      es: 'Contenido de Zendesk sincronizado con WordPress mediante servicios a medida, para que los anuncios y artículos de ayuda también estén disponibles donde Zendesk está restringido.',
    },
  },
  {
    slug: 'trust-centre',
    company: 'OneBullEx',
    image: '/projects/trust-centre.png',
    size: 'small',
    accent: 'border-moss',
    tags: ['Next.js', 'TronGrid', 'On-chain data', 'SEO'],
    title: {
      en: 'Trust Centre & Protection Fund',
      es: 'Trust Centre y Fondo de Protección',
    },
    summary: {
      en: 'Security and verification hub with proof of reserves, security guides and official channels, plus a public protection fund page with balances read live from the blockchain.',
      es: 'Centro de seguridad y verificación con prueba de reservas, guías de seguridad y canales oficiales, más una página pública del fondo de protección con saldos leídos en vivo desde la blockchain.',
    },
  },
  {
    slug: 'amaia',
    company: 'Creed&Bear',
    image: '/projects/amaia/cover.png',
    imageFit: 'contain',
    size: 'large',
    accent: 'border-cobalt',
    tags: ['Vue 3', 'JavaScript', 'Vite', 'React 19', 'Redux', 'ApexCharts', 'Jest'],
    title: {
      en: 'AMAIA',
      es: 'AMAIA',
    },
    summary: {
      en: 'AI-powered investment platform where users invest in algorithms and follow their performance: landing page, investor dashboard and admin panel.',
      es: 'Plataforma de inversión con IA donde los usuarios invierten en algoritmos y siguen su rendimiento: landing, dashboard del inversor y panel de administración.',
    },
  },
];
