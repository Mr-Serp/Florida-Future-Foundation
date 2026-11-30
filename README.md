# Florida Future Foundation (F3)

An online STEM focused university where you can work at your own pace and access everything from day 1.

Website: https://mr-serp.github.io/Florida-Future-Foundation/

## Publishing

The static website and course materials live in `dist/`. Each push to `main` runs `.github/workflows/pages.yml`, builds a repository-prefixed site, checks local page and asset links, and deploys to GitHub Pages.

Repository Settings → Pages must use **GitHub Actions** as its source.

To build and check locally (Node.js 24):

```sh
node scripts/build-pages.mjs
```

The output is in `_site/` and is ignored by Git. The build preserves the original root-relative curriculum source and adapts generated pages, JavaScript data, and asset paths for `/Florida-Future-Foundation/`.

## Student accounts

The Supabase frontend configuration is connected. Apply the SQL migration and authentication redirect settings in [AUTHENTICATION.md](AUTHENTICATION.md) to enable private per-student cloud progress and draft saving. Guests keep browser-local progress; signed-in changes queue locally if cloud sync is unavailable. Course materials remain public.
