# Student accounts and cloud progress

The frontend is configured for the Supabase project `ssjgrnlnmmduynjyuqvn`. The project URL and publishable key in `dist/account-config.json` are public frontend configuration. Never add a secret/service-role key or database password to this repository.

## Finish Supabase setup

1. In the project's SQL Editor, run `supabase/migrations/202611290001_student_state.sql` once. It creates the private per-student state table, grants authenticated read/write access, and applies row-level security for each user's own records. Anonymous access is revoked.
2. Under Authentication → URL Configuration, set Site URL to `https://mr-serp.github.io/Florida-Future-Foundation/` and add the exact redirect URL `https://mr-serp.github.io/Florida-Future-Foundation/account.html`.
3. Enable email confirmation and a minimum password length of 12. Configure custom SMTP for student enrollment beyond your Supabase team, then verify email delivery.
4. Create and verify a student account through the account page. PKCE confirmation/recovery links must open in the browser where requested.
5. Mark a weekly assignment complete and write a draft. Wait for the account save status, then sign in in another browser and confirm both appear. Sign in with a different account and confirm the first student's work is absent.

## Saving behavior

`dist/student-store.js` shares one Supabase client with the account page. All pages initialize the store before enabling existing progress controls. Course completion, weekly completion, diagnostic solutions, and test-out drafts use this store. The client reads only the authenticated user's rows; database policies enforce ownership independently of browser code.

Signed-in changes are durably queued in a cache scoped to that student's UUID, then debounced and uploaded by key. Failed changes survive reload and retry when the page regains focus, the browser reconnects, or the student presses Sync now. Saving states distinguish cloud success from device-only storage. Signing out or switching accounts clears the in-memory view and reloads the appropriate account or guest view; late requests cannot replace another account's screen.

Each state key is a course/week completion list or a draft. Concurrent writes to the same key use the last database write; this does not merge simultaneous edits to the same draft or list. Reload, page focus, and Sync now fetch newer cloud state. Live collaborative editing is not provided.

Guest work remains in the browser. The explicit Import guest progress and drafts action merges completion lists and copies drafts only when the account has no saved text for that key. It does not delete guest data. Students on shared computers should import only their own guest work.

Local storage is a cache/queue, not the sole signed-in store. Drafts remain cached on the device after sign-out, scoped to the account; signing out removes the session but does not erase the browser's stored data. Do not use shared browser profiles for sensitive work.

Progress on the old ChatGPT Sites origin cannot be read by the GitHub Pages origin. That requires a separate export/import workflow.

## Verification

Run `node --test tests/student-store.test.mjs` and `node scripts/build-pages.mjs`. Tests simulate separate browsers, account isolation, explicit import, failed sync/reload retry, storage exhaustion, and late responses after sign-out. Real email delivery, live student sync, and database ownership enforcement must also be verified against the configured project after applying the migration.

GitHub Pages publishes course files publicly. Student authentication protects database records, not static course files.
