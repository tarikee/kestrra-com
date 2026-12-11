import { LetterLight, MetaLight } from "@/components/letter-light";

/**
 * A page section in two columns: the heading (display type, lit letter by
 * letter like the page titles) with an optional note on the left, the
 * content on the right. One shape for every section below a page head.
 */
export function SplitSection({
  id,
  head,
  aside,
  children,
  className = "mt-[var(--space-section)]",
}: {
  id: string;
  head: string;
  aside?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section aria-labelledby={id} className={`mx-[var(--margin)] ${className}`}>
      <MetaLight className="grid gap-y-8 border-t border-hairline pt-8 md:grid-cols-12 md:gap-x-[2.5vw]">
        <div className="md:col-span-4">
          <LetterLight as="h2" id={id} className="type-d3 m-0 text-hi">
            {head}
          </LetterLight>
          {aside}
        </div>
        <div className="md:col-span-8">{children}</div>
      </MetaLight>
    </section>
  );
}

/** questions and answers in two columns on wide screens */
export function FaqList({ items }: { items: string[][] }) {
  return (
    <dl className="m-0 grid gap-x-[2.5vw] md:grid-cols-2" data-selectable>
      {items.map(([q, a]) => (
        <div key={q} className="border-b border-hairline py-6">
          <dt className="type-lead text-hi [text-wrap:balance]">{q}</dt>
          <dd className="type-body m-0 mt-2 text-mid [text-wrap:pretty]">{a}</dd>
        </div>
      ))}
    </dl>
  );
}

/** named items side by side, e.g. plan levels: name, what it holds, a footnote */
export function PlanCards({ items, note }: { items: string[][]; note?: string }) {
  return (
    <ul className="m-0 grid list-none gap-[2.5vw] p-0 md:grid-cols-3">
      {items.map(([name, text]) => (
        <li key={name} className="flex flex-col border border-hairline p-6">
          <p className="type-lead m-0 text-hi">{name}</p>
          <p className="type-body mt-3 flex-1 text-mid [text-wrap:pretty]" data-selectable>
            {text}
          </p>
          {note && (
            <p className="type-meta-sm mt-6 text-low" data-lit>
              {note}
            </p>
          )}
        </li>
      ))}
    </ul>
  );
}
