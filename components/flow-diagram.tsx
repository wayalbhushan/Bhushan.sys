import { ArrowDown, ArrowRight } from "lucide-react";
import type { FlowLane } from "@/content/site";

/**
 * "How it works" for a project. Boxes and arrows only, every label taken
 * from content/site.ts. Horizontal on wide screens, vertical on phones.
 * Colours come from --accent set on a parent.
 */
export function FlowDiagram({ lanes }: { lanes: FlowLane[] }) {
  return (
    <div className="grid gap-4">
      {lanes.map((lane, li) => (
        <div key={li} className="rounded-2xl border border-line bg-paper-sunk p-4 md:p-5">
          {lane.title && (
            <p className="mb-3 flex items-center gap-2 text-xs tracking-[0.12em] text-muted uppercase">
              <span className="bg-accent-soft text-accent grid size-5 place-items-center rounded font-sans text-[11px] font-bold">
                {li + 1}
              </span>
              {lane.title}
            </p>
          )}
          <ol className="flex flex-col items-stretch gap-2 md:flex-row md:items-center">
            {lane.inputs && (
              <li className="flex flex-col gap-1.5 md:w-56 md:shrink-0">
                {lane.inputs.map((input) => (
                  <span
                    key={input}
                    className="rounded-lg border border-dashed border-line bg-paper-raised px-3 py-2 text-sm leading-snug text-muted"
                  >
                    {input}
                  </span>
                ))}
              </li>
            )}
            {lane.steps.map((step, si) => {
              const first = si === 0 && !lane.inputs;
              const last = si === lane.steps.length - 1;
              return (
                <Step key={step} arrow={!first}>
                  <span
                    className={`block rounded-xl border px-3.5 py-3 text-sm leading-snug ${
                      last ? "border-accent bg-accent-soft font-medium" : "border-line bg-paper-raised"
                    }`}
                  >
                    {step}
                  </span>
                </Step>
              );
            })}
          </ol>
        </div>
      ))}
    </div>
  );
}

function Step({ arrow, children }: { arrow: boolean; children: React.ReactNode }) {
  return (
    <li className="flex flex-col items-center gap-2 md:min-w-0 md:flex-1 md:flex-row">
      {arrow && (
        <>
          <ArrowDown className="text-accent size-4 shrink-0 md:hidden" aria-hidden />
          <ArrowRight className="text-accent hidden size-4 shrink-0 md:block" aria-hidden />
        </>
      )}
      <span className="w-full md:flex-1">{children}</span>
    </li>
  );
}
