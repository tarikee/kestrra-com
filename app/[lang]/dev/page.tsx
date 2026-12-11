import { og } from "@/lib/og";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Link } from "next-view-transitions";
import { dict } from "@/dictionaries";
import { alternates, isLang, path } from "@/lib/i18n";
import { CraftSwitch } from "@/components/craft-switch";
import { HeroButton, PageHero } from "@/components/page-hero";
import { MetaLight } from "@/components/letter-light";
import { PointerField } from "@/components/pointer-field";
import { shownProjects } from "@/components/dev-projects";
import { DevLabCard, DevRow } from "@/components/dev-work";
import { InquiryCta } from "@/components/inquiry-cta";
import { FaqList, PlanCards, SplitSection } from "@/components/split-section";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const m = dict(lang).meta.dev;
  return {
    title: { absolute: m.title },
    description: m.description,
    alternates: alternates("/dev", lang),
    openGraph: og(lang),
  };
}

/** drops the "[Tarik: …]" notes still waiting for his answers, so an
    unanswered line never shows; a row left empty is hidden */
const tidy = (v: string) => v.replace(/\s*\[Tarik:[^\]]*\]/g, "").trim();
const tidyRows = (rows: string[][]) =>
  rows.map(([k, v]) => [k, tidy(v)]).filter(([, v]) => v !== "");

/** ruled label / value rows, the same as About's facts */
function Rows({ rows }: { rows: string[][] }) {
  return (
    <dl className="type-meta m-0 text-mid md:-mt-3">
      {rows.map(([k, v]) => (
        <div key={k} className="flex flex-col gap-1.5 border-b border-hairline py-3 md:flex-row md:items-baseline md:justify-between md:gap-6">
          <dt className="shrink-0 text-low md:w-[9.5rem]" data-lit>
            {k}
          </dt>
          <dd className="m-0 min-w-0 max-w-[44ch] text-value [text-wrap:pretty] md:text-right">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export default async function DevPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = dict(lang).dev;
  const all = shownProjects(lang);
  const MAIN = ["apartment-renovation-nyc", "kestrra-com", "kestrra-frames"];
  // client work and live products first, as full rows; side projects small, in the lab strip
  const main = [
    ...MAIN.map((slug) => all.find((p) => p.slug === slug)).filter((p) => !!p),
    ...all.filter((p) => !p.lab && !MAIN.includes(p.slug)),
  ];
  const own = all.filter((p) => p.lab);
  const screen = all.find((p) => p.slug === "kestrra-frames");

  return (
    <main>
      {/* the page's own title, a project screen boxed on the right, the
          column leaning with the pointer */}
      <PointerField>
        <PageHero
          variant="media"
          spill="#5b544d"
          lean
          top={<CraftSwitch current="dev" />}
          title={t.sectionHead}
          srTitle={t.h1Sr}
          tags={t.tags.split(" · ")}
          lead={t.lead}
          body={
            <>
              <p className="m-0">{t.body}</p>
              <p className="type-meta-sm mt-3 text-mid" data-lit>
                {t.leadDev}{" "}
                <a href="https://lenkailic-architecture.com/" target="_blank" rel="noopener noreferrer" className="dev-link t-color">
                  Lenka Ilic Architecture ↗
                </a>
              </p>
            </>
          }
          actions={
            <>
              <HeroButton href={path(lang, "/inquiry")} label={t.write} />
              <a href="#projects" className="dev-link t-color type-meta" data-lit>
                {t.toProjects}
              </a>
            </>
          }
          aside={
            screen?.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={screen.image.src}
                width={screen.image.w}
                height={screen.image.h}
                alt={screen.image.alt}
                sizes="(min-width: 768px) 38vw, 100vw"
                decoding="async"
                className="block h-auto w-full border border-hairline"
              />
            )
          }
        />
      </PointerField>

      <section id="projects" aria-labelledby="projects-head" className="mx-[var(--margin)] mt-[7svh] scroll-mt-24">
        <MetaLight className="flex items-baseline justify-between border-b border-hairline pb-4">
          <h2 id="projects-head" className="type-meta-sm text-low" data-lit>
            {t.sectionHead}
          </h2>
          <p className="type-meta-sm text-low" data-lit>
            {t.selected}
          </p>
        </MetaLight>
        <div className="mt-14 flex flex-col gap-[9svh]">
          {main.map((p, i) => (
            <DevRow key={p.slug} p={p} index={i} lang={lang} />
          ))}
        </div>
        {own.length > 0 && (
          <section aria-labelledby="lab-head" className="lab-strip mt-[12svh]">
            <MetaLight className="flex items-baseline justify-between gap-6 border-b border-hairline pb-4">
              <h3 id="lab-head" className="type-meta-sm text-mid" data-lit>
                {t.lab}
              </h3>
              <p className="type-meta-sm text-low" data-lit>
                {t.ownTools}
              </p>
            </MetaLight>
            <div className="mt-10 grid grid-cols-1 gap-x-[2.5vw] gap-y-14 sm:grid-cols-2 md:grid-cols-3">
              {own.map((p) => (
                <DevLabCard key={p.slug} p={p} lang={lang} />
              ))}
            </div>
          </section>
        )}
      </section>

      {tidyRows(t.how.steps).length > 1 && (
        <SplitSection id="how-head" head={t.how.head}>
          <Rows rows={tidyRows(t.how.steps)} />
        </SplitSection>
      )}

      <SplitSection
        id="care-head"
        head={t.care.head}
        aside={
          <>
            <p className="type-body mt-4 max-w-[40ch] text-mid" data-selectable>
              {tidy(t.care.note)}
            </p>
            <Link href={path(lang, "/website-maintenance")} className="dev-link t-color type-meta mt-4 inline-flex min-h-11 items-center" data-lit>
              {t.care.more}
            </Link>
          </>
        }
      >
        <PlanCards items={tidyRows(t.care.tiers)} note={t.care.price.replace(/^·\s*/, "")} />
      </SplitSection>

      <SplitSection id="faq-head" head={t.faq.head}>
        <FaqList items={tidyRows(t.faq.items)} />
      </SplitSection>

      <InquiryCta lang={lang} question={t.ctaQuestion} href="/inquiry?for=web" />

    </main>
  );
}
