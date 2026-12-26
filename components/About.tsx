'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function About({ paragraphs }: { paragraphs: string[] }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-p]', {
          y: 28,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.15,
          scrollTrigger: { trigger: root.current, start: 'top 75%' },
        });
      });
    },
    { scope: root }
  );

  return (
    <div ref={root} className="mt-12 grid gap-10 md:grid-cols-12">
      {/* Espacio reservado para la foto (luego la agregas) */}
      <div className="md:col-span-4">
        <div
          aria-hidden="true"
          className="aspect-[4/5] w-full max-w-xs rounded-xl border-2 border-dashed border-ink/25"
        />
      </div>

      <div className="space-y-5 text-lg text-ink/80 md:col-span-8 md:max-w-2xl">
        {paragraphs.map((p) => (
          <p key={p} data-p>
            {p}
          </p>
        ))}
      </div>
    </div>
  );
}
