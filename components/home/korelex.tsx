import { ArrowDown, ArrowRight, Briefcase, Check, GraduationCap, ListChecks, Package, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";
import { BigNumber } from "@/components/big-number";
import { Section } from "@/components/container";
import { GitHubIcon, scanPathIcons } from "@/components/icons";
import { Todo } from "@/components/todo";
import { experience } from "@/content/site";

function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-line bg-paper-raised px-2.5 py-1 text-xs leading-none text-muted">
      {children}
    </span>
  );
}

function Heading({ icon: Icon, children }: { icon: typeof Package; children: ReactNode }) {
  return (
    <h3 className="mb-4 flex items-center gap-2 text-xs tracking-[0.12em] text-muted uppercase">
      <Icon className="size-4" aria-hidden /> {children}
    </h3>
  );
}

function Checklist({ items }: { items: readonly string[] }) {
  return (
    <ul className="grid gap-2.5">
      {items.map((t) => (
        <li key={t} className="flex gap-2.5 text-sm leading-relaxed">
          <Check className="mt-0.5 size-4 shrink-0 text-muted" aria-hidden />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

export function KorelexSection() {
  const k = experience.korelex;
  const n = experience.nitb;

  return (
    <Section id="now" icon={Briefcase} label={`Now · ${k.company} · ${k.role} · ${k.from} to present`} title={k.headline}>
      <p className="max-w-3xl text-lg leading-relaxed">{k.summary}</p>

      <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {k.metrics.map((m) => (
          <li key={m.value} className="rounded-2xl border border-line bg-paper-raised p-5">
            <BigNumber value={m.value} className="text-5xl" />
            <span className="mt-3 block text-sm leading-snug text-muted">{m.label}</span>
            {"source" in m && m.source && <span className="mt-2 block text-xs text-muted/80">Source: {m.source}</span>}
          </li>
        ))}
      </ul>

      {/* Three scan paths drawn as lanes that meet at KorelexOne */}
      <div className="mt-14">
        <Heading icon={Package}>Three ways a scan reaches KorelexOne</Heading>
        <div className="grid items-center gap-3 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,0.8fr)]">
          <ol className="grid gap-3">
            {k.scanPaths.map((s, i) => {
              const Icon = scanPathIcons[i];
              return (
                <li key={s.title} className="flex items-start gap-4 rounded-2xl border border-line p-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-paper-raised">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span>
                    <span className="font-condensed block text-xl font-extrabold">{s.title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted">{s.promise}</span>
                  </span>
                </li>
              );
            })}
          </ol>
          <span className="grid place-items-center text-muted" aria-hidden>
            <ArrowRight className="hidden size-8 lg:block" />
            <ArrowDown className="size-7 lg:hidden" />
          </span>
          <div className="rounded-2xl border-2 border-ink bg-paper-raised p-6">
            <p className="font-condensed text-3xl font-extrabold">KorelexOne</p>
            <p className="mt-1 text-sm text-muted">AI-BOM, which I led from research to a live release</p>
            <div className="mt-5 border-t border-line pt-4">
              <p className="mb-3 flex items-center gap-2 text-xs tracking-[0.12em] text-muted uppercase">
                <ShieldCheck className="size-4" aria-hidden /> Privacy
              </p>
              <Checklist items={k.privacy} />
            </div>
          </div>
        </div>
      </div>

      {/* aibom itself */}
      <div className="mt-14 grid gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div className="rounded-2xl border border-line p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="font-condensed text-3xl font-extrabold">aibom</p>
              <p className="mt-1 text-muted">{k.aibom.line}</p>
            </div>
            <a
              href={k.repo}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-sm no-underline hover:bg-paper-raised"
            >
              <GitHubIcon className="size-4" /> korelex/aibom
            </a>
          </div>
          <div className="mt-5">
            <Checklist items={k.aibom.facts} />
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <Chip>{k.aibom.python.value}</Chip>
            <Todo note={k.aibom.python.todo} />
            <Chip>{k.aibom.tests.value}</Chip>
            <Todo note={k.aibom.tests.todo} />
          </div>
        </div>

        <div className="grid content-start gap-6">
          <div className="rounded-2xl border border-line p-6">
            <Heading icon={ListChecks}>How releases are checked</Heading>
            <Checklist items={k.quality} />
          </div>
          <div className="rounded-2xl border border-line p-6 text-sm leading-relaxed">
            <p>{k.knowledge}</p>
            <p className="mt-3 text-muted">{k.writing}</p>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {k.stack.map((s) => (
          <Chip key={s}>{s}</Chip>
        ))}
      </div>

      {/* Before Korelex */}
      <div className="mt-16 rounded-2xl border border-line bg-paper-sunk p-6 md:p-8">
        <Heading icon={GraduationCap}>
          Before · {n.role} · {n.from} to {n.to}
        </Heading>
        <p className="font-condensed text-2xl font-extrabold md:text-3xl">{n.company}</p>
        <div className="mt-5">
          <Checklist items={n.points} />
        </div>
      </div>
    </Section>
  );
}
