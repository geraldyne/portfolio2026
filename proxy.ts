import { NextRequest, NextResponse } from 'next/server';

const LOCALES = ['en', 'es'];

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // /en/... redirige a la URL limpia sin prefijo
  if (pathname === '/en' || pathname.startsWith('/en/')) {
    const url = req.nextUrl.clone();
    url.pathname = pathname.replace(/^\/en/, '') || '/';
    return NextResponse.redirect(url);
  }

  // /es y /es/... pasan directamente
  const hasLocale = LOCALES.some(
    (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`)
  );
  if (hasLocale) return NextResponse.next();

  // Sin prefijo = inglés: se reescribe internamente a /en
  const url = req.nextUrl.clone();
  url.pathname = `/en${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ['/((?!_next|api|favicon.ico|.*\\..*).*)'],
};
