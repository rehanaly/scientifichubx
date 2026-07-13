/*
# ScientificHubX - Core Schema (Part 1: Tables + Policies)
Creates all content tables with RLS for a public blog + scholarship portal.
*/

-- CATEGORIES
CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text,
  color text DEFAULT '#2563EB',
  icon text DEFAULT 'folder',
  type text NOT NULL DEFAULT 'blog' CHECK (type IN ('blog','scholarship','internship','conference','fellowship')),
  post_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_read_categories" ON categories;
CREATE POLICY "public_read_categories" ON categories FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_categories" ON categories;
CREATE POLICY "auth_insert_categories" ON categories FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_categories" ON categories;
CREATE POLICY "auth_update_categories" ON categories FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_categories" ON categories;
CREATE POLICY "auth_delete_categories" ON categories FOR DELETE TO authenticated USING (true);

-- TAGS
CREATE TABLE IF NOT EXISTS tags (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  color text DEFAULT '#10B981',
  created_at timestamptz DEFAULT now()
);
ALTER TABLE tags ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_read_tags" ON tags;
CREATE POLICY "public_read_tags" ON tags FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_tags" ON tags;
CREATE POLICY "auth_insert_tags" ON tags FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_tags" ON tags;
CREATE POLICY "auth_update_tags" ON tags FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_tags" ON tags;
CREATE POLICY "auth_delete_tags" ON tags FOR DELETE TO authenticated USING (true);

-- AUTHORS
CREATE TABLE IF NOT EXISTS authors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  email text UNIQUE,
  bio text,
  avatar_url text,
  twitter text,
  linkedin text,
  website text,
  role text DEFAULT 'author' CHECK (role IN ('admin','editor','author')),
  created_at timestamptz DEFAULT now()
);
ALTER TABLE authors ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_read_authors" ON authors;
CREATE POLICY "public_read_authors" ON authors FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_authors" ON authors;
CREATE POLICY "auth_insert_authors" ON authors FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_authors" ON authors;
CREATE POLICY "auth_update_authors" ON authors FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_authors" ON authors;
CREATE POLICY "auth_delete_authors" ON authors FOR DELETE TO authenticated USING (true);

-- POSTS
CREATE TABLE IF NOT EXISTS posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  excerpt text,
  content text,
  featured_image text,
  author_id uuid REFERENCES authors(id) ON DELETE SET NULL,
  category_id uuid REFERENCES categories(id) ON DELETE SET NULL,
  status text DEFAULT 'draft' CHECK (status IN ('draft','published','scheduled')),
  featured boolean DEFAULT false,
  trending boolean DEFAULT false,
  views integer DEFAULT 0,
  reading_time integer DEFAULT 5,
  seo_title text,
  meta_description text,
  published_at timestamptz,
  scheduled_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);
CREATE INDEX IF NOT EXISTS posts_status_idx ON posts(status);
CREATE INDEX IF NOT EXISTS posts_featured_idx ON posts(featured);
CREATE INDEX IF NOT EXISTS posts_published_at_idx ON posts(published_at DESC);
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_read_published_posts" ON posts;
CREATE POLICY "public_read_published_posts" ON posts FOR SELECT TO anon, authenticated USING (status = 'published' OR auth.uid() IS NOT NULL);
DROP POLICY IF EXISTS "auth_insert_posts" ON posts;
CREATE POLICY "auth_insert_posts" ON posts FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_posts" ON posts;
CREATE POLICY "auth_update_posts" ON posts FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_posts" ON posts;
CREATE POLICY "auth_delete_posts" ON posts FOR DELETE TO authenticated USING (true);

-- POST TAGS
CREATE TABLE IF NOT EXISTS post_tags (
  post_id uuid REFERENCES posts(id) ON DELETE CASCADE,
  tag_id uuid REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (post_id, tag_id)
);
ALTER TABLE post_tags ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_read_post_tags" ON post_tags;
CREATE POLICY "public_read_post_tags" ON post_tags FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_post_tags" ON post_tags;
CREATE POLICY "auth_insert_post_tags" ON post_tags FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_post_tags" ON post_tags;
CREATE POLICY "auth_delete_post_tags" ON post_tags FOR DELETE TO authenticated USING (true);

-- SCHOLARSHIPS
CREATE TABLE IF NOT EXISTS scholarships (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text,
  host_country text,
  host_university text,
  funding_type text DEFAULT 'fully_funded' CHECK (funding_type IN ('fully_funded','partial','tuition_only','stipend_only')),
  degree_level text DEFAULT 'any' CHECK (degree_level IN ('undergraduate','masters','phd','postdoc','any','exchange')),
  deadline date,
  amount text,
  currency text DEFAULT 'USD',
  fields_of_study text[],
  eligible_countries text[],
  benefits text,
  requirements text,
  how_to_apply text,
  official_link text,
  featured_image text,
  featured boolean DEFAULT false,
  status text DEFAULT 'active' CHECK (status IN ('active','expired','draft')),
  views integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);
CREATE INDEX IF NOT EXISTS scholarships_status_idx ON scholarships(status);
CREATE INDEX IF NOT EXISTS scholarships_degree_level_idx ON scholarships(degree_level);
CREATE INDEX IF NOT EXISTS scholarships_deadline_idx ON scholarships(deadline);
ALTER TABLE scholarships ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_read_scholarships" ON scholarships;
CREATE POLICY "public_read_scholarships" ON scholarships FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_scholarships" ON scholarships;
CREATE POLICY "auth_insert_scholarships" ON scholarships FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_scholarships" ON scholarships;
CREATE POLICY "auth_update_scholarships" ON scholarships FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_scholarships" ON scholarships;
CREATE POLICY "auth_delete_scholarships" ON scholarships FOR DELETE TO authenticated USING (true);

-- INTERNSHIPS
CREATE TABLE IF NOT EXISTS internships (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text,
  organization text,
  country text,
  city text,
  duration text,
  stipend text,
  currency text DEFAULT 'USD',
  deadline date,
  fields text[],
  requirements text,
  how_to_apply text,
  official_link text,
  featured_image text,
  featured boolean DEFAULT false,
  status text DEFAULT 'active' CHECK (status IN ('active','expired','draft')),
  views integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);
ALTER TABLE internships ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_read_internships" ON internships;
CREATE POLICY "public_read_internships" ON internships FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_internships" ON internships;
CREATE POLICY "auth_insert_internships" ON internships FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_internships" ON internships;
CREATE POLICY "auth_update_internships" ON internships FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_internships" ON internships;
CREATE POLICY "auth_delete_internships" ON internships FOR DELETE TO authenticated USING (true);

-- CONFERENCES
CREATE TABLE IF NOT EXISTS conferences (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text,
  organizer text,
  country text,
  city text,
  start_date date,
  end_date date,
  deadline date,
  submission_deadline date,
  topics text[],
  official_link text,
  featured_image text,
  featured boolean DEFAULT false,
  status text DEFAULT 'active' CHECK (status IN ('active','expired','draft')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);
ALTER TABLE conferences ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_read_conferences" ON conferences;
CREATE POLICY "public_read_conferences" ON conferences FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_conferences" ON conferences;
CREATE POLICY "auth_insert_conferences" ON conferences FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_conferences" ON conferences;
CREATE POLICY "auth_update_conferences" ON conferences FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_conferences" ON conferences;
CREATE POLICY "auth_delete_conferences" ON conferences FOR DELETE TO authenticated USING (true);

-- FELLOWSHIPS
CREATE TABLE IF NOT EXISTS fellowships (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text,
  organization text,
  country text,
  duration text,
  amount text,
  currency text DEFAULT 'USD',
  deadline date,
  fields text[],
  eligibility text,
  official_link text,
  featured_image text,
  featured boolean DEFAULT false,
  status text DEFAULT 'active' CHECK (status IN ('active','expired','draft')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);
ALTER TABLE fellowships ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_read_fellowships" ON fellowships;
CREATE POLICY "public_read_fellowships" ON fellowships FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_fellowships" ON fellowships;
CREATE POLICY "auth_insert_fellowships" ON fellowships FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_fellowships" ON fellowships;
CREATE POLICY "auth_update_fellowships" ON fellowships FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_fellowships" ON fellowships;
CREATE POLICY "auth_delete_fellowships" ON fellowships FOR DELETE TO authenticated USING (true);

-- NEWSLETTER SUBSCRIBERS
CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  name text,
  confirmed boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "anon_insert_newsletter" ON newsletter_subscribers;
CREATE POLICY "anon_insert_newsletter" ON newsletter_subscribers FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_read_newsletter" ON newsletter_subscribers;
CREATE POLICY "auth_read_newsletter" ON newsletter_subscribers FOR SELECT TO authenticated USING (true);
DROP POLICY IF EXISTS "auth_delete_newsletter" ON newsletter_subscribers;
CREATE POLICY "auth_delete_newsletter" ON newsletter_subscribers FOR DELETE TO authenticated USING (true);
DROP POLICY IF EXISTS "auth_update_newsletter" ON newsletter_subscribers;
CREATE POLICY "auth_update_newsletter" ON newsletter_subscribers FOR UPDATE TO authenticated USING (true) WITH CHECK (true);

-- SITE SETTINGS
CREATE TABLE IF NOT EXISTS site_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text UNIQUE NOT NULL,
  value text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_read_settings" ON site_settings;
CREATE POLICY "public_read_settings" ON site_settings FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_write_settings" ON site_settings;
CREATE POLICY "auth_write_settings" ON site_settings FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_settings" ON site_settings;
CREATE POLICY "auth_update_settings" ON site_settings FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
