import { Link } from "next-view-transitions";
import { LetterLight, MetaLight } from "@/components/letter-light";
import { path, type Lang } from "@/lib/i18n";

/**
 * A section's head: the heading in display type with a small line under
 * it, and, when there is more, the way to all of it as a real button on the
 * same row, so it is seen before the work instead of after it.
 */
export function SectionHead({
  id,
  head,
  meta,
  href,
  action,
  lang,
  className = "",
}: {
  id: string;
  head: string;
  meta?: string;
  href?: string;
  action?: string;
  lang: Lang;
  className?: string;
}) {
  return (
    <MetaLight
      className={`flex flex-col gap-y-6 border-t border-hairline pt-8 md:flex-row md:items-end md:justify-between md:gap-x-8 ${className}`}
    >
      <div>
        <LetterLight as="h2" id={id} className="type-d3 m-0 text-hi">
          {head}
        </LetterLight>
        {meta && (
          <p className="type-meta-sm mt-2 text-low" data-lit>
            {meta}
          </p>
        )}
      </div>
      {href && action && (
        <Link href={path(lang, href)} className="btn shrink-0 self-start md:self-auto">
          <span className="btn-label">{action.replace(/\s*→\s*$/, "")}</span>
          <span className="btn-arrow" aria-hidden="true">
            <span>→</span>
          </span>
        </Link>
      )}
    </MetaLight>
  );
}
