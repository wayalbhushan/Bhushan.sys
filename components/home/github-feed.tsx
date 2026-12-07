import { GitCommitHorizontal } from "lucide-react";
import { GitHubIcon } from "@/components/icons";
import { identity } from "@/content/site";
import { getRecentCommits } from "@/lib/github";

const fmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });

/** Latest commits under the diagram. Renders nothing if GitHub can't be reached. */
export async function GitHubFeed() {
  const commits = await getRecentCommits(5);
  if (commits.length === 0) return null;

  return (
    <section aria-labelledby="commits-title" className="mt-6 rounded-2xl border border-line p-4 md:p-5">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 id="commits-title" className="flex items-center gap-2 text-xs tracking-[0.12em] text-muted uppercase">
          <GitHubIcon className="size-4" /> Latest commits
        </h2>
        <a href={identity.links.github} className="text-xs text-muted">
          All activity on GitHub
        </a>
      </div>
      <ol className="grid gap-1">
        {commits.map((c) => (
          <li key={c.url}>
            <a
              href={c.url}
              className="grid min-h-11 grid-cols-[auto_1fr_auto] items-center gap-3 rounded-lg px-2 py-1.5 no-underline hover:bg-paper-raised"
            >
              <GitCommitHorizontal className="size-4 text-muted" aria-hidden />
              <span className="min-w-0 truncate text-sm">
                <span className="font-medium">{c.repo}</span>
                <span className="text-muted"> · {c.message}</span>
              </span>
              <time dateTime={c.date} className="text-xs whitespace-nowrap text-muted tabular-nums">
                {fmt.format(new Date(c.date))}
              </time>
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}
