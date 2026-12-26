import type { Dictionary } from '@/lib/i18n';

export async function Footer({ dict }: { dict: Dictionary }) {
  'use cache'; // necesario para usar new Date() al prerenderizar con cacheComponents

  return (
    <footer className="border-t border-ink/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-8 text-sm text-ink/70 md:flex-row md:justify-between">
        <p>© {new Date().getFullYear()} Geraldyne Garcia</p>
        <p>{dict.footer.rights}</p>
      </div>
    </footer>
  );
}