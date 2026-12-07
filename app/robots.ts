import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";

/** The CTF pages stay out of search results; finding them is the point. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/ctf" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
