/**
 * The site's public origin. On Vercel this is the production domain
 * (or the custom domain once one is set); locally it is the dev server.
 */
const host = process.env.NEXT_PUBLIC_SITE_URL ?? process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = host
  ? host.startsWith("http")
    ? host
    : `https://${host}`
  : `http://localhost:${process.env.PORT ?? 3000}`;
