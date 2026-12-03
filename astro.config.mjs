// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

/**
 * Where the site lives is configured by two environment variables, so moving
 * from GitHub Pages to the salon's own domain needs no code change:
 *
 *   SITE_URL   origin, no trailing slash   default: https://rjovicic.github.io
 *   BASE_PATH  path the site is served at   default: /BellaGrooming/
 *
 * Custom domain later:  SITE_URL=https://example-domain.hr  BASE_PATH=/
 * (see docs/CUSTOM-DOMAIN.md)
 */
const site = (process.env.SITE_URL || "https://rjovicic.github.io").replace(/\/+$/, "");
const rawBase = process.env.BASE_PATH ?? "/BellaGrooming/";
const base = rawBase === "/" ? "/" : `/${rawBase.replace(/^\/+|\/+$/g, "")}/`;

export default defineConfig({
  site,
  base,
  trailingSlash: "ignore",
  output: "static",
  // The stylesheet (~10 KB gzipped) is inlined: one round trip less before the first paint.
  build: { format: "directory", assets: "_assets", inlineStylesheets: "always" },
  integrations: [sitemap()],
  image: {
    // Build-time optimisation with sharp; nothing runs on a server.
    responsiveStyles: false,
  },
  vite: { plugins: [tailwindcss()] },
});
