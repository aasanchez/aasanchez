// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

// The site is served at https://aasanchez.me (GitHub Pages with a custom domain).
// To serve it from the GitHub Pages address instead:
//   1. set SITE to "https://aasanchez.github.io" and BASE to "/aasanchez",
//   2. delete public/CNAME,
//   3. remove the custom domain in the repository's Settings > Pages.
// Internal links use withBase() from src/lib/url.ts, so they follow BASE.
const SITE = "https://aasanchez.me";
const BASE = "/";

export default defineConfig({
  site: SITE,
  base: BASE,
  // Test pages under /lab/ stay out of the sitemap.
  integrations: [mdx(), sitemap({ filter: (page) => !page.includes("/lab/") })],
});
