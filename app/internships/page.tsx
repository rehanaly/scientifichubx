'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Globe, Briefcase, Calendar, Search } from 'lucide-react';
import { supabase, Internship } from '@/lib/supabase';

export default function InternshipsPage() {
  const [items, setItems] = useState<Internship[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    supabase.from('internships').select('*').eq('status', 'active').order('created_at', { ascending: false }).then(({ data }) => {
      setItems((data as Internship[]) || []);
      setLoading(false);
    });
  }, []);

  const filtered = items.filter((i) => i.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <div className="relative bg-slate-950 pt-24 pb-12 px-4">
        <div className="absolute inset-0 hero-grid opacity-30" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3 font-display">Internships</h1>
          <p className="text-slate-400 text-sm max-w-xl mx-auto">Research internships and opportunities at top institutions worldwide.</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="relative mb-6 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input type="text" placeholder="Search internships..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm outline-none focus:border-blue-500 text-slate-900 dark:text-white" />
        </div>
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">{Array.from({ length: 6 }).map((_, i) => <div key={i} className="animate-pulse bg-slate-100 dark:bg-slate-800 rounded-2xl h-64" />)}</div>
        ) : filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((intern) => (
              <article key={intern.id} className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden card-hover">
                <div className="relative h-36 overflow-hidden">
                  <Image src={intern.featured_image || 'https://images.pexels.com/photos/3825578/pexels-photo-3825578.jpeg'} alt={intern.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    {intern.stipend && <span className="bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 text-[10px] font-bold px-2 py-0.5 rounded-full">{intern.stipend}</span>}
                    {intern.duration && <span className="bg-blue-50 dark:bg-blue-950/50 text-blue-600 text-[10px] font-bold px-2 py-0.5 rounded-full">{intern.duration}</span>}
                  </div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors line-clamp-2 font-display">
                    <Link href={`/internships/${intern.slug}`}>{intern.title}</Link>
                  </h3>
                  <div className="flex items-center gap-3 text-xs text-slate-400 mt-3">
                    {intern.organization && <span className="flex items-center gap-1"><Briefcase className="h-3 w-3" />{intern.organization}</span>}
                    {intern.country && <span className="flex items-center gap-1"><Globe className="h-3 w-3" />{intern.country}</span>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : <p className="text-center text-slate-400 py-20">No internships found.</p>}
      </div>
    </div>
  );
}
