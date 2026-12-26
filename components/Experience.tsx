'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { experience } from '@/lib/experience';
import { localizedPath, type Locale } from '@/lib/i18n';

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Props = {
  lang: Locale;
  labels: { view: string; newTab: string };
};

export function Experience({ lang, labels }: Props) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // La línea se dibuja con el scroll
        gsap.from('[data-line-draw]', {
          scaleY: 0,
          transformOrigin: 'top',
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
            start: 'top 70%',
            end: 'bottom 70%',
            scrub: true,
          },
        });

        gsap.utils.toArray<HTMLElement>('[data-job]').forEach((job) => {
          gsap.from(job, {
            y: 40,
            opacity: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: job, start: 'top 80%' },
          });
          gsap.from(job.querySelector('[data-dot]'), {
            scale: 0,
            duration: 0.5,
            ease: 'back.out(2)',
            scrollTrigger: { trigger: job, start: 'top 80%' },
          });
        });
      });
    },
    { scope: root }
  );

  return (
    <div ref={root} className="relative mt-12 pl-8 md:pl-12">
      <span
        aria-hidden="true"
        className="absolute left-[7px] top-2 h-full w-px bg-ink/10 md:left-[11px]"
      />
      <span
        data-line-draw
        aria-hidden="true"
        className="absolute left-[7px] top-2 h-full w-0.5 bg-terracotta md:left-[10px]"
      />

      <ol className="space-y-16">
        {experience.map((job) => (
          <li key={job.id} data-job className="relative">
            <span
              data-dot
              aria-hidden="true"
              className="absolute -left-8 top-2 h-4 w-4 rounded-full border-2 border-terracotta bg-paper md:-left-12 md:h-5 md:w-5"
            />
            <p className="font-hand text-2xl text-terracotta">{job.period[lang]}</p>
            <h3 className="mt-1 font-display text-3xl font-extrabold tracking-tight md:text-4xl">
              {job.company}
            </h3>
            <p className="mt-1 text-ink/70">
              {job.role[lang]} · {job.place}
            </p>
            <ul className="mt-4 max-w-2xl list-disc space-y-2 pl-5 text-ink/80 marker:text-coral">
              {job.points[lang].map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            {job.extra && (
              <>
                <h4 className="mt-6 font-display text-lg font-bold tracking-tight">
                  {job.extra.title[lang]}
                </h4>
                <ul className="mt-2 max-w-2xl list-disc space-y-2 pl-5 text-ink/80 marker:text-coral">
                  {job.extra.points[lang].map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </>
            )}
            {job.project && (
              <a
                href={localizedPath(lang, `/projects/${job.project.slug}`)}
                target="_blank"
                rel="noopener"
                aria-label={`${labels.view}: ${job.project.name} (${labels.newTab})`}
                className="mt-6 inline-flex rounded-full border-2 border-ink px-5 py-2 text-sm font-semibold transition hover:bg-ink hover:text-paper"
              >
                {labels.view}: {job.project.name} ↗
              </a>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
