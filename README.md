# Shubh Vivah — Aman & Mirali

A royal Gujarati & English digital wedding invitation website built with React, Vite, TypeScript, Tailwind CSS, Framer Motion, Supabase, Google Maps, and WhatsApp sharing.

## Quick Start

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**
   Copy `.env.example` to `.env` and fill in your credentials:
   ```env
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=your-supabase-anon-publishable-key
   VITE_GOOGLE_MAPS_API_KEY=your-google-maps-api-key
   VITE_SITE_URL=https://your-vercel-domain.vercel.app
   ```
   > **Security Note:** Never put your Supabase `service_role` key in `.env` or any frontend file. Only the `anon` / publishable key is used in the browser, protected by Row Level Security (RLS).

3. **Run locally**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## Supabase Setup

1. Create a new Supabase project.
2. Open **SQL Editor** and run `supabase/migrations/001_initial_schema.sql` to create all 9 tables, triggers, indexes, Storage bucket (`wedding-gallery`), and strict RLS policies.
3. Run `supabase/seed.sql` to populate initial wedding events, couple profiles, venue details, and the 3 couple gallery images.
4. Create an admin user in **Authentication -> Users**, then register their email in `admin_users`:
   ```sql
   INSERT INTO public.admin_users (email, full_name)
   VALUES ('your-admin-email@example.com', 'Family Admin');
   ```

## Google Maps Setup

1. Enable **Maps JavaScript API** (and **Geocoding API**) in Google Cloud Console.
2. Restrict the API key by **HTTP referrers** (your local URL and production Vercel domain) and API scope.
3. Add it to `VITE_GOOGLE_MAPS_API_KEY`. When no key is configured, the venue section automatically displays a functional **Get Directions** / **Open in Google Maps** fallback without errors.

## Vercel Deployment

1. Push this repository to GitHub (`.env` is gitignored).
2. Import the repository in **Vercel** (`Framework Preset: Vite`, `Build Command: npm run build`, `Output Directory: dist`).
3. Add `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_GOOGLE_MAPS_API_KEY`, and `VITE_SITE_URL` under **Project Settings -> Environment Variables**.
4. Deploy. `vercel.json` handles SPA routing for `/admin`.
