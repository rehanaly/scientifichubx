'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Calendar, Eye } from 'lucide-react';
import { supabase, Post } from '@/lib/supabase';

export default function BlogDetailPage() {
  const { slug } = useParams();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    supabase.from('posts').select('*').eq('slug', slug).eq('status', 'published').maybeSingle().then(({ data }) => {
      setPost(data as Post);
      setLoading(false);
      if (data) {
        supabase.from('posts').update({ views: (data as Post).views + 1 }).eq('id', (data as Post).id);
      }
    });
  }, [slug]);

  if (loading) return <div className="min-h-screen bg-white dark:bg-slate-950 flex items-center justify-center"><div className="animate-pulse h-8 w-8 bg-blue-600 rounded-full" /></div>;
  if (!post) return <div className="min-h-screen bg-white dark:bg-slate-950 flex flex-col items-center justify-center"><p className="text-slate-400 mb-4">Article not found.</p><Link href="/blogs" className="text-blue-600 font-semibold">Back to Blog</Link></div>;

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <div className="relative h-72 md:h-96 bg-slate-950 overflow-hidden">
        <Image src={post.featured_image || 'https://images.pexels.com/photos/3825578/pexels-photo-3825578.jpeg'} alt={post.title} fill className="object-cover opacity-60" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
          <div className="max-w-3xl mx-auto">
            <Link href="/blogs" className="inline-flex items-center gap-1 text-blue-400 text-sm mb-3 hover:text-blue-300"><ArrowLeft className="h-4 w-4" /> Back to Blog</Link>
            <h1 className="text-2xl md:text-4xl font-bold text-white font-display">{post.title}</h1>
            <div className="flex items-center gap-4 text-xs text-slate-300 mt-3">
              <span>By ScientificHubX Team</span>
              {post.published_at && <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{new Date(post.published_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>}
              <span className="flex items-center gap-1"><Eye className="h-3 w-3" />{post.views} views</span>
            </div>
          </div>
        </div>
      </div>
      <article className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        {post.excerpt && <p className="text-lg text-slate-600 dark:text-slate-300 font-medium mb-6 leading-relaxed">{post.excerpt}</p>}
        {post.video_url && (
          <div className="mb-8 rounded-2xl overflow-hidden bg-slate-900">
            <video src={post.video_url} controls className="w-full" />
          </div>
        )}
        <div className="prose prose-slate dark:prose-invert max-w-none text-sm leading-relaxed text-slate-700 dark:text-slate-300 whitespace-pre-wrap">{post.content}</div>
      </article>
    </div>
  );
}
