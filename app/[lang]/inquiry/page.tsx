import { og } from "@/lib/og";
import type { Metadata } from "next";
import { InquiryForm } from "@/components/inquiry-form";
import { notFound } from "next/navigation";
import { dict } from "@/dictionaries";
import { alternates, isLang } from "@/lib/i18n";
import { MetaLight } from "@/components/letter-light";
import { PageHero } from "@/components/page-hero";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const m = dict(lang).meta.inquiry;
  return {
    title: m.title,
    description: m.description,
    alternates: alternates("/inquiry", lang),
    openGraph: og(lang),
  };
}

export default async function InquiryPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = dict(lang).inquiry;
  return (
    <main>
      <PageHero
        variant="plain"
        title={t.h1}
        tags={[t.reply, t.replyLang.replace(/^·\s*/, "")]}
        aside={<p className="type-body max-w-[40ch] text-mid [text-wrap:pretty]" data-selectable>{t.body}</p>}
      />

      <div className="mx-[var(--margin)] mt-[var(--space-block)] md:grid md:grid-cols-12 md:gap-x-[2.5vw]">
        <div className="md:col-span-7">
          <InquiryForm />
        </div>
        {/* only what happens after sending; who he worked for lives on home and About */}
        <MetaLight className="mt-[var(--space-block)] md:col-span-4 md:col-start-9 md:mt-0">
          <p className="type-meta max-w-[40ch] border-t border-hairline pt-4 text-mid [text-wrap:pretty]" data-lit>
            {t.next}
          </p>
        </MetaLight>
      </div>
    </main>
  );
}
