# Deploy Pierce on Vercel and Supabase

The public site and the manager desk run as one Next.js app. Vercel hosts the app. Supabase Postgres stores the submission tracker, manager accounts, and sessions. The app talks to Postgres with `pg` and `DATABASE_URL`. It does not use the Supabase Data API, the anon key, or a service-role key.

Do not connect makemusicmakelove.com in this pass. Pierce owns that domain at GoDaddy. Leave DNS alone until Brooks asks to point it at Vercel.

The Grok Build app at https://boil-my-blood.apps.grok.bot stays up as the preview until this Vercel deploy is live.

## Environment variables

Set these on the Vercel project for Production (and Preview, if you want preview deploys). They must be available at **build** time, because `npm run build` applies SQL migrations.

| Name | Required | What to put |
| --- | --- | --- |
| `DATABASE_URL` | Yes | Supabase **transaction pooler** URI (port **6543**). Vercel functions are serverless, so this is the runtime connection. Copy it from the Supabase dashboard: Connect → Transaction pooler. Replace the password placeholder with the database password. Add `?sslmode=require` if it is not already there. Percent-encode `&`, `#`, `?`, and spaces in the password. |
| `DATABASE_URL_UNPOOLED` | Yes on Vercel | Supabase **session pooler** URI (port **5432** on the pooler host, not the direct `db.` host). Migrations take a session lock, which transaction mode does not keep. Copy it from Connect → Session pooler. Same password and `sslmode=require`. Use the session pooler rather than the direct connection: the direct host is IPv6-only unless the project has the IPv4 add-on, and Vercel builds are IPv4. |
| `MANAGER_BOOTSTRAP_TOKEN` | Yes, until the desk password is set | A long random string you create (a password manager can generate one). It is not the desk password. The first visit to `/manager` asks for this token and then lets you choose the password for username `brooks`. After that password is saved, setup refuses to run again. Keep the token in Vercel in case the database is ever reset. |
| `APP_ORIGINS` | No | Comma-separated extra site origins, such as `https://your-project.vercel.app`, if a hostname is not already covered. Localhost, `makemusicmakelove.com`, `www.makemusicmakelove.com`, and the `VERCEL_URL` / `VERCEL_PROJECT_PRODUCTION_URL` values Vercel sets are already allowed. Do not put secrets here. |

Do not set `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, or any `NEXT_PUBLIC_` copy of a database secret. Those are not read. Never put the service-role key in the browser.

## Supabase

1. Create a project in Brooks's Supabase account. Pick a database password and store it somewhere safe. The dashboard will not show it again.
2. Open **Connect** and copy the transaction-pooler string and the session-pooler string. The pooler username looks like `postgres.[project-ref]`. The host looks like `aws-0-[region].pooler.supabase.com` (the number and region come from the dialog; do not invent them).
3. You do not need to run the SQL by hand. The Vercel build runs `migrations/` in order:
   - `migrations/001_init.sql` — tables and the outlet list. The `brooks` desk user is created with **no password**.
   - `migrations/002_login_attempts.sql` — sign-in rate limiting.
   - `migrations/003_desk_security.sql` — admin role, public contact details, and row level security.
   - `migrations/004_shows.sql` — show dates for the public Shows page. No dates are seeded.
4. Leave the Data API off for these tables. The migration enables row level security and grants no policies, so the anon key cannot read accounts or sessions if the API is turned on later. The app connects as the database user, which bypasses row level security.

## Vercel

1. Create a private GitHub repo `brookspranger/pierce-music-site` and push this project to its `main` branch. See the note at the bottom if that repo is not created yet.
2. In Vercel, import that GitHub repo. Framework preset: Next.js. Build command: `npm run build`. Output: Next.js default. Install command: `npm install`.
3. Add the environment variables above before the first deploy. If a deploy runs without `DATABASE_URL`, the build fails on purpose.
4. Deploy. Open `/manager` on the Vercel URL. Enter `MANAGER_BOOTSTRAP_TOKEN`, then choose a desk password of at least 10 characters for username `brooks`. Sign in with that username and the password you just chose. Only an admin can add more desk accounts, and a new account cannot change tracker data until that person sets their own password on Account.
5. When you are ready to use the domain, add `makemusicmakelove.com` in Vercel and point GoDaddy at the records Vercel shows. Do that as a separate step. This repo does not change DNS.

## Local development

```bash
npm install
npm run dev
```

With `DATABASE_URL` unset, the app uses a local Postgres-compatible database in `.pglite/` (gitignored). Set `MANAGER_BOOTSTRAP_TOKEN` in the environment before the first `/manager` visit on a fresh database. Do not commit `.env` files.
