'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { localizedPath, locales, type Locale } from '@/lib/i18n';

export function LanguageSwitcher({ current }: { current: Locale }) {
  const pathname = usePathname();
  // Quita el prefijo de idioma para obtener la ruta base
  const base = pathname.replace(/^\/(en|es)(?=\/|$)/, '') || '/';

  return (
    <nav aria-label="Language" className="flex items-center text-sm font-semibold">
      {locales.map((l, i) => (
        <span key={l} className="flex items-center">
          <Link
            href={localizedPath(l, base)}
            hrefLang={l}
            aria-current={l === current ? 'true' : undefined}
            className={`-my-3 px-3 py-3 ${
              l === current ? 'text-terracotta' : 'text-ink/50 transition hover:text-ink'
            }`}
          >
            {l.toUpperCase()}
          </Link>
          {i < locales.length - 1 && <span className="text-ink/20">|</span>}
        </span>
      ))}
    </nav>
  );
}
