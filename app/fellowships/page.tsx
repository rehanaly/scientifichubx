'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Clock, Calendar, ExternalLink, Award } from 'lucide-react';
import { supabase } from '@/lib/supabase';

type Fellowship = {
  id: string; title: string; slug: string; description: string | null;
  organization: string | null; country: string | null; duration: string | null;
  amount: string | null; deadline: string | null; official_link: string | null;
  featured_image: string | null; featured: boolean; status: string;
};

export default function FellowshipsPage() {
  const [items, setItems] = useState<Fellowship[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.from('fellowships').select('*').eq('status', 'active')
      .order('featured', { ascending: false }).order('created_at', { ascending: false })
      .then(({ data }) => { setItems((data as Fellowship[]) || []); setLoading(false); });
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <div className="bg-slate-950 pt-24 pb-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-6 h-0.5 bg-purple-400 rounded" />
            <span className="text-purple-400 text-sm font-semibold uppercase tracking-wide">ScholarshipsHubX</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3 font-display">Research Fellowships</h1>
          <p className="text-slate-400 text-base max-w-2xl">
            Prestigious research fellowships offering funding, mentorship, and career advancement opportunities for scientists and researchers.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="animate-pulse bg-white dark:bg-slate-800 rounded-2xl h-64 border border-slate-200 dark:border-slate-700" />
            ))}
          </div>
        ) : items.length === 0 ? (
          <div className="text-center py-20">
            <Award className="h-12 w-12 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-slate-600 dark:text-slate-300">Fellowships coming soon</h3>
            <p className="text-slate-400 text-sm mt-1">Check back soon for fellowship opportunities</p>
            <Link href="/scholarships" className="mt-6 inline-block text-blue-600 font-semibold text-sm hover:underline">Browse Scholarships Instead</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {items.map((f) => (
              <article key={f.id} className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden card-hover group">
                <div className="relative h-44 overflow-hidden">
                  <Image src={f.featured_image || 'https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg'} alt={f.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  {f.featured && <span className="absolute top-3 left-3 bg-purple-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full">FEATURED</span>}
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white line-clamp-2 mb-1 font-display">{f.title}</h3>
                  <p className="text-xs text-slate-500 mb-3">{f.organization}</p>
                  <div className="flex flex-wrap gap-2 mb-4 text-[10px] text-slate-500">
                    {f.country && <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{f.country}</span>}
                    {f.duration && <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{f.duration}</span>}
                    {f.amount && <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold"><Award className="h-3 w-3" />{f.amount}</span>}
                  </div>
                  <div className="flex gap-2">
                    <Link href={`/fellowships/${f.slug}`} className="flex-1 text-center bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold py-2.5 rounded-xl transition-colors">View Details</Link>
                    {f.official_link && <a href={f.official_link} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-purple-600 transition-colors"><ExternalLink className="h-3.5 w-3.5" /></a>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
