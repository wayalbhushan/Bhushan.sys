import { cacheLife } from "next/cache";
import { featured, moreBuilds } from "@/content/site";

export type Commit = {
  repo: string;
  repoUrl: string;
  message: string;
  url: string;
  date: string; // ISO
};

const OWNER = "wayalbhushan";

/** Only repos the site already lists, so test or scratch repos never show up. */
function listedRepos(): string[] {
  const urls = [...featured.map((p) => p.repo), ...moreBuilds.map((p) => p.repo)].filter(Boolean) as string[];
  return [
    ...new Set(
      urls
        .map((u) => u.match(/github\.com\/([^/]+)\/([^/#?]+)/))
        .filter((m): m is RegExpMatchArray => !!m && m[1].toLowerCase() === OWNER)
        .map((m) => m[2]),
    ),
  ];
}

/**
 * The latest commit by Bhushan in each listed repo, newest first.
 * Refreshed every few hours. Returns [] if GitHub is down or rate limited,
 * and the feed then simply doesn't render.
 */
export async function getRecentCommits(limit = 5): Promise<Commit[]> {
  "use cache";
  cacheLife("hours");

  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
  };

  const results = await Promise.all(
    listedRepos().map(async (repo): Promise<Commit | null> => {
      try {
        const res = await fetch(`https://api.github.com/repos/${OWNER}/${repo}/commits?author=${OWNER}&per_page=1`, {
          headers,
          signal: AbortSignal.timeout(8000),
        });
        if (!res.ok) return null;
        const [c] = (await res.json()) as { html_url: string; commit: { message: string; author: { date: string } } }[];
        if (!c) return null;
        return {
          repo,
          repoUrl: `https://github.com/${OWNER}/${repo}`,
          message: c.commit.message.split("\n")[0].slice(0, 120),
          url: c.html_url,
          date: c.commit.author.date,
        };
      } catch {
        return null;
      }
    }),
  );

  return results
    .filter((c): c is Commit => c !== null)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, limit);
}
