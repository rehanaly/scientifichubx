/*
# Remove broad SELECT policy on storage.objects for the media bucket
# Public buckets serve objects via public URL without needing a SELECT policy.
# The media_public_read policy allowed listing all files, exposing more data than intended.
*/

DROP POLICY IF EXISTS "media_public_read" ON storage.objects;
