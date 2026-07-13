'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { FileText, GraduationCap, Briefcase, Users, Calendar, Mail, TrendingUp, ArrowRight } from 'lucide-react';
import { supabase } from '@/lib/supabase';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ posts: 0, scholarships: 0, internships: 0, team: 0, webinars: 0, subscribers: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      supabase.from('posts').select('*', { count: 'exact', head: true }),
      supabase.from('scholarships').select('*', { count: 'exact', head: true }),
      supabase.from('internships').select('*', { count: 'exact', head: true }),
      supabase.from('team_members').select('*', { count: 'exact', head: true }),
      supabase.from('webinars').select('*', { count: 'exact', head: true }).eq('status', 'upcoming'),
      supabase.from('newsletter_subscribers').select('*', { count: 'exact', head: true }),
    ]).then(([p, s, i, t, w, n]) => {
      setStats({
        posts: p.count || 0,
        scholarships: s.count || 0,
        internships: i.count || 0,
        team: t.count || 0,
        webinars: w.count || 0,
        subscribers: n.count || 0,
      });
      setLoading(false);
    });
  }, []);

  const cards = [
    { label: 'Blog Posts', value: stats.posts, icon: FileText, href: '/admin/posts', color: 'text-blue-400', bg: 'bg-blue-900/30' },
    { label: 'Scholarships', value: stats.scholarships, icon: GraduationCap, href: '/admin/scholarships', color: 'text-emerald-400', bg: 'bg-emerald-900/30' },
    { label: 'Internships', value: stats.internships, icon: Briefcase, href: '/admin/internships', color: 'text-cyan-400', bg: 'bg-cyan-900/30' },
    { label: 'Team Members', value: stats.team, icon: Users, href: '/admin/team', color: 'text-purple-400', bg: 'bg-purple-900/30' },
    { label: 'Webinars', value: stats.webinars, icon: Calendar, href: '/admin/webinars', color: 'text-orange-400', bg: 'bg-orange-900/30' },
    { label: 'Subscribers', value: stats.subscribers, icon: Mail, href: '/admin/newsletter', color: 'text-pink-400', bg: 'bg-pink-900/30' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white font-display">Dashboard</h1>
        <p className="text-slate-400 text-sm mt-1">Manage all your website content from here</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
        {cards.map((card) => (
          <Link key={card.label} href={card.href} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 hover:border-slate-700 transition-colors group">
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-xl ${card.bg} flex items-center justify-center`}>
                <card.icon className={`h-5 w-5 ${card.color}`} />
              </div>
              <ArrowRight className="h-4 w-4 text-slate-600 group-hover:text-slate-400 transition-colors" />
            </div>
            <p className="text-2xl font-bold text-white font-display">{loading ? '...' : card.value}</p>
            <p className="text-xs text-slate-400 mt-0.5">{card.label}</p>
          </Link>
        ))}
      </div>

      {/* Quick actions */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <h2 className="text-sm font-bold text-white mb-4 flex items-center gap-2"><TrendingUp className="h-4 w-4 text-blue-400" /> Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: 'New Post', href: '/admin/posts', icon: FileText, color: 'bg-blue-600' },
            { label: 'Add Scholarship', href: '/admin/scholarships', icon: GraduationCap, color: 'bg-emerald-600' },
            { label: 'Add Webinar', href: '/admin/webinars', icon: Calendar, color: 'bg-orange-600' },
            { label: 'Site Settings', href: '/admin/settings', icon: Users, color: 'bg-slate-700' },
          ].map((action) => (
            <Link key={action.label} href={action.href} className={`flex items-center gap-2 ${action.color} hover:opacity-90 text-white text-xs font-semibold px-4 py-3 rounded-xl transition-opacity`}>
              <action.icon className="h-3.5 w-3.5" /> {action.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
