import Link from "next/link";
import { Suspense, ViewTransition, type CSSProperties } from "react";
import { ArrowRight, ArrowUpRight, Layers, Mail, Sparkles } from "lucide-react";
import { BigNumber } from "@/components/big-number";
import { Container, Section } from "@/components/container";
import { SystemDiagram, type DiagramNode } from "@/components/system-diagram";
import { projectIcon, proofIcons } from "@/components/icons";
import { AchievementsSection, ContactSection } from "@/components/home/closing";
import { GitHubFeed } from "@/components/home/github-feed";
import { KorelexSection } from "@/components/home/korelex";
import { MethodSection } from "@/components/home/method";
import { MoreBuildsSection } from "@/components/home/more-builds";
import { SkillsExplorer, type SkillProject } from "@/components/home/skills-explorer";
import {
  diagram,
  experience,
  featured,
  identity,
  moreBuilds,
  proofStrip,
  skills,
  getProject,
} from "@/content/site";

/** Every project the Skills section can light up. */
const skillProjects: SkillProject[] = [
  ...featured.map((p) => ({ id: p.slug, name: p.name, href: `/work/${p.slug}`, accent: p.accent, proves: p.proves, tag: "Featured", featured: true })),
  {
    id: diagram.korelexNode.id,
    name: diagram.korelexNode.name,
    href: diagram.korelexNode.href,
    accent: diagram.korelexNode.accent,
    proves: experience.korelex.stack,
    tag: "Korelex AI",
    featured: true,
  },
  ...moreBuilds.map((p) => ({ id: p.name, name: p.name, href: p.repo, accent: "#7A8699", proves: p.proves, tag: "More builds", featured: false })),
];

function toNode(slug: string): DiagramNode {
  const p = getProject(slug);
  if (!p) throw new Error(`diagram: unknown project "${slug}"`);
  return { id: p.slug, name: p.name, label: p.nodeLabel, metric: p.metrics[0]?.value, accent: p.accent, href: `/work/${p.slug}` };
}

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-line bg-paper-raised px-2.5 py-1 text-xs leading-none text-muted">
      {children}
    </span>
  );
}

function IconTile({ icon: Icon, className = "" }: { icon: React.ElementType; className?: string }) {
  return (
    <span className={`grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-paper-raised ${className}`}>
      <Icon className="size-5" aria-hidden />
    </span>
  );
}

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section aria-labelledby="hero-title" className="pt-14 pb-10 md:pt-20">
        <Container>
          <p className="mb-5 flex items-center gap-2 text-xs tracking-[0.12em] text-muted uppercase">
            <span className="size-2 rounded-full bg-signal" aria-hidden />
            {identity.education.degree} · {identity.education.school} · {identity.education.to}
          </p>
          <h1
            id="hero-title"
            className="font-condensed max-w-5xl text-[2.6rem] leading-[0.98] font-extrabold md:text-7xl"
          >
            {identity.positioning}
          </h1>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="#work"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 font-medium text-paper no-underline"
            >
              View work <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link
              href="#contact"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-5 font-medium no-underline hover:bg-paper-raised"
            >
              <Mail className="size-4" aria-hidden /> Contact
            </Link>
          </div>

          <SystemDiagram
            gateway={toNode(diagram.gateway)}
            services={[diagram.korelexNode, ...diagram.services.map(toNode)]}
            boundaryLabel={diagram.boundaryLabel}
            latency={getProject(diagram.gateway)!.metrics[0].value}
            caption={diagram.caption}
          />

          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {proofStrip.map((p, i) => (
              <li key={p.value} className="flex items-center gap-3 rounded-xl border border-line p-3">
                <IconTile icon={proofIcons[i]} />
                <span>
                  <span className="block font-medium">{p.value}</span>
                  <span className="block text-sm text-muted">{p.detail}</span>
                </span>
              </li>
            ))}
          </ul>

          <Suspense fallback={null}>
            <GitHubFeed />
          </Suspense>
        </Container>
      </section>

      <KorelexSection />

      <Section id="work" icon={Layers} label="Featured work" title="Six things I built, and how I know they work.">
        <ol className="grid gap-3">
          {featured.map((p, i) => {
            const Icon = projectIcon[p.slug];
            const m = p.metrics[0];
            return (
              <li key={p.slug} style={{ "--accent": p.accent } as CSSProperties}>
                <Link
                  href={`/work/${p.slug}`}
                  className="group grid gap-5 rounded-2xl border border-line p-5 no-underline transition-colors hover:border-accent hover:bg-paper-raised md:grid-cols-[auto_1fr_auto] md:items-center md:gap-8 md:p-6"
                >
                  <span className="flex items-center gap-4">
                    <span className="w-6 text-sm text-muted tabular-nums">0{i + 1}</span>
                    <ViewTransition name={`icon-${p.slug}`} share="morph" default="none">
                      <span className="bg-accent-soft text-accent grid size-14 place-items-center rounded-2xl">
                        <Icon className="size-7" aria-hidden />
                      </span>
                    </ViewTransition>
                  </span>
                  <span className="min-w-0">
                    <ViewTransition name={`name-${p.slug}`} share="morph" default="none">
                      <span className="font-condensed text-accent block w-fit text-3xl font-extrabold md:text-4xl">{p.name}</span>
                    </ViewTransition>
                    <span className="mt-1 block text-muted">{p.tagline}</span>
                    <span className="mt-3 flex flex-wrap gap-1.5">
                      {p.stack.slice(0, 5).map((s) => (
                        <Chip key={s}>{s}</Chip>
                      ))}
                    </span>
                  </span>
                  <span className="flex items-end justify-between gap-6 md:flex-col md:items-end md:text-right">
                    <span>
                      <BigNumber value={m.value} className="text-4xl" />
                      <span className="mt-1 block max-w-52 text-xs leading-snug text-muted">{m.label}</span>
                    </span>
                    <ArrowUpRight
                      className="text-accent size-6 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden
                    />
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      </Section>

      <MoreBuildsSection />

      <MethodSection />

      <Section id="skills" icon={Sparkles} label="Skills" title="Each skill points at the project that proves it.">
        <SkillsExplorer groups={skills} projects={skillProjects} />
      </Section>

      <AchievementsSection />

      <ContactSection />
    </>
  );
}
