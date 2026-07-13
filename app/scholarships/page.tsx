'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Calendar, Globe, GraduationCap, Search } from 'lucide-react';
import { supabase, Scholarship } from '@/lib/supabase';

export default function ScholarshipsPage() {
  const [items, setItems] = useState<Scholarship[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    supabase.from('scholarships').select('*').eq('status', 'active').order('created_at', { ascending: false }).then(({ data }) => {
      setItems((data as Scholarship[]) || []);
      setLoading(false);
    });
  }, []);

  const filtered = items.filter((s) => s.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <div className="relative bg-slate-950 pt-24 pb-12 px-4">
        <div className="absolute inset-0 hero-grid opacity-30" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3 font-display">Scholarships</h1>
          <p className="text-slate-400 text-sm max-w-xl mx-auto">Fully funded scholarships, PhD opportunities, and academic funding from around the world.</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="relative mb-6 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input type="text" placeholder="Search scholarships..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm outline-none focus:border-blue-500 text-slate-900 dark:text-white" />
        </div>
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">{Array.from({ length: 6 }).map((_, i) => <div key={i} className="animate-pulse bg-slate-100 dark:bg-slate-800 rounded-2xl h-64" />)}</div>
        ) : filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((sch) => (
              <article key={sch.id} className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden card-hover">
                <div className="relative h-36 overflow-hidden">
                  <Image src={sch.featured_image || 'https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg'} alt={sch.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    {sch.funding_type && <span className="bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 text-[10px] font-bold px-2 py-0.5 rounded-full">{sch.funding_type}</span>}
                    {sch.degree_level && <span className="bg-blue-50 dark:bg-blue-950/50 text-blue-600 text-[10px] font-bold px-2 py-0.5 rounded-full">{sch.degree_level}</span>}
                  </div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-emerald-600 transition-colors line-clamp-2 font-display">
                    <Link href={`/scholarships/${sch.slug}`}>{sch.title}</Link>
                  </h3>
                  <div className="flex items-center gap-3 text-xs text-slate-400 mt-3">
                    {sch.host_country && <span className="flex items-center gap-1"><Globe className="h-3 w-3" />{sch.host_country}</span>}
                    {sch.deadline && <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{new Date(sch.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : <p className="text-center text-slate-400 py-20">No scholarships found.</p>}
      </div>
    </div>
  );
}
