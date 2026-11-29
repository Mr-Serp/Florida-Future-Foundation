# PhyNXT University

An online STEM focused university where you can work at your own pace and access everything from day 1.

Website: https://mr-serp.github.io/PhyNXT-University/

## Publishing

The static website and course materials live in `dist/`. Each push to `main` runs `.github/workflows/pages.yml`, builds a repository-prefixed site, checks local page and asset links, and deploys to GitHub Pages.

Repository Settings → Pages must use **GitHub Actions** as its source.

To build and check locally (Node.js 24):

```sh
node scripts/build-pages.mjs
```

The output is in `_site/` and is ignored by Git. The build preserves the original root-relative curriculum source and adapts generated pages, JavaScript data, and asset paths for `/PhyNXT-University/`.

## Student accounts

Student login remains inactive until `dist/account-config.json` contains a Supabase project URL and public publishable key. See [AUTHENTICATION.md](AUTHENTICATION.md). Course materials are public; progress and drafts currently remain in each browser.
