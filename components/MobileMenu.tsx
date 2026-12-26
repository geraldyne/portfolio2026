'use client';

import { useEffect, useRef, useState } from 'react';

type Props = {
  links: { href: string; label: string }[];
  labels: { open: string; close: string };
};

export function MobileMenu({ links, labels }: Props) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  // Se cierra con Escape o al tocar fuera
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      button.current?.focus();
    };
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  return (
    <div ref={root} className="md:hidden">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(!open)}
        className="-my-2 min-h-11 cursor-pointer rounded-full border-2 border-ink px-4 text-sm font-semibold"
      >
        {open ? labels.close : labels.open}
      </button>

      <nav
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-ink/10 bg-paper px-6 py-4 shadow-lg"
      >
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setOpen(false)}
            className="block py-3 font-display text-2xl font-bold tracking-tight"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </div>
  );
}
