import Image from "next/image";
import { SquareTerminal } from "lucide-react";
import type { Project } from "@/content/site";
import { LiveEmbed } from "./live-embed";
import { Todo } from "./todo";

/**
 * The real look of a project: a screenshot, a short clip, real terminal
 * output, or the live demo. If nothing real exists yet, production shows
 * nothing (the flow diagram still explains the project) and development
 * shows a TODO box.
 */
export function ProjectPreview({ project: p }: { project: Project }) {
  const v = p.preview;

  if (v.kind === "live" && v.src) {
    return <LiveEmbed src={v.src} poster={v.poster} alt={v.alt} note={p.liveNote} />;
  }

  if (v.kind === "screenshot" && v.src) {
    return (
      <figure className="overflow-hidden rounded-2xl border border-line bg-paper-sunk">
        <Image src={v.src} alt={v.alt} width={1440} height={900} sizes="(min-width: 1240px) 1160px, 100vw" className="h-auto w-full" />
      </figure>
    );
  }

  if (v.kind === "clip" && v.src) {
    return (
      <video
        src={v.src}
        aria-label={v.alt}
        muted
        loop
        playsInline
        controls
        preload="metadata"
        className="w-full rounded-2xl border border-line bg-paper-sunk"
      />
    );
  }

  if (v.kind === "terminal" && v.lines?.length) {
    return (
      <figure className="overflow-hidden rounded-2xl border border-line bg-[#0e1013] text-[#d7dad5]">
        <figcaption className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5 text-xs text-[#9aa09a]">
          <SquareTerminal className="size-4" aria-hidden /> Real output from a {p.name} run
        </figcaption>
        <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed">
          {v.lines.join("\n")}
        </pre>
      </figure>
    );
  }

  if (process.env.NODE_ENV === "production") return null;
  return (
    <div className="grid aspect-[16/7] place-items-center rounded-2xl border border-dashed border-line p-6 text-center text-sm text-muted">
      <span>
        {v.kind} preview: {v.alt}
        <Todo note={v.todo ?? "TODO(bhushan): preview"} />
      </span>
    </div>
  );
}
