import { LetterLight, MetaLight } from "@/components/letter-light";
import { VideoLoop } from "@/components/video-loop";
import { loopSrc, stillSrc, type ClientVideo } from "@/content/client-videos";
import type { Lang } from "@/lib/i18n";

const NEW_TAB = { en: "opens in a new tab", sr: "otvara se u novoj kartici" } as const;

const platform = (url: string) => (url.includes("youtube.com") ? "YouTube" : "Instagram");

/**
 * One client video: the still whole, at its own shape, then the year and
 * where it plays, the client and what it was. The whole card opens the
 * original post in a new tab. A play box marks the still as video; a
 * short muted loop plays over it on hover, or on a phone while the card is
 * on screen. The still takes the light like the stills on the film cards.
 */
function VideoCard({ v, lang, first }: { v: ClientVideo; lang: Lang; first: boolean }) {
  const client = lang === "en" && v.clientEn ? v.clientEn : v.client;
  return (
    <a href={v.url} target="_blank" rel="noopener noreferrer" className="group block min-w-0 focus-visible:outline-none">
      <div className="transition-[filter] duration-[var(--duration-slow)] ease-[var(--ease-smooth-out)] group-hover:[filter:drop-shadow(0_0_40px_rgb(255_255_255/0.12))] group-focus-visible:[filter:drop-shadow(0_0_40px_rgb(255_255_255/0.12))]">
        <VideoLoop still={stillSrc(v)} loop={loopSrc(v)} w={v.w} h={v.h} alt={v[lang].alt} eager={first} />
      </div>
      <MetaLight className="mt-4">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <span className="type-meta-sm text-value" data-lit>
            {v.year} · {v.len}
          </span>
          <span className="type-meta-sm whitespace-nowrap text-mid group-hover:text-hi" data-lit>
            {platform(v.url)} ↗<span className="sr-only"> ({NEW_TAB[lang]})</span>
          </span>
        </div>
        <LetterLight as="h3" className="type-lead set-title m-0 mt-3 text-hi">
          {client}
        </LetterLight>
        <p className="type-meta-sm m-0 mt-1.5 text-mid [text-wrap:pretty]" data-lit>
          {v[lang].what}
        </p>
      </MetaLight>
    </a>
  );
}

/**
 * Rows of client videos. A row with a wide still shares one height on wide
 * screens: each card grows by its still's ratio, so a 16:9 and a 9:16 stand
 * side by side whole. A row of vertical stills is a plain grid of four.
 * Below that, wide stills take two columns.
 */
export function VideoRows({ rows, lang, className = "" }: { rows: ClientVideo[][]; lang: Lang; className?: string }) {
  return (
    <div className={className}>
      {rows.map((row, ri) => (
        <ul
          key={row[0].slug}
          className={`m-0 grid list-none grid-cols-2 items-start gap-x-[2.5vw] gap-y-[var(--space-block)] p-0 sm:grid-cols-4 ${
            row.some((v) => v.w > v.h) ? "lg:flex" : ""
          } ${ri > 0 ? "mt-[var(--space-block)]" : ""}`}
        >
          {row.map((v, i) => (
            <li
              key={v.slug}
              className={`min-w-0 lg:[flex:var(--r)_1_0%] ${v.w > v.h ? "col-span-2" : ""}`}
              style={{ "--r": String(v.w / v.h) } as React.CSSProperties}
            >
              <VideoCard v={v} lang={lang} first={ri === 0 && i === 0} />
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}
