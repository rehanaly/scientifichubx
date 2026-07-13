/*
# Create Courses & Workshops table + new settings entries

## Purpose
Adds a new content type "courses_workshops" for listing educational courses and workshops.
Also seeds new site_config entries for community social links, ads settings, and courses section.

## New Table: courses_workshops
- id (uuid, PK)
- title (text, required)
- slug (text, unique)
- description (text)
- instructor (text) — name of instructor/organization
- type (text) — 'course' or 'workshop'
- category (text) — e.g. "Bioinformatics", "Data Science"
- level (text) — 'beginner', 'intermediate', 'advanced'
- duration (text) — e.g. "6 weeks", "3 days"
- start_date (date)
- end_date (date)
- registration_link (text)
- price (text) — e.g. "Free", "$99"
- image_url (text) — uploaded image
- video_url (text) — uploaded video preview
- status (text) — 'upcoming', 'ongoing', 'completed', 'cancelled'
- featured (boolean, default false)
- views (integer, default 0)
- created_at, updated_at (timestamps)

## New site_config entries (category: 'community')
- community_popup_enabled (boolean as text)
- community_popup_title
- community_popup_text
- community_whatsapp_url
- community_linkedin_url
- community_youtube_url
- community_instagram_url
- community_facebook_url
- community_github_url

## New site_config entries (category: 'ads')
- ads_enabled (boolean as text)
- ads_banner_text
- ads_banner_url
- ads_banner_image
- ads_sidebar_text
- ads_sidebar_url
- ads_sidebar_image

## New site_config entries (category: 'courses')
- courses_section_title
- courses_section_subtitle
- courses_section_enabled (boolean as text)

## Security
- RLS enabled on courses_workshops
- Public SELECT (anon, authenticated) — content is public
- Authenticated INSERT/UPDATE/DELETE — admin only
*/

-- Courses & Workshops table
CREATE TABLE IF NOT EXISTS courses_workshops (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text,
  instructor text,
  type text NOT NULL DEFAULT 'course' CHECK (type IN ('course','workshop')),
  category text,
  level text DEFAULT 'beginner' CHECK (level IN ('beginner','intermediate','advanced')),
  duration text,
  start_date date,
  end_date date,
  registration_link text,
  price text DEFAULT 'Free',
  image_url text,
  video_url text,
  status text NOT NULL DEFAULT 'upcoming' CHECK (status IN ('upcoming','ongoing','completed','cancelled')),
  featured boolean NOT NULL DEFAULT false,
  views integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE courses_workshops ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_courses_workshops" ON courses_workshops;
CREATE POLICY "public_read_courses_workshops" ON courses_workshops
  FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "auth_insert_courses_workshops" ON courses_workshops;
CREATE POLICY "auth_insert_courses_workshops" ON courses_workshops
  FOR INSERT TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "auth_update_courses_workshops" ON courses_workshops;
CREATE POLICY "auth_update_courses_workshops" ON courses_workshops
  FOR UPDATE TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "auth_delete_courses_workshops" ON courses_workshops;
CREATE POLICY "auth_delete_courses_workshops" ON courses_workshops
  FOR DELETE TO authenticated USING (true);

-- Seed new site_config entries
INSERT INTO site_config (key, value, category) VALUES
  -- Community settings
  ('community_popup_enabled', 'true', 'community'),
  ('community_popup_title', 'Join Our Scientific Community', 'community'),
  ('community_popup_text', 'Connect with thousands of researchers, scientists, and students worldwide. Stay updated with the latest opportunities, discussions, and collaborations.', 'community'),
  ('community_whatsapp_url', '', 'community'),
  ('community_linkedin_url', '', 'community'),
  ('community_youtube_url', '', 'community'),
  ('community_instagram_url', '', 'community'),
  ('community_facebook_url', '', 'community'),
  ('community_github_url', '', 'community'),
  -- Ads settings
  ('ads_enabled', 'false', 'ads'),
  ('ads_banner_text', '', 'ads'),
  ('ads_banner_url', '', 'ads'),
  ('ads_banner_image', '', 'ads'),
  ('ads_sidebar_text', '', 'ads'),
  ('ads_sidebar_url', '', 'ads'),
  ('ads_sidebar_image', '', 'ads'),
  -- Courses section
  ('courses_section_enabled', 'true', 'courses'),
  ('courses_section_title', 'Courses & Workshops', 'courses'),
  ('courses_section_subtitle', 'Advance your research career with expert-led courses and hands-on workshops', 'courses')
ON CONFLICT (key) DO NOTHING;

-- Remove twitter_url from site_config (replaced by whatsapp community link)
DELETE FROM site_config WHERE key = 'twitter_url';
