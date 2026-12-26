import Link from 'next/link';
import { LanguageSwitcher } from './LanguageSwitcher';
import { MobileMenu } from './MobileMenu';
import { localizedPath, type Dictionary, type Locale } from '@/lib/i18n';

export function Header({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  // Con la ruta delante, los enlaces también funcionan desde el detalle de un proyecto
  const home = localizedPath(lang);
  const links = [
    { href: `${home}#projects`, label: dict.nav.projects },
    { href: `${home}#experience`, label: dict.nav.experience },
    { href: `${home}#about`, label: dict.nav.about },
    { href: `${home}#stack`, label: dict.nav.stack },
    { href: `${home}#contact`, label: dict.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href={localizedPath(lang)} className="font-display text-lg font-bold tracking-tight">
          GG<span className="text-terracotta">.</span>
        </Link>

        <nav className="hidden gap-6 text-sm font-medium md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="transition hover:text-terracotta">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <LanguageSwitcher current={lang} />
          <MobileMenu
            links={links}
            labels={{ open: dict.nav.openMenu, close: dict.nav.closeMenu }}
          />
        </div>
      </div>
    </header>
  );
}
