import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition, type CSSProperties, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Hammer, Mountain, Target, Workflow } from "lucide-react";
import { BigNumber } from "@/components/big-number";
import { Container } from "@/components/container";
import { DemoStatus } from "@/components/demo-status";
import { FlowDiagram } from "@/components/flow-diagram";
import { GitHubIcon, projectIcon } from "@/components/icons";
import { ProjectPreview } from "@/components/project-preview";
import { Todo } from "@/components/todo";
import { featured, getProject, type Project } from "@/content/site";

export function generateStaticParams() {
  return featured.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  return p ? { title: p.name, description: p.tagline } : {};
}

/**
 * This route waits for its own content instead of streaming into a shared
 * shell. All six pages are prebuilt, so the wait is tiny, and it lets the
 * project's icon and name morph from the work list into the page.
 */
export const instant = false;

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const index = featured.findIndex((f) => f.slug === p.slug);
  const next = featured[(index + 1) % featured.length];

  return (
    <article className="py-10 md:py-16" style={{ "--accent": p.accent } as CSSProperties}>
      <Container>
        <Link href="/#work" className="inline-flex min-h-11 items-center gap-2 text-sm text-muted no-underline hover:text-ink">
          <ArrowLeft className="size-4" aria-hidden /> All work
        </Link>

        <Header p={p} index={index} />

        {p.layout === "split" && <SplitLayout p={p} />}
        {p.layout === "wide" && <WideLayout p={p} />}
        {p.layout === "story" && <StoryLayout p={p} />}

        {p.todo?.map((t) => <Todo key={t} note={t} />)}

        <Link
          href={`/work/${next.slug}`}
          className="group mt-20 flex items-center justify-between gap-6 rounded-2xl border border-line p-6 no-underline hover:bg-paper-raised md:p-8"
          style={{ "--accent": next.accent } as CSSProperties}
        >
          <span>
            <span className="block text-xs tracking-[0.12em] text-muted uppercase">Next project</span>
            <span className="font-condensed text-accent mt-1 block text-3xl font-extrabold md:text-5xl">{next.name}</span>
            <span className="mt-1 block text-muted">{next.tagline}</span>
          </span>
          <ArrowRight className="text-accent size-8 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden />
        </Link>
      </Container>
    </article>
  );
}

/* ---------- shared pieces ---------- */

function Header({ p, index }: { p: Project; index: number }) {
  const Icon = projectIcon[p.slug];
  return (
    <header className="mt-6 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
      <div>
        <p className="text-xs tracking-[0.12em] text-muted uppercase">Project 0{index + 1}</p>
        <div className="mt-3 flex items-center gap-4 md:gap-5">
          <ViewTransition name={`icon-${p.slug}`} share="morph" default="none">
            <span className="bg-accent-soft text-accent grid size-16 shrink-0 place-items-center rounded-2xl md:size-20">
              <Icon className="size-8 md:size-10" aria-hidden />
            </span>
          </ViewTransition>
          <ViewTransition name={`name-${p.slug}`} share="morph" default="none">
            <h1 className="font-condensed text-accent text-5xl leading-none font-extrabold sm:text-6xl md:text-8xl">{p.name}</h1>
          </ViewTransition>
        </div>
        <p className="mt-4 max-w-2xl text-xl">{p.tagline}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {p.stack.map((s) => (
            <span key={s} className="rounded-full border border-line bg-paper-raised px-2.5 py-1 text-xs text-muted">
              {s}
            </span>
          ))}
        </div>
      </div>
      <Links p={p} />
    </header>
  );
}

function Links({ p }: { p: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-2 md:justify-end">
      <a href={p.repo} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-5 no-underline hover:bg-paper-raised">
        <GitHubIcon className="size-4" /> Source
      </a>
      {p.live && (
        <a href={p.live} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 text-paper no-underline">
          Live demo <ArrowUpRight className="size-4" aria-hidden />
        </a>
      )}
      {p.wakeUrl ? (
        <DemoStatus url={p.wakeUrl} />
      ) : (
        p.liveNote && <span className="w-full text-xs text-muted md:text-right">{p.liveNote}</span>
      )}
    </div>
  );
}

function Label({ icon: Icon, children }: { icon: typeof Target; children: ReactNode }) {
  return (
    <h2 className="mb-3 flex items-center gap-2 text-xs tracking-[0.12em] text-muted uppercase">
      <Icon className="text-accent size-4" aria-hidden /> {children}
    </h2>
  );
}

function Metrics({ p, vertical = false }: { p: Project; vertical?: boolean }) {
  return (
    <ul className={`grid gap-3 ${vertical ? "" : "sm:grid-cols-3"}`}>
      {p.metrics.map((m) => (
        <li key={m.label} className="rounded-2xl border border-line bg-paper-raised p-5">
          <BigNumber value={m.value} className="text-accent text-5xl" />
          <span className="mt-2 block text-sm leading-snug text-muted">{m.label}</span>
          <Todo note={m.todo} />
        </li>
      ))}
    </ul>
  );
}

function Built({ p }: { p: Project }) {
  return (
    <ol className="grid gap-3">
      {p.built.map((b, i) => (
        <li key={b} className="flex gap-4 rounded-2xl border border-line p-5">
          <span className="font-dots text-accent text-2xl font-black">0{i + 1}</span>
          <p className="leading-relaxed">{b}</p>
        </li>
      ))}
    </ol>
  );
}

function Hardest({ p }: { p: Project }) {
  return (
    <div className="border-accent bg-accent-soft rounded-2xl border p-6">
      <Label icon={Mountain}>Hardest part</Label>
      <p className="text-lg leading-relaxed">{p.hardest}</p>
    </div>
  );
}

function HowItWorks({ p }: { p: Project }) {
  return (
    <section>
      <Label icon={Workflow}>How it works</Label>
      <FlowDiagram lanes={p.flow} />
    </section>
  );
}

/* ---------- three arrangements ---------- */

/** Text column on the left, the system on the right. For projects without a UI. */
function SplitLayout({ p }: { p: Project }) {
  return (
    <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <aside className="grid min-w-0 grid-cols-1 content-start gap-8 lg:sticky lg:top-24 lg:self-start">
        <section>
          <Label icon={Target}>Problem</Label>
          <p className="text-xl leading-relaxed">{p.problem}</p>
        </section>
        <Metrics p={p} vertical />
      </aside>
      <div className="grid min-w-0 grid-cols-1 content-start gap-10">
        <HowItWorks p={p} />
        <ProjectPreview project={p} />
        <section>
          <Label icon={Hammer}>What I built</Label>
          <Built p={p} />
        </section>
        <Hardest p={p} />
      </div>
    </div>
  );
}

/** The product first, full width. For projects with a screen to show. */
function WideLayout({ p }: { p: Project }) {
  return (
    <div className="mt-10 grid grid-cols-1 gap-12">
      <ProjectPreview project={p} />
      <Metrics p={p} />
      <HowItWorks p={p} />
      <div className="grid grid-cols-1 gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <div className="grid content-start gap-8">
          <section>
            <Label icon={Target}>Problem</Label>
            <p className="text-xl leading-relaxed">{p.problem}</p>
          </section>
          <Hardest p={p} />
        </div>
        <section>
          <Label icon={Hammer}>What I built</Label>
          <Built p={p} />
        </section>
      </div>
    </div>
  );
}

/** Leads with the question, then shows how it was answered. */
function StoryLayout({ p }: { p: Project }) {
  return (
    <div className="mt-12 grid grid-cols-1 gap-12">
      <blockquote className="border-accent max-w-4xl border-l-4 pl-6">
        <p className="font-condensed text-3xl leading-tight font-extrabold md:text-5xl">{p.problem}</p>
      </blockquote>
      <HowItWorks p={p} />
      <Metrics p={p} />
      <ProjectPreview project={p} />
      <div className="grid grid-cols-1 gap-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <section>
          <Label icon={Hammer}>What I built</Label>
          <Built p={p} />
        </section>
        <Hardest p={p} />
      </div>
    </div>
  );
}
