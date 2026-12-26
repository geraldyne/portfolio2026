'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

type HeroProps = {
  greeting: string;
  name: string;
  role: string;
  location: string;
  intro: string;
  cta: string;
};

export function Hero({ greeting, name, role, location, intro, cta }: HeroProps) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        tl.from('[data-greeting]', { y: 20, opacity: 0, duration: 0.6 })
          .from('[data-name]', { yPercent: 110, duration: 1 }, '-=0.3')
          .from('[data-meta]', { y: 16, opacity: 0, duration: 0.6 }, '-=0.5')
          .from('[data-intro]', { y: 16, opacity: 0, duration: 0.6 }, '-=0.4')
          .from('[data-cta]', { y: 16, opacity: 0, duration: 0.6 }, '-=0.4');
      });
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      className="mx-auto flex min-h-[85vh] max-w-6xl items-center px-6 pb-24 pt-20"
    >
      <div>
        <p
          data-greeting
          className="text-sm font-medium uppercase tracking-widest text-terracotta"
        >
          {greeting}
        </p>
        <h1 className="mt-4 overflow-hidden pb-2 font-display text-6xl font-extrabold leading-[0.95] tracking-tight md:text-8xl">
          <span data-name className="block">
            {name}
          </span>
        </h1>
        <p data-meta className="mt-6 max-w-xl text-lg font-semibold">
          {role} · {location}
        </p>
        <p data-intro className="mt-3 max-w-xl text-lg text-ink/80">
          {intro}
        </p>
        <a
          data-cta
          href="#projects"
          className="mt-10 inline-flex rounded-full bg-terracotta px-6 py-3 text-sm font-semibold text-paper transition-colors hover:bg-ink"
        >
          {cta}
        </a>
      </div>
    </section>
  );
}
