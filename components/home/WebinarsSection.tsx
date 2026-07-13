'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, Clock, Video, ArrowRight, User } from 'lucide-react';
import { supabase, Webinar } from '@/lib/supabase';

export default function WebinarsSection() {
  const [webinars, setWebinars] = useState<Webinar[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from('webinars')
      .select('*')
      .eq('status', 'upcoming')
      .order('date', { ascending: true })
      .limit(3)
      .then(({ data }) => {
        setWebinars((data as Webinar[]) || []);
        setLoading(false);
      });
  }, []);

  if (!loading && webinars.length === 0) return null;

  return (
    <section className="section-padding bg-slate-50 dark:bg-slate-900">
      <div className="container-custom">
        <div className="flex items-center justify-between mb-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-0.5 bg-orange-500 rounded" />
              <span className="text-orange-500 text-sm font-semibold uppercase tracking-wide">Upcoming Events</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white font-display">
              Webinars & Live Sessions
            </h2>
            <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">
              Join expert-led webinars on science, scholarships, and research careers
            </p>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="animate-pulse bg-white dark:bg-slate-800 rounded-2xl h-72 border border-slate-200 dark:border-slate-700" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {webinars.map((w) => (
              <article key={w.id} className="group bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden card-hover">
                <div className="relative h-40 overflow-hidden">
                  <Image
                    src={w.image_url || 'https://images.pexels.com/photos/4145190/pexels-photo-4145190.jpeg'}
                    alt={w.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  {w.is_featured && (
                    <span className="absolute top-3 left-3 bg-orange-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
                      FEATURED
                    </span>
                  )}
                  <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-white text-xs">
                    <Video className="h-3.5 w-3.5" />
                    {w.platform || 'Online'}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-orange-500 transition-colors line-clamp-2 mb-2 font-display">
                    {w.title}
                  </h3>
                  {w.speaker && (
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-3">
                      <User className="h-3 w-3" />
                      <span>{w.speaker}</span>
                      {w.speaker_title && <span className="text-slate-400">— {w.speaker_title}</span>}
                    </div>
                  )}
                  <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 mb-4">
                    {w.date && (
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {new Date(w.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </span>
                    )}
                    {w.time && (
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {w.time}
                      </span>
                    )}
                  </div>
                  {w.registration_link && (
                    <a
                      href={w.registration_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1.5 w-full bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold py-2.5 rounded-xl transition-colors"
                    >
                      Register Now
                      <ArrowRight className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
