/**
 * Big figures in the dot-matrix face. Doto only draws the digits well,
 * so symbols, separators and units (%, ., ",", x, ms, <, /, K+) are set in Geologica instead.
 * Screen readers get the value as one piece of text, not the split spans.
 */
export function BigNumber({ value, className = "" }: { value: string; className?: string }) {
  const parts = value.split(/([0-9]+)/).filter(Boolean);
  return (
    <span className={`inline-flex items-baseline whitespace-nowrap ${className}`}>
      <span className="sr-only">{value}</span>
      <span aria-hidden className="inline-flex items-baseline gap-[0.04em]">
        {parts.map((part, i) =>
          /^[0-9]/.test(part) ? (
            <span key={i} className="font-dots font-black">
              {part}
            </span>
          ) : (
            <span key={i} className="font-sans text-[0.78em] font-bold">
              {part}
            </span>
          ),
        )}
      </span>
    </span>
  );
}
