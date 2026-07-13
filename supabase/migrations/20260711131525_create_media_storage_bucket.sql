/*
# Create media storage bucket for image/video uploads
# Public read access, authenticated write access
*/

-- Create the media bucket (public = true so files are publicly readable via URL)
INSERT INTO storage.buckets (id, name, public)
VALUES ('media', 'media', true)
ON CONFLICT (id) DO NOTHING;

-- Allow public to read files in the media bucket
CREATE POLICY "media_public_read" ON storage.objects
  FOR SELECT TO anon, authenticated
  USING (bucket_id = 'media');

-- Allow authenticated users to upload files
CREATE POLICY "media_auth_insert" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'media' AND auth.uid() IS NOT NULL);

-- Allow authenticated users to update their files
CREATE POLICY "media_auth_update" ON storage.objects
  FOR UPDATE TO authenticated
  USING (bucket_id = 'media' AND auth.uid() IS NOT NULL)
  WITH CHECK (bucket_id = 'media' AND auth.uid() IS NOT NULL);

-- Allow authenticated users to delete files
CREATE POLICY "media_auth_delete" ON storage.objects
  FOR DELETE TO authenticated
  USING (bucket_id = 'media' AND auth.uid() IS NOT NULL);
