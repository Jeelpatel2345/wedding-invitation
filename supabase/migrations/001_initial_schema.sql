-- Shubh Vivah: Aman & Mirali — Production PostgreSQL Schema & RLS Policies
-- Run this file in Supabase SQL Editor (Dashboard -> SQL Editor -> New Query).

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Timestamp auto-updater
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 1. Admin Users (maps Supabase Auth users to admin access)
CREATE TABLE IF NOT EXISTS public.admin_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Security helper: verifies authenticated admin membership
CREATE OR REPLACE FUNCTION public.is_wedding_admin()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.admin_users
    WHERE user_id = auth.uid()
       OR LOWER(email) = LOWER(COALESCE(auth.jwt() ->> 'email', ''))
  );
$$ LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public;

-- 2. Wedding Settings
CREATE TABLE IF NOT EXISTS public.wedding_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_name_en TEXT NOT NULL DEFAULT 'Shubh Vivah',
  project_name_gu TEXT NOT NULL DEFAULT 'શુભ વિવાહ',
  groom_name_en TEXT NOT NULL DEFAULT 'Aman',
  groom_name_gu TEXT NOT NULL DEFAULT 'અમન',
  bride_name_en TEXT NOT NULL DEFAULT 'Mirali',
  bride_name_gu TEXT NOT NULL DEFAULT 'મિરાલી',
  main_date_iso TEXT NOT NULL DEFAULT '2027-01-28T10:30:00+05:30',
  display_date_en TEXT NOT NULL DEFAULT '28 January 2027',
  display_date_gu TEXT NOT NULL DEFAULT '૨૮ જાન્યુઆરી ૨૦૨૭',
  hindu_tithi_en TEXT,
  hindu_tithi_gu TEXT,
  invitation_heading_gu TEXT NOT NULL,
  invitation_heading_en TEXT NOT NULL,
  invitation_salutation_gu TEXT NOT NULL,
  invitation_salutation_en TEXT NOT NULL,
  invitation_body_gu TEXT NOT NULL,
  invitation_body_en TEXT NOT NULL,
  kalarav_verse_gu TEXT,
  kalarav_verse_en TEXT,
  kalarav_author_gu TEXT,
  kalarav_author_en TEXT,
  khushi_verse_gu TEXT,
  khushi_verse_en TEXT,
  khushi_author_gu TEXT,
  khushi_author_en TEXT,
  host_address_gu TEXT,
  host_address_en TEXT,
  firms JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Couple Details
CREATE TABLE IF NOT EXISTS public.couple_details (
  id TEXT PRIMARY KEY,
  role TEXT NOT NULL CHECK (role IN ('groom', 'bride')),
  name_en TEXT NOT NULL,
  name_gu TEXT NOT NULL,
  title_en TEXT NOT NULL,
  title_gu TEXT NOT NULL,
  parents_en TEXT NOT NULL,
  parents_gu TEXT NOT NULL,
  hometown_en TEXT NOT NULL,
  hometown_gu TEXT NOT NULL,
  bio_en TEXT NOT NULL,
  bio_gu TEXT NOT NULL,
  image_url TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Venues
CREATE TABLE IF NOT EXISTS public.venues (
  id TEXT PRIMARY KEY,
  name_gu TEXT NOT NULL,
  name_en TEXT NOT NULL,
  address_gu TEXT NOT NULL,
  address_en TEXT NOT NULL,
  city_gu TEXT NOT NULL,
  city_en TEXT NOT NULL,
  area_gu TEXT,
  area_en TEXT,
  description_gu TEXT,
  description_en TEXT,
  maps_query TEXT NOT NULL,
  latitude DOUBLE PRECISION DEFAULT 21.0485,
  longitude DOUBLE PRECISION DEFAULT 70.5316,
  is_confirmed BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Wedding Events
CREATE TABLE IF NOT EXISTS public.wedding_events (
  id TEXT PRIMARY KEY,
  venue_id TEXT REFERENCES public.venues(id) ON DELETE SET NULL,
  sort_order INTEGER NOT NULL DEFAULT 1,
  title_gu TEXT NOT NULL,
  title_en TEXT NOT NULL,
  date_display_gu TEXT NOT NULL,
  date_display_en TEXT NOT NULL,
  day_gu TEXT NOT NULL,
  day_en TEXT NOT NULL,
  tithi_gu TEXT,
  tithi_en TEXT,
  time_gu TEXT NOT NULL,
  time_en TEXT NOT NULL,
  venue_gu TEXT NOT NULL,
  venue_en TEXT NOT NULL,
  description_gu TEXT NOT NULL,
  description_en TEXT NOT NULL,
  theme TEXT NOT NULL CHECK (theme IN ('mandap', 'mameru', 'dandiya', 'baraat', 'wedding', 'feast')),
  calendar_start_iso TEXT NOT NULL,
  calendar_end_iso TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_wedding_events_sort ON public.wedding_events (sort_order);

-- 6. Family Members
CREATE TABLE IF NOT EXISTS public.family_members (
  id TEXT PRIMARY KEY,
  group_key TEXT NOT NULL CHECK (
    group_key IN (
      'groom_parents',
      'bride_parents',
      'snehadhin_elders',
      'snehadhin_members',
      'jamai_paksh',
      'fui_paksh',
      'mosal_paksh',
      'darshanabhilashi',
      'avsar_angnu'
    )
  ),
  name_gu TEXT NOT NULL,
  name_en TEXT NOT NULL,
  relation_gu TEXT,
  relation_en TEXT,
  spouse_gu TEXT,
  spouse_en TEXT,
  sort_order INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_family_members_group_sort ON public.family_members (group_key, sort_order);

-- 7. Gallery Images
CREATE TABLE IF NOT EXISTS public.gallery_images (
  id TEXT PRIMARY KEY,
  title_en TEXT NOT NULL,
  title_gu TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('couple', 'bride', 'groom', 'memories')),
  image_url TEXT NOT NULL,
  caption_en TEXT,
  caption_gu TEXT,
  sort_order INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_gallery_images_sort ON public.gallery_images (sort_order);

-- 8. Guest RSVPs (Private to Admins; public can only insert validated rows)
CREATE TABLE IF NOT EXISTS public.guest_rsvps (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL CHECK (char_length(trim(full_name)) BETWEEN 2 AND 120),
  mobile TEXT CHECK (mobile IS NULL OR char_length(trim(mobile)) BETWEEN 10 AND 20),
  attending BOOLEAN NOT NULL DEFAULT TRUE,
  guest_count INTEGER NOT NULL DEFAULT 1 CHECK (guest_count BETWEEN 0 AND 25),
  message TEXT CHECK (message IS NULL OR char_length(message) <= 500),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_guest_rsvps_created ON public.guest_rsvps (created_at DESC);

-- 9. Guest Wishes (Moderated: public inserts approved=false; public reads only approved=true)
CREATE TABLE IF NOT EXISTS public.guest_wishes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  guest_name TEXT NOT NULL CHECK (char_length(trim(guest_name)) BETWEEN 2 AND 100),
  message TEXT NOT NULL CHECK (char_length(trim(message)) BETWEEN 3 AND 500),
  approved BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_guest_wishes_approved_created ON public.guest_wishes (approved, created_at DESC);

-- Triggers for updated_at
DO $$
DECLARE tbl TEXT;
BEGIN
  FOREACH tbl IN ARRAY ARRAY[
    'admin_users', 'wedding_settings', 'couple_details', 'venues',
    'wedding_events', 'family_members', 'gallery_images', 'guest_rsvps', 'guest_wishes'
  ] LOOP
    EXECUTE format('DROP TRIGGER IF EXISTS trg_%I_updated ON public.%I;', tbl, tbl);
    EXECUTE format(
      'CREATE TRIGGER trg_%I_updated BEFORE UPDATE ON public.%I FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();',
      tbl, tbl
    );
  END LOOP;
END $$;

-- Enable Row Level Security on all 9 tables
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wedding_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.couple_details ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.venues ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wedding_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.family_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gallery_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.guest_rsvps ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.guest_wishes ENABLE ROW LEVEL SECURITY;

-- Public Read-Only Policies (wedding content)
CREATE POLICY "Public read wedding_settings" ON public.wedding_settings FOR SELECT USING (true);
CREATE POLICY "Public read couple_details" ON public.couple_details FOR SELECT USING (true);
CREATE POLICY "Public read venues" ON public.venues FOR SELECT USING (true);
CREATE POLICY "Public read wedding_events" ON public.wedding_events FOR SELECT USING (true);
CREATE POLICY "Public read family_members" ON public.family_members FOR SELECT USING (true);
CREATE POLICY "Public read gallery_images" ON public.gallery_images FOR SELECT USING (true);

-- Guest Wishes: public reads ONLY approved wishes, inserts ONLY unapproved wishes
CREATE POLICY "Public read approved wishes" ON public.guest_wishes
  FOR SELECT USING (approved = true OR public.is_wedding_admin());

CREATE POLICY "Public insert unapproved wish" ON public.guest_wishes
  FOR INSERT WITH CHECK (approved = false);

-- Guest RSVPs: public can insert only (NO public SELECT so private guest data is protected)
CREATE POLICY "Public insert rsvp" ON public.guest_rsvps
  FOR INSERT WITH CHECK (true);

-- Admin Policies for all tables
CREATE POLICY "Admins read admin_users" ON public.admin_users
  FOR SELECT USING (public.is_wedding_admin());

CREATE POLICY "Admins manage wedding_settings" ON public.wedding_settings
  FOR ALL USING (public.is_wedding_admin()) WITH CHECK (public.is_wedding_admin());

CREATE POLICY "Admins manage couple_details" ON public.couple_details
  FOR ALL USING (public.is_wedding_admin()) WITH CHECK (public.is_wedding_admin());

CREATE POLICY "Admins manage venues" ON public.venues
  FOR ALL USING (public.is_wedding_admin()) WITH CHECK (public.is_wedding_admin());

CREATE POLICY "Admins manage wedding_events" ON public.wedding_events
  FOR ALL USING (public.is_wedding_admin()) WITH CHECK (public.is_wedding_admin());

CREATE POLICY "Admins manage family_members" ON public.family_members
  FOR ALL USING (public.is_wedding_admin()) WITH CHECK (public.is_wedding_admin());

CREATE POLICY "Admins manage gallery_images" ON public.gallery_images
  FOR ALL USING (public.is_wedding_admin()) WITH CHECK (public.is_wedding_admin());

CREATE POLICY "Admins manage guest_rsvps" ON public.guest_rsvps
  FOR ALL USING (public.is_wedding_admin()) WITH CHECK (public.is_wedding_admin());

CREATE POLICY "Admins update/delete guest_wishes" ON public.guest_wishes
  FOR UPDATE USING (public.is_wedding_admin()) WITH CHECK (public.is_wedding_admin());

CREATE POLICY "Admins delete guest_wishes" ON public.guest_wishes
  FOR DELETE USING (public.is_wedding_admin());

-- Storage Bucket for Gallery Uploads
INSERT INTO storage.buckets (id, name, public)
VALUES ('wedding-gallery', 'wedding-gallery', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public read gallery bucket" ON storage.objects
  FOR SELECT USING (bucket_id = 'wedding-gallery');

CREATE POLICY "Admins upload gallery bucket" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'wedding-gallery' AND public.is_wedding_admin());

CREATE POLICY "Admins delete gallery bucket" ON storage.objects
  FOR DELETE USING (bucket_id = 'wedding-gallery' AND public.is_wedding_admin());
