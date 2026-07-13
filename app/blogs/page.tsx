'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Search } from 'lucide-react';
import { supabase, Post } from '@/lib/supabase';

export default function BlogsPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    supabase.from('posts').select('*').eq('status', 'published').order('created_at', { ascending: false }).then(({ data }) => {
      setPosts((data as Post[]) || []);
      setLoading(false);
    });
  }, []);

  const filtered = posts.filter((p) => p.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <div className="relative bg-slate-950 pt-24 pb-12 px-4">
        <div className="absolute inset-0 hero-grid opacity-30" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3 font-display">Science Blog</h1>
          <p className="text-slate-400 text-sm max-w-xl mx-auto">Explore articles on bioinformatics, AI in healthcare, genomics, drug discovery, and more.</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="relative mb-6 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input type="text" placeholder="Search articles..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm outline-none focus:border-blue-500 text-slate-900 dark:text-white" />
        </div>
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">{Array.from({ length: 6 }).map((_, i) => <div key={i} className="animate-pulse bg-slate-100 dark:bg-slate-800 rounded-2xl h-72" />)}</div>
        ) : filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((post) => (
              <article key={post.id} className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden card-hover">
                <div className="relative h-44 overflow-hidden">
                  <Image src={post.featured_image || 'https://images.pexels.com/photos/3825578/pexels-photo-3825578.jpeg'} alt={post.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors line-clamp-2 font-display">
                    <Link href={`/blogs/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 line-clamp-2">{post.excerpt}</p>
                  <Link href={`/blogs/${post.slug}`} className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 mt-3">Read More <ArrowRight className="h-3 w-3" /></Link>
                </div>
              </article>
            ))}
          </div>
        ) : <p className="text-center text-slate-400 py-20">No articles found.</p>}
      </div>
    </div>
  );
}
