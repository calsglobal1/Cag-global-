CAG WEBSITE - REPLACEMENT FILES

This package is for the existing Cloudflare Pages project cag-global.
It uses the same flat root-file layout as the current GitHub repository.

FILES TO REPLACE IN YOUR EXISTING GITHUB REPOSITORY:
- index.html
- package.json
- main.jsx
- style.css
- supabase.js

IMPORTANT:
1. Keep these five files together in the repository root (not inside a folder).
2. Keep Cloudflare build command: npm run build
3. Keep Cloudflare build output directory: dist
4. Keep Framework preset: None
5. Cloudflare environment variable names must be exactly:
   VITE_SUPABASE_URL
   VITE_SUPABASE_ANON_KEY
6. VITE_SUPABASE_URL value should be your Supabase project URL.
7. VITE_SUPABASE_ANON_KEY value should be your Supabase publishable key.
8. Never put a Supabase service-role key or secret key in website code.

This version is designed not to crash the entire public website if the
Supabase environment variables are missing. The public pages can still load;
the student portal and database-backed contact form will show a clear message
until Supabase is configured.

After replacing and committing the files, Cloudflare Pages should deploy
automatically. Test the public site first, then test student login.
