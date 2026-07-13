import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY || 'placeholder-anon-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  color: string;
  icon: string;
  type: string;
  post_count: number;
  created_at: string;
};

export type Author = {
  id: string;
  name: string;
  slug: string;
  email: string | null;
  bio: string | null;
  avatar_url: string | null;
  twitter: string | null;
  linkedin: string | null;
  website: string | null;
  role: string | null;
  created_at: string;
};

export type Post = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string | null;
  featured_image: string | null;
  author_id: string | null;
  category_id: string | null;
  status: string;
  featured: boolean;
  trending: boolean;
  views: number;
  reading_time: number | null;
  seo_title: string | null;
  meta_description: string | null;
  published_at: string | null;
  scheduled_at: string | null;
  video_url: string | null;
  created_at: string;
  updated_at: string;
};

export type Scholarship = {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  host_country: string | null;
  host_university: string | null;
  funding_type: string | null;
  degree_level: string | null;
  deadline: string | null;
  amount: string | null;
  currency: string | null;
  fields_of_study: string[] | null;
  eligible_countries: string[] | null;
  benefits: string | null;
  requirements: string | null;
  how_to_apply: string | null;
  official_link: string | null;
  featured_image: string | null;
  featured: boolean;
  status: string;
  views: number;
  created_at: string;
  updated_at: string;
};

export type Internship = {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  organization: string | null;
  country: string | null;
  city: string | null;
  duration: string | null;
  stipend: string | null;
  currency: string | null;
  deadline: string | null;
  fields: string[] | null;
  requirements: string | null;
  how_to_apply: string | null;
  official_link: string | null;
  featured_image: string | null;
  featured: boolean;
  status: string;
  views: number;
  created_at: string;
  updated_at: string;
};

export type TeamMember = {
  id: string;
  name: string;
  slug: string;
  role: string;
  bio: string | null;
  photo_url: string | null;
  twitter: string | null;
  linkedin: string | null;
  website: string | null;
  email: string | null;
  display_order: number;
  is_featured: boolean;
  is_founder: boolean;
  created_at: string;
};

export type Webinar = {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  speaker: string | null;
  speaker_title: string | null;
  date: string | null;
  time: string | null;
  duration: string | null;
  platform: string | null;
  registration_link: string | null;
  image_url: string | null;
  video_url: string | null;
  status: 'upcoming' | 'live' | 'completed' | 'cancelled';
  is_featured: boolean;
  created_at: string;
};

export type SiteConfig = {
  id: string;
  key: string;
  value: string | null;
  category: string;
  created_at: string;
  updated_at: string;
};

export type CourseWorkshop = {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  instructor: string | null;
  type: 'course' | 'workshop';
  category: string | null;
  level: string | null;
  duration: string | null;
  start_date: string | null;
  end_date: string | null;
  registration_link: string | null;
  price: string | null;
  image_url: string | null;
  video_url: string | null;
  status: 'upcoming' | 'ongoing' | 'completed' | 'cancelled';
  featured: boolean;
  views: number;
  created_at: string;
  updated_at: string;
};

export type NewsletterSubscriber = {
  id: string;
  email: string;
  name: string | null;
  confirmed: boolean;
  created_at: string;
};

export type Tag = {
  id: string;
  name: string;
  slug: string;
  color: string;
  created_at: string;
};

export function generateSlug(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-').trim();
}

export async function getSiteConfig(): Promise<Record<string, string>> {
  const { data } = await supabase.from('site_config').select('*');
  const map: Record<string, string> = {};
  (data as SiteConfig[])?.forEach((c) => { map[c.key] = c.value || ''; });
  return map;
}
