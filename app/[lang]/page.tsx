import { notFound } from 'next/navigation';
import { getDictionary, isLocale } from '@/lib/i18n';
import { projects } from '@/lib/projects';
import { About } from '@/components/About';
import { Contact } from '@/components/Contact';
import { Experience } from '@/components/Experience';
import { Hero } from '@/components/Hero';
import { ProjectScene } from '@/components/ProjectScene';
import { SectionLabel } from '@/components/SectionLabel';
import { Stack } from '@/components/Stack';

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <>
      <Hero
        greeting={dict.hero.greeting}
        name={dict.hero.name}
        role={dict.hero.role}
        location={dict.hero.location}
        intro={dict.hero.intro}
        cta={dict.hero.cta}
      />

      <section id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
        <SectionLabel number="01" label={dict.nav.projects} />
        <h2 className="mt-6 font-display text-4xl font-bold tracking-tight md:text-5xl">
          {dict.projects.title}
        </h2>
        <p className="mt-2 font-hand text-3xl text-blush">{dict.projects.subtitle}</p>

        <div className="mt-8">
          {projects.map((project, i) => (
            <ProjectScene
              key={project.slug}
              project={project}
              lang={lang}
              index={i}
              labels={{
                view: dict.projects.view,
                newTab: dict.projects.newTab,
              }}
            />
          ))}
        </div>
      </section>

      <section id="experience" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
        <SectionLabel number="02" label={dict.nav.experience} />
        <h2 className="mt-6 font-display text-4xl font-bold tracking-tight md:text-5xl">
          {dict.experience.title}
        </h2>
        <p className="mt-2 font-hand text-3xl text-blush">{dict.experience.subtitle}</p>
        <Experience
          lang={lang}
          labels={{ view: dict.projects.view, newTab: dict.projects.newTab }}
        />
      </section>

      <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
        <SectionLabel number="03" label={dict.nav.about} />
        <h2 className="mt-6 font-display text-4xl font-bold tracking-tight md:text-5xl">
          {dict.about.title}
        </h2>
        <p className="mt-2 font-hand text-3xl text-blush">{dict.about.subtitle}</p>
        <About paragraphs={dict.about.paragraphs} />
      </section>

      <section id="stack" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
        <SectionLabel number="04" label={dict.nav.stack} />
        <h2 className="mt-6 font-display text-4xl font-bold tracking-tight md:text-5xl">
          {dict.stack.title}
        </h2>
        <p className="mt-2 font-hand text-3xl text-blush">{dict.stack.subtitle}</p>
        <Stack lang={lang} />
      </section>

      <section id="contact" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
        <SectionLabel number="05" label={dict.nav.contact} />
        <h2 className="mt-6 font-display text-4xl font-bold tracking-tight md:text-5xl">
          {dict.contact.title}
        </h2>
        <p className="mt-2 font-hand text-3xl text-blush">{dict.contact.subtitle}</p>
        <Contact
          text={dict.contact.text}
          emailLabel={dict.contact.emailLabel}
          linkedinLabel={dict.contact.linkedinLabel}
        />
      </section>
    </>
  );
}
