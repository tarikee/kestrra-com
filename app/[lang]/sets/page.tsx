import { og } from "@/lib/og";
import type { Metadata } from "next";
import { dict } from "@/dictionaries";
import { alternates, isLang, path, type Lang } from "@/lib/i18n";
import { getAllSets } from "@/lib/work";
import { IndexBlock } from "@/components/index-block";
import { InquiryCta } from "@/components/inquiry-cta";
import { HeroButton, PageHero } from "@/components/page-hero";
import { SectionHead } from "@/components/section-head";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const m = dict(lang).meta.sets;
  return {
    title: m.title,
    description: m.description,
    alternates: alternates("/sets", lang),
    openGraph: og(lang),
  };
}

export default async function WorkPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = (await params) as { lang: Lang };
  const t = dict(lang).sets;
  const all = getAllSets(lang);
  // Gora stands apart: out of the dated run, last, after a long pause
  const apart = all.find((s) => s.def.slug === "gora-polaroids");
  const sets = all.filter((s) => s !== apart);

  return (
    <main>
      <PageHero
        title={t.h1}
        tags={t.sub.split(" · ")}
        actions={<HeroButton href={path(lang, "/inquiry?for=photo")} label={dict(lang).inquiry.ctaAction} />}
      />

      <section id="work" aria-labelledby="work-head" className="relative mt-[var(--space-block)]">
        <SectionHead
          id="work-head"
          head={t.indexHead.split(" · ")[0]}
          meta={[...t.indexHead.split(" · ").slice(1), t.years].join(" · ")}
          lang={lang}
          className="mx-[var(--margin)]"
        />
        <div>
          {sets.map((s, i) => (
            <IndexBlock key={s.def.slug} set={s} index={i} lang={lang} />
          ))}
        </div>
      </section>

      <InquiryCta lang={lang} question={t.ctaQuestion} href="/inquiry?for=photo" />

      {apart && (
        <section aria-label={apart.def.title} className="relative mt-[22svh] md:mt-[30svh]">
          <IndexBlock set={apart} index={sets.length} lang={lang} />
        </section>
      )}

    </main>
  );
}
