# Shajia Portfolio

Dynamic portfolio with:
- admin panel (`/admin/login`)
- section CRUD (add/edit/delete/hide/reorder)
- entry CRUD with `Ongoing` option in Internship and Research
- shareable custom views (`/p/{slug}`)
- email copy button (no Outlook open)
- outward timeline style for entry dates

## Setup
1. `npm install`
2. Create Supabase project and run `supabase/migrations/001_initial.sql`
3. Fill `.env.local`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` (can use publishable key value)
   - `NEXT_PUBLIC_SITE_URL=http://localhost:3000`
4. Create admin user in Supabase Auth
5. `npm run dev`
