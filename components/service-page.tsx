import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Link } from "next-view-transitions";
import { og } from "@/lib/og";
import { alternates, isLang, path, type Lang } from "@/lib/i18n";
import { getSet } from "@/lib/work";
import { JsonLd, SITE } from "@/lib/seo";
import { serviceById, type Service, type ServiceImage, type ServiceSection } from "@/content/services";
import { shownProjects } from "@/components/dev-projects";
import { HeroButton, PageHero } from "@/components/page-hero";
import { InquiryCta } from "@/components/inquiry-cta";
import { Pic } from "@/components/pic";
import { FaqList, SplitSection } from "@/components/split-section";
import { SectionHead } from "@/components/section-head";
import { VideoRows } from "@/components/client-videos";
import { clientVideo, stillSrc, VIDEO_ROWS } from "@/content/client-videos";
import { dict } from "@/dictionaries";

/** drops the "[Tarik: …]" notes still waiting for answers; an empty line is hidden */
const tidy = (v: string) => v.replace(/\s*\[Tarik:[^\]]*\]/g, "").trim();
const lines = (vs: string[]) => vs.map(tidy).filter(Boolean);

const HUB = { en: "Services", sr: "Usluge" } as const;
const WRITE = { en: "write to us", sr: "pošaljite upit" } as const;
const ASKED = { en: "Questions", sr: "Pitanja" } as const;
const MORE = { en: "Related", sr: "Povezano" } as const;
/** the names of the older pages a service page links to */
const PAGE_NAMES: Record<string, { en: string; sr: string }> = {
  "/dev": { en: "Websites and apps", sr: "Izrada sajtova i aplikacija" },
  "/film": { en: "Color grading", sr: "Color grading" },
  "/sets": { en: "Photography", sr: "Fotografija" },
  "/services": { en: "All services", sr: "Sve usluge" },
};

function linkName(enPath: string, lang: Lang): string {
  // a set links by its own title, e.g. "Svadba · dan"
  if (enPath.startsWith("/sets/")) {
    const set = getSet(enPath.slice("/sets/".length), lang);
    if (set) return set.def.title;
  }
  const s = serviceById(enPath.slice(1));
  return s ? s[lang].h1 : (PAGE_NAMES[enPath]?.[lang] ?? enPath);
}

function SectionImage({
  image,
  alt,
  lang,
  first,
  sizes = "(min-width: 768px) 62vw, 100vw",
}: {
  image: ServiceImage;
  alt: string;
  lang: Lang;
  first: boolean;
  sizes?: string;
}) {
  if ("video" in image) {
    const v = clientVideo(image.video);
    if (!v) return null;
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={image.still ? `/video/${image.still}.webp` : stillSrc(v)}
        width={v.w}
        height={v.h}
        alt={alt}
        loading={first ? "eager" : "lazy"}
        decoding="async"
        className="block h-auto w-full"
      />
    );
  }
  if ("dev" in image) {
    const p = shownProjects(lang).find((x) => x.slug === image.dev);
    if (!p?.image) return null;
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={p.image.src}
        width={p.image.w}
        height={p.image.h}
        alt={alt}
        sizes={sizes}
        loading={first ? "eager" : "lazy"}
        decoding="async"
        className="block h-auto w-full border border-hairline"
      />
    );
  }
  const img = getSet(image.set, lang)?.images[image.n];
  if (!img) return null;
  return <Pic img={{ ...img, alt }} sizes={sizes} priority={first} />;
}

/** one section on the split: the head on the left, text and its picture on the right */
function Section({ s, i, image, tight, lang }: { s: ServiceSection; i: number; image: boolean; tight: boolean; lang: Lang }) {
  const body = lines(s.body);
  const bullets = lines(s.bullets ?? []);
  const rows = (s.rows ?? []).map(([k, v]) => [k, tidy(v)] as const).filter(([, v]) => v !== "");
  return (
    <SplitSection id={`section-${i}-head`} head={s.head} className={tight ? "mt-[var(--space-block)]" : undefined}>
      <div className="max-w-[60ch]">
        {body.map((b, bi) => (
          <p key={b} className={`type-body max-w-[60ch] text-mid [text-wrap:pretty] ${bi > 0 ? "mt-4" : ""}`} data-selectable>
            {b}
          </p>
        ))}
        {rows.length > 0 && (
          <dl className="mt-6 border-t border-hairline" data-selectable>
            {rows.map(([k, v]) => (
              <div key={k} className="border-b border-hairline py-4">
                <dt className="type-lead text-hi">{k}</dt>
                <dd className="type-body m-0 mt-1.5 max-w-[60ch] text-mid [text-wrap:pretty]">{v}</dd>
              </div>
            ))}
          </dl>
        )}
        {bullets.length > 0 && (
          <ul className="type-body mt-4 list-none p-0 text-mid" data-selectable>
            {bullets.map((b) => (
              <li key={b} className="border-b border-hairline py-2.5 [text-wrap:pretty]">
                {b}
              </li>
            ))}
          </ul>
        )}
      </div>
      {image && s.image && (
        <div className="mt-[var(--space-head)]">
          <SectionImage image={s.image} alt={s.alt ?? ""} lang={lang} first={false} />
        </div>
      )}
    </SplitSection>
  );
}

function serviceJsonLd(svc: Service, lang: Lang) {
  const t = svc[lang];
  const url = `${SITE}${path(lang, `/${svc.id}`)}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: t.name,
        description: t.description,
        url,
        provider: { "@id": `${SITE}/#organization` },
        areaServed: { "@type": "Country", name: lang === "sr" ? "Srbija" : "Serbia" },
        availableLanguage: ["Serbian", "English"],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Kestrra", item: `${SITE}${path(lang, "/")}` },
          { "@type": "ListItem", position: 2, name: HUB[lang], item: `${SITE}${path(lang, "/services")}` },
          { "@type": "ListItem", position: 3, name: t.h1, item: url },
        ],
      },
    ],
  };
}

/** metadata + page for one service, so each folder's page.tsx is two lines */
export function servicePage(id: string) {
  const svc = serviceById(id);
  if (!svc) throw new Error(`unknown service ${id}`);

  async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
    const { lang } = await params;
    if (!isLang(lang)) return {};
    const t = svc![lang];
    return {
      title: { absolute: t.title },
      description: t.description,
      alternates: alternates(`/${id}`, lang),
      openGraph: og(lang),
    };
  }

  async function Page({ params }: { params: Promise<{ lang: string }> }) {
    const { lang } = await params;
    if (!isLang(lang)) notFound();
    const t = svc![lang];
    const faq = t.faq.map(([q, a]) => [q, tidy(a)]).filter(([, a]) => a !== "");
    const inquiry = `/inquiry?for=${svc!.inquiry}`;
    const hero = t.sections.find((s) => s.image);

    return (
      <main>
        <JsonLd data={serviceJsonLd(svc!, lang)} />
        {/* the first section's picture opens the page, boxed on the right */}
        <PageHero
          variant={hero ? "media" : "index"}
          top={
            <nav aria-label={HUB[lang]} className="type-meta-sm text-low" data-lit>
              <Link href={path(lang, "/services")} className="dev-link t-color">
                {HUB[lang]}
              </Link>
            </nav>
          }
          title={t.h1}
          lead={t.lead}
          body={t.sub ? tidy(t.sub) : undefined}
          actions={<HeroButton href={path(lang, inquiry)} label={WRITE[lang]} />}
          aside={
            hero?.image ? (
              <SectionImage image={hero.image} alt={hero.alt ?? ""} lang={lang} first sizes="(min-width: 768px) 38vw, 100vw" />
            ) : undefined
          }
        />

        {/* the work first: every client video, each opening its own post */}
        {svc!.videos && (
          <section aria-labelledby="videos-head" className="mx-[var(--margin)] mt-[var(--space-block)]">
            <SectionHead
              id="videos-head"
              head={svc!.videos[lang]}
              meta={[dict(lang).home.selectedWork, dict(lang).home.years].join(" · ")}
              lang={lang}
            />
            <VideoRows rows={VIDEO_ROWS} lang={lang} className="mt-[var(--space-head)]" />
          </section>
        )}

        {t.sections.map((s, i) => (
          <Section key={s.head} s={s} i={i} image={s !== hero} tight={i === 0 && !svc!.videos} lang={lang} />
        ))}

        {faq.length > 0 && (
          <SplitSection id="faq-head" head={ASKED[lang]}>
            <FaqList items={faq} />
          </SplitSection>
        )}

        <SplitSection id="more-head" head={MORE[lang]}>
          <nav aria-labelledby="more-head">
            <ul className="type-meta m-0 list-none p-0">
              {svc!.related.map((r) => (
                <li key={r} className="border-b border-hairline md:first:-mt-3">
                  <Link href={path(lang, r)} className="dev-link t-color inline-flex min-h-11 items-center" data-lit>
                    {linkName(r, lang)} →
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </SplitSection>

        <InquiryCta lang={lang} question={t.ctaQuestion} href={inquiry} />
      </main>
    );
  }

  return { generateMetadata, Page };
}
