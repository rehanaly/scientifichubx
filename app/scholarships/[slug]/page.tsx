'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Calendar, Globe, GraduationCap, ExternalLink } from 'lucide-react';
import { supabase, Scholarship } from '@/lib/supabase';

export default function ScholarshipDetailPage() {
  const { slug } = useParams();
  const [item, setItem] = useState<Scholarship | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    supabase.from('scholarships').select('*').eq('slug', slug).maybeSingle().then(({ data }) => {
      setItem(data as Scholarship);
      setLoading(false);
    });
  }, [slug]);

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="animate-pulse h-8 w-8 bg-blue-600 rounded-full" /></div>;
  if (!item) return <div className="min-h-screen flex flex-col items-center justify-center"><p className="text-slate-400 mb-4">Scholarship not found.</p><Link href="/scholarships" className="text-blue-600 font-semibold">Back to Scholarships</Link></div>;

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <div className="relative h-64 md:h-80 bg-slate-950 overflow-hidden">
        <Image src={item.featured_image || 'https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg'} alt={item.title} fill className="object-cover opacity-60" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
          <div className="max-w-3xl mx-auto">
            <Link href="/scholarships" className="inline-flex items-center gap-1 text-emerald-400 text-sm mb-3 hover:text-emerald-300"><ArrowLeft className="h-4 w-4" /> Back to Scholarships</Link>
            <h1 className="text-2xl md:text-3xl font-bold text-white font-display">{item.title}</h1>
          </div>
        </div>
      </div>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-wrap gap-2 mb-6">
          {item.funding_type && <span className="bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 text-xs font-bold px-3 py-1 rounded-full">{item.funding_type}</span>}
          {item.degree_level && <span className="bg-blue-50 dark:bg-blue-950/50 text-blue-600 text-xs font-bold px-3 py-1 rounded-full">{item.degree_level}</span>}
        </div>
        <div className="grid grid-cols-2 gap-4 mb-8 p-5 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
          {item.host_country && <div><p className="text-xs text-slate-400">Country</p><p className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-1"><Globe className="h-3 w-3" />{item.host_country}</p></div>}
          {item.host_university && <div><p className="text-xs text-slate-400">University</p><p className="text-sm font-semibold text-slate-900 dark:text-white">{item.host_university}</p></div>}
          {item.deadline && <div><p className="text-xs text-slate-400">Deadline</p><p className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-1"><Calendar className="h-3 w-3" />{new Date(item.deadline).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p></div>}
          {item.amount && <div><p className="text-xs text-slate-400">Amount</p><p className="text-sm font-semibold text-slate-900 dark:text-white">{item.amount}</p></div>}
        </div>
        {item.description && <div className="mb-6"><h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2 font-display">Overview</h2><p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">{item.description}</p></div>}
        {item.benefits && <div className="mb-6"><h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2 font-display">Benefits</h2><p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">{item.benefits}</p></div>}
        {item.requirements && <div className="mb-6"><h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2 font-display">Requirements</h2><p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">{item.requirements}</p></div>}
        {item.how_to_apply && <div className="mb-6"><h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2 font-display">How to Apply</h2><p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">{item.how_to_apply}</p></div>}
        {item.official_link && <a href={item.official_link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-6 py-3 rounded-xl transition-all text-sm"><ExternalLink className="h-4 w-4" /> Apply Now</a>}
      </div>
    </div>
  );
}
