// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

// The site is served from GitHub Pages at https://aasanchez.github.io/aasanchez/.
// To move it to the custom domain later:
//   1. set SITE to "https://aasanchez.me" and BASE to "/",
//   2. add public/CNAME containing "aasanchez.me",
//   3. set the custom domain in the repository's Settings > Pages.
const SITE = "https://aasanchez.github.io";
const BASE = "/aasanchez";

export default defineConfig({
  site: SITE,
  base: BASE,
  integrations: [mdx(), sitemap()],
});
