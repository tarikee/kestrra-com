import { Link } from "next-view-transitions";
import { MetaLight } from "@/components/letter-light";
import { SocialLink } from "@/components/social";
import { LangSwitch } from "@/components/lang-switch";
import { dict } from "@/dictionaries";
import { path, type Lang } from "@/lib/i18n";
import { Wordmark } from "@/components/wordmark/wordmark";

/** the footer's columns, ARNYC-style: a label over the pages it holds */
const COLUMNS: {
  head: { en: string; sr: string };
  links: { href: string; en: string; sr: string }[];
}[] = [
  {
    head: { en: "Websites and software", sr: "Sajtovi i softver" },
    links: [
      {
        href: "/dev",
        en: "Websites and apps",
        sr: "Izrada sajtova i aplikacija",
      },
      {
        href: "/website-maintenance",
        en: "Website maintenance",
        sr: "Održavanje sajta",
      },
      { href: "/services", en: "All services", sr: "Sve usluge" },
    ],
  },
  {
    head: { en: "Photo and video", sr: "Foto i video" },
    links: [
      { href: "/sets", en: "Sets", sr: "Setovi" },
      { href: "/gallery", en: "Gallery", sr: "Galerija" },
      { href: "/film", en: "Color grading", sr: "Color grading" },
      { href: "/video-production", en: "Video production", sr: "Video produkcija" },
    ],
  },
  {
    head: { en: "Studio", sr: "Studio" },
    links: [
      { href: "/about", en: "About", sr: "O nama" },
      { href: "/inquiry", en: "Inquire", sr: "Pošaljite upit" },
      { href: "/privacy", en: "Privacy", sr: "Privatnost" },
      {
        href: "/license",
        en: "Photo licensing",
        sr: "Licenciranje fotografija",
      },
    ],
  },
];

/**
 * A darker panel the page sits above. The mark, framed, is the one thing
 * that holds the eye; who, where and how to reach us sit tight under it.
 * The pages wait in three labelled columns held together on the right, and
 * one hairline bar closes it with the © line, the credit and the language.
 * The whole footer is one light field, the same as a set's plate.
 */
export function SiteFooter({ lang }: { lang: Lang }) {
  const t = dict(lang).common.footer;
  return (
    <footer className="site-foot relative z-10 mt-[var(--space-block)] px-[var(--margin)]">
      <MetaLight>
        <div className="flex flex-col gap-y-12 pb-12 pt-14 xl:flex-row xl:items-start xl:justify-between xl:gap-x-12 md:pb-16 md:pt-[4.5rem]">
          {/* the focal point: the mark in its frame, the studio under it */}
          <div className="flex shrink-0 flex-col gap-y-7 sm:flex-row sm:items-end sm:gap-x-9">
            <Link
              href={path(lang, "/")}
              aria-label="Kestrra"
              className="foot-frame inline-flex self-start text-hi"
            >
              <Wordmark className="h-[clamp(2.4rem,4vw,3.9rem)] w-auto" />
            </Link>

            <div>
              <p className="type-lead m-0 text-hi" data-lit>
                Kestrra Studio
              </p>
              <p className="type-meta-sm m-0 mt-1 text-low" data-lit>
                {t.name} · {t.place}
              </p>

              <div className="mt-3 flex items-center gap-x-5">
                <a
                  data-selectable
                  href="mailto:hello@kestrra.com"
                  className="dev-link t-color type-body inline-flex min-h-11 items-center text-mid hover:text-hi"
                  data-lit
                >
                  hello@kestrra.com
                </a>
                <span className="flex items-center gap-x-2">
                  {(["instagram", "github"] as const).map((k) => (
                    <SocialLink
                      key={k}
                      kind={k}
                      className="foot-social text-mid"
                      data-lit
                    />
                  ))}
                </span>
              </div>
            </div>
          </div>

          <nav
            aria-label={t.label}
            className="grid grid-cols-[repeat(2,max-content)] gap-x-10 gap-y-10 md:grid-cols-[repeat(3,max-content)] md:gap-x-[clamp(2.5rem,4.5vw,5rem)] md:pt-1"
          >
            {COLUMNS.map((c) => (
              <div key={c.head.en}>
                <p className="foot-label m-0 text-low" data-lit>
                  {c.head[lang]}
                </p>
                <ul className="m-0 mt-4 flex list-none flex-col p-0">
                  {c.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={path(lang, l.href)}
                        className="foot-link type-body t-color inline-flex items-center text-mid hover:text-hi"
                        data-lit
                      >
                        {l[lang]}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="foot-base type-meta-sm flex flex-col gap-y-1 border-t border-hairline py-4 md:flex-row md:items-center md:justify-between md:py-3">
          <p className="m-0 text-low" data-lit>
            © {new Date().getFullYear()} {t.name} · Kestrra Studio · {t.rights}
          </p>
          <div className="flex flex-wrap items-center gap-x-8">
            {/* the site is our own work too: credited here, not listed on /dev */}
            <Link
              href={path(lang, "/dev")}
              className="dev-link t-color inline-flex min-h-11 items-center"
              data-lit
            >
              {t.credit}
            </Link>
            <LangSwitch />
          </div>
        </div>
      </MetaLight>
    </footer>
  );
}
