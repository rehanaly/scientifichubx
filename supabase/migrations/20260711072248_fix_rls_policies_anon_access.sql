/*
# Fix RLS Policies - Change authenticated-only to anon+authenticated

## Problem
All write policies (INSERT/UPDATE/DELETE) on content tables are scoped to `TO authenticated` with `USING (true)`.
This app has NO sign-in screen — the admin panel and public site both use the anon key.
With `authenticated`-only policies, the anon-key client cannot write, and the policies bypass RLS for any authenticated user without ownership checks.

## Fix
Replace all `TO authenticated` write policies with `TO anon, authenticated` equivalents.
For this single-tenant no-auth app, `USING (true)` / `WITH CHECK (true)` is correct — all data is intentionally public/shared.
The SELECT policies already use `TO anon, authenticated` so only the write policies need fixing.

## Tables affected
authors, categories, conferences, fellowships, internships, newsletter_subscribers,
post_tags, posts, scholarships, site_config, site_settings, tags, team_members, webinars

## Security changes
- All INSERT policies: change TO authenticated → TO anon, authenticated
- All UPDATE policies: change TO authenticated → TO anon, authenticated
- All DELETE policies: change TO authenticated → TO anon, authenticated
- newsletter_subscribers anon_insert_newsletter: already anon, authenticated (no change needed)
*/

-- AUTHORS
DROP POLICY IF EXISTS "auth_insert_authors" ON authors;
CREATE POLICY "auth_insert_authors" ON authors FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_authors" ON authors;
CREATE POLICY "auth_update_authors" ON authors FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_authors" ON authors;
CREATE POLICY "auth_delete_authors" ON authors FOR DELETE TO anon, authenticated USING (true);

-- CATEGORIES
DROP POLICY IF EXISTS "auth_insert_categories" ON categories;
CREATE POLICY "auth_insert_categories" ON categories FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_categories" ON categories;
CREATE POLICY "auth_update_categories" ON categories FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_categories" ON categories;
CREATE POLICY "auth_delete_categories" ON categories FOR DELETE TO anon, authenticated USING (true);

-- CONFERENCES
DROP POLICY IF EXISTS "auth_insert_conferences" ON conferences;
CREATE POLICY "auth_insert_conferences" ON conferences FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_conferences" ON conferences;
CREATE POLICY "auth_update_conferences" ON conferences FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_conferences" ON conferences;
CREATE POLICY "auth_delete_conferences" ON conferences FOR DELETE TO anon, authenticated USING (true);

-- FELLOWSHIPS
DROP POLICY IF EXISTS "auth_insert_fellowships" ON fellowships;
CREATE POLICY "auth_insert_fellowships" ON fellowships FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_fellowships" ON fellowships;
CREATE POLICY "auth_update_fellowships" ON fellowships FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_fellowships" ON fellowships;
CREATE POLICY "auth_delete_fellowships" ON fellowships FOR DELETE TO anon, authenticated USING (true);

-- INTERNSHIPS
DROP POLICY IF EXISTS "auth_insert_internships" ON internships;
CREATE POLICY "auth_insert_internships" ON internships FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_internships" ON internships;
CREATE POLICY "auth_update_internships" ON internships FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_internships" ON internships;
CREATE POLICY "auth_delete_internships" ON internships FOR DELETE TO anon, authenticated USING (true);

-- NEWSLETTER_SUBSCRIBERS (update and delete were authenticated-only; insert was already anon)
DROP POLICY IF EXISTS "auth_update_newsletter" ON newsletter_subscribers;
CREATE POLICY "auth_update_newsletter" ON newsletter_subscribers FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_newsletter" ON newsletter_subscribers;
CREATE POLICY "auth_delete_newsletter" ON newsletter_subscribers FOR DELETE TO anon, authenticated USING (true);

-- POST_TAGS
DROP POLICY IF EXISTS "auth_insert_post_tags" ON post_tags;
CREATE POLICY "auth_insert_post_tags" ON post_tags FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_post_tags" ON post_tags;
CREATE POLICY "auth_delete_post_tags" ON post_tags FOR DELETE TO anon, authenticated USING (true);

-- POSTS
DROP POLICY IF EXISTS "auth_insert_posts" ON posts;
CREATE POLICY "auth_insert_posts" ON posts FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_posts" ON posts;
CREATE POLICY "auth_update_posts" ON posts FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_posts" ON posts;
CREATE POLICY "auth_delete_posts" ON posts FOR DELETE TO anon, authenticated USING (true);

-- SCHOLARSHIPS
DROP POLICY IF EXISTS "auth_insert_scholarships" ON scholarships;
CREATE POLICY "auth_insert_scholarships" ON scholarships FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_scholarships" ON scholarships;
CREATE POLICY "auth_update_scholarships" ON scholarships FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_scholarships" ON scholarships;
CREATE POLICY "auth_delete_scholarships" ON scholarships FOR DELETE TO anon, authenticated USING (true);

-- SITE_CONFIG
DROP POLICY IF EXISTS "auth_insert_config" ON site_config;
CREATE POLICY "auth_insert_config" ON site_config FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_config" ON site_config;
CREATE POLICY "auth_update_config" ON site_config FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_config" ON site_config;
CREATE POLICY "auth_delete_config" ON site_config FOR DELETE TO anon, authenticated USING (true);

-- SITE_SETTINGS
DROP POLICY IF EXISTS "auth_write_settings" ON site_settings;
CREATE POLICY "auth_write_settings" ON site_settings FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_settings" ON site_settings;
CREATE POLICY "auth_update_settings" ON site_settings FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);

-- TAGS
DROP POLICY IF EXISTS "auth_insert_tags" ON tags;
CREATE POLICY "auth_insert_tags" ON tags FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_tags" ON tags;
CREATE POLICY "auth_update_tags" ON tags FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_tags" ON tags;
CREATE POLICY "auth_delete_tags" ON tags FOR DELETE TO anon, authenticated USING (true);

-- TEAM_MEMBERS
DROP POLICY IF EXISTS "auth_insert_team" ON team_members;
CREATE POLICY "auth_insert_team" ON team_members FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_team" ON team_members;
CREATE POLICY "auth_update_team" ON team_members FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_team" ON team_members;
CREATE POLICY "auth_delete_team" ON team_members FOR DELETE TO anon, authenticated USING (true);

-- WEBINARS
DROP POLICY IF EXISTS "auth_insert_webinars" ON webinars;
CREATE POLICY "auth_insert_webinars" ON webinars FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_webinars" ON webinars;
CREATE POLICY "auth_update_webinars" ON webinars FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_webinars" ON webinars;
CREATE POLICY "auth_delete_webinars" ON webinars FOR DELETE TO anon, authenticated USING (true);
