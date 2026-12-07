import { Code2, Package } from "lucide-react";
import { Section } from "@/components/container";
import { buildIcon, GitHubIcon } from "@/components/icons";
import { Todo } from "@/components/todo";
import { moreBuilds } from "@/content/site";

/** A compact list, not a card grid: icon thumbnail, one line, stack, source link. */
export function MoreBuildsSection() {
  return (
    <Section id="more" icon={Package} label="More builds" title="Smaller projects and research.">
      <ul className="grid border-t border-line md:grid-cols-2 md:gap-x-10">
        {moreBuilds.map((p) => {
          const Icon = buildIcon[p.name] ?? Code2;
          return (
            <li key={p.name} className="flex gap-4 border-b border-line py-5">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-line bg-paper-raised">
                <Icon className="size-5" aria-hidden />
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="flex items-start justify-between gap-3">
                  <span className="font-condensed text-xl leading-tight font-extrabold">
                    {p.name}
                    <Todo note={p.todo} />
                  </span>
                  {p.repo && (
                    <a
                      href={p.repo}
                      aria-label={`${p.name} source on GitHub`}
                      className="-mt-2 grid size-11 shrink-0 place-items-center rounded-full text-muted hover:bg-paper-raised hover:text-ink"
                    >
                      <GitHubIcon className="size-5" />
                    </a>
                  )}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{p.line}</p>
                <p className="mt-2 text-xs text-muted">{p.stack.join(" · ")}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
