"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { X } from "lucide-react";
import { skillIcon } from "@/components/icons";

export type SkillProject = {
  id: string;
  name: string;
  href?: string;
  accent: string;
  proves: readonly string[];
  /** Where it sits on the site: "Featured", "Korelex AI" or "More builds". Featured ones are drawn larger. */
  tag: string;
  featured: boolean;
};

const accentFg = (accent: string) => `color-mix(in oklab, ${accent} var(--accent-mix), var(--accent-target))`;

/**
 * Pick a skill and the projects that prove it light up.
 * Skills with no project behind them are listed but not clickable.
 */
export function SkillsExplorer({
  groups,
  projects,
}: {
  groups: Record<string, readonly string[]>;
  projects: SkillProject[];
}) {
  const [skill, setSkill] = useState<string | null>(null);
  const uses = (s: string) => projects.filter((p) => p.proves.includes(s));
  const lit = skill ? new Set(uses(skill).map((p) => p.id)) : null;

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
      <dl className="grid content-start gap-3 sm:grid-cols-2">
        {Object.entries(groups).map(([group, list]) => {
          const Icon = skillIcon[group];
          return (
            <div key={group} className="rounded-2xl border border-line p-4">
              <dt className="font-condensed flex items-center gap-2.5 text-lg font-extrabold">
                <span className="grid size-9 place-items-center rounded-lg border border-line bg-paper-raised">
                  {Icon && <Icon className="size-4" aria-hidden />}
                </span>
                {group}
              </dt>
              <dd className="mt-3 flex flex-wrap gap-1.5">
                {list.map((s) => {
                  const count = uses(s).length;
                  if (count === 0) {
                    return (
                      <span key={s} className="inline-flex min-h-8 items-center rounded-full border border-line px-2.5 text-xs text-muted">
                        {s}
                      </span>
                    );
                  }
                  const on = skill === s;
                  return (
                    <button
                      key={s}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setSkill(on ? null : s)}
                      className={`inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-full border px-2.5 text-xs transition-colors ${
                        on ? "border-ink bg-ink text-paper" : "border-line bg-paper-raised hover:border-ink"
                      }`}
                    >
                      {s}
                      <span className={`font-medium ${on ? "text-paper/70" : "text-muted"}`}>{count}</span>
                    </button>
                  );
                })}
              </dd>
            </div>
          );
        })}
      </dl>

      <div className="lg:sticky lg:top-24 lg:self-start">
        <div className="flex min-h-11 items-center justify-between gap-3">
          <p className="text-sm" aria-live="polite">
            {skill ? (
              <>
                <strong className="font-medium">{skill}</strong>
                <span className="text-muted"> is used in {lit!.size} {lit!.size === 1 ? "project" : "projects"}.</span>
              </>
            ) : (
              <span className="text-muted">Pick a skill to see which projects use it. The number on each skill is how many.</span>
            )}
          </p>
          {skill && (
            <button
              type="button"
              onClick={() => setSkill(null)}
              className="inline-flex min-h-11 cursor-pointer items-center gap-1 rounded-full px-3 text-sm text-muted hover:text-ink"
            >
              <X className="size-4" aria-hidden /> Clear
            </button>
          )}
        </div>

        <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {projects.map((p) => {
            const on = lit?.has(p.id) ?? false;
            const dim = lit !== null && !on;
            const body = (
              <>
                <span className="font-condensed block leading-tight font-extrabold" style={on ? { color: accentFg(p.accent) } : undefined}>
                  {p.name}
                </span>
                <span className="mt-1 block text-[11px] text-muted">{p.tag}</span>
              </>
            );
            const cls = `block h-full rounded-xl border p-3 no-underline transition-[opacity,border-color,background-color] duration-200 ${
              p.featured ? "text-lg" : "text-base"
            } ${dim ? "opacity-35" : ""}`;
            const style: CSSProperties = on
              ? { borderColor: accentFg(p.accent), background: `color-mix(in oklab, ${p.accent} 14%, transparent)` }
              : { borderColor: "var(--line)" };
            return (
              <li key={p.id}>
                {p.href ? (
                  <Link href={p.href} className={cls} style={style}>
                    {body}
                  </Link>
                ) : (
                  <div className={cls} style={style}>
                    {body}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
