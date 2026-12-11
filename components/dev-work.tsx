import { Link } from "next-view-transitions";
import { type DevProject, host } from "@/components/dev-projects";
import { LetterLight, MetaLight } from "@/components/letter-light";
import { PointerField } from "@/components/pointer-field";
import { WorkFrame, RowHit } from "@/components/work-frame";
import { DotList } from "@/components/dot-list";
import { DevInfo } from "@/components/dev-info";
import { dict } from "@/dictionaries";
import { fmt, path, type Lang } from "@/lib/i18n";

const CORPUS = "#5b544d";

const status = (p: DevProject, d: ReturnType<typeof dict>["dev"]) =>
  [p.concept ? d.concept : null, p.live ? d.live : p.code ? d.publicRepo : d.notDeployed]
    .filter(Boolean)
    .join(" · ");

/** where the work opens: the live product, else its code */
const target = (p: DevProject) => p.live ?? p.code;

/** the address under the frame */
const where = (p: DevProject, local: string) => (p.live ? host(p.live) : p.code ? host(p.code) : local);

function Screen({
  p,
  sizes,
  zone,
  className,
  lang,
}: {
  p: DevProject;
  sizes: string;
  zone?: string;
  className: string;
  lang: Lang;
}) {
  if (!p.image) return null;
  return (
    <WorkFrame
      name={p.name}
      live={p.live}
      cta={p.cta}
      code={p.code}
      image={p.image}
      hover={p.hover}
      sizes={sizes}
      glow={p.spill ?? CORPUS}
      address={where(p, dict(lang).dev.localBuild)}
      zone={zone}
      className={className}
    />
  );
}

/** One project on /dev. It behaves like a set on the index: the whole row
    opens the work, the plate leans with the pointer and takes its light, the
    name grows under it. The frame and the plate alternate sides. */
export function DevRow({ p, index, lang }: { p: DevProject; index: number; lang: Lang }) {
  const d = dict(lang).dev;
  const nn = String(index + 1).padStart(2, "0");
  const right = index % 2 === 0;
  const href = target(p);

  return (
    <article
      id={p.slug}
      data-spill={p.spill ?? CORPUS}
      aria-labelledby={`dev-${p.slug}`}
      className="group relative scroll-mt-24"
    >
      {/* the whole row opens the work; the frame and the links are the
          ones keyboards and screen readers get (as the hero's picture) */}
      {href && <RowHit href={href} />}
      <PointerField className="pointer-events-none relative grid grid-cols-1 items-center gap-y-10 md:grid-cols-12 md:gap-x-[2.5vw]">
        {p.image && (
          <div
            className={`min-w-0 md:col-span-5 ${right ? "md:order-2 md:col-start-8" : "md:col-start-1"}`}
            style={{ transform: "translate3d(calc(var(--px, 0) * -4px), calc(var(--py, 0) * -3px), 0)" }}
          >
            <Screen
              p={p}
              lang={lang}
              sizes="(min-width: 768px) 36vw, 70vw"
              className="pointer-events-auto mx-auto w-[78%] md:w-[94%]"
            />
          </div>
        )}

        <MetaLight
          className={`min-w-0 md:col-span-5 ${right ? "md:order-1 md:col-start-1" : "md:col-start-8"}`}
          style={{ transform: "translate3d(calc(var(--px, 0) * 7px), calc(var(--py, 0) * 5px), 0)" }}
        >
          <div className="flex items-center gap-3">
            <span className="type-meta-sm text-mid" data-lit>
              {nn}
            </span>
            <span className="plate-rule h-px flex-1 bg-hairline-strong" />
            <span className="type-meta-sm text-mid" data-lit>
              {status(p, d)}
            </span>
          </div>
          <LetterLight as="h3" id={`dev-${p.slug}`} className="type-d2 set-title mt-4 text-hi">
            {p.name}
          </LetterLight>
          {/* reading copy is left out of the light, as a set's blurb is */}
          <p className="type-body mt-4 max-w-[40ch] text-mid">{p.line}</p>
          <TryIt p={p} />
          <DevInfo
            name={p.name}
            lead={
              p.live && !p.cta ? (
                <a href={p.live} target="_blank" rel="noopener noreferrer" className="dev-link t-color pointer-events-auto" data-lit>
                  {d.visit}<span className="sr-only"> {p.name}</span> ↗
                </a>
              ) : p.code && !(p.cta && !p.live) ? (
                <a href={p.code} target="_blank" rel="noopener noreferrer" className="dev-link t-color pointer-events-auto" data-lit>
                  {d.code}<span className="sr-only"> {fmt(d.codeFor, { name: p.name })}</span> ↗
                </a>
              ) : null
            }
          >
            <dl className="type-meta mt-5 border-t border-hairline">
              <Slip k={d.role}>{p.role}</Slip>
              <Slip k={d.stack}><DotList items={p.stack} /></Slip>
              {p.year && <Slip k={d.year}>{p.year}</Slip>}
              {p.code && (p.live || !p.cta) && (
                <Slip k={d.code}>
                  <a href={p.code} target="_blank" rel="noopener noreferrer" className="dev-link t-color pointer-events-auto">
                    {host(p.code)}
                    <span className="sr-only"> ({fmt(d.codeFor, { name: p.name })})</span> ↗
                  </a>
                </Slip>
              )}
            </dl>
          </DevInfo>
        </MetaLight>
      </PointerField>
    </article>
  );
}

/** a button straight to the live product, or to its code when it has none */
function TryIt({ p, small }: { p: DevProject; small?: boolean }) {
  const href = p.live ?? p.code;
  if (!p.cta || !href) return null;
  return (
    <div className={small ? "mt-5" : "mt-6"}>
      <a href={href} target="_blank" rel="noopener noreferrer" className={`btn pointer-events-auto ${small ? "btn-sm" : ""}`}>
        <span className="btn-label">{p.cta}</span>
        <span className="btn-arrow" aria-hidden="true">
          <span>↗</span>
        </span>
      </a>
    </div>
  );
}

function Slip({ k, children }: { k: string; children: React.ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-6 border-b border-hairline py-3">
      <dt className="w-[7.5rem] shrink-0 text-low" data-lit>
        {k}
      </dt>
      <dd className="m-0 min-w-0 text-right text-value">{children}</dd>
    </div>
  );
}

/** One flagship on the home page: the frame, the name, one line. The card
    opens the project's row on /dev; the frame opens the work itself. */
export function DevCard({ p, lang }: { p: DevProject; lang: Lang }) {
  const d = dict(lang).dev;
  return (
    <article
      data-spill={p.spill ?? CORPUS}
      aria-labelledby={`card-${p.slug}`}
      className="group relative min-w-0"
    >
      <Link
        href={path(lang, `/dev#${p.slug}`)}
        tabIndex={-1}
        aria-hidden="true"
        className="absolute inset-0"
      />
      <div className="pointer-events-none relative">
        {/* every frame stands at the foot of a 16:10 space, so a wide
            terminal and a 16:10 site share a baseline and the captions a line */}
        <Screen
          p={p}
          lang={lang}
          sizes="(min-width: 768px) 27vw, 70vw"
          zone="16 / 10"
          className="pointer-events-auto mx-auto w-[78%] md:mx-0 md:w-[88%]"
        />
        {p.concept && (
          <MetaLight className="mt-8">
            <p className="type-meta-sm text-mid" data-lit>
              {d.concept}
            </p>
          </MetaLight>
        )}
        <LetterLight
          as="h3"
          id={`card-${p.slug}`}
          className={`type-d3 set-title text-hi ${p.concept ? "mt-2" : "mt-8"}`}
        >
          {p.name}
        </LetterLight>
        <p className="type-body mt-3 max-w-[40ch] text-mid">{p.line}</p>
        <TryIt p={p} />
      </div>
    </article>
  );
}

/** A side project on /dev, in the lab strip: a small frame, what it is, the
    name, one line and the way in. The whole card opens the work. */
export function DevLabCard({ p, lang }: { p: DevProject; lang: Lang }) {
  const d = dict(lang).dev;
  const href = target(p);
  return (
    <article
      id={p.slug}
      data-spill={p.spill ?? CORPUS}
      aria-labelledby={`lab-${p.slug}`}
      className="group relative min-w-0 scroll-mt-24"
    >
      {href && <RowHit href={href} />}
      <div className="pointer-events-none relative">
        <Screen
          p={p}
          lang={lang}
          sizes="(min-width: 768px) 22vw, (min-width: 640px) 40vw, 70vw"
          zone="16 / 10"
          className="pointer-events-auto mx-auto w-[78%] md:mx-0 md:w-[84%]"
        />
        <MetaLight className="mt-6">
          <p className="type-meta-sm text-mid" data-lit>
            {status(p, d)}
            {p.year && ` · ${p.year}`}
          </p>
        </MetaLight>
        <LetterLight as="h4" id={`lab-${p.slug}`} className="type-lead set-title mt-2 text-hi">
          {p.name}
        </LetterLight>
        <p className="type-body mt-2 max-w-[40ch] text-mid">{p.line}</p>
        <TryIt p={p} small />
      </div>
    </article>
  );
}
