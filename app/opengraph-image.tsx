import { shareCard, shareSize } from "@/components/share-card";
import { identity } from "@/content/site";

export const alt = `${identity.name}: ${identity.positioning}`;
export const size = shareSize;
export const contentType = "image/png";

export default function Image() {
  return shareCard({ kicker: "Portfolio", title: identity.name, line: identity.positioning, accent: "#ff6a33" });
}
