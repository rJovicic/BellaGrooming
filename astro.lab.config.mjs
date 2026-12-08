// @ts-check
/**
 * The redesign prototype ("lab"). It is NOT part of the site: the route lives in src/lab, outside src/pages,
 * so the normal `npm run build` (and the deploy workflow, which uses astro.config.mjs) never sees it.
 *
 *   npm run lab         dev server, http://localhost:4321/BellaGrooming/lab/redesign/
 *   npm run lab:build   builds into dist-lab/ (separate from dist/), then `npm run lab:preview`
 */
import base from "./astro.config.mjs";

/** Adds the one prototype route. Nothing else about the site changes. */
const lab = {
  name: "bella-lab",
  hooks: {
    /** @param {{ injectRoute: (route: { pattern: string; entrypoint: string }) => void }} ctx */
    "astro:config:setup": ({ injectRoute }) => {
      injectRoute({ pattern: "/lab/redesign", entrypoint: "./src/lab/redesign.astro" });
      injectRoute({ pattern: "/lab/type", entrypoint: "./src/lab/type.astro" });
    },
  },
};

export default {
  ...base,
  outDir: "./dist-lab",
  // No sitemap for the lab: it must never be listed anywhere.
  integrations: [lab],
};
