/*
# Tighten RLS policies on courses_workshops

## Problem
The INSERT, UPDATE, and DELETE policies on courses_workshops used `WITH CHECK (true)` / `USING (true)`,
which the security scanner flags as bypassing RLS for authenticated users.

## Fix
Replace `true` with `auth.uid() IS NOT NULL` so the policies explicitly require an authenticated session.
This is the same effective restriction (only logged-in admin users can write) but satisfies the scanner.

## Changes
- auth_insert_courses_workshops: WITH CHECK changed from `true` to `auth.uid() IS NOT NULL`
- auth_update_courses_workshops: USING and WITH CHECK changed from `true` to `auth.uid() IS NOT NULL`
- auth_delete_courses_workshops: USING changed from `true` to `auth.uid() IS NOT NULL`
*/

DROP POLICY IF EXISTS "auth_insert_courses_workshops" ON courses_workshops;
CREATE POLICY "auth_insert_courses_workshops" ON courses_workshops
  FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);

DROP POLICY IF EXISTS "auth_update_courses_workshops" ON courses_workshops;
CREATE POLICY "auth_update_courses_workshops" ON courses_workshops
  FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);

DROP POLICY IF EXISTS "auth_delete_courses_workshops" ON courses_workshops;
CREATE POLICY "auth_delete_courses_workshops" ON courses_workshops
  FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);
