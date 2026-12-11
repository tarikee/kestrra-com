import { og } from "@/lib/og";
import type { Metadata } from "next";
import { MetaLight } from "@/components/letter-light";
import { PageHero } from "@/components/page-hero";
import Link from "next/link";
import { dict } from "@/dictionaries";
import { alternates, path, isLang, type Lang } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang: l } = await params;
  const lang: Lang = isLang(l) ? l : "en";
  const m = dict(lang).meta.license;
  return {
    title: m.title,
    description: m.description,
    alternates: alternates("/license", lang),
    openGraph: og(lang),
  };
}

export default async function LicensePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: l } = await params;
  const lang: Lang = isLang(l) ? l : "en";
  const t = dict(lang).license;
  const rows: { head: string; body: React.ReactNode }[] = [
    ...t.rows,
    {
      head: t.requestHead,
      body: (
        <>
          {t.request.before}
          <Link data-selectable href={path(lang, "/inquiry")} className="dev-link t-color">
            {t.request.link}
          </Link>
          {t.request.middle}
          <a data-selectable href={`mailto:${t.email}`} className="dev-link t-color">
          {t.email}
        </a>
          {t.request.after}
        </>
      ),
    },
    { head: t.creditHead, body: t.credit },
  ];
  return (
    <main>
      <PageHero variant="plain" title={t.title} tags={t.sub.split(" · ")} />
      <MetaLight className="mx-[var(--margin)]">
        <dl className="m-0 mt-[var(--space-block)]">
          {rows.map((r) => (
            <div key={r.head} className="grid gap-y-2 border-t border-hairline py-6 md:grid-cols-12 md:gap-x-[2.5vw]">
              <dt className="type-meta-sm text-low md:col-span-4" data-lit>
                {r.head}
              </dt>
              <dd className="type-body m-0 max-w-[60ch] text-mid md:col-span-8" data-selectable>
                {r.body}
              </dd>
            </div>
          ))}
        </dl>
      </MetaLight>
    </main>
  );
}
