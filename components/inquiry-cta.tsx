import { Link } from "next-view-transitions";
import { LetterLight, MetaLight } from "@/components/letter-light";
import { dict } from "@/dictionaries";
import { path, type Lang } from "@/lib/i18n";

/** The quiet way out of a page of work: one question, one link to the form. */
export function InquiryCta({
  lang,
  question,
  className = "mt-[var(--space-section)]",
  label,
  action,
  href = "/inquiry",
}: {
  lang: Lang;
  question: string;
  className?: string;
  label?: string;
  action?: string;
  /** English path; `/inquiry?for=photo|web|both` preselects what the form is for */
  href?: string;
}) {
  const t = dict(lang).inquiry;
  return (
    <section className={`mx-[var(--margin)] ${className}`}>
      <Link href={path(lang, href)} className="cta-block group block border-t border-hairline pt-8">
        {/* the question on the left, the button level with its last line on
            the right, on the same grid as the sections above */}
        <MetaLight className="grid gap-y-8 md:grid-cols-12 md:items-end md:gap-x-[2.5vw]">
          <div className="md:col-span-8">
            <p className="type-meta-sm text-low" data-lit>
              {label ?? t.ctaLabel}
            </p>
            <LetterLight as="p" className="type-d2 mt-3 max-w-[20ch] text-balance text-hi">
              {question}
            </LetterLight>
          </div>
          {/* the same button as the page heads: the whole block is the link,
              so this is a span dressed as .btn, not a second link */}
          <span className="btn justify-self-start md:col-span-4 md:justify-self-end">
            <span className="btn-label">{(action ?? t.ctaAction).replace(/\s*→\s*$/, "")}</span>
            <span className="btn-arrow" aria-hidden="true">
              <span>→</span>
            </span>
          </span>
        </MetaLight>
      </Link>
    </section>
  );
}
