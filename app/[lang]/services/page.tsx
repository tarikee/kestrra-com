import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Link } from "next-view-transitions";
import { og } from "@/lib/og";
import { alternates, isLang, path, type Lang } from "@/lib/i18n";
import { SERVICES, type ServiceGroup } from "@/content/services";
import { LetterLight } from "@/components/letter-light";
import { HeroButton, PageHero } from "@/components/page-hero";
import { SplitSection } from "@/components/split-section";
import { dict } from "@/dictionaries";
import { InquiryCta } from "@/components/inquiry-cta";

const T = {
  sr: {
    title: "Usluge: izrada sajtova, održavanje, fotografija i video · Kestrra Studio",
    description:
      "Usluge Kestrra Studija iz Beograda: izrada sajtova i aplikacija, održavanje sajta, fotografija i color grading. Odvojeno ili zajedno, ponuda na upit.",
    h1: "Usluge",
    lead: "Sajtovi i aplikacije, fotografija i video. Odvojeno ili zajedno.",
    groups: { web: "Sajtovi i softver", photo: "Foto i video", private: "Privatno" },
    cta: "Ne vidite ono što vam treba? Pišite nam.",
  },
  en: {
    title: "Services: websites, maintenance, photography and video · Kestrra Studio",
    description:
      "Services from Kestrra Studio in Belgrade: website and app development, website maintenance, photography and color grading. On their own or together.",
    h1: "Services",
    lead: "Websites and apps, photography and video. On their own or together.",
    groups: { web: "Websites and software", photo: "Photo and video", private: "Private" },
    cta: "Don't see what you need? Write to us.",
  },
} as const;

/** the pages that came before the service pages, each with its hub line */
const OLDER: { href: string; group: ServiceGroup; en: [string, string]; sr: [string, string] }[] = [
  {
    href: "/dev",
    group: "web",
    sr: ["Izrada sajtova i aplikacija", "Dizajn, izrada, hosting i održavanje, od početka do kraja."],
    en: ["Websites and apps", "Design, build, hosting and care, start to finish."],
  },
  {
    href: "/sets",
    group: "photo",
    sr: ["Fotografija", "Događaji, kampanje i portreti, u Beogradu i širom Srbije."],
    en: ["Photography", "Events, campaigns and portraits, in Belgrade and across Serbia."],
  },
  {
    href: "/film",
    group: "photo",
    sr: ["Color grading", "Color grading muzičkih spotova, log snimak i gotov grejd jedan pored drugog."],
    en: ["Color grading", "Grading for music videos, the log footage and the finished grade side by side."],
  },
];

function rows(group: ServiceGroup, lang: Lang) {
  return [
    ...OLDER.filter((o) => o.group === group).map((o) => ({ href: o.href, name: o[lang][0], line: o[lang][1] })),
    ...SERVICES.filter((s) => s.group === group).map((s) => ({ href: `/${s.id}`, name: s[lang].h1, line: s[lang].hubLine })),
  ];
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return {
    title: { absolute: T[lang].title },
    description: T[lang].description,
    alternates: alternates("/services", lang),
    openGraph: og(lang),
  };
}

export default async function ServicesPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = T[lang];
  return (
    <main>
      <PageHero
        title={t.h1}
        lead={t.lead}
        actions={
          <>
            <HeroButton href={path(lang, "/inquiry")} label={dict(lang).inquiry.ctaAction} />
            <span className="flex flex-wrap gap-x-7 gap-y-3">
              {(["web", "photo"] as const).map((g) => (
                <a key={g} href={`#${g}-head`} className="dev-link t-color type-meta" data-lit>
                  {`${t.groups[g]} ↓`}
                </a>
              ))}
            </span>
          </>
        }
      />
      {/* business groups first; the private group (celebrations, weddings) stays last and out of the hero links */}
      {(["web", "photo", "private"] as const).map((g, i) => (
        <SplitSection
          key={g}
          id={`${g}-head`}
          head={t.groups[g]}
          className={`scroll-mt-24 ${i === 0 ? "mt-[var(--space-block)]" : "mt-[var(--space-section)]"}`}
        >
          <ul className="m-0 list-none p-0">
            {rows(g, lang).map((r) => (
              <li key={r.href} className="border-b border-hairline md:first:-mt-5">
                <Link
                  href={path(lang, r.href)}
                  className="group flex flex-col gap-1.5 py-5 md:grid md:grid-cols-8 md:items-baseline md:gap-x-[2.5vw]"
                >
                  <LetterLight as="p" className="type-lead m-0 text-hi md:col-span-3">
                    {`${r.name} →`}
                  </LetterLight>
                  <span className="type-meta max-w-[48ch] text-mid group-hover:text-hi md:col-span-5" data-lit>
                    {r.line}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </SplitSection>
      ))}
      <InquiryCta lang={lang} question={t.cta} />
    </main>
  );
}
