'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { supabase, Post } from '@/lib/supabase';
import { BlogCard } from '@/components/blog/BlogCard';

export default function RelatedPosts({ postId, categoryId }: { postId: string; categoryId: string | null }) {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    if (!categoryId) return;
    supabase
      .from('posts')
      .select('*, authors(name), categories(name, slug)')
      .eq('status', 'published')
      .eq('category_id', categoryId)
      .neq('id', postId)
      .order('published_at', { ascending: false })
      .limit(3)
      .then(({ data }) => setPosts((data as Post[]) || []));
  }, [postId, categoryId]);

  if (!posts.length) return null;

  return (
    <div className="bg-slate-50 dark:bg-slate-900 py-12 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white font-display">Related Articles</h3>
          <Link href="/blogs" className="text-blue-600 dark:text-blue-400 text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all">
            View All <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {posts.map((post) => <BlogCard key={post.id} post={post} featured />)}
        </div>
      </div>
    </div>
  );
}
