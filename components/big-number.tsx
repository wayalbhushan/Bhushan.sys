/**
 * Big figures in the dot-matrix face. Doto only draws the digits well,
 * so symbols, separators and units (%, ., ",", x, ms, <, /, K+) are set in Geologica instead.
 */
export function BigNumber({ value, className = "" }: { value: string; className?: string }) {
  const parts = value.split(/([0-9]+)/).filter(Boolean);
  return (
    <span className={`inline-flex items-baseline gap-[0.04em] whitespace-nowrap ${className}`}>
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
  );
}
