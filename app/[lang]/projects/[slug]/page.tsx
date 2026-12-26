import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ShotCarousel } from '@/components/ShotCarousel';
import { getDictionary, isLocale, localizedPath } from '@/lib/i18n';
import { projectDetails } from '@/lib/project-details';
import { projects } from '@/lib/projects';

type Props = {
  params: Promise<{ lang: string; slug: string }>;
};

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!isLocale(lang) || !project) return {};

  const path = `/projects/${slug}`;
  return {
    title: `${project.title[lang]} · Geraldyne Garcia`,
    description: project.summary[lang],
    alternates: {
      canonical: localizedPath(lang, path),
      languages: {
        en: localizedPath('en', path),
        es: localizedPath('es', path),
        'x-default': localizedPath('en', path),
      },
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();

  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  const detail = projectDetails[slug];
  if (!project || !detail) notFound();

  const { detail: t } = await getDictionary(lang);
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="mx-auto max-w-6xl px-6 pb-24 pt-12">
      <Link
        href={`${localizedPath(lang)}#projects`}
        className="-my-3 inline-block py-3 text-sm font-semibold text-ink/70 transition hover:text-terracotta"
      >
        ← {t.back}
      </Link>

      <header className="mt-12">
        <p className="font-hand text-3xl text-terracotta">
          {String(index + 1).padStart(2, '0')} / {project.company}
        </p>
        <h1 className="mt-2 max-w-4xl font-display text-4xl font-extrabold leading-none tracking-tight sm:text-5xl md:text-7xl">
          {project.title[lang]}
        </h1>
        <p className="mt-6 text-lg">
          <span className="text-ink/70">{t.role}: </span>
          <strong className="font-bold">{detail.role[lang]}</strong>
        </p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-ink/20 px-3 py-1 text-xs font-medium"
            >
              {tag}
            </li>
          ))}
        </ul>
      </header>

      <div className="mt-16 grid gap-12 border-t border-ink/20 pt-12 md:grid-cols-2">
        <section>
          <h2 className="font-display text-2xl font-bold tracking-tight">{t.overview}</h2>
          <p className="mt-4 text-lg text-ink/80">{detail.overview[lang]}</p>
        </section>
        {detail.contribution && (
          <section>
            <h2 className="font-display text-2xl font-bold tracking-tight">
              {detail.backend ? t.contributionFrontend : t.contribution}
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-ink/80 marker:text-coral">
              {detail.contribution[lang].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        )}
        {detail.backend && (
          <section>
            <h2 className="font-display text-2xl font-bold tracking-tight">{t.backend}</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-ink/80 marker:text-coral">
              {detail.backend[lang].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        )}
        <section className={detail.contribution && !detail.backend ? 'md:col-span-2' : undefined}>
          <h2 className="font-display text-2xl font-bold tracking-tight">{t.highlights}</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-ink/80 marker:text-coral">
            {detail.highlights[lang].map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>

      {detail.flow && (
        <section className="mt-20">
          <h2 className="font-display text-2xl font-bold tracking-tight">{t.flow}</h2>
          <ol className="mt-6 grid gap-6 md:auto-cols-fr md:grid-flow-col">
            {detail.flow.map((step, i) => (
              <li key={i} className="border-t-2 border-ink pt-4">
                <span className="font-hand text-2xl text-terracotta">{i + 1}</span>
                <p className="font-display text-xl font-bold tracking-tight">{step.name}</p>
                <p className="mt-1 text-sm text-ink/75">{step.text[lang]}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {detail.groups.map((group) => (
        <section
          key={group.id}
          aria-label={group.title?.[lang] ?? group.label?.[lang] ?? t.screens}
          className="mt-24"
        >
          <h2 className="flex items-baseline gap-4 font-display text-2xl font-bold tracking-tight">
            {group.title?.[lang] ?? t.screens}
            {group.label && (
              <span className="font-hand text-3xl text-terracotta">{group.label[lang]}</span>
            )}
          </h2>
          {group.intro && (
            <p className="mt-3 max-w-2xl text-lg text-ink/75">{group.intro[lang]}</p>
          )}
          <div className="mt-8">
            <ShotCarousel
              slides={group.shots.map((shot) => ({
                image: shot.image,
                alt: `${project.title[lang]}: ${shot.title[lang]}`,
                title: shot.title[lang],
                description: shot.description[lang],
                role: shot.role?.[lang],
                tab: shot.tab?.[lang],
              }))}
              labels={{
                screens: group.title?.[lang] ?? t.screens,
                previous: t.previousScreen,
                next: t.nextScreen,
                scroll: t.scrollHint,
              }}
            />
          </div>
        </section>
      ))}

      <nav aria-label={t.next} className="mt-28 border-t border-ink/20 pt-10">
        <p className="font-hand text-2xl text-terracotta">{t.next}</p>
        <Link
          href={localizedPath(lang, `/projects/${next.slug}`)}
          className="mt-2 inline-block font-display text-3xl font-extrabold tracking-tight transition hover:text-terracotta md:text-5xl"
        >
          {next.title[lang]} →
        </Link>
      </nav>
    </article>
  );
}
