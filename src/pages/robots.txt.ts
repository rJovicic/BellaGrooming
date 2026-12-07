import type { APIRoute } from "astro";

// Built from SITE_URL + BASE_PATH, so it follows the site to its custom domain.
//
// TEMPORARY PREVIEW REDACTION — see docs/PREVIEW-NOTES.md: this build shows
// placeholder photos/text pending owner approval, so crawlers are told not to
// index it. Revert this file (or the whole redaction commit) to restore
// `Allow: /` for the real launch.
export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL(
    `${import.meta.env.BASE_URL.replace(/\/?$/, "/")}sitemap-index.xml`,
    site,
  );
  return new Response(`User-agent: *\nDisallow: /\n\nSitemap: ${sitemap.href}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
