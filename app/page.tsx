'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, GraduationCap, Briefcase, BookOpen, TrendingUp, FlaskConical, Users, FileText, Globe, Award, Activity, ChevronRight } from 'lucide-react';
import { supabase, getSiteConfig, Post, Scholarship, Webinar, CourseWorkshop } from '@/lib/supabase';

export default function HomePage() {
  const [config, setConfig] = useState<Record<string, string>>({});
  const [posts, setPosts] = useState<Post[]>([]);
  const [scholarships, setScholarships] = useState<Scholarship[]>([]);
  const [webinars, setWebinars] = useState<Webinar[]>([]);
  const [courses, setCourses] = useState<CourseWorkshop[]>([]);
  const [stats, setStats] = useState({ posts: 0, scholarships: 0, courses: 0, webinars: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      getSiteConfig(),
      supabase.from('posts').select('*').eq('status', 'published').eq('featured', true).order('created_at', { ascending: false }).limit(3),
      supabase.from('scholarships').select('*').eq('status', 'active').eq('featured', true).order('created_at', { ascending: false }).limit(3),
      supabase.from('webinars').select('*').eq('status', 'upcoming').order('date', { ascending: true }).limit(3),
      supabase.from('courses_workshops').select('*').eq('featured', true).neq('status', 'cancelled').order('created_at', { ascending: false }).limit(3),
      supabase.from('posts').select('*', { count: 'exact', head: true }).eq('status', 'published'),
      supabase.from('scholarships').select('*', { count: 'exact', head: true }).eq('status', 'active'),
      supabase.from('courses_workshops').select('*', { count: 'exact', head: true }).neq('status', 'cancelled'),
      supabase.from('webinars').select('*', { count: 'exact', head: true }),
    ]).then(([c, p, s, w, cw, pc, sc, cc, wc]) => {
      setConfig(c);
      setPosts((p.data as Post[]) || []);
      setScholarships((s.data as Scholarship[]) || []);
      setWebinars((w.data as Webinar[]) || []);
      setCourses((cw.data as CourseWorkshop[]) || []);
      setStats({ posts: pc.count || 0, scholarships: sc.count || 0, courses: cc.count || 0, webinars: wc.count || 0 });
      setLoading(false);
    });
  }, []);

  const showCourses = config.courses_section_enabled !== 'false';

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-slate-950 pt-28 pb-20 px-4 overflow-hidden">
        <div className="absolute inset-0 hero-grid opacity-50" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-semibold px-4 py-2 rounded-full mb-6">
            <TrendingUp className="h-3.5 w-3.5" />
            Trusted by 50,000+ scientists worldwide
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-5 font-display leading-tight">
            {config.hero_headline || 'Empowering Future Scientists Through Research & Global Opportunities'}
          </h1>
          <p className="text-slate-300 text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-8">
            {config.hero_subtext || 'Your premier destination for science blogs, fully funded scholarships, research internships, and academic opportunities.'}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href="/blogs" className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition-all shadow-lg shadow-blue-500/25 hover:-translate-y-0.5">
              <BookOpen className="h-4 w-4" /> Explore Articles
            </Link>
            <Link href="/scholarships" className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-6 py-3 rounded-xl transition-all">
              <GraduationCap className="h-4 w-4" /> Browse Scholarships
            </Link>
          </div>
        </div>
      </section>

      {/* Live Stats */}
      <section className="bg-slate-50 dark:bg-slate-900 py-10 border-y border-slate-100 dark:border-slate-800">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center px-4">
          <StatCard icon={FileText} value={stats.posts} label="Articles Published" color="text-blue-600 dark:text-blue-400" />
          <StatCard icon={GraduationCap} value={stats.scholarships} label="Scholarships Listed" color="text-emerald-600 dark:text-emerald-400" />
          <StatCard icon={FlaskConical} value={stats.courses} label="Courses & Workshops" color="text-indigo-600 dark:text-indigo-400" />
          <StatCard icon={Globe} value={80} suffix="+" label="Countries Covered" color="text-cyan-600 dark:text-cyan-400" />
        </div>
      </section>

      {/* Featured Posts */}
      <section className="section-padding px-4">
        <div className="max-w-7xl mx-auto">
          <SectionHeader color="bg-blue-600" textColor="text-blue-600" label="Latest Research" title="Featured Articles" href="/blogs" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {loading ? (
              Array.from({ length: 3 }).map((_, i) => <div key={i} className="animate-pulse bg-slate-100 dark:bg-slate-800 rounded-2xl h-72" />)
            ) : posts.length > 0 ? posts.map((post) => (
              <article key={post.id} className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden card-hover">
                <div className="relative h-44 overflow-hidden">
                  <Image src={post.featured_image || 'https://images.pexels.com/photos/3825578/pexels-photo-3825578.jpeg'} alt={post.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors line-clamp-2 font-display">
                    <Link href={`/blogs/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 line-clamp-2">{post.excerpt}</p>
                  <Link href={`/blogs/${post.slug}`} className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 mt-3">Read More <ArrowRight className="h-3 w-3" /></Link>
                </div>
              </article>
            )) : <p className="col-span-3 text-center text-slate-400 py-10">No articles yet.</p>}
          </div>
        </div>
      </section>

      {/* Featured Scholarships */}
      <section className="section-padding px-4 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <SectionHeader color="bg-emerald-600" textColor="text-emerald-600" label="Funding Opportunities" title="Featured Scholarships" href="/scholarships" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {loading ? (
              Array.from({ length: 3 }).map((_, i) => <div key={i} className="animate-pulse bg-white dark:bg-slate-800 rounded-2xl h-64" />)
            ) : scholarships.length > 0 ? scholarships.map((sch) => (
              <article key={sch.id} className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden card-hover">
                <div className="relative h-36 overflow-hidden">
                  <Image src={sch.featured_image || 'https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg'} alt={sch.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 text-[10px] font-bold px-2 py-0.5 rounded-full">{sch.funding_type || 'Funded'}</span>
                    <span className="text-xs text-slate-400">{sch.host_country}</span>
                  </div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-emerald-600 transition-colors line-clamp-2 font-display">
                    <Link href={`/scholarships/${sch.slug}`}>{sch.title}</Link>
                  </h3>
                  {sch.deadline && <p className="text-xs text-slate-500 mt-2">Deadline: {new Date(sch.deadline).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</p>}
                </div>
              </article>
            )) : <p className="col-span-3 text-center text-slate-400 py-10">No scholarships yet.</p>}
          </div>
        </div>
      </section>

      {/* Courses & Workshops */}
      {showCourses && courses.length > 0 && (
        <section className="section-padding px-4">
          <div className="max-w-7xl mx-auto">
            <SectionHeader color="bg-indigo-600" textColor="text-indigo-600" label="Learn & Grow" title={config.courses_section_title || 'Courses & Workshops'} href="/courses" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {courses.map((c) => (
                <article key={c.id} className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden card-hover">
                  <div className="relative h-36 overflow-hidden">
                    {c.image_url ? (
                      <Image src={c.image_url} alt={c.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-indigo-100 to-cyan-100 dark:from-indigo-950 dark:to-cyan-950 flex items-center justify-center"><FlaskConical className="h-8 w-8 text-indigo-300" /></div>
                    )}
                    <span className="absolute top-2 left-2 text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-600 text-white">{c.type.toUpperCase()}</span>
                  </div>
                  <div className="p-5">
                    {c.category && <span className="text-[10px] font-semibold text-indigo-600 uppercase tracking-wide">{c.category}</span>}
                    <h3 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-indigo-600 transition-colors line-clamp-2 font-display mt-1">{c.title}</h3>
                    {c.instructor && <p className="text-xs text-slate-500 mt-1">{c.instructor}</p>}
                    <div className="flex items-center gap-3 mt-3 text-xs text-slate-400">
                      {c.level && <span className="capitalize">{c.level}</span>}
                      {c.duration && <span>{c.duration}</span>}
                      <span className="font-semibold text-slate-900 dark:text-white ml-auto">{c.price || 'Free'}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Webinars */}
      {webinars.length > 0 && (
        <section className="section-padding px-4">
          <div className="max-w-7xl mx-auto">
            <SectionHeader color="bg-orange-500" textColor="text-orange-500" label="Upcoming Events" title="Webinars & Live Sessions" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {webinars.map((w) => (
                <article key={w.id} className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden card-hover">
                  <div className="relative h-36 overflow-hidden">
                    <Image src={w.image_url || 'https://images.pexels.com/photos/4145190/pexels-photo-4145190.jpeg'} alt={w.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                    {w.is_featured && <span className="absolute top-2 left-2 bg-orange-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">FEATURED</span>}
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-orange-500 transition-colors line-clamp-2 font-display">{w.title}</h3>
                    {w.speaker && <p className="text-xs text-slate-500 mt-1">by {w.speaker}</p>}
                    <div className="flex items-center gap-3 text-xs text-slate-400 mt-3">
                      {w.date && <span>{new Date(w.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>}
                      {w.time && <span>{w.time}</span>}
                    </div>
                    {w.registration_link && (
                      <a href={w.registration_link} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-1.5 w-full bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold py-2.5 rounded-xl mt-3 transition-colors">
                        Register Now <ArrowRight className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Live Updates / Progress */}
      <section className="section-padding px-4 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <SectionHeader color="bg-teal-500" textColor="text-teal-600" label="Live Updates" title="Platform Progress & Impact" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <ProgressCard icon={FileText} label="Published Articles" value={stats.posts} target={500} color="from-blue-500 to-blue-600" />
            <ProgressCard icon={GraduationCap} label="Active Scholarships" value={stats.scholarships} target={300} color="from-emerald-500 to-emerald-600" />
            <ProgressCard icon={FlaskConical} label="Courses & Workshops" value={stats.courses} target={100} color="from-indigo-500 to-indigo-600" />
            <ProgressCard icon={Activity} label="Webinars Hosted" value={stats.webinars} target={50} color="from-orange-500 to-orange-600" />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding px-4 bg-slate-950">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-semibold px-4 py-2 rounded-full mb-6">
            <Users className="h-3.5 w-3.5" /> Join 50,000+ members
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 font-display">Join Our Science Community</h2>
          <p className="text-slate-400 mb-8 max-w-xl mx-auto">Stay updated with the latest research, scholarships, and opportunities delivered to your inbox.</p>
          <Link href="/contact" className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3.5 rounded-xl transition-all shadow-lg shadow-blue-500/25">
            Subscribe <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}

function StatCard({ icon: Icon, value, suffix, label, color }: { icon: typeof FileText; value: number; suffix?: string; label: string; color: string }) {
  return (
    <div className="group">
      <div className="flex items-center justify-center mb-2">
        <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 shadow-sm flex items-center justify-center group-hover:scale-110 transition-transform">
          <Icon className={`h-5 w-5 ${color}`} />
        </div>
      </div>
      <div className={`text-2xl md:text-3xl font-bold ${color} font-display`}>{value}{suffix || '+'}</div>
      <div className="text-xs md:text-sm text-slate-500 dark:text-slate-400 mt-1">{label}</div>
    </div>
  );
}

function SectionHeader({ color, textColor, label, title, href }: { color: string; textColor: string; label: string; title: string; href?: string }) {
  return (
    <div className="flex items-center justify-between mb-8">
      <div>
        <div className="flex items-center gap-2 mb-2">
          <div className={`w-8 h-0.5 ${color} rounded`} />
          <span className={`${textColor} text-sm font-semibold uppercase tracking-wide`}>{label}</span>
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white font-display">{title}</h2>
      </div>
      {href && (
        <Link href={href} className={`flex items-center gap-1 text-sm font-semibold ${textColor} hover:opacity-80`}>
          View All <ArrowRight className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}

function ProgressCard({ icon: Icon, label, value, target, color }: { icon: typeof FileText; label: string; value: number; target: number; color: string }) {
  const pct = Math.min(100, Math.round((value / target) * 100));
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 card-hover">
      <div className="flex items-center justify-between mb-4">
        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center shadow-lg`}>
          <Icon className="h-5 w-5 text-white" />
        </div>
        <span className="text-2xl font-bold text-slate-900 dark:text-white font-display">{value}</span>
      </div>
      <p className="text-xs font-medium text-slate-600 dark:text-slate-300 mb-3">{label}</p>
      <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
        <div className={`h-full bg-gradient-to-r ${color} rounded-full transition-all duration-1000`} style={{ width: `${pct}%` }} />
      </div>
      <p className="text-[10px] text-slate-400 mt-1.5">{pct}% of {target} goal</p>
    </div>
  );
}
