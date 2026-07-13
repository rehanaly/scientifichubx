'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, FlaskConical, Star, Calendar, Clock, User, Loader2, Filter } from 'lucide-react';
import { supabase, CourseWorkshop, getSiteConfig } from '@/lib/supabase';

const levelColors: Record<string, string> = {
  beginner: 'bg-green-50 dark:bg-green-950/50 text-green-600',
  intermediate: 'bg-amber-50 dark:bg-amber-950/50 text-amber-600',
  advanced: 'bg-red-50 dark:bg-red-950/50 text-red-600',
};
const statusColors: Record<string, string> = {
  upcoming: 'bg-blue-50 dark:bg-blue-950/50 text-blue-600',
  ongoing: 'bg-green-50 dark:bg-green-950/50 text-green-600',
  completed: 'bg-slate-100 dark:bg-slate-800 text-slate-500',
  cancelled: 'bg-red-50 dark:bg-red-950/50 text-red-600',
};

export default function CoursesPage() {
  const [courses, setCourses] = useState<CourseWorkshop[]>([]);
  const [config, setConfig] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState<string>('all');
  const [filterLevel, setFilterLevel] = useState<string>('all');

  useEffect(() => {
    Promise.all([
      getSiteConfig(),
      supabase.from('courses_workshops').select('*').neq('status', 'cancelled').order('created_at', { ascending: false }),
    ]).then(([c, cw]) => {
      setConfig(c);
      setCourses((cw.data as CourseWorkshop[]) || []);
      setLoading(false);
    });
  }, []);

  const filtered = courses.filter(c => {
    if (filterType !== 'all' && c.type !== filterType) return false;
    if (filterLevel !== 'all' && c.level !== filterLevel) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      {/* Hero */}
      <section className="relative bg-slate-950 pt-28 pb-16 px-4 overflow-hidden">
        <div className="absolute inset-0 hero-grid opacity-40" />
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold px-4 py-2 rounded-full mb-5">
            <FlaskConical className="h-3.5 w-3.5" /> Learn & Grow
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 font-display leading-tight">
            {config.courses_section_title || 'Courses & Workshops'}
          </h1>
          <p className="text-slate-300 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
            {config.courses_section_subtitle || 'Advance your research career with expert-led courses and hands-on workshops'}
          </p>
        </div>
      </section>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 py-6 flex flex-wrap gap-3 items-center">
        <div className="flex items-center gap-1.5 text-sm text-slate-500"><Filter className="h-4 w-4" /> Filter:</div>
        <div className="flex gap-1 p-1 bg-slate-100 dark:bg-slate-900 rounded-xl">
          {['all', 'course', 'workshop'].map(t => (
            <button key={t} onClick={() => setFilterType(t)} className={`px-4 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors ${filterType === t ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'}`}>{t}</button>
          ))}
        </div>
        <div className="flex gap-1 p-1 bg-slate-100 dark:bg-slate-900 rounded-xl">
          {['all', 'beginner', 'intermediate', 'advanced'].map(l => (
            <button key={l} onClick={() => setFilterLevel(l)} className={`px-4 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors ${filterLevel === l ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'}`}>{l}</button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <section className="max-w-7xl mx-auto px-4 pb-16">
        {loading ? (
          <div className="flex justify-center py-20"><Loader2 className="h-8 w-8 animate-spin text-indigo-500" /></div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20"><FlaskConical className="h-12 w-12 text-slate-300 dark:text-slate-700 mx-auto mb-4" /><p className="text-slate-400">No courses or workshops found.</p></div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(c => (
              <article key={c.id} className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden card-hover">
                <div className="relative h-44 overflow-hidden">
                  {c.image_url ? (
                    <Image src={c.image_url} alt={c.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-indigo-100 to-cyan-100 dark:from-indigo-950 dark:to-cyan-950 flex items-center justify-center"><FlaskConical className="h-10 w-10 text-indigo-300" /></div>
                  )}
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-600 text-white">{c.type.toUpperCase()}</span>
                    {c.featured && <span className="flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500 text-white"><Star className="h-2.5 w-2.5 fill-white" /> Featured</span>}
                  </div>
                  <div className="absolute top-3 right-3"><span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${statusColors[c.status]}`}>{c.status.toUpperCase()}</span></div>
                </div>
                <div className="p-5">
                  {c.category && <span className="text-[10px] font-semibold text-indigo-600 uppercase tracking-wide">{c.category}</span>}
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-indigo-600 transition-colors line-clamp-2 font-display mt-1">{c.title}</h3>
                  {c.instructor && <p className="text-xs text-slate-500 mt-1 flex items-center gap-1"><User className="h-3 w-3" /> {c.instructor}</p>}
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 line-clamp-2">{c.description}</p>
                  <div className="flex flex-wrap items-center gap-3 mt-3 text-xs text-slate-400">
                    {c.level && <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full capitalize ${levelColors[c.level]}`}>{c.level}</span>}
                    {c.duration && <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {c.duration}</span>}
                    {c.start_date && <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {new Date(c.start_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>}
                  </div>
                  <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                    <span className="text-sm font-bold text-slate-900 dark:text-white">{c.price || 'Free'}</span>
                    {c.registration_link ? (
                      <a href={c.registration_link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700">Register <ArrowRight className="h-3 w-3" /></a>
                    ) : (
                      <Link href={`/courses/${c.slug}`} className="flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700">Learn More <ArrowRight className="h-3 w-3" /></Link>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
