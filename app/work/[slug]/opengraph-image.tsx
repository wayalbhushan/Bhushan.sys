import { shareCard, shareSize } from "@/components/share-card";
import { featured, getProject, identity } from "@/content/site";

export const alt = "Project by Bhushan Wayal";
export const size = shareSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return featured.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  return shareCard({
    kicker: identity.name,
    title: p?.name ?? identity.name,
    line: p?.tagline ?? identity.positioning,
    accent: p?.accent ?? "#ff6a33",
  });
}
