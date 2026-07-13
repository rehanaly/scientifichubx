'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, Calendar, Clock, User, FlaskConical, Star, Loader2, BookOpen, CheckCircle, Globe } from 'lucide-react';
import { supabase, CourseWorkshop } from '@/lib/supabase';

export default function CourseDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const [course, setCourse] = useState<CourseWorkshop | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    supabase.from('courses_workshops').select('*').eq('slug', slug).maybeSingle().then(({ data }) => {
      setCourse(data as CourseWorkshop | null);
      setLoading(false);
    });
  }, [slug]);

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-white dark:bg-slate-950"><Loader2 className="h-8 w-8 animate-spin text-indigo-500" /></div>;

  if (!course) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white dark:bg-slate-950 px-4">
      <FlaskConical className="h-12 w-12 text-slate-300 dark:text-slate-700 mb-4" />
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Course Not Found</h1>
      <Link href="/courses" className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700 text-sm font-semibold"><ArrowLeft className="h-4 w-4" /> Back to Courses</Link>
    </div>
  );

  const levelColors: Record<string, string> = {
    beginner: 'bg-green-50 dark:bg-green-950/50 text-green-600',
    intermediate: 'bg-amber-50 dark:bg-amber-950/50 text-amber-600',
    advanced: 'bg-red-50 dark:bg-red-950/50 text-red-600',
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      {/* Hero */}
      <div className="relative h-72 md:h-96 bg-slate-950 overflow-hidden">
        {course.image_url && <Image src={course.image_url} alt={course.title} fill className="object-cover opacity-40" priority />}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
          <div className="max-w-4xl mx-auto">
            <Link href="/courses" className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white text-sm font-medium mb-4 transition-colors"><ArrowLeft className="h-4 w-4" /> All Courses</Link>
            <div className="flex gap-2 mb-3">
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-indigo-600 text-white">{course.type.toUpperCase()}</span>
              {course.featured && <span className="flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full bg-amber-500 text-white"><Star className="h-3 w-3 fill-white" /> Featured</span>}
              {course.level && <span className={`text-xs font-bold px-2.5 py-1 rounded-full capitalize ${levelColors[course.level]}`}>{course.level}</span>}
            </div>
            <h1 className="text-2xl md:text-4xl font-bold text-white font-display leading-tight mb-3">{course.title}</h1>
            {course.instructor && <p className="text-slate-300 text-sm flex items-center gap-1.5"><User className="h-4 w-4" /> {course.instructor}</p>}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2">
            {course.video_url && (
              <div className="mb-8 rounded-2xl overflow-hidden bg-slate-900">
                <video src={course.video_url} controls className="w-full" />
              </div>
            )}
            {course.description && (
              <div className="mb-8">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white font-display mb-3">About This {course.type === 'course' ? 'Course' : 'Workshop'}</h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">{course.description}</p>
              </div>
            )}

            {/* Key info */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {course.duration && <InfoCard icon={Clock} label="Duration" value={course.duration} />}
              {course.start_date && <InfoCard icon={Calendar} label="Start Date" value={new Date(course.start_date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })} />}
              {course.category && <InfoCard icon={BookOpen} label="Category" value={course.category} />}
              {course.price && <InfoCard icon={CheckCircle} label="Price" value={course.price} />}
            </div>
          </div>

          {/* Sidebar */}
          <div>
            <div className="bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sticky top-6">
              <div className="text-2xl font-bold text-slate-900 dark:text-white font-display mb-1">{course.price || 'Free'}</div>
              <div className="space-y-3 mt-5 text-sm">
                {course.instructor && <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300"><User className="h-4 w-4 text-slate-400" /> {course.instructor}</div>}
                {course.duration && <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300"><Clock className="h-4 w-4 text-slate-400" /> {course.duration}</div>}
                {course.start_date && <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300"><Calendar className="h-4 w-4 text-slate-400" /> {new Date(course.start_date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</div>}
                {course.category && <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300"><BookOpen className="h-4 w-4 text-slate-400" /> {course.category}</div>}
              </div>
              {course.registration_link && (
                <a href={course.registration_link} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold py-3 rounded-xl mt-6 transition-colors shadow-lg shadow-indigo-500/25">
                  Register Now <ArrowRight className="h-4 w-4" />
                </a>
              )}
              <Link href="/courses" className="flex items-center justify-center gap-2 w-full bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-sm font-semibold py-3 rounded-xl mt-3 transition-colors border border-slate-200 dark:border-slate-700">
                <ArrowLeft className="h-4 w-4" /> Back to Courses
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoCard({ icon: Icon, label, value }: { icon: typeof Clock; label: string; value: string }) {
  return (
    <div className="bg-slate-50 dark:bg-slate-900 rounded-xl p-4 border border-slate-200 dark:border-slate-800">
      <div className="flex items-center gap-2 text-xs text-slate-400 mb-1"><Icon className="h-3.5 w-3.5" /> {label}</div>
      <div className="text-sm font-semibold text-slate-900 dark:text-white">{value}</div>
    </div>
  );
}
