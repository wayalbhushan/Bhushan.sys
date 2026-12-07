import { ArrowUpRight, FileText, Mail, MapPin, Medal } from "lucide-react";
import { BigNumber } from "@/components/big-number";
import { Section } from "@/components/container";
import { achievementIcons, GitHubIcon, LinkedInIcon } from "@/components/icons";
import { Todo } from "@/components/todo";
import { achievements, identity } from "@/content/site";
import { CopyEmail } from "./copy-email";

export function AchievementsSection() {
  const [lead, ...rest] = achievements;
  const LeadIcon = achievementIcons[0];
  return (
    <Section id="achievements" icon={Medal} label="Achievements and leadership" title="Security work outside the code.">
      <div className="grid gap-3 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,2fr)]">
        <div className="flex flex-col justify-between rounded-2xl border-2 border-ink p-6">
          <LeadIcon className="size-7" aria-hidden />
          <div className="mt-8">
            <BigNumber value={lead.title} className="text-6xl md:text-7xl" />
            <p className="mt-3 leading-relaxed text-muted">{lead.detail}</p>
          </div>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {rest.map((a, i) => {
            const Icon = achievementIcons[i + 1];
            return (
              <li key={a.title} className="flex gap-4 rounded-2xl border border-line p-5">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-paper-raised">
                  <Icon className="size-5" aria-hidden />
                </span>
                <div>
                  <h3 className="font-condensed text-xl font-extrabold">{a.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{a.detail}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}

export function ContactSection() {
  const links = [
    { href: identity.links.github, label: "GitHub", detail: "wayalbhushan", icon: GitHubIcon },
    { href: identity.links.linkedin, label: "LinkedIn", detail: "Profile", icon: LinkedInIcon },
    { href: identity.resume.href, label: "Resume", detail: "PDF", icon: FileText, todo: identity.resume.todo },
  ].filter((c) => c.href || process.env.NODE_ENV !== "production");

  return (
    <Section id="contact" icon={Mail} label="Contact" title={`Looking for ${identity.lookingFor}`}>
      <p className="flex items-center gap-2 text-lg text-muted">
        <MapPin className="size-5" aria-hidden /> {identity.location}
      </p>

      <div className="mt-8 rounded-2xl border-2 border-ink p-6 md:p-8">
        <p className="text-xs tracking-[0.12em] text-muted uppercase">Email is fastest</p>
        <a
          href={`mailto:${identity.email}`}
          className="font-condensed mt-2 block text-[1.4rem] font-extrabold no-underline hover:underline sm:text-4xl md:text-5xl"
        >
          {identity.email.split("@")[0]}
          <wbr />@{identity.email.split("@")[1]}
        </a>
        <div className="mt-5 flex flex-wrap gap-2">
          <a
            href={`mailto:${identity.email}`}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-medium text-paper no-underline"
          >
            <Mail className="size-4" aria-hidden /> Write to me
          </a>
          <CopyEmail email={identity.email} />
        </div>
      </div>

      <ul className="mt-3 grid gap-3 sm:grid-cols-3">
        {links.map((c) => {
          const Icon = c.icon;
          const body = (
            <>
              <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-paper-raised">
                <Icon className="size-5" aria-hidden />
              </span>
              <span className="min-w-0 flex-1">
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
                  <ArrowUpRight className="size-4 text-muted" aria-hidden />
                </a>
              ) : (
                <div className="flex items-center gap-3 rounded-2xl border border-dashed border-line p-4 opacity-70">{body}</div>
              )}
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
