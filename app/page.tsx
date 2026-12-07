import Link from "next/link";
import { ViewTransition, type CSSProperties } from "react";
import { ArrowRight, ArrowUpRight, Briefcase, Compass, FileText, Layers, Mail, MapPin, Medal, Package, Sparkles } from "lucide-react";
import { BigNumber } from "@/components/big-number";
import { Container, Section } from "@/components/container";
import { SystemDiagram, type DiagramNode } from "@/components/system-diagram";
import {
  achievementIcons,
  GitHubIcon,
  habitIcons,
  LinkedInIcon,
  projectIcon,
  proofIcons,
  scanPathIcons,
  skillIcon,
} from "@/components/icons";
import { Todo } from "@/components/todo";
import {
  achievements,
  diagram,
  experience,
  featured,
  howIWork,
  identity,
  moreBuilds,
  proofStrip,
  skills,
  getProject,
} from "@/content/site";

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
  const k = experience.korelex;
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
        </Container>
      </section>

      <Section id="now" icon={Briefcase} label={`Now · ${k.company} · ${k.from} to present`} title={k.headline}>
        <p className="max-w-3xl text-lg leading-relaxed">{k.summary}</p>

        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {k.metrics.map((m) => (
            <li key={m.value} className="rounded-2xl border border-line bg-paper-raised p-5">
              <BigNumber value={m.value} className="text-5xl" />
              <span className="mt-3 block text-sm leading-snug text-muted">{m.label}</span>
            </li>
          ))}
        </ul>

        <h3 className="mt-14 mb-5 flex items-center gap-2 text-xs tracking-[0.12em] text-muted uppercase">
          <Package className="size-4" aria-hidden /> Three ways to run a scan
        </h3>
        <ol className="grid gap-3 md:grid-cols-3">
          {k.scanPaths.map((s, i) => (
            <li key={s.title} className="relative rounded-2xl border border-line p-5">
              <div className="flex items-center gap-3">
                <IconTile icon={scanPathIcons[i]} />
                <span className="font-condensed text-xl font-extrabold">{s.title}</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">{s.promise}</p>
            </li>
          ))}
        </ol>
        <div className="mt-6 flex flex-wrap gap-2">
          {k.stack.map((s) => (
            <Chip key={s}>{s}</Chip>
          ))}
        </div>
      </Section>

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

      <Section id="more" icon={Package} label="More builds" title="Smaller projects and research.">
        <ul className="grid gap-3 md:grid-cols-2">
          {moreBuilds.map((p) => (
            <li key={p.name} className="flex flex-col rounded-2xl border border-line p-5">
              <h3 className="flex items-center justify-between gap-3 font-medium">
                <span className="font-condensed text-xl font-extrabold">
                  {p.name}
                  <Todo note={p.todo} />
                </span>
                {p.repo && (
                  <a
                    href={p.repo}
                    aria-label={`${p.name} source on GitHub`}
                    className="grid size-11 shrink-0 place-items-center rounded-full text-muted hover:bg-paper-raised hover:text-ink"
                  >
                    <GitHubIcon className="size-5" />
                  </a>
                )}
              </h3>
              <p className="mt-1 flex-1 text-sm leading-relaxed text-muted">{p.line}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <Chip key={s}>{s}</Chip>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="method" icon={Compass} label="How I work" title="Four habits, each with a real example.">
        <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          {howIWork.map((h, i) => (
            <li key={h.title} className="rounded-2xl border border-line p-5">
              <div className="flex items-center justify-between">
                <IconTile icon={habitIcons[i]} />
                <span className="font-dots text-2xl font-black text-muted">0{i + 1}</span>
              </div>
              <h3 className="font-condensed mt-5 text-2xl leading-tight font-extrabold">{h.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{h.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="skills" icon={Sparkles} label="Skills" title="Each skill points at the project that proves it.">
        <dl className="grid gap-3 md:grid-cols-2">
          {Object.entries(skills).map(([group, list]) => {
            const Icon = skillIcon[group];
            return (
              <div key={group} className="rounded-2xl border border-line p-5">
                <dt className="flex items-center gap-3 font-condensed text-xl font-extrabold">
                  <IconTile icon={Icon} />
                  {group}
                </dt>
                <dd className="mt-4 flex flex-wrap gap-1.5">
                  {list.map((s) => (
                    <Chip key={s}>{s}</Chip>
                  ))}
                </dd>
              </div>
            );
          })}
        </dl>
      </Section>

      <Section id="achievements" icon={Medal} label="Achievements and leadership" title="Security work outside the code.">
        <ul className="grid gap-3 md:grid-cols-2">
          {achievements.map((a, i) => (
            <li key={a.title} className="flex gap-4 rounded-2xl border border-line p-5">
              <IconTile icon={achievementIcons[i]} />
              <div>
                <h3 className="font-condensed text-xl font-extrabold">{a.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{a.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="contact" icon={Mail} label="Contact" title={`Looking for ${identity.lookingFor}`}>
        <p className="flex items-center gap-2 text-lg text-muted">
          <MapPin className="size-5" aria-hidden /> {identity.location}
        </p>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { href: `mailto:${identity.email}`, label: "Email", detail: identity.email, icon: Mail },
            { href: identity.links.github, label: "GitHub", detail: "wayalbhushan", icon: GitHubIcon },
            { href: identity.links.linkedin, label: "LinkedIn", detail: "Profile", icon: LinkedInIcon },
            { href: identity.resume.href, label: "Resume", detail: "PDF", icon: FileText, todo: identity.resume.todo },
          ]
            .filter((c) => c.href || process.env.NODE_ENV !== "production")
            .map((c) => {
            const body = (
              <>
                <IconTile icon={c.icon} />
                <span className="min-w-0">
                  <span className="block font-medium">{c.label}</span>
                  <span className="block truncate text-sm text-muted">{c.detail}</span>
                  <Todo note={c.todo} />
                </span>
              </>
            );
            return (
              <li key={c.label}>
                {c.href ? (
                  <a href={c.href} className="flex items-center gap-3 rounded-2xl border border-line p-4 no-underline hover:bg-paper-raised">
                    {body}
                  </a>
                ) : (
                  <div className="flex items-center gap-3 rounded-2xl border border-dashed border-line p-4 opacity-70">{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </Section>
    </>
  );
}
