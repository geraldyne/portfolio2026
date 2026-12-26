import type { Locale } from '@/lib/i18n';

export type StackGroup = {
  id: string;
  label: Record<Locale, string>;
  items: string[];
};

export const stack: StackGroup[] = [
  {
    id: 'frontend',
    label: { en: 'Frontend', es: 'Frontend' },
    items: ['Next.js', 'React', 'Vue 3', 'TypeScript', 'JavaScript', 'Redux', 'ApexCharts', 'Vite', 'HTML', 'CSS', 'SCSS', 'Bootstrap', 'i18next', 'Axios'],
  },
  {
    id: 'backend',
    label: { en: 'Backend & CMS', es: 'Backend y CMS' },
    items: ['PHP', 'Laravel', 'WordPress (headless)', 'WP-CLI', 'Elementor', 'ACF', 'Polylang', 'Linux', 'Nginx', 'PHP-FPM', 'MariaDB', 'Alibaba Cloud'],
  },
  {
    id: 'quality',
    label: { en: 'Quality & Tooling', es: 'Calidad y herramientas' },
    items: ['Jest', 'Vue Test Utils', 'Sentry', 'Lighthouse', 'Google Analytics 4', 'Figma', 'Git', 'GitHub', 'GitLab'],
  },
  {
    id: 'practices',
    label: { en: 'Practices', es: 'Prácticas' },
    items: ['SEO', 'i18n', 'Performance', 'Accessibility', 'Design systems', 'Micro-frontends', 'Code reviews', 'Agile'],
  },
];
