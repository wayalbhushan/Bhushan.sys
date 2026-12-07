import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowUpRight, Compass } from "lucide-react";
import { Section } from "@/components/container";
import { habitIcons } from "@/components/icons";
import { getProject, howIWork } from "@/content/site";

export function MethodSection() {
  return (
    <Section id="method" icon={Compass} label="How I work" title="Four habits, each with a real example.">
      <ol className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
        {howIWork.map((h, i) => {
          const Icon = habitIcons[i];
          return (
            <li key={h.title} className="flex flex-col rounded-2xl border border-line p-5">
              <div className="flex items-center justify-between">
                <span className="grid size-11 place-items-center rounded-xl border border-line bg-paper-raised">
                  <Icon className="size-5" aria-hidden />
                </span>
                <span className="font-dots text-2xl font-black text-muted">0{i + 1}</span>
              </div>
              <h3 className="font-condensed mt-5 text-2xl leading-tight font-extrabold">{h.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{h.body}</p>
              {h.examples.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {h.examples.map((slug) => {
                    const p = getProject(slug);
                    if (!p) return null;
                    return (
                      <Link
                        key={slug}
                        href={`/work/${slug}`}
                        style={{ "--accent": p.accent } as CSSProperties}
                        className="bg-accent-soft text-accent inline-flex min-h-9 items-center gap-1 rounded-full px-3 text-xs font-medium no-underline hover:underline"
                      >
                        {p.name} <ArrowUpRight className="size-3.5" aria-hidden />
                      </Link>
                    );
                  })}
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
