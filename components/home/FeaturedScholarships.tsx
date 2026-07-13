'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, GraduationCap, Briefcase } from 'lucide-react';
import { supabase, Scholarship, Internship } from '@/lib/supabase';
import { ScholarshipCard, ScholarshipCardSkeleton } from '@/components/scholarship/ScholarshipCard';
import Image from 'next/image';

function InternshipCard({ internship }: { internship: Internship }) {
  return (
    <Link href={`/internships/${internship.slug}`} className="group flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 card-hover">
      <div className="relative w-14 h-14 rounded-xl overflow-hidden shrink-0 bg-slate-100 dark:bg-slate-700">
        <Image
          src={internship.featured_image || 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg'}
          alt={internship.title}
          fill
          className="object-cover"
        />
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-sm text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-1 font-display">
          {internship.title}
        </h4>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{internship.organization} • {internship.country}</p>
        <div className="flex items-center gap-2 mt-1.5">
          {internship.stipend && (
            <span className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-2 py-0.5 rounded-full">
              {internship.stipend}
            </span>
          )}
          {internship.duration && (
            <span className="text-[10px] text-slate-400">{internship.duration}</span>
          )}
        </div>
      </div>
      <ArrowRight className="h-4 w-4 text-slate-300 group-hover:text-blue-500 transition-colors shrink-0" />
    </Link>
  );
}

export default function FeaturedScholarships() {
  const [scholarships, setScholarships] = useState<Scholarship[]>([]);
  const [internships, setInternships] = useState<Internship[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const [scholarshipRes, internshipRes] = await Promise.all([
        supabase
          .from('scholarships')
          .select('*')
          .eq('status', 'active')
          .order('featured', { ascending: false })
          .order('created_at', { ascending: false })
          .limit(6),
        supabase
          .from('internships')
          .select('*')
          .eq('status', 'active')
          .order('featured', { ascending: false })
          .limit(4),
      ]);
      setScholarships((scholarshipRes.data as Scholarship[]) || []);
      setInternships((internshipRes.data as Internship[]) || []);
      setLoading(false);
    }
    load();
  }, []);

  return (
    <section className="section-padding bg-white dark:bg-slate-950">
      <div className="container-custom">
        {/* Scholarships */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-10">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-0.5 bg-emerald-500 rounded" />
                <span className="text-emerald-600 dark:text-emerald-400 text-sm font-semibold uppercase tracking-wide">ScholarshipsHubX</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white font-display">
                Featured Scholarships
              </h2>
              <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">
                Top fully-funded opportunities for ambitious students
              </p>
            </div>
            <Link
              href="/scholarships"
              className="hidden md:flex items-center gap-2 text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 font-semibold text-sm transition-colors"
            >
              View All
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {loading
              ? Array.from({ length: 6 }).map((_, i) => <ScholarshipCardSkeleton key={i} />)
              : scholarships.map((s) => <ScholarshipCard key={s.id} scholarship={s} />)
            }
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/scholarships"
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-8 py-3.5 rounded-xl transition-all duration-200 shadow-lg shadow-emerald-500/25 hover:-translate-y-0.5 text-sm"
            >
              <GraduationCap className="h-4 w-4" />
              Browse All Scholarships
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Internships */}
        <div>
          <div className="flex items-center justify-between mb-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-0.5 bg-orange-500 rounded" />
                <span className="text-orange-500 text-sm font-semibold uppercase tracking-wide">Latest</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white font-display">
                Research Internships
              </h2>
            </div>
            <Link
              href="/internships"
              className="hidden md:flex items-center gap-2 text-orange-500 hover:text-orange-600 font-semibold text-sm transition-colors"
            >
              View All
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {loading
              ? Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="animate-pulse flex gap-4 p-4 rounded-xl bg-slate-100 dark:bg-slate-800">
                    <div className="w-14 h-14 rounded-xl bg-slate-200 dark:bg-slate-700 shrink-0" />
                    <div className="flex-1 space-y-2">
                      <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-4/5" />
                      <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-2/3" />
                    </div>
                  </div>
                ))
              : internships.map((i) => <InternshipCard key={i.id} internship={i} />)
            }
          </div>
        </div>
      </div>
    </section>
  );
}
