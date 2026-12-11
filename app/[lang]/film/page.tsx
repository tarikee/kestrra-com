import { og } from "@/lib/og";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllFilms } from "@/lib/film";
import { FilmRow } from "@/components/film-row";
import { InquiryCta } from "@/components/inquiry-cta";
import { HeroButton, PageHero } from "@/components/page-hero";
import { SectionHead } from "@/components/section-head";
import { dict } from "@/dictionaries";
import { alternates, isLang, path } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const m = dict(lang).meta.film;
  return {
    title: m.title,
    description: m.description,
    alternates: alternates("/film", lang),
    openGraph: og(lang),
  };
}

export default async function FilmPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = dict(lang).film;
  const films = getAllFilms(lang);

  return (
    <main>
      <PageHero
        title={t.h1}
        tags={[t.lead]}
        body={t.intro || undefined}
        actions={<HeroButton href={path(lang, "/inquiry?for=photo")} label={dict(lang).inquiry.ctaAction} />}
      />

      <section id="film" aria-labelledby="film-head" className="relative mt-[var(--space-block)]">
        <SectionHead
          id="film-head"
          head={t.sectionHead.split(" · ")[0]}
          meta={[...t.sectionHead.split(" · ").slice(1), t.selected].join(" · ")}
          lang={lang}
          className="mx-[var(--margin)]"
        />
        <div>
          {films.map((f, i) => (
            <FilmRow key={f.def.slug} film={f} index={i} lang={lang} />
          ))}
        </div>
      </section>

      <InquiryCta lang={lang} question={t.ctaQuestion} href="/inquiry?for=photo" />
    </main>
  );
}
