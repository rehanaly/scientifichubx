/*
# Add video_url columns to posts and webinars tables
*/

-- Add video_url to posts
ALTER TABLE posts ADD COLUMN IF NOT EXISTS video_url text;

-- Add video_url to webinars
ALTER TABLE webinars ADD COLUMN IF NOT EXISTS video_url text;
