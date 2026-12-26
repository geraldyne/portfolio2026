import type { StaticImageData } from 'next/image';
import type { Locale } from '@/lib/i18n';

// Import estático: Next toma el ancho y alto reales de cada captura
import rewardsPoints from '@/public/projects/rewards-hub/points task tab.png';
import rewardsVouchers from '@/public/projects/rewards-hub/vouchers tab.png';
import rewardsEvents from '@/public/projects/rewards-hub/events tab.png';
import campaignNew from '@/public/projects/campaigns-template/new-design.png';
import campaignOld from '@/public/projects/campaigns-template/old-design.png';
import blog from '@/public/projects/headless-cms/blog.png';
import spartansAcademy from '@/public/projects/headless-cms/spartans-academy.png';
import spartansArticle from '@/public/projects/headless-cms/spartans-academy-article.png';
import explore from '@/public/projects/headless-cms/explore.png';
import news from '@/public/projects/headless-cms/news.png';
import flashNews from '@/public/projects/headless-cms/flash-news.png';
import trustCentre from '@/public/projects/trust-centre.png';
import protectionFund from '@/public/projects/protection-fund.png';
import announcementCentre from '@/public/projects/announcement/announcement-centre.png';
import announcementArticle from '@/public/projects/announcement/article.png';
import helpCenter from '@/public/projects/announcement/help-center.png';
import amaiaHero from '@/public/projects/amaia/landing/hero.png';
import amaiaPerformance from '@/public/projects/amaia/landing/performance.png';
import amaiaFeatures from '@/public/projects/amaia/landing/features.png';
import amaiaFaq from '@/public/projects/amaia/landing/faq.png';
import amaiaRegister from '@/public/projects/amaia/landing/register.png';
import amaiaDashboard from '@/public/projects/amaia/dashboard/dashboard.png';
import amaiaAlgorithm from '@/public/projects/amaia/dashboard/algorithm-details.png';
import amaiaAlgorithms from '@/public/projects/amaia/dashboard/algorithms.png';
import amaiaSubscription from '@/public/projects/amaia/dashboard/subscription.png';
import amaiaWallet from '@/public/projects/amaia/dashboard/wallet.png';
import amaiaProfile from '@/public/projects/amaia/dashboard/profile-basic.png';
import amaiaSecurity from '@/public/projects/amaia/dashboard/profile-security.png';
import amaiaVerification from '@/public/projects/amaia/dashboard/profile-verification.png';
import adminSignIn from '@/public/projects/amaia/admin/sign-in.png';
import adminTransactions from '@/public/projects/amaia/admin/investor-transactions.png';
import adminSubscription from '@/public/projects/amaia/admin/investor-subscription.png';
import adminPortfolios from '@/public/projects/amaia/admin/investor-portfolios.png';
import adminUsers from '@/public/projects/amaia/admin/users.png';
import adminCreateUser from '@/public/projects/amaia/admin/create-user.png';
import adminAlgorithms from '@/public/projects/amaia/admin/algorithms.png';
import adminCreateAlgorithm from '@/public/projects/amaia/admin/create-algorithm.png';
import adminAlgorithm from '@/public/projects/amaia/admin/algorithm-details.png';

export type Shot = {
  image: StaticImageData;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  tab?: Record<Locale, string>; // agrupa pantallas en pestañas, p. ej. las del sidebar
  role?: Record<Locale, string>; // si tu parte cambia de una pantalla a otra
};

// Cada grupo es un carrusel
export type ShotGroup = {
  id: string;
  title?: Record<Locale, string>; // reemplaza el título "Pantallas"
  intro?: Record<Locale, string>;
  label?: Record<Locale, string>; // p. ej. "Versión 1", junto al título "Pantallas"
  shots: Shot[];
};

export type FlowStep = {
  name: string;
  text: Record<Locale, string>;
};

export type ProjectDetail = {
  role: Record<Locale, string>;
  overview: Record<Locale, string>;
  contribution?: Record<Locale, string[]>; // lo que hiciste tú, separado de lo que incluye el producto
  backend?: Record<Locale, string[]>; // tu parte en WordPress; si existe, contribution pasa a ser la parte de frontend
  highlights: Record<Locale, string[]>;
  flow?: FlowStep[]; // recorrido de los datos, en orden
  groups: ShotGroup[];
};

const cmsAndInterface = { en: 'Headless CMS + interface', es: 'Headless CMS + interfaz' };
const cmsOnly = { en: 'Headless CMS only', es: 'Solo headless CMS' };

// Pestañas de AMAIA: las mismas secciones que su sidebar
const tabDashboard = { en: 'Dashboard', es: 'Dashboard' };
const tabAlgorithms = { en: 'Algorithms', es: 'Algoritmos' };
const tabSubscription = { en: 'Subscription', es: 'Suscripción' };
const tabWallet = { en: 'Wallet', es: 'Wallet' };
const tabProfile = { en: 'Profile', es: 'Perfil' };
const tabAccess = { en: 'Access', es: 'Acceso' };
const tabInvestors = { en: 'Investors', es: 'Inversores' };
const tabUsers = { en: 'Users', es: 'Usuarios' };

// La clave es el slug del proyecto en lib/projects.ts
export const projectDetails: Record<string, ProjectDetail> = {
  'rewards-hub': {
    role: { en: 'Frontend', es: 'Frontend' },
    overview: {
      en: 'Rewards Hub brings the OneBullEx reward programs together in one place. Users complete tasks to earn points, claim vouchers, join events and spin a prize wheel, all from three tabs that share the same header and balance.',
      es: 'Rewards Hub reúne en un solo lugar los programas de recompensas de OneBullEx. Los usuarios completan tareas para ganar puntos, reclaman vouchers, participan en eventos y giran una ruleta de premios, todo desde tres pestañas que comparten cabecera y saldo.',
    },
    contribution: {
      en: [
        'Organized the code by feature, with separate modules for tabs, sections and modals.',
        'Built the flows to claim and activate vouchers, including joint activation of bonuses of the same type.',
        'Combined events created in WordPress with static ones, localized for each language.',
      ],
      es: [
        'Organicé el código por funcionalidad, con módulos separados para pestañas, secciones y modales.',
        'Desarrollé los flujos para reclamar y activar vouchers, incluida la activación conjunta de bonos del mismo tipo.',
        'Combiné los eventos creados en WordPress con otros estáticos, localizados en cada idioma.',
      ],
    },
    highlights: {
      en: [
        'Point tasks grouped into beginner, daily and exclusive.',
        'Prize wheel with API integration, state sync, reward feedback and history.',
        'Vouchers with status, type filter and countdown.',
        'Events with their remaining time.',
      ],
      es: [
        'Tareas de puntos agrupadas en principiante, diarias y exclusivas.',
        'Ruleta de premios con integración de API, sincronización de estado, feedback de recompensa e historial.',
        'Vouchers con estado, filtro por tipo y cuenta regresiva.',
        'Eventos con su tiempo restante.',
      ],
    },
    groups: [
      {
        id: 'main',
        shots: [
          {
            image: rewardsPoints,
            title: { en: 'Point Tasks', es: 'Tareas de puntos' },
            description: {
              en: 'Points summary, tasks by category, the weekly points event, the Lucky Wheel with its history, and an FAQ.',
              es: 'Resumen de puntos, tareas por categoría, el evento semanal de puntos, la ruleta Lucky Wheel con su historial y un FAQ.',
            },
          },
          {
            image: rewardsVouchers,
            title: { en: 'Vouchers', es: 'Vouchers' },
            description: {
              en: 'Trial funds and subscription credits filtered by status and type, with conditions, countdown and a usage guide.',
              es: 'Fondos de prueba y créditos de suscripción filtrados por estado y tipo, con condiciones, cuenta regresiva y guía de uso.',
            },
          },
          {
            image: rewardsEvents,
            title: { en: 'Events', es: 'Eventos' },
            description: {
              en: 'Campaign cards for the current events, with a countdown on those that have an end date.',
              es: 'Tarjetas de campaña de los eventos actuales, con cuenta regresiva en los que tienen fecha de cierre.',
            },
          },
        ],
      },
    ],
  },
  'campaign-template': {
    role: { en: 'Headless CMS and frontend', es: 'Headless CMS y frontend' },
    overview: {
      en: 'Campaigns share the same format, but each one needs different sections and buttons. Instead of building a page for each campaign, I built a single frontend template and, in WordPress, a form with ACF Pro where the team writes the campaign and decides what is shown.',
      es: 'Las campañas comparten el mismo formato, pero cada una necesita secciones y botones distintos. En lugar de construir una página por campaña, desarrollé un único template de frontend y, en WordPress, un formulario con ACF Pro donde el equipo escribe la campaña y decide qué se muestra.',
    },
    contribution: {
      en: [
        'Built a reusable template, so a new campaign does not need its own page.',
        'Added mutual exclusion rules between campaigns.',
        'Implemented server-side SEO: metadata, canonical, hreflang and pages cached with ISR.',
      ],
      es: [
        'Desarrollé un template reutilizable, para que una campaña nueva no necesite su propia página.',
        'Añadí reglas de exclusión mutua entre campañas.',
        'Implementé el SEO en el servidor: metadata, canonical, hreflang y páginas en caché con ISR.',
      ],
    },
    backend: {
      en: [
        'Gave marketing control of banners, tasks, rewards, FAQ and terms, without code changes.',
        'Designed a modular content structure with Custom Post Types, ACF Pro and repeaters.',
        'Developed custom REST endpoints to retrieve campaigns, filter them by visibility and read their configuration.',
        'Set up campaigns in five languages with Polylang, each with its own URL.',
      ],
      es: [
        'Di a marketing el control de banners, tareas, recompensas, FAQ y términos, sin cambios de código.',
        'Diseñé una estructura de contenido modular con Custom Post Types, ACF Pro y repeaters.',
        'Desarrollé endpoints REST a medida para obtener las campañas, filtrarlas por visibilidad y leer su configuración.',
        'Configuré las campañas en cinco idiomas con Polylang, cada una con su propia URL.',
      ],
    },
    highlights: {
      en: [
        'Sections and buttons that can be shown or hidden in each campaign.',
        'Blocks for benefits, tables, rules, FAQ and terms.',
        'Countdown, task cards and event steps.',
        'Sign-up, subscription and share modals.',
      ],
      es: [
        'Secciones y botones que se pueden mostrar u ocultar en cada campaña.',
        'Bloques de beneficios, tablas, reglas, FAQ y términos.',
        'Cuenta regresiva, tarjetas de tareas y pasos del evento.',
        'Modales de registro, suscripción y compartir.',
      ],
    },
    flow: [
      {
        name: 'ACF Pro',
        text: {
          en: 'The team fills in the form, adds blocks with repeaters and chooses what to show.',
          es: 'El equipo rellena el formulario, añade bloques con repeaters y elige qué mostrar.',
        },
      },
      {
        name: 'WordPress',
        text: {
          en: 'Stores the campaign as a headless CMS.',
          es: 'Guarda la campaña como headless CMS.',
        },
      },
      {
        name: 'Frontend',
        text: {
          en: 'The template displays the campaign with only the chosen sections and buttons.',
          es: 'El template muestra la campaña solo con las secciones y los botones elegidos.',
        },
      },
    ],
    groups: [
      {
        id: 'main',
        shots: [
          {
            image: campaignNew,
            title: { en: 'New design', es: 'Diseño nuevo' },
            description: {
              en: 'Each block has its own card, with an optional button in the benefits. This campaign does not use the participation steps.',
              es: 'Cada bloque va en su propia tarjeta, con un botón opcional en los beneficios. Esta campaña no usa los pasos para participar.',
            },
          },
          {
            image: campaignOld,
            title: { en: 'Previous design', es: 'Diseño anterior' },
            description: {
              en: 'A campaign with the "How to Participate" steps, some with a button, followed by benefits, rules, FAQ and terms.',
              es: 'Una campaña con los pasos de "How to Participate", algunos con botón, seguidos de beneficios, reglas, FAQ y términos.',
            },
          },
        ],
      },
    ],
  },
  'headless-cms': {
    role: {
      en: 'Headless CMS and frontend (CMS only for News)',
      es: 'Headless CMS y frontend (en News, solo el CMS)',
    },
    overview: {
      en: 'The OneBullEx content sections run on WordPress as a headless CMS: content is managed in WordPress and shown on the site by a separate frontend. I built the headless CMS for Blog, Spartans Academy, Explore and News, and also the interface for the first three.',
      es: 'Las secciones de contenido de OneBullEx funcionan con WordPress como headless CMS: el contenido se gestiona en WordPress y un frontend independiente lo muestra en la web. Desarrollé el headless CMS de Blog, Spartans Academy, Explore y News, y también la interfaz de las tres primeras.',
    },
    contribution: {
      en: [
        'Used slugs shared across languages, so switching language opens the translated article instead of a 404.',
        'In the Blog, adapted image URLs to the domain serving the page, so the same content works on every brand domain.',
        'Cached pages with ISR, so they load like static pages and stay up to date with the CMS.',
        'In Spartans Academy, added structured data (JSON-LD) for articles, categories and breadcrumbs, plus its own sitemap.',
      ],
      es: [
        'Usé slugs compartidos entre idiomas, para que al cambiar de idioma se abra el artículo traducido y no un 404.',
        'En el Blog, adapté las URLs de las imágenes al dominio que sirve la página, para que el mismo contenido funcione en todos los dominios de la marca.',
        'Guardé las páginas en caché con ISR: cargan como estáticas y se mantienen al día con el CMS.',
        'En Spartans Academy, añadí datos estructurados (JSON-LD) para artículos, categorías y breadcrumbs, además de su propio sitemap.',
      ],
    },
    backend: {
      en: [
        'Built the Academy and Explore CMS from scratch, from the server (Nginx, PHP-FPM, MariaDB) to the API.',
        'Created a recommendation system for crypto content, with scoring by relevance, matching tokens and publication date.',
        'Moved filtering and ranking to the CMS, to reduce the work done in the frontend.',
        'Extended the WordPress REST API with endpoints and fields for localized content, translated URLs and dynamic CTA buttons.',
        'Modeled the content with Custom Post Types, ACF, custom taxonomies and Polylang.',
      ],
      es: [
        'Creé desde cero el CMS de Academy y Explore, desde el servidor (Nginx, PHP-FPM, MariaDB) hasta la API.',
        'Desarrollé un sistema de recomendación de contenido crypto, con puntuación por relevancia, tokens en común y fecha de publicación.',
        'Llevé el filtrado y el ranking al CMS, para reducir el trabajo del frontend.',
        'Extendí la API REST de WordPress con endpoints y campos para contenido localizado, URLs traducidas y botones CTA dinámicos.',
        'Modelé el contenido con Custom Post Types, ACF, taxonomías a medida y Polylang.',
      ],
    },
    highlights: {
      en: [
        'Headless CMS with WordPress for four content sections.',
        'Next.js interface for Blog, Spartans Academy and Explore.',
        'Search and categories to find content.',
        'Localized URLs and hreflang-ready SEO in all four sections.',
      ],
      es: [
        'Headless CMS con WordPress para cuatro secciones de contenido.',
        'Interfaz en Next.js de Blog, Spartans Academy y Explore.',
        'Buscador y categorías para encontrar el contenido.',
        'URLs localizadas y SEO listo para hreflang en las cuatro secciones.',
      ],
    },
    groups: [
      {
        id: 'main',
        shots: [
          {
            image: blog,
            title: { en: 'Blog', es: 'Blog' },
            role: cmsAndInterface,
            description: {
              en: 'Article grid with search, categories, reading time and pagination.',
              es: 'Cuadrícula de artículos con buscador, categorías, tiempo de lectura y paginación.',
            },
          },
          {
            image: spartansAcademy,
            title: { en: 'Spartans Academy', es: 'Spartans Academy' },
            role: cmsAndInterface,
            description: {
              en: 'Guides about Spartans grouped into sections, with search and category tabs.',
              es: 'Guías sobre Spartans agrupadas en secciones, con buscador y pestañas por categoría.',
            },
          },
          {
            image: spartansArticle,
            title: { en: 'Academy article', es: 'Artículo de Academy' },
            role: cmsAndInterface,
            description: {
              en: 'Article page with headings, tables, share options and recommended reading.',
              es: 'Página de artículo con encabezados, tablas, opciones para compartir y lecturas recomendadas.',
            },
          },
          {
            image: explore,
            title: { en: 'Explore', es: 'Explore' },
            role: cmsAndInterface,
            description: {
              en: 'Article list with category filters, search, pagination and a market overview sidebar.',
              es: 'Lista de artículos con filtros por categoría, buscador, paginación y una barra lateral con el resumen de mercado.',
            },
          },
          {
            image: news,
            title: { en: 'News', es: 'News' },
            role: cmsOnly,
            description: {
              en: 'Crypto news with a cover image, related coins and pagination.',
              es: 'Noticias crypto con imagen de portada, monedas relacionadas y paginación.',
            },
          },
          {
            image: flashNews,
            title: { en: '24h Breaking', es: '24h Breaking' },
            role: cmsOnly,
            description: {
              en: 'Short news items in a timeline, inside the News section.',
              es: 'Noticias breves en una línea de tiempo, dentro de la sección News.',
            },
          },
        ],
      },
    ],
  },
  'trust-centre': {
    role: { en: 'Frontend', es: 'Frontend' },
    overview: {
      en: 'Two connected pages that help users check the platform for themselves. The Trust Centre gathers security information and official channels, and links to the Protection Fund page, where the fund can be verified on-chain.',
      es: 'Dos páginas conectadas que ayudan a los usuarios a comprobar la plataforma por sí mismos. El Trust Centre reúne la información de seguridad y los canales oficiales, y enlaza con la página del Fondo de Protección, donde el fondo se puede verificar on-chain.',
    },
    contribution: {
      en: [
        'Connected the page to TronGrid to read the fund\'s USDT (TRC-20) balances in real time.',
        'Handled the wait for on-chain data by showing the published amount until it arrives.',
        'Kept the wallets in a single configuration file, as the only source of truth.',
        'Linked each wallet to Tronscan, so anyone can verify it.',
      ],
      es: [
        'Conecté la página con TronGrid para leer en tiempo real los saldos USDT (TRC-20) del fondo.',
        'Resolví la espera de los datos on-chain mostrando el importe publicado hasta que llegan.',
        'Mantuve las wallets en un único archivo de configuración, como única fuente de verdad.',
        'Enlacé cada wallet con Tronscan, para que cualquiera pueda verificarla.',
      ],
    },
    highlights: {
      en: [
        'Access to proof of reserves, protection fund, security and official verification.',
        'Fund balance and public wallet address, with a link to the blockchain explorer.',
        'Official website, email and social channels to help avoid impersonation.',
        'Expandable FAQ on both pages.',
      ],
      es: [
        'Acceso a prueba de reservas, fondo de protección, seguridad y verificación oficial.',
        'Saldo del fondo y dirección pública de la wallet, con enlace al explorador de blockchain.',
        'Web, correo y redes oficiales para ayudar a evitar suplantaciones.',
        'FAQ desplegable en ambas páginas.',
      ],
    },
    groups: [
      {
        id: 'main',
        shots: [
          {
            image: trustCentre,
            title: { en: 'Trust Centre', es: 'Trust Centre' },
            description: {
              en: 'Overview page with the reserve snapshot, protection fund, security guides, official channels and an FAQ.',
              es: 'Página general con el resumen de reservas, el fondo de protección, guías de seguridad, canales oficiales y un FAQ.',
            },
          },
          {
            image: protectionFund,
            title: { en: 'Protection Fund', es: 'Fondo de Protección' },
            description: {
              en: 'Fund detail page with the public wallet address, its highlights and questions about coverage.',
              es: 'Página de detalle del fondo con la dirección pública de la wallet, sus puntos clave y preguntas sobre la cobertura.',
            },
          },
        ],
      },
    ],
  },
  'help-center': {
    role: { en: 'WordPress services and frontend', es: 'Servicios de WordPress y frontend' },
    overview: {
      en: 'Zendesk is not accessible in every region, so announcements and support articles could not depend on it alone. I designed a solution where the team keeps writing in Zendesk, the backend sends the content to my WordPress services, and the OneBullEx site shows it from there.',
      es: 'Zendesk no es accesible en todas las regiones, así que los anuncios y artículos de ayuda no podían depender solo de él. Diseñé una solución en la que el equipo sigue escribiendo en Zendesk, el backend envía el contenido a mis servicios de WordPress y la web de OneBullEx lo muestra desde ahí.',
    },
    contribution: {
      en: [
        'Built the interface of the Announcement Centre and Help Center.',
        'Made article links open in the right place for each domain: Zendesk or the site itself.',
        'Defined Google Analytics 4 events for searches, article clicks, self-service and sharing, including where the user came from.',
        'Added server-side metadata to all 7 Help Center routes.',
      ],
      es: [
        'Desarrollé la interfaz del Centro de anuncios y del Centro de ayuda.',
        'Hice que los enlaces a los artículos se abran en el sitio correcto según el dominio: Zendesk o la propia web.',
        'Definí eventos de Google Analytics 4 para búsquedas, clics en artículos, autoservicio y compartir, con el origen del usuario.',
        'Añadí metadata en el servidor a las 7 rutas del Centro de ayuda.',
      ],
    },
    backend: {
      en: [
        'Designed the synchronization with WordPress as the local copy and Zendesk as the single source of truth.',
        'Developed REST endpoints to synchronize articles, categories, sections and tags.',
        'Prevented duplicates with upserts and external ID mapping, with support for each language.',
        'Reproduced the Zendesk hierarchy in WordPress with Custom Post Types, taxonomies and relationships.',
        'Agreed the API contracts with the backend team and validated data consistency together.',
      ],
      es: [
        'Diseñé la sincronización con WordPress como copia local y Zendesk como única fuente de verdad.',
        'Desarrollé endpoints REST para sincronizar artículos, categorías, secciones y etiquetas.',
        'Evité duplicados con upserts y mapeo de IDs externos, con soporte para cada idioma.',
        'Reproduje la jerarquía de Zendesk en WordPress con Custom Post Types, taxonomías y relaciones.',
        'Acordé los contratos de API con el equipo de backend y validamos juntos la consistencia de los datos.',
      ],
    },
    highlights: {
      en: [
        'Announcement Centre with categories, search and pagination.',
        'Article pages with related articles from the same category.',
        'Help Center with search, self-service shortcuts, recommended articles and FAQ by topic.',
      ],
      es: [
        'Centro de anuncios con categorías, buscador y paginación.',
        'Páginas de artículo con otros artículos de la misma categoría.',
        'Centro de ayuda con buscador, accesos de autoservicio, artículos recomendados y FAQ por tema.',
      ],
    },
    flow: [
      {
        name: 'Zendesk',
        text: { en: 'Articles are written here.', es: 'Aquí se escriben los artículos.' },
      },
      {
        name: 'Backend',
        text: {
          en: 'Sends the posts to the WordPress services.',
          es: 'Envía los posts a los servicios de WordPress.',
        },
      },
      {
        name: 'WordPress',
        text: {
          en: 'Receives and stores the posts.',
          es: 'Recibe y almacena los posts.',
        },
      },
      {
        name: 'Backend',
        text: {
          en: 'Reads the posts from WordPress and delivers them.',
          es: 'Lee los posts desde WordPress y los entrega.',
        },
      },
      {
        name: 'Frontend',
        text: {
          en: 'Shows them in the Announcement Centre and Help Center.',
          es: 'Los muestra en los centros de anuncios y de ayuda.',
        },
      },
    ],
    groups: [
      {
        id: 'main',
        shots: [
          {
            image: announcementCentre,
            title: { en: 'Announcement Centre', es: 'Centro de anuncios' },
            description: {
              en: 'Latest announcements with their category and date, side navigation by category, search and pagination.',
              es: 'Últimos anuncios con su categoría y fecha, navegación lateral por categorías, buscador y paginación.',
            },
          },
          {
            image: announcementArticle,
            title: { en: 'Article', es: 'Artículo' },
            description: {
              en: 'Article page with rich content such as tables, a share button, articles from the same category and access to support.',
              es: 'Página de artículo con contenido enriquecido como tablas, botón para compartir, artículos de la misma categoría y acceso a soporte.',
            },
          },
          {
            image: helpCenter,
            title: { en: 'Help Center', es: 'Centro de ayuda' },
            description: {
              en: 'Article search, self-service shortcuts, recommended articles, topics and an FAQ organized by category.',
              es: 'Buscador de artículos, accesos de autoservicio, artículos recomendados, temas y un FAQ organizado por categorías.',
            },
          },
        ],
      },
    ],
  },
  amaia: {
    role: { en: 'Frontend Developer', es: 'Desarrolladora Frontend' },
    overview: {
      en: 'AMAIA (Asset Manager Artificial Intelligence Application) is Creed&Bear\'s financial asset management platform. It aims to make complex markets such as crypto more accessible: users choose an algorithm, allocate funds and follow its performance. The project has three parts: a public landing page, the investor dashboard and an internal admin panel.',
      es: 'AMAIA (Asset Manager Artificial Intelligence Application) es la plataforma de gestión de activos financieros de Creed&Bear. Busca hacer más accesibles mercados complejos como el crypto: el usuario elige un algoritmo, asigna fondos y sigue su rendimiento. El proyecto tiene tres partes: una landing pública, el dashboard del inversor y un panel de administración interno.',
    },
    contribution: {
      en: [
        'Led a team of two people.',
        'Developed the landing page, the investor dashboard and the admin panel.',
        'Built the common components: buttons, tables, charts and cards.',
        'Wrote tests with Jest.',
        'Worked from the designs created by the UX/UI designer.',
      ],
      es: [
        'Lideré a un equipo de dos personas.',
        'Desarrollé la landing, el dashboard del inversor y el panel de administración.',
        'Desarrollé los componentes comunes: botones, tablas, gráficas y cards.',
        'Escribí tests con Jest.',
        'Trabajé a partir de los diseños de la UX/UI designer.',
      ],
    },
    highlights: {
      en: [
        'Real-time performance and net asset value charts.',
        'Investing, withdrawing and reallocating funds between algorithms.',
        'Algorithm catalog with risk and minimum investment filters, in list or carousel view.',
        'Subscription plans, billing history and identity verification (KYC).',
        'Admin panel with CRUD modules, JWT authentication with cookies and CSRF protection.',
      ],
      es: [
        'Gráficos de rendimiento y valor neto de los activos en tiempo real.',
        'Inversión, retiro y redistribución de fondos entre algoritmos.',
        'Catálogo de algoritmos con filtros por riesgo e inversión mínima, en vista de lista o carrusel.',
        'Planes de suscripción, historial de facturación y verificación de identidad (KYC).',
        'Panel de administración con módulos CRUD, autenticación JWT con cookies y protección CSRF.',
      ],
    },
    groups: [
      {
        id: 'landing',
        title: { en: 'Landing page', es: 'Landing page' },
        intro: {
          en: 'The public entry point: it explains what AMAIA offers and leads visitors to register.',
          es: 'La entrada pública: explica qué ofrece AMAIA y lleva al visitante hasta el registro.',
        },
        shots: [
          {
            image: amaiaHero,
            title: { en: 'Hero', es: 'Portada' },
            description: {
              en: 'Main message with a preview of the dashboard and access to sign up.',
              es: 'Mensaje principal con una vista previa del dashboard y acceso al registro.',
            },
          },
          {
            image: amaiaPerformance,
            title: { en: 'Performance monitoring', es: 'Monitoreo del rendimiento' },
            description: {
              en: 'Introduces account and algorithm tracking using pieces of the real interface.',
              es: 'Presenta el seguimiento de la cuenta y de los algoritmos con piezas de la propia interfaz.',
            },
          },
          {
            image: amaiaFeatures,
            title: { en: 'Features', es: 'Funcionalidades' },
            description: {
              en: 'The three main features: investing in algorithms, managing the wallet and tracking investments.',
              es: 'Las tres funciones principales: invertir en algoritmos, gestionar la wallet y seguir las inversiones.',
            },
          },
          {
            image: amaiaFaq,
            title: { en: 'FAQ', es: 'FAQ' },
            description: {
              en: 'Expandable questions about registration, security and 2FA, to resolve doubts before signing up.',
              es: 'Preguntas desplegables sobre registro, seguridad y 2FA, para resolver dudas antes de registrarse.',
            },
          },
          {
            image: amaiaRegister,
            title: { en: 'Register', es: 'Registro' },
            description: {
              en: 'Final call to action, contact details and newsletter sign-up.',
              es: 'Llamada a la acción final, datos de contacto y suscripción al boletín.',
            },
          },
        ],
      },
      {
        id: 'dashboard',
        title: { en: 'Investor dashboard', es: 'Dashboard del inversor' },
        intro: {
          en: 'Built with Vue 3, JavaScript and Vite. The tabs follow the sections of its sidebar.',
          es: 'Desarrollado con Vue 3, JavaScript y Vite. Las pestañas siguen las secciones de su sidebar.',
        },
        shots: [
          {
            image: amaiaDashboard,
            tab: tabDashboard,
            title: { en: 'Overview', es: 'Resumen' },
            description: {
              en: 'Performance, net asset value, risk level and transactions, with a chart that can be filtered by period.',
              es: 'Rendimiento, valor neto, nivel de riesgo y transacciones, con un gráfico que se filtra por periodo.',
            },
          },
          {
            image: amaiaAlgorithm,
            tab: tabDashboard,
            title: { en: 'Algorithm details', es: 'Detalle del algoritmo' },
            description: {
              en: 'Performance history by month and year, a panel to increase or reduce the investment, and the allocation history.',
              es: 'Historial de rendimiento por mes y año, un panel para aumentar o reducir la inversión y el historial de asignaciones.',
            },
          },
          {
            image: amaiaAlgorithms,
            tab: tabAlgorithms,
            title: { en: 'Algorithm catalog', es: 'Catálogo de algoritmos' },
            description: {
              en: 'Algorithms by category with search, filters, sorting and two views. Each card shows its status and lets the user invest.',
              es: 'Algoritmos por categoría con buscador, filtros, orden y dos vistas. Cada tarjeta muestra su estado y permite invertir.',
            },
          },
          {
            image: amaiaSubscription,
            tab: tabSubscription,
            title: { en: 'Plans and billing', es: 'Planes y facturación' },
            description: {
              en: 'Current plan, plan comparison, the algorithms included in each one and the billing history.',
              es: 'Plan actual, comparación de planes, los algoritmos incluidos en cada uno y el historial de facturación.',
            },
          },
          {
            image: amaiaWallet,
            tab: tabWallet,
            title: { en: 'Balance and wallets', es: 'Saldo y wallets' },
            description: {
              en: 'Available, blocked and invested balance, transactions, connected wallets and portfolio distribution.',
              es: 'Saldo disponible, bloqueado e invertido, transacciones, wallets conectadas y distribución del portafolio.',
            },
          },
          {
            image: amaiaProfile,
            tab: tabProfile,
            title: { en: 'Basic information', es: 'Información básica' },
            description: {
              en: 'Account setup progress, user details that can be hidden and the platform language.',
              es: 'Progreso de configuración de la cuenta, datos del usuario que se pueden ocultar e idioma de la plataforma.',
            },
          },
          {
            image: amaiaSecurity,
            tab: tabProfile,
            title: { en: 'Security', es: 'Seguridad' },
            description: {
              en: 'Phone and email authentication, password, anti-phishing code and 2FA.',
              es: 'Autenticación por teléfono y correo, contraseña, código antiphishing y 2FA.',
            },
          },
          {
            image: amaiaVerification,
            tab: tabProfile,
            title: { en: 'Verification', es: 'Verificación' },
            description: {
              en: 'Start of the KYC process, the features available to verified accounts and an FAQ.',
              es: 'Inicio del proceso KYC, las funciones disponibles para cuentas verificadas y un FAQ.',
            },
          },
        ],
      },
      {
        id: 'admin',
        title: { en: 'Admin panel', es: 'Panel de administración' },
        intro: {
          en: 'Internal tool to manage investors, users and algorithms. Built with React 19, Redux and ApexCharts. Sensitive data is covered in these screenshots.',
          es: 'Herramienta interna para gestionar inversores, usuarios y algoritmos. Desarrollada con React 19, Redux y ApexCharts. Los datos sensibles están tapados en estas capturas.',
        },
        shots: [
          {
            image: adminSignIn,
            tab: tabAccess,
            title: { en: 'Sign in', es: 'Inicio de sesión' },
            description: {
              en: 'Administrator access with JWT, cookies and CSRF protection.',
              es: 'Acceso de administradores con JWT, cookies y protección CSRF.',
            },
          },
          {
            image: adminTransactions,
            tab: tabInvestors,
            title: { en: 'Transactions', es: 'Transacciones' },
            description: {
              en: 'Investor profile with verification status, option to block access and the list of transactions.',
              es: 'Ficha del inversor con su estado de verificación, opción de bloquear el acceso y lista de transacciones.',
            },
          },
          {
            image: adminSubscription,
            tab: tabInvestors,
            title: { en: 'Subscription details', es: 'Detalle de suscripción' },
            description: {
              en: 'Active plan and history, with actions to edit the expiration date or cancel the subscription.',
              es: 'Plan activo e historial, con acciones para editar el vencimiento o cancelar la suscripción.',
            },
          },
          {
            image: adminPortfolios,
            tab: tabInvestors,
            title: { en: 'Portfolios', es: 'Portafolios' },
            description: {
              en: 'The investor\'s portfolios with their status, amount, and creation and update dates.',
              es: 'Portafolios del inversor con su estado, importe y fechas de creación y actualización.',
            },
          },
          {
            image: adminUsers,
            tab: tabUsers,
            title: { en: 'User list', es: 'Lista de usuarios' },
            description: {
              en: 'Panel users in alphabetical order, with search and their role.',
              es: 'Usuarios del panel en orden alfabético, con buscador y su rol.',
            },
          },
          {
            image: adminCreateUser,
            tab: tabUsers,
            title: { en: 'Create user', es: 'Crear usuario' },
            description: {
              en: 'Side form with email, password, username and role.',
              es: 'Formulario lateral con correo, contraseña, nombre de usuario y rol.',
            },
          },
          {
            image: adminAlgorithms,
            tab: tabAlgorithms,
            title: { en: 'Algorithm list', es: 'Lista de algoritmos' },
            description: {
              en: 'Algorithms with their exchange, risk level and minimum investment.',
              es: 'Algoritmos con su exchange, nivel de riesgo e inversión mínima.',
            },
          },
          {
            image: adminCreateAlgorithm,
            tab: tabAlgorithms,
            title: { en: 'Create algorithm', es: 'Crear algoritmo' },
            description: {
              en: 'Side form to add an algorithm without leaving the list.',
              es: 'Formulario lateral para añadir un algoritmo sin salir de la lista.',
            },
          },
          {
            image: adminAlgorithm,
            tab: tabAlgorithms,
            title: { en: 'Algorithm record', es: 'Ficha del algoritmo' },
            description: {
              en: 'Configuration of each algorithm, with access to edit it.',
              es: 'Configuración de cada algoritmo, con acceso a su edición.',
            },
          },
        ],
      },
    ],
  },
};
