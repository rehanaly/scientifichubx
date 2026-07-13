'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen, TrendingUp, Sparkles } from 'lucide-react';
import { supabase, Post } from '@/lib/supabase';
import { BlogCard, BlogCardSkeleton } from '@/components/blog/BlogCard';

export default function FeaturedBlogs() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [trending, setTrending] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const [featuredRes, trendingRes] = await Promise.all([
        supabase
          .from('posts')
          .select('*, authors(name, avatar_url), categories(name, slug, color)')
          .eq('status', 'published')
          .eq('featured', true)
          .order('published_at', { ascending: false })
          .limit(4),
        supabase
          .from('posts')
          .select('*, authors(name), categories(name, slug)')
          .eq('status', 'published')
          .eq('trending', true)
          .order('views', { ascending: false })
          .limit(4),
      ]);
      setPosts((featuredRes.data as Post[]) || []);
      setTrending((trendingRes.data as Post[]) || []);
      setLoading(false);
    }
    load();
  }, []);

  return (
    <section className="section-padding bg-slate-50 dark:bg-slate-900">
      <div className="container-custom">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-0.5 bg-blue-600 rounded" />
              <span className="text-blue-600 text-sm font-semibold uppercase tracking-wide">ScientificHubX</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white font-display">
              Featured Articles
            </h2>
            <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">
              Hand-picked science content for curious minds
            </p>
          </div>
          <Link
            href="/blogs"
            className="hidden md:flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-semibold text-sm transition-colors"
          >
            View All
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Featured posts grid */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {loading
              ? Array.from({ length: 4 }).map((_, i) => <BlogCardSkeleton key={i} />)
              : posts.map((post) => <BlogCard key={post.id} post={post} featured />)
            }
          </div>

          {/* Trending sidebar */}
          <div className="space-y-4">
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
              <div className="flex items-center gap-2 px-5 py-4 border-b border-slate-100 dark:border-slate-700">
                <TrendingUp className="h-4 w-4 text-orange-500" />
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">Trending Now</h3>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-slate-700">
                {loading
                  ? Array.from({ length: 4 }).map((_, i) => (
                      <div key={i} className="p-4 flex gap-3 animate-pulse">
                        <div className="w-16 h-16 rounded-xl bg-slate-200 dark:bg-slate-700 shrink-0" />
                        <div className="flex-1 space-y-2">
                          <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-full" />
                          <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-2/3" />
                        </div>
                      </div>
                    ))
                  : trending.map((post) => (
                      <BlogCard key={post.id} post={post} />
                    ))
                }
              </div>
            </div>

            {/* Newsletter mini */}
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-6 text-white">
              <Sparkles className="h-6 w-6 mb-3 text-blue-200" />
              <h4 className="font-bold text-base mb-2 font-display">Stay Updated</h4>
              <p className="text-blue-200 text-xs mb-4">Get weekly science news and scholarship alerts.</p>
              <Link
                href="#newsletter"
                className="block text-center bg-white text-blue-700 font-semibold text-xs py-2.5 rounded-xl hover:bg-blue-50 transition-colors"
              >
                Subscribe Free
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center md:hidden">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 text-blue-600 font-semibold text-sm hover:text-blue-700 transition-colors"
          >
            View All Articles
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
