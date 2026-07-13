'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Calendar, Globe, Briefcase, ExternalLink } from 'lucide-react';
import { supabase, Internship } from '@/lib/supabase';

export default function InternshipDetailPage() {
  const { slug } = useParams();
  const [item, setItem] = useState<Internship | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    supabase.from('internships').select('*').eq('slug', slug).maybeSingle().then(({ data }) => {
      setItem(data as Internship);
      setLoading(false);
    });
  }, [slug]);

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="animate-pulse h-8 w-8 bg-blue-600 rounded-full" /></div>;
  if (!item) return <div className="min-h-screen flex flex-col items-center justify-center"><p className="text-slate-400 mb-4">Internship not found.</p><Link href="/internships" className="text-blue-600 font-semibold">Back to Internships</Link></div>;

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <div className="relative h-64 md:h-80 bg-slate-950 overflow-hidden">
        <Image src={item.featured_image || 'https://images.pexels.com/photos/3825578/pexels-photo-3825578.jpeg'} alt={item.title} fill className="object-cover opacity-60" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
          <div className="max-w-3xl mx-auto">
            <Link href="/internships" className="inline-flex items-center gap-1 text-blue-400 text-sm mb-3 hover:text-blue-300"><ArrowLeft className="h-4 w-4" /> Back to Internships</Link>
            <h1 className="text-2xl md:text-3xl font-bold text-white font-display">{item.title}</h1>
          </div>
        </div>
      </div>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-2 gap-4 mb-8 p-5 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
          {item.organization && <div><p className="text-xs text-slate-400">Organization</p><p className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-1"><Briefcase className="h-3 w-3" />{item.organization}</p></div>}
          {item.country && <div><p className="text-xs text-slate-400">Location</p><p className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-1"><Globe className="h-3 w-3" />{item.country}{item.city ? `, ${item.city}` : ''}</p></div>}
          {item.duration && <div><p className="text-xs text-slate-400">Duration</p><p className="text-sm font-semibold text-slate-900 dark:text-white">{item.duration}</p></div>}
          {item.deadline && <div><p className="text-xs text-slate-400">Deadline</p><p className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-1"><Calendar className="h-3 w-3" />{new Date(item.deadline).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p></div>}
        </div>
        {item.description && <div className="mb-6"><h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2 font-display">Overview</h2><p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">{item.description}</p></div>}
        {item.requirements && <div className="mb-6"><h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2 font-display">Requirements</h2><p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">{item.requirements}</p></div>}
        {item.how_to_apply && <div className="mb-6"><h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2 font-display">How to Apply</h2><p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">{item.how_to_apply}</p></div>}
        {item.official_link && <a href={item.official_link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition-all text-sm"><ExternalLink className="h-4 w-4" /> Apply Now</a>}
      </div>
    </div>
  );
}
