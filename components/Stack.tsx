'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { stack } from '@/lib/stack';
import type { Locale } from '@/lib/i18n';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function Stack({ lang }: { lang: Locale }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('[data-group]').forEach((group) => {
          gsap.from(group.querySelector('[data-rule]'), {
            scaleX: 0,
            transformOrigin: 'left',
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: { trigger: group, start: 'top 85%' },
          });
          gsap.from(group.querySelectorAll('[data-item]'), {
            y: 16,
            opacity: 0,
            duration: 0.6,
            ease: 'power3.out',
            stagger: 0.05,
            scrollTrigger: { trigger: group, start: 'top 85%' },
          });
        });
      });
    },
    { scope: root }
  );

  return (
    <div ref={root} className="mt-12 space-y-12">
      {stack.map((group) => (
        <div key={group.id} data-group className="grid gap-4 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-3">
            <p className="font-hand text-2xl text-terracotta">{group.label[lang]}</p>
            <span data-rule aria-hidden="true" className="mt-2 block h-px w-full bg-ink/30" />
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 md:col-span-9">
            {group.items.map((item) => (
              <li
                key={item}
                data-item
                className="font-display text-2xl font-bold tracking-tight text-ink transition-colors hover:text-terracotta md:text-3xl"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
