import { og } from "@/lib/og";
import type { Metadata } from "next";
import { Link } from "next-view-transitions";
import { dict } from "@/dictionaries";
import { alternates, isLang, path, type Lang } from "@/lib/i18n";
import { InquiryCta } from "@/components/inquiry-cta";
import { getAllSets } from "@/lib/work";
import { HeroFrame } from "@/components/hero-frame";
import { heroSlides } from "@/components/hero-picks";
import { IndexBlock } from "@/components/index-block";
import { flagshipProjects } from "@/components/dev-projects";
import { DevCard } from "@/components/dev-work";
import { SectionHead } from "@/components/section-head";
import { SplitSection } from "@/components/split-section";
import { SocialLink } from "@/components/social";
import { Clients } from "@/components/clients";
import { getAllFilms } from "@/lib/film";
import { FilmCard, FilmFeature } from "@/components/film-row";
import { VideoRows } from "@/components/client-videos";
import { HOME_VIDEOS } from "@/content/client-videos";

/** the home page's selection: commissioned client work first, then personal
    sets. The full index lives on /sets. */
const SELECTED = ["urban-sport-fest", "dragons-mark", "graduation", "cocktail-night", "winter-case", "portraits"];

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const m = dict(lang).meta.home;
  return {
    // the layout supplies the site title and its template; the home page uses the layout's default
    title: { absolute: m.title },
    description: m.description,
    alternates: alternates("/", lang),
    openGraph: og(lang),
  };
}

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = (await params) as { lang: Lang };
  const home = dict(lang).home;
  const sets = getAllSets(lang);
  // each keeps its number from the full index, so 06 here is 06 on /sets
  const selected = SELECTED.map((slug) => {
    const index = sets.findIndex((s) => s.def.slug === slug);
    return { set: sets[index], index };
  }).filter(({ set }) => !!set);
  const flagships = flagshipProjects(lang);
  const films = getAllFilms();
  const [featured, ...moreFilms] = films;

  return (
    <main>
      {/*
        Brute beauty and valour and act, oh, air, pride, plume, here
        Buckle! — G. M. Hopkins, "The Windhover", 1877
      */}
      {/* the hero shows one set at a time, so the room wears the color of
          whichever frame is on screen */}
      <HeroFrame slides={heroSlides(lang)} lang={lang} />

      <Clients className="relative mt-[6svh]" lang={lang} />

      {flagships.length > 0 && (
        <section id="development" aria-labelledby="development-head" className="mx-[var(--margin)]">
          <SectionHead id="development-head" head={home.devHead} meta={home.selectedWork} href="/dev" action={home.allDev} lang={lang} />
          <div className="mt-[var(--space-head)] grid grid-cols-1 gap-x-[2.5vw] gap-y-[var(--space-block)] md:grid-cols-3">
            {flagships.map((p) => (
              <DevCard key={p.slug} p={p} lang={lang} />
            ))}
          </div>
        </section>
      )}

      <section id="work" aria-labelledby="work-head" className="relative mt-[var(--space-section)]">
        <SectionHead
          id="work-head"
          head={home.setsHead.split(" · ")[0]}
          meta={[...home.setsHead.split(" · ").slice(1), home.years].join(" · ")}
          href="/sets"
          action={home.allSets}
          lang={lang}
          className="mx-[var(--margin)]"
        />
        <div>
          {selected.map(({ set, index }) => (
            <IndexBlock key={set.def.slug} set={set} index={index} lang={lang} />
          ))}
        </div>
      </section>

      {featured && (
        <section id="film" aria-labelledby="film-head" className="relative mt-[var(--space-section)]">
          <SectionHead
            id="film-head"
            head={home.filmHead.split(" · ")[0]}
            meta={[...home.filmHead.split(" · ").slice(1), home.selectedWork].join(" · ")}
            href="/film"
            action={home.allFilm}
            lang={lang}
            className="mx-[var(--margin)]"
          />
          <FilmFeature film={featured} lang={lang} />
          {moreFilms.length > 0 && (
            <ul className="mx-[var(--margin)] mt-[var(--space-block)] grid grid-cols-1 gap-x-[2.5vw] gap-y-[var(--space-block)] sm:grid-cols-2">
              {moreFilms.map((f, i) => (
                <li key={f.def.slug} className="min-w-0">
                  <FilmCard film={f} index={i + 1} lang={lang} />
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {/* work for brands next to the film: four from the video production page */}
      <section id="client-video" aria-labelledby="client-video-head" className="mx-[var(--margin)] mt-[var(--space-section)]">
        <SectionHead
          id="client-video-head"
          head={home.clientVideoHead}
          meta={home.selectedWork}
          href="/video-production"
          action={home.allClientVideo}
          lang={lang}
        />
        <VideoRows rows={[HOME_VIDEOS]} lang={lang} className="mt-[var(--space-head)]" />
      </section>

      <SplitSection id="about-head" head={home.about}>
        <div className="grid gap-y-10 md:grid-cols-8 md:gap-x-[2.5vw]">
          <div className="md:col-span-5">
            <p className="type-lead m-0 max-w-[54ch] text-hi" data-selectable>
              {home.aboutLead}
            </p>
            <p className="type-body mt-4 max-w-[54ch] text-mid" data-selectable>
              {home.aboutBody}
            </p>
            <Link href={path(lang, "/about")} className="btn mt-8">
              <span className="btn-label">{home.aboutLink.replace(/\s*→\s*$/, "")}</span>
              <span className="btn-arrow" aria-hidden="true">
                <span>→</span>
              </span>
            </Link>
          </div>
          <div className="md:col-span-3">
            <dl className="type-meta m-0 text-mid md:-mt-3">
              <div className="flex flex-wrap justify-between gap-x-6 gap-y-1 border-b border-hairline py-3">
                <dt className="text-low" data-lit>
                  {home.based}
                </dt>
                <dd data-lit>{home.basedValue}</dd>
              </div>
              <div className="flex flex-wrap justify-between gap-x-6 gap-y-1 border-b border-hairline py-3">
                <dt className="text-low" data-lit>
                  {home.email}
                </dt>
                <dd>
                  <a
                    data-selectable
                    href="mailto:hello@kestrra.com"
                    className="dev-link t-color"
                    data-lit
                  >
                    hello@kestrra.com
                  </a>
                </dd>
              </div>
              <div className="flex flex-wrap justify-between gap-x-6 gap-y-1 border-b border-hairline py-3">
                <dt className="text-low" data-lit>
                  {home.instagram}
                </dt>
                <dd>
                  <SocialLink kind="instagram" withHandle className="t-color hover:text-hi" data-lit />
                </dd>
              </div>
              <div className="flex flex-wrap justify-between gap-x-6 gap-y-1 border-b border-hairline py-3">
                <dt className="text-low" data-lit>
                  {home.inquiries}
                </dt>
                <dd>
                  <span data-lit>{home.inquiriesValue}</span>{" "}
                  <Link href={path(lang, "/inquiry")} className="dev-link t-color" data-lit>
                    {home.inquiriesLink}
                  </Link>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </SplitSection>

      <InquiryCta lang={lang} question={home.ctaQuestion} href="/inquiry" />
    </main>
  );
}
