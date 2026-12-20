# CAG Digital Platform — Supabase starter

This is the initial website codebase for Counselor Awah Group, including the CAG landing page, CALS, CARE, CALF, student signup/sign-in, initial student dashboard, published course list, enrolment request and contact form.

## Connect the Supabase project
Project URL: `https://cxxevoxkheasazsdqwvy.supabase.co`

1. Copy `.env.example` to `.env`.
2. Paste your `sb_publishable_...` key after `VITE_SUPABASE_ANON_KEY=`.
3. Never put a Supabase secret/service-role key in frontend code.

## Create database
Open Supabase > SQL Editor. Review and run `supabase/schema.sql`.

## Run
Requires Node.js.
```bash
npm install
npm run dev
```

## Founder administrator
1. Create your founder account in the site.
2. Supabase > Authentication > Users: copy the founder account UUID.
3. Run in SQL Editor:
```sql
update public.profiles set role='admin' where id='YOUR_AUTH_USER_UUID';
```

## Before public launch
This is an initial starter, not a completed production LMS. The admin management interface, lesson player/progress tracking, server-side exam marking, certificate issuing/PDF and public verification, secure file uploads, spam protection, privacy/terms pages, and full security testing still need implementation. Correct exam answers must never be exposed to browsers; use a trusted server/Edge Function for grading and certificate issuance. Review all Row Level Security policies with student and administrator test accounts. Confirm legal status and permissions before publishing claims about CAG/CALF.
