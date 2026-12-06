# aasanchez.me

One-page CV site, built with [Hugo](https://gohugo.io/) and hosted on GitHub Pages.

## Edit the content

All CV content is in `data/cv.yaml`. The content comes from the master CV in the jobapplications repository.

## Run locally

Install Hugo 0.171.0 or later, then run:

```sh
hugo server
```

Open <http://localhost:1313>.

## Deploy

Every push to `master` builds the site and deploys it to GitHub Pages. Pull requests build the site but do not deploy it.

The workflow is in `.github/workflows/hugo.yaml`.
