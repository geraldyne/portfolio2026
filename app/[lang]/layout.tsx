import type { Metadata } from 'next';
import { Inter_Tight, Caveat, DM_Sans } from 'next/font/google';
import { notFound } from 'next/navigation';
import '@/app/globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { SmoothScroll } from '@/components/SmoothScroll';
import {
  getDictionary,
  isLocale,
  localizedPath,
  locales,
  type Locale,
} from '@/lib/i18n';

const interTight = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['400', '500', '700', '800'],
});

const caveat = Caveat({
  subsets: ['latin'],
  variable: '--font-caveat',
  weight: ['400', '700'],
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm',
  weight: ['400', '500', '700'],
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = await getDictionary(lang);

  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: {
      canonical: localizedPath(lang),
      languages: {
        en: '/',
        es: '/es',
        'x-default': '/',
      },
    },
  };
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang as Locale);

  return (
    <html
      lang={lang}
      className={`${interTight.variable} ${caveat.variable} ${dmSans.variable}`}
    >
      <body className="bg-paper font-body text-ink antialiased">
        <SmoothScroll>
          <Header lang={lang as Locale} dict={dict} />
          <main>{children}</main>
          <Footer dict={dict} />
        </SmoothScroll>
      </body>
    </html>
  );
}
