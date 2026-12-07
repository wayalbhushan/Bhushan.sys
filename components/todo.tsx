/** Shows open TODO(bhushan) notes in development only. Production renders nothing. */
export function Todo({ note }: { note?: string }) {
  if (!note || process.env.NODE_ENV === "production") return null;
  return (
    <span className="ml-2 inline-block rounded-sm border border-dashed border-reject px-1.5 py-0.5 align-middle font-sans text-[11px] font-normal tracking-normal text-reject normal-case">
      {note}
    </span>
  );
}
