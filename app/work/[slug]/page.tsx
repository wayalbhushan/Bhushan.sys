import type { Metadata } from "next";
import Link from "next/link";
import { Suspense, type CSSProperties } from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { BigNumber } from "@/components/big-number";
import { GitHubIcon, projectIcon } from "@/components/icons";
import { notFound } from "next/navigation";
import { Container } from "@/components/container";
import { Todo } from "@/components/todo";
import { featured, getProject } from "@/content/site";

export function generateStaticParams() {
  return featured.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  return p ? { title: p.name, description: p.tagline } : {};
}

/**
 * The URL is read inside <Suspense> so all project links share one
 * prefetched shell and client navigation stays instant.
 */
export default function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  return (
    <Suspense fallback={<article className="min-h-dvh py-14 md:py-20" aria-busy="true" />}>
      <ProjectBody params={params} />
    </Suspense>
  );
}

async function ProjectBody({ params }: { params: PageProps<"/work/[slug]">["params"] }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const Icon = projectIcon[p.slug];
  return (
    <article className="py-14 md:py-20" style={{ "--accent": p.accent } as CSSProperties}>
      <Container>
        <Link href="/#work" className="inline-flex min-h-11 items-center gap-2 text-sm no-underline hover:underline">
          <ArrowLeft className="size-4" aria-hidden /> All work
        </Link>
        <div className="mt-8 flex items-center gap-5">
          <span className="bg-accent-soft text-accent grid size-16 shrink-0 place-items-center rounded-2xl md:size-20">
            <Icon className="size-8 md:size-10" aria-hidden />
          </span>
          <h1 className="font-condensed text-accent text-6xl leading-none font-extrabold md:text-8xl">{p.name}</h1>
        </div>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {p.stack.map((s) => (
            <span key={s} className="rounded-full border border-line bg-paper-raised px-2.5 py-1 text-xs text-muted">
              {s}
            </span>
          ))}
        </div>
        <p className="mt-4 max-w-2xl text-xl">{p.tagline}</p>

        {/* Step 3 fills this with the real preview */}
        <div className="mt-10 grid aspect-video place-items-center rounded-2xl border border-dashed border-line bg-paper-raised p-6 text-center text-sm text-muted">
          Preview: {p.preview.kind} <Todo note={p.preview.todo} />
        </div>

        <ul className="mt-10 grid gap-3 sm:grid-cols-3">
          {p.metrics.map((m) => (
            <li key={m.label} className="rounded-2xl border border-line bg-paper-raised p-5">
              <BigNumber value={m.value} className="text-5xl" />
              <span className="mt-2 block text-sm text-muted">{m.label}</span>
              <Todo note={m.todo} />
            </li>
          ))}
        </ul>

        <div className="mt-14 grid gap-10 md:grid-cols-3">
          <section>
            <h2 className="text-xs tracking-[0.12em] text-muted uppercase">Problem</h2>
            <p className="mt-2 leading-relaxed">{p.problem}</p>
          </section>
          <section>
            <h2 className="text-xs tracking-[0.12em] text-muted uppercase">What I built</h2>
            <ul className="mt-2 space-y-2 leading-relaxed">
              {p.built.map((b) => <li key={b}>{b}</li>)}
            </ul>
          </section>
          <section>
            <h2 className="text-xs tracking-[0.12em] text-muted uppercase">Hardest part</h2>
            <p className="mt-2 leading-relaxed">{p.hardest}</p>
          </section>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-3">
          <a href={p.repo} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-5 no-underline hover:bg-paper-raised">
            <GitHubIcon className="size-4" /> Source on GitHub
          </a>
          {p.live && (
            <a href={p.live} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 text-paper no-underline">
              Live demo <ArrowUpRight className="size-4" aria-hidden />
            </a>
          )}
          {p.liveNote && <span className="text-sm text-muted">{p.liveNote}</span>}
        </div>
        {p.todo?.map((t) => <Todo key={t} note={t} />)}
      </Container>
    </article>
  );
}
