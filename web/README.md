# aasanchez.me

Personal CV site and blog, built with [Astro](https://astro.build/) and hosted on GitHub Pages.

## Run locally

Requires Node.js 22.23 or later.

```sh
cd web
npm install
npm run dev
```

Open <http://localhost:4321/aasanchez/>.

`npm run build` type-checks the project and builds the static site into `dist/`.

## Edit the CV

All CV content is in `src/data/cv.ts`. In headlines, `*text*` renders in the italic accent style. Leave `email` empty to keep it off the public page.

## Write a blog post

Add a Markdown or MDX file to `src/content/blog/`. See `src/content/blog/README.txt` for the front matter. The Blog link appears in the menu once the first published post exists. Posts with `draft: true` are not built.

The site also publishes `rss.xml` and a sitemap.

## Address

The site is served at <https://aasanchez.github.io/aasanchez/>. `SITE` and `BASE` in `astro.config.mjs` set this address; the comment there lists the steps to move to `aasanchez.me`. Use `withBase()` from `src/lib/url.ts` for every internal link, so links keep working at either address.

## Deploy

Every push to `master` builds the site and deploys it to GitHub Pages. Pull requests build the site but do not deploy it. The workflow is in `.github/workflows/web.yaml` at the repository root. It runs only when files in `web/` change.
