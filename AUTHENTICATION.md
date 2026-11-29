# Student accounts

Supabase Auth handles email verification, passwords, sessions, and password reset. The static frontend keeps a browser session through the Supabase SDK. Verification and recovery use PKCE, so students open those email links in the same browser where they requested them. Course completion and drafts are currently stored in the browser.

## Connect the hosted backend

1. In the Supabase project, enable the email provider and email confirmation. Set the minimum password length to at least 12 characters. Enable new sign-ups when enrollment opens.
2. Set the Site URL to the frontend URL. In Authentication → URL Configuration, allow the exact account-page URL. For this deployment, use `https://mr-serp.github.io/PhyNXT-University/account.html`.
3. Copy the project URL and the `sb_publishable_` key into `dist/account-config.json`. This file is public. Store SMTP credentials in Supabase.
4. Configure custom SMTP before enrolling users outside the Supabase project team. Verify email confirmation and reset delivery to a student test address.
5. Publish the frontend, then verify creation, confirmation, sign-in, session restoration after reload, sign-out, and password recovery.

With empty configuration, the account page displays an availability message. GitHub Pages serves the course files publicly.

## Local backend

Start the stack with the Supabase CLI using `supabase start`. Serve `dist` on `http://127.0.0.1:8000` and use the local API URL and publishable key in a local copy of `account-config.json`. Open Supabase’s local email inbox to test confirmation and recovery. Keep local settings out of the hosted deployment.

## Move to GitHub Pages

Publish the static frontend separately from Supabase. Add the exact new `account.html` URL to the allowed redirects and update the Site URL. The account page uses relative URLs so the callback includes a repository prefix where applicable. The Pages build (`node scripts/build-pages.mjs`) updates root-relative curriculum asset and page links for `/PhyNXT-University/`.

Files published on GitHub Pages are served as static content. Keep private records in the backend and enforce per-user access there when adding them. Authentication does not change the visibility of static course files.

[Supabase Auth configuration](https://supabase.com/docs/guides/auth/general-configuration) · [Redirect URLs](https://supabase.com/docs/guides/auth/redirect-urls) · [Custom SMTP](https://supabase.com/docs/guides/auth/auth-smtp) · [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)

