import { Link } from "next-view-transitions";
import { LetterLight, MetaLight } from "@/components/letter-light";
import { DotList } from "@/components/dot-list";
import s from "./page-hero.module.css";

/** the lean the set pages had: words and aside at their own rates */
const LEAN_WORDS = { transform: "translate3d(calc(var(--px, 0) * 6px), calc(var(--py, 0) * 4px), 0)" };
const LEAN_ASIDE = { transform: "translate3d(calc(var(--px, 0) * -4px), calc(var(--py, 0) * -3px), 0)" };

/**
 * The opening of every page but home, built from the home hero's stack:
 * the title, then mono tags, then the lead, a body line and the actions.
 * The top slot is only for a way back (a back link, the craft switch).
 *
 *   media — a service page: a screen boxed in the aside, or a still photo
 *           fading in from the right as on home
 *   index — a list page: the aside holds the facts of the list
 *   plain — the form and the legal pages: no actions, quieter tags
 */
export function PageHero({
  variant = "index",
  title,
  srTitle,
  top,
  tags,
  lead,
  body,
  actions,
  aside,
  media,
  wideAside = false,
  lean = false,
  spill,
  className = "",
}: {
  variant?: "media" | "index" | "plain";
  title: string;
  /** the full heading for search and screen readers, when the shown title is short */
  srTitle?: string;
  top?: React.ReactNode;
  tags?: React.ReactNode[];
  lead?: string;
  body?: React.ReactNode;
  actions?: React.ReactNode;
  aside?: React.ReactNode;
  /** a still photo behind the right side */
  media?: React.ReactNode;
  /** give the aside five columns instead of four */
  wideAside?: boolean;
  /** lean with the pointer; needs a PointerField around it */
  lean?: boolean;
  spill?: string;
  className?: string;
}) {
  return (
    <header
      data-spill={spill}
      className={`${s.hero} ${s[`v-${variant}`] ?? ""} ${media ? s["has-media"] : ""} ${wideAside ? s.wide : ""} ${className}`}
    >
      {media && <div className={s.media}>{media}</div>}
      <MetaLight className={s.words} style={lean ? LEAN_WORDS : undefined}>
        {top && <div className="mb-6 md:mb-8">{top}</div>}
        {srTitle ? (
          <h1 className="type-hero m-0 max-w-[16ch] text-balance text-hi">
            <span aria-hidden="true">
              <LetterLight as="span">{title}</LetterLight>
            </span>
            <span className="sr-only">{srTitle}</span>
          </h1>
        ) : (
          <LetterLight as="h1" className="type-hero m-0 max-w-[16ch] text-balance text-hi">
            {title}
          </LetterLight>
        )}
        {tags && tags.length > 0 && (
          <p className={`type-meta mt-4 md:mt-5 ${variant === "plain" ? "text-mid" : "text-value"}`} data-lit>
            <DotList items={tags} />
          </p>
        )}
        {lead && (
          <p className="type-lead mt-3 max-w-[34ch] text-balance text-hi" data-selectable>
            {lead}
          </p>
        )}
        {body && (
          <div className="type-body mt-2 max-w-[44ch] text-mid [text-wrap:pretty]" data-selectable>
            {body}
          </div>
        )}
        {actions && <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4 md:mt-8">{actions}</div>}
      </MetaLight>
      {aside && (
        <MetaLight className={s.aside} style={lean ? LEAN_ASIDE : undefined}>
          {aside}
        </MetaLight>
      )}
    </header>
  );
}

/** the hero's button: a label box and an arrow box, as on home */
export function HeroButton({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="btn">
      <span className="btn-label">{label.replace(/\s*→\s*$/, "")}</span>
      <span className="btn-arrow" aria-hidden="true">
        <span>→</span>
      </span>
    </Link>
  );
}
