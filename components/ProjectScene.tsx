'use client';

import { useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import type { Project } from '@/lib/projects';
import { localizedPath, type Locale } from '@/lib/i18n';
import { SketchDots } from './SketchDots';

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Props = {
  project: Project;
  lang: Locale;
  index: number;
  labels: { view: string; newTab: string };
};

export function ProjectScene({ project, lang, index, labels }: Props) {
  const href = localizedPath(lang, `/projects/${project.slug}`);
  const root = useRef<HTMLElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const contain = project.imageFit === 'contain';
  const flip = index % 2 === 1; // alterna izquierda / derecha
  const number = String(index + 1).padStart(2, '0');

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Título y textos por líneas
        gsap.from('[data-line]', {
          yPercent: 110,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.08,
          scrollTrigger: { trigger: root.current, start: 'top 70%' },
        });

        gsap.from('[data-fade]', {
          y: 24,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: { trigger: root.current, start: 'top 60%' },
        });

        // Marco: entra inclinado y se endereza
        gsap.from(frame.current, {
          rotateX: 14,
          y: 70,
          opacity: 0,
          transformPerspective: 1000,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: { trigger: frame.current, start: 'top 85%' },
        });

        // Parallax de la captura dentro del marco
        gsap.fromTo(
          '[data-parallax]',
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: 'none',
            scrollTrigger: {
              trigger: root.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );

        // Número gigante se desplaza más lento
        gsap.to('[data-number]', {
          yPercent: -25,
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      });
    },
    { scope: root }
  );

  // Tilt sutil con el mouse
  const onMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(frame.current, {
      rotateY: x * 6,
      rotateX: -y * 4,
      transformPerspective: 1000,
      duration: 0.5,
      ease: 'power2.out',
    });
  };
  const onLeave = () => {
    gsap.to(frame.current, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.6,
      ease: 'power2.out',
    });
  };

  return (
    <article
      ref={root}
      className="relative grid items-center gap-10 py-20 md:min-h-[90vh] md:grid-cols-12 md:gap-6"
    >
      {/* Número gigante de fondo */}
      <span
        data-number
        aria-hidden="true"
        className={`pointer-events-none absolute top-10 select-none font-display text-[10rem] font-extrabold leading-none text-ink/[0.05] md:text-[18rem] ${
          flip ? 'right-0' : 'left-0'
        }`}
      >
        {number}
      </span>

      {/* Texto */}
      <div
        className={`relative z-10 md:col-span-5 ${
          flip ? 'md:col-start-8 md:row-start-1' : 'md:col-start-1'
        }`}
      >
        <p data-fade className="font-hand text-3xl text-terracotta">
          {number} / {project.company}
        </p>
        <h3 className="mt-2 overflow-hidden pb-2 font-display text-4xl font-extrabold leading-[1] tracking-tight md:text-6xl">
          <span data-line className="block">
            {project.title[lang]}
          </span>
        </h3>
        <p data-fade className="mt-5 max-w-md text-lg text-ink/75">
          {project.summary[lang]}
        </p>
        <ul data-fade className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-ink/20 px-3 py-1 text-xs font-medium"
            >
              {tag}
            </li>
          ))}
        </ul>
        <div data-fade className="mt-8">
          <a
            href={href}
            target="_blank"
            rel="noopener"
            aria-label={`${labels.view}: ${project.title[lang]} (${labels.newTab})`}
            className="inline-flex rounded-full border-2 border-ink px-5 py-2 text-sm font-semibold transition hover:bg-ink hover:text-paper"
          >
            {labels.view} ↗
          </a>
        </div>
      </div>

      {/* Marco de navegador: mismo destino que el botón, por eso queda fuera del tabulador */}
      <a
        href={href}
        target="_blank"
        rel="noopener"
        tabIndex={-1}
        aria-hidden="true"
        className={`relative z-10 block md:col-span-7 ${
          flip ? 'md:col-start-1 md:row-start-1' : 'md:col-start-6'
        }`}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
      >
        <div
          ref={frame}
          className={`overflow-hidden rounded-xl border-2 border-ink bg-paper shadow-[10px_10px_0_0] ${
            flip ? 'shadow-blush' : 'shadow-mustard'
          }`}
        >
          <div className="flex items-center border-b-2 border-ink bg-paper px-4 py-3">
            <SketchDots />
          </div>
          <div
            className={`relative aspect-[16/10] overflow-hidden ${contain ? 'bg-sage/40' : 'bg-ink'}`}
          >
            <div data-parallax className="absolute inset-x-0 -top-[10%] h-[120%]">
              <Image
                src={project.image}
                alt={project.title[lang]}
                fill
                sizes="(min-width: 768px) 58vw, 100vw"
                className={contain ? 'object-contain px-6' : 'object-cover object-top'}
              />
            </div>
          </div>
        </div>
      </a>
    </article>
  );
}
