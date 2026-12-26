'use client';

import { useRef, useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import { SketchDots } from './SketchDots';

type Slide = {
  image: StaticImageData;
  alt: string;
  title: string;
  description: string;
  role?: string;
  tab?: string;
};

type Props = {
  slides: Slide[];
  labels: { screens: string; previous: string; next: string; scroll: string };
};

export function ShotCarousel({ slides, labels }: Props) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  // El desplazamiento es nativo (scroll-snap), así que en móvil también funciona con el dedo
  const goTo = (i: number) => {
    const el = track.current;
    if (!el) return;
    const target = (i + slides.length) % slides.length;
    el.scrollTo({ left: target * el.clientWidth });
  };

  const onScroll = () => {
    const el = track.current;
    if (el) setActive(Math.round(el.scrollLeft / el.clientWidth));
  };

  const arrow =
    'flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink text-lg transition hover:bg-ink hover:text-paper';

  // Con pestañas, los nombres de pantalla que se listan son los de la pestaña activa
  const tabs = [...new Set(slides.flatMap((slide) => slide.tab ?? []))];
  const activeTab = slides[active].tab;
  const visible = slides
    .map((slide, i) => ({ title: slide.title, tab: slide.tab, i }))
    .filter((slide) => slide.tab === activeTab);

  // El aviso solo hace falta si alguna captura es más alta que el marco
  const scrolls = slides.some(({ image }) => image.height / image.width > 0.66);

  return (
    <div role="group" aria-roledescription="carousel" aria-label={labels.screens}>
      {tabs.length > 0 && (
        <div className="mb-6 flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => goTo(slides.findIndex((slide) => slide.tab === tab))}
              aria-current={tab === activeTab ? 'true' : undefined}
              className={`cursor-pointer rounded-full border-2 border-ink px-4 py-1.5 text-sm font-semibold transition ${
                tab === activeTab ? 'bg-ink text-paper' : 'hover:bg-ink/10'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-6">
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          {visible.map(({ title, i }) => (
            <button
              key={title}
              type="button"
              onClick={() => goTo(i)}
              aria-current={i === active ? 'true' : undefined}
              className={`cursor-pointer border-b-2 pb-1 text-sm font-semibold transition ${
                i === active
                  ? 'border-terracotta text-terracotta'
                  : 'border-transparent text-ink/60 hover:text-ink'
              }`}
            >
              {title}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <span className="font-hand text-2xl text-terracotta" aria-live="polite">
            {active + 1} / {slides.length}
          </span>
          <button
            type="button"
            onClick={() => goTo(active - 1)}
            aria-label={labels.previous}
            className={`cursor-pointer ${arrow}`}
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => goTo(active + 1)}
            aria-label={labels.next}
            className={`cursor-pointer ${arrow}`}
          >
            →
          </button>
        </div>
      </div>

      <div
        ref={track}
        onScroll={onScroll}
        className="mt-10 flex snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] motion-reduce:scroll-auto [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((slide, i) => (
          <div
            key={slide.title}
            inert={i !== active}
            className="flex w-full shrink-0 snap-center flex-col pb-4 pr-4"
          >
            {slide.role && (
              <p className="font-hand text-2xl text-terracotta">{slide.role}</p>
            )}
            <h3 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
              {slide.title}
            </h3>
            <p className="mb-8 mt-3 max-w-2xl text-lg text-ink/75">{slide.description}</p>

            <div className="overflow-hidden rounded-xl border-2 border-ink bg-paper shadow-[10px_10px_0_0] shadow-mustard">
              <div className="border-b-2 border-ink px-4 py-3">
                <SketchDots />
              </div>
              {/* Captura completa: se recorre con scroll dentro del marco */}
              <div
                tabIndex={0}
                role="region"
                aria-label={`${slide.title}: ${labels.scroll}`}
                data-lenis-prevent
                className="max-h-[min(70vh,720px)] overflow-y-auto bg-ink"
              >
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  sizes="(min-width: 1152px) 1088px, 100vw"
                  className="h-auto w-full"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
      {scrolls && (
        <p className="mt-4 hidden text-sm text-ink/60 md:block">{labels.scroll}</p>
      )}
    </div>
  );
}
