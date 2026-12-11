import { dict } from "@/dictionaries";
import type { Lang } from "@/lib/i18n";

/**
 * Color signature per set (DESIGN.md §0) — extracted from the actual images,
 * never invented. Honest information for a colorist's client. Kept quiet.
 */
export function PaletteStrip({
  colors,
  className = "",
  lang = "en",
}: {
  colors: string[];
  className?: string;
  lang?: Lang;
}) {
  if (colors.length === 0) return null;
  return (
    // one row however narrow the screen, so no color is left alone on a line
    <div
      className={`grid max-w-[24rem] gap-x-2 ${className}`}
      style={{ gridTemplateColumns: `repeat(${colors.length}, minmax(0, 1fr))` }}
      aria-label={dict(lang).sets.palette}
    >
      {colors.map((c) => (
        <div key={c}>
          <div className="h-2 w-full max-w-9" style={{ background: c }} />
          <div className="type-meta-sm mt-1.5 text-low lowercase">{c}</div>
        </div>
      ))}
    </div>
  );
}
