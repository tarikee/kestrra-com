/**
 * A line of items split by "·". Each dot sits inside the no-wrap span of the
 * item before it, so a line can end on a dot but never start on one.
 */
export function DotList({ items }: { items: React.ReactNode[] }) {
  return (
    <>
      {items.map((item, i) => (
        <span key={i}>
          {i > 0 && " "}
          <span className="whitespace-nowrap">
            {item}
            {i < items.length - 1 && " ·"}
          </span>
        </span>
      ))}
    </>
  );
}
