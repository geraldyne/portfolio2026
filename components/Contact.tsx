'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Props = {
  text: string;
  emailLabel: string;
  linkedinLabel: string;
};

const EMAIL = 'geraldynegarcia@gmail.com';
const LINKEDIN = 'https://www.linkedin.com/in/geraldyne-garc%C3%ADa';

export function Contact({ text, emailLabel, linkedinLabel }: Props) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-c]', {
          y: 28,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.12,
          scrollTrigger: { trigger: root.current, start: 'top 75%' },
        });
      });
    },
    { scope: root }
  );

  return (
    <div ref={root} className="mt-12">
      <p data-c className="max-w-xl text-lg text-ink/80">
        {text}
      </p>

      <a
        data-c
        href={`mailto:${EMAIL}`}
        className="group mt-10 inline-block break-all font-display text-3xl font-extrabold tracking-tight md:text-6xl"
        aria-label={`${emailLabel}: ${EMAIL}`}
      >
        <span className="bg-gradient-to-r from-terracotta to-terracotta bg-[length:0%_3px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-500 group-hover:bg-[length:100%_3px]">
          {EMAIL}
        </span>
      </a>

      <div data-c className="mt-8 flex flex-wrap gap-6 text-sm font-semibold">
        <a
          href={LINKEDIN}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border-2 border-ink px-5 py-2 transition hover:bg-ink hover:text-paper"
        >
          {linkedinLabel} ↗
        </a>
      </div>
    </div>
  );
}
