'use client';

import { useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Search, BookOpen, GraduationCap, Briefcase } from 'lucide-react';
import { supabase, Post, Scholarship, Internship } from '@/lib/supabase';
import { BlogCard } from '@/components/blog/BlogCard';
import { ScholarshipCard } from '@/components/scholarship/ScholarshipCard';
import Link from 'next/link';

function SearchContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialQuery = searchParams.get('q') || '';

  const [query, setQuery] = useState(initialQuery);
  const [inputVal, setInputVal] = useState(initialQuery);
  const [posts, setPosts] = useState<Post[]>([]);
  const [scholarships, setScholarships] = useState<Scholarship[]>([]);
  const [internships, setInternships] = useState<Internship[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(!!initialQuery);

  useEffect(() => {
    if (!query.trim()) { setSearched(false); return; }
    doSearch(query);
  }, [query]);

  async function doSearch(q: string) {
    setLoading(true);
    setSearched(true);
    const pattern = `%${q.trim()}%`;
    const [postsRes, scholarshipsRes, internshipsRes] = await Promise.all([
      supabase.from('posts').select('*, authors(name), categories(name, slug)').eq('status', 'published').ilike('title', pattern).limit(6),
      supabase.from('scholarships').select('*').eq('status', 'active').ilike('title', pattern).limit(6),
      supabase.from('internships').select('*').eq('status', 'active').ilike('title', pattern).limit(4),
    ]);
    setPosts((postsRes.data as Post[]) || []);
    setScholarships((scholarshipsRes.data as Scholarship[]) || []);
    setInternships((internshipsRes.data as Internship[]) || []);
    setLoading(false);
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;
    setQuery(inputVal);
    router.replace(`/search?q=${encodeURIComponent(inputVal)}`);
  };

  const totalResults = posts.length + scholarships.length + internships.length;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      {/* Header */}
      <div className="bg-slate-950 pt-24 pb-12 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl font-bold text-white mb-6 font-display">Search ScientificHubX</h1>
          <form onSubmit={handleSearch} className="flex gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-2">
            <Search className="ml-2 h-5 w-5 text-slate-400 my-auto shrink-0" />
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Search articles, scholarships, internships..."
              className="flex-1 bg-transparent text-white placeholder-slate-400 text-sm outline-none px-2 py-1"
              autoFocus
            />
            <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors shrink-0">
              Search
            </button>
          </form>
          {searched && !loading && (
            <p className="text-slate-400 text-sm mt-4">
              {totalResults} results for "<span className="text-white font-semibold">{query}</span>"
            </p>
          )}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {!searched && (
          <div className="text-center py-20">
            <Search className="h-12 w-12 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-slate-600 dark:text-slate-300">Start searching</h3>
            <p className="text-slate-400 text-sm mt-1">Enter keywords to find articles, scholarships, and internships</p>
          </div>
        )}

        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="animate-pulse rounded-2xl bg-white dark:bg-slate-800 h-64" />
            ))}
          </div>
        )}

        {searched && !loading && totalResults === 0 && (
          <div className="text-center py-20">
            <Search className="h-12 w-12 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-slate-600 dark:text-slate-300">No results found</h3>
            <p className="text-slate-400 text-sm mt-1">Try different keywords or browse our categories</p>
            <div className="flex justify-center gap-4 mt-6">
              <Link href="/blogs" className="text-blue-600 text-sm font-semibold hover:underline">Browse Articles</Link>
              <Link href="/scholarships" className="text-emerald-600 text-sm font-semibold hover:underline">Browse Scholarships</Link>
            </div>
          </div>
        )}

        {/* Posts */}
        {posts.length > 0 && (
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-5">
              <BookOpen className="h-5 w-5 text-blue-600" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white font-display">Articles ({posts.length})</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {posts.map((post) => <BlogCard key={post.id} post={post} featured />)}
            </div>
          </div>
        )}

        {/* Scholarships */}
        {scholarships.length > 0 && (
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-5">
              <GraduationCap className="h-5 w-5 text-emerald-600" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white font-display">Scholarships ({scholarships.length})</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {scholarships.map((s) => <ScholarshipCard key={s.id} scholarship={s} />)}
            </div>
          </div>
        )}

        {/* Internships */}
        {internships.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-5">
              <Briefcase className="h-5 w-5 text-orange-500" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white font-display">Internships ({internships.length})</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {internships.map((i) => (
                <Link key={i.id} href={`/internships/${i.slug}`} className="group flex gap-4 p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-orange-300 transition-colors">
                  <div>
                    <h4 className="font-semibold text-sm text-slate-900 dark:text-white group-hover:text-orange-500 transition-colors">{i.title}</h4>
                    <p className="text-xs text-slate-500 mt-0.5">{i.organization} • {i.country}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense>
      <SearchContent />
    </Suspense>
  );
}
