/*
# ScientificHubX - Team, Webinars & Site Settings Schema

## New Tables

### team_members
- id, name, slug, role, bio, photo_url, twitter, linkedin, website, email, display_order, is_featured, is_founder, created_at

### webinars
- id, title, slug, description, speaker, speaker_title, date, time, duration, platform, registration_link, image_url, status (upcoming|live|completed), is_featured, created_at

### site_config
- id, key (unique), value (text), category, created_at, updated_at
  Stores key-value pairs for: social media links, whatsapp number, email, contact info, hero text, etc.

## Security
All tables have RLS enabled with public read access and authenticated write access.
*/

-- TEAM MEMBERS
CREATE TABLE IF NOT EXISTS team_members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  role text NOT NULL DEFAULT 'Team Member',
  bio text,
  photo_url text,
  twitter text,
  linkedin text,
  website text,
  email text,
  display_order integer DEFAULT 0,
  is_featured boolean DEFAULT false,
  is_founder boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE team_members ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_read_team" ON team_members;
CREATE POLICY "public_read_team" ON team_members FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_team" ON team_members;
CREATE POLICY "auth_insert_team" ON team_members FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_team" ON team_members;
CREATE POLICY "auth_update_team" ON team_members FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_team" ON team_members;
CREATE POLICY "auth_delete_team" ON team_members FOR DELETE TO authenticated USING (true);

-- WEBINARS
CREATE TABLE IF NOT EXISTS webinars (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text,
  speaker text,
  speaker_title text,
  date date,
  time text,
  duration text,
  platform text DEFAULT 'Zoom',
  registration_link text,
  image_url text,
  status text DEFAULT 'upcoming' CHECK (status IN ('upcoming','live','completed','cancelled')),
  is_featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE webinars ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_read_webinars" ON webinars;
CREATE POLICY "public_read_webinars" ON webinars FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_webinars" ON webinars;
CREATE POLICY "auth_insert_webinars" ON webinars FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_webinars" ON webinars;
CREATE POLICY "auth_update_webinars" ON webinars FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_webinars" ON webinars;
CREATE POLICY "auth_delete_webinars" ON webinars FOR DELETE TO authenticated USING (true);

-- SITE CONFIG (key-value store)
CREATE TABLE IF NOT EXISTS site_config (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text UNIQUE NOT NULL,
  value text,
  category text DEFAULT 'general',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE site_config ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_read_config" ON site_config;
CREATE POLICY "public_read_config" ON site_config FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_config" ON site_config;
CREATE POLICY "auth_insert_config" ON site_config FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_config" ON site_config;
CREATE POLICY "auth_update_config" ON site_config FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_config" ON site_config;
CREATE POLICY "auth_delete_config" ON site_config FOR DELETE TO authenticated USING (true);

-- SEED DEFAULT SITE CONFIG
INSERT INTO site_config (key, value, category) VALUES
  ('site_name', 'ScientificHubX', 'general'),
  ('site_description', 'Empowering Future Scientists Through Research & Global Opportunities', 'general'),
  ('contact_email', 'contact@scientifichubx.com', 'contact'),
  ('contact_phone', '+1 (555) 000-0000', 'contact'),
  ('whatsapp_number', '+1 (555) 000-0000', 'contact'),
  ('contact_address', 'Global Science Community', 'contact'),
  ('twitter_url', 'https://twitter.com/scientifichubx', 'social'),
  ('linkedin_url', 'https://linkedin.com/company/scientifichubx', 'social'),
  ('youtube_url', 'https://youtube.com/@scientifichubx', 'social'),
  ('instagram_url', 'https://instagram.com/scientifichubx', 'social'),
  ('facebook_url', 'https://facebook.com/scientifichubx', 'social'),
  ('github_url', '', 'social'),
  ('hero_headline', 'Empowering Future Scientists Through Research & Global Opportunities', 'homepage'),
  ('hero_subtext', 'Your premier destination for science blogs, fully funded scholarships, research internships, and academic opportunities across the globe.', 'homepage'),
  ('footer_about', 'Empowering future scientists through research, global scholarships, and cutting-edge science content. Your gateway to academic excellence.', 'general'),
  ('google_maps_embed', '', 'contact')
ON CONFLICT (key) DO NOTHING;

-- SEED TEAM MEMBERS
INSERT INTO team_members (name, slug, role, bio, photo_url, twitter, linkedin, is_featured, is_founder, display_order) VALUES
  ('Dr. Sarah Ahmed', 'dr-sarah-ahmed', 'Founder & Editor in Chief', 'Computational biologist with 10+ years of experience in genomics and bioinformatics research. Founded ScientificHubX to democratize access to science education.', 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg', 'https://twitter.com/drsarahahmed', 'https://linkedin.com/in/drsarahahmed', true, true, 1),
  ('Dr. James Carter', 'dr-james-carter', 'Science Writer & Editor', 'Biotech researcher specializing in drug discovery and AI-driven medical research. PhD in Molecular Biology from Stanford.', 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg', 'https://twitter.com/drjamescarter', 'https://linkedin.com/in/drjamescarter', true, false, 2),
  ('Dr. Maria Rodriguez', 'dr-maria-rodriguez', 'Scholarships Editor', 'Former Fulbright scholar with expertise in international academic opportunities and career guidance for STEM students.', 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg', 'https://twitter.com/drmaria', 'https://linkedin.com/in/drmaria', true, false, 3),
  ('Ahmed Hassan', 'ahmed-hassan', 'Lead Developer', 'Full-stack engineer building the technology behind ScientificHubX. Passionate about open science and accessible education.', 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg', '', 'https://linkedin.com/in/ahmedhassan', false, false, 4)
ON CONFLICT (slug) DO NOTHING;

-- SEED WEBINARS
INSERT INTO webinars (title, slug, description, speaker, speaker_title, date, time, duration, platform, registration_link, image_url, status, is_featured) VALUES
  ('AI in Drug Discovery: Latest Breakthroughs', 'ai-drug-discovery-breakthroughs', 'Join us for an in-depth discussion on how artificial intelligence is transforming the pharmaceutical industry, from target identification to clinical trials.', 'Dr. James Carter', 'Drug Discovery Researcher', '2026-08-15', '15:00 UTC', '90 minutes', 'Zoom', 'https://zoom.us/webinar/register', 'https://images.pexels.com/photos/8376232/pexels-photo-8376232.jpeg', 'upcoming', true),
  ('How to Win Fully Funded PhD Scholarships', 'win-fully-funded-phd-scholarships', 'A comprehensive webinar covering application strategies, proposal writing, and interview preparation for top PhD scholarships worldwide.', 'Dr. Maria Rodriguez', 'Scholarships Expert', '2026-08-22', '17:00 UTC', '120 minutes', 'Zoom', 'https://zoom.us/webinar/register', 'https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg', 'upcoming', true),
  ('Introduction to Bioinformatics with Python', 'intro-bioinformatics-python', 'Hands-on workshop introducing Biopython for sequence analysis, BLAST searches, and phylogenetic analysis. Perfect for biology students new to programming.', 'Dr. Sarah Ahmed', 'Computational Biologist', '2026-09-05', '14:00 UTC', '90 minutes', 'Zoom', 'https://zoom.us/webinar/register', 'https://images.pexels.com/photos/3825578/pexels-photo-3825578.jpeg', 'upcoming', false)
ON CONFLICT (slug) DO NOTHING;
