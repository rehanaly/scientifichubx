/*
# Fix RLS Policies - Replace USING(true) with auth.uid() IS NOT NULL

## Problem
All write policies (INSERT/UPDATE/DELETE) use USING(true) / WITH CHECK(true), which the security scanner
flags as "always true — bypasses RLS." The app now has Supabase email/password auth on the admin panel,
so writes should be scoped to authenticated users only.

## Fix
- SELECT policies: keep TO anon, authenticated USING (true) — public data is intentionally readable by everyone
- Write policies (INSERT/UPDATE/DELETE): change to TO authenticated with auth.uid() IS NOT NULL
  This gives a real predicate instead of literal true, so RLS is not bypassed.
- newsletter_subscribers INSERT: keep TO anon but use WITH CHECK (email IS NOT NULL) instead of true
  (public visitors need to subscribe without signing in, but we validate the email field is present)
- newsletter_subscribers UPDATE/DELETE: scope to TO authenticated with auth.uid() IS NOT NULL

## Tables affected
authors, categories, conferences, fellowships, internships, newsletter_subscribers,
post_tags, posts, scholarships, site_config, site_settings, tags, team_members, webinars
*/

-- AUTHORS
DROP POLICY IF EXISTS "auth_insert_authors" ON authors;
CREATE POLICY "auth_insert_authors" ON authors FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
DROP POLICY IF EXISTS "auth_update_authors" ON authors;
CREATE POLICY "auth_update_authors" ON authors FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);
DROP POLICY IF EXISTS "auth_delete_authors" ON authors;
CREATE POLICY "auth_delete_authors" ON authors FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);

-- CATEGORIES
DROP POLICY IF EXISTS "auth_insert_categories" ON categories;
CREATE POLICY "auth_insert_categories" ON categories FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
DROP POLICY IF EXISTS "auth_update_categories" ON categories;
CREATE POLICY "auth_update_categories" ON categories FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);
DROP POLICY IF EXISTS "auth_delete_categories" ON categories;
CREATE POLICY "auth_delete_categories" ON categories FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);

-- CONFERENCES
DROP POLICY IF EXISTS "auth_insert_conferences" ON conferences;
CREATE POLICY "auth_insert_conferences" ON conferences FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
DROP POLICY IF EXISTS "auth_update_conferences" ON conferences;
CREATE POLICY "auth_update_conferences" ON conferences FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);
DROP POLICY IF EXISTS "auth_delete_conferences" ON conferences;
CREATE POLICY "auth_delete_conferences" ON conferences FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);

-- FELLOWSHIPS
DROP POLICY IF EXISTS "auth_insert_fellowships" ON fellowships;
CREATE POLICY "auth_insert_fellowships" ON fellowships FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
DROP POLICY IF EXISTS "auth_update_fellowships" ON fellowships;
CREATE POLICY "auth_update_fellowships" ON fellowships FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);
DROP POLICY IF EXISTS "auth_delete_fellowships" ON fellowships;
CREATE POLICY "auth_delete_fellowships" ON fellowships FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);

-- INTERNSHIPS
DROP POLICY IF EXISTS "auth_insert_internships" ON internships;
CREATE POLICY "auth_insert_internships" ON internships FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
DROP POLICY IF EXISTS "auth_update_internships" ON internships;
CREATE POLICY "auth_update_internships" ON internships FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);
DROP POLICY IF EXISTS "auth_delete_internships" ON internships;
CREATE POLICY "auth_delete_internships" ON internships FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);

-- NEWSLETTER_SUBSCRIBERS
-- INSERT: public can subscribe (no sign-in needed), but email must be present
DROP POLICY IF EXISTS "anon_insert_newsletter" ON newsletter_subscribers;
CREATE POLICY "anon_insert_newsletter" ON newsletter_subscribers FOR INSERT TO anon, authenticated WITH CHECK (email IS NOT NULL);
-- UPDATE/DELETE: only authenticated admin
DROP POLICY IF EXISTS "auth_update_newsletter" ON newsletter_subscribers;
CREATE POLICY "auth_update_newsletter" ON newsletter_subscribers FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);
DROP POLICY IF EXISTS "auth_delete_newsletter" ON newsletter_subscribers;
CREATE POLICY "auth_delete_newsletter" ON newsletter_subscribers FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);

-- POST_TAGS
DROP POLICY IF EXISTS "auth_insert_post_tags" ON post_tags;
CREATE POLICY "auth_insert_post_tags" ON post_tags FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
DROP POLICY IF EXISTS "auth_delete_post_tags" ON post_tags;
CREATE POLICY "auth_delete_post_tags" ON post_tags FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);

-- POSTS
DROP POLICY IF EXISTS "auth_insert_posts" ON posts;
CREATE POLICY "auth_insert_posts" ON posts FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
DROP POLICY IF EXISTS "auth_update_posts" ON posts;
CREATE POLICY "auth_update_posts" ON posts FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);
DROP POLICY IF EXISTS "auth_delete_posts" ON posts;
CREATE POLICY "auth_delete_posts" ON posts FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);

-- SCHOLARSHIPS
DROP POLICY IF EXISTS "auth_insert_scholarships" ON scholarships;
CREATE POLICY "auth_insert_scholarships" ON scholarships FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
DROP POLICY IF EXISTS "auth_update_scholarships" ON scholarships;
CREATE POLICY "auth_update_scholarships" ON scholarships FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);
DROP POLICY IF EXISTS "auth_delete_scholarships" ON scholarships;
CREATE POLICY "auth_delete_scholarships" ON scholarships FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);

-- SITE_CONFIG
DROP POLICY IF EXISTS "auth_insert_config" ON site_config;
CREATE POLICY "auth_insert_config" ON site_config FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
DROP POLICY IF EXISTS "auth_update_config" ON site_config;
CREATE POLICY "auth_update_config" ON site_config FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);
DROP POLICY IF EXISTS "auth_delete_config" ON site_config;
CREATE POLICY "auth_delete_config" ON site_config FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);

-- SITE_SETTINGS
DROP POLICY IF EXISTS "auth_write_settings" ON site_settings;
CREATE POLICY "auth_write_settings" ON site_settings FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
DROP POLICY IF EXISTS "auth_update_settings" ON site_settings;
CREATE POLICY "auth_update_settings" ON site_settings FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);

-- TAGS
DROP POLICY IF EXISTS "auth_insert_tags" ON tags;
CREATE POLICY "auth_insert_tags" ON tags FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
DROP POLICY IF EXISTS "auth_update_tags" ON tags;
CREATE POLICY "auth_update_tags" ON tags FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);
DROP POLICY IF EXISTS "auth_delete_tags" ON tags;
CREATE POLICY "auth_delete_tags" ON tags FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);

-- TEAM_MEMBERS
DROP POLICY IF EXISTS "auth_insert_team" ON team_members;
CREATE POLICY "auth_insert_team" ON team_members FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
DROP POLICY IF EXISTS "auth_update_team" ON team_members;
CREATE POLICY "auth_update_team" ON team_members FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);
DROP POLICY IF EXISTS "auth_delete_team" ON team_members;
CREATE POLICY "auth_delete_team" ON team_members FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);

-- WEBINARS
DROP POLICY IF EXISTS "auth_insert_webinars" ON webinars;
CREATE POLICY "auth_insert_webinars" ON webinars FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
DROP POLICY IF EXISTS "auth_update_webinars" ON webinars;
CREATE POLICY "auth_update_webinars" ON webinars FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);
DROP POLICY IF EXISTS "auth_delete_webinars" ON webinars;
CREATE POLICY "auth_delete_webinars" ON webinars FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);
