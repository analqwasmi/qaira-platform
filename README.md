# QAIRA Platform

Next.js (App Router) + Supabase + Vercel. Arabic-first (RTL).

## Parts
- **Public site** `/`, `/labs`, `/labs/[slug]`, `/contact` — marketing, open sample labs, school inquiry form. No sign-up anywhere.
- **Schools portal** `/portal` — students (assigned content + labs, scores saved), teachers (classes, assignments, results matrix), school admins (overview, classes & members).
- **Central dashboard** `/admin` — QAIRA team: schools & subscriptions, content library and per-school access, create accounts one by one or via CSV (credentials export), reset passwords, inquiries.
- **Login** `/login` — username or email + password. Accounts are created only from `/admin`.

## Roles & access
`qaira_admin`, `school_admin`, `teacher`, `student`. Enforced by Postgres RLS (`supabase/migrations/0001_init.sql`).
Students see only content mapped to their school (`school_content`) within their grade range, while the school subscription is active.

## Interactive labs
`src/labs/*` — pendulum (RK4), Ohm's law, acid–base titration, projectile motion, enzyme activity. Register new labs in `src/labs/registry.ts` and `src/labs/LabRunner.tsx`.

## Setup
1. Create a Supabase project, run `supabase/migrations/0001_init.sql` then `0002_grants.sql`, then `0003_branding.sql` (school logos & colours + new interactive formats), then `0004_curriculum.sql` (grade → subject → unit → lesson; content opens to every school by grade), then `0005_lessons_review.sql` (interactive lessons + spaced review) in the SQL editor.
2. Auth → disable "Allow new users to sign up".
3. Create the first QAIRA admin: Auth → Add user (email + password, auto-confirm), then
   ```sql
   insert into public.profiles (id, full_name, role)
   select id, 'QAIRA Admin', 'qaira_admin' from auth.users where email = 'you@example.com';
   ```
4. Set env vars (see `.env.example`) locally and on Vercel.
5. `npm i && npm run dev`

Usernames without `@` log in as `<username>@u.qaira.local` internally.
