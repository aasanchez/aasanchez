# aasanchez.me

Personal website, built with [Hugo](https://gohugo.io/) and hosted on GitHub Pages.

## Run locally

Install Hugo 0.171.0 or later, then run:

```sh
hugo server
```

Open <http://localhost:1313>.

## Deploy

Every push to `master` builds the site and deploys it to GitHub Pages. Pull requests build the site but do not deploy it.

The workflow is in `.github/workflows/hugo.yaml`.
