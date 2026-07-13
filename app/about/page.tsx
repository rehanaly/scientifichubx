'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Target, Eye, Heart, Crown, Twitter, Linkedin, Mail, Globe, Award } from 'lucide-react';
import { supabase, TeamMember } from '@/lib/supabase';

const values = [
  { icon: Target, title: 'Our Mission', desc: 'To democratize access to world-class science education and global scholarships for students from all backgrounds.' },
  { icon: Eye, title: 'Our Vision', desc: 'A world where every aspiring scientist has access to the knowledge and opportunities needed to contribute to science.' },
  { icon: Heart, title: 'Our Values', desc: 'Scientific rigor, accessibility, diversity, and a genuine commitment to nurturing the next generation of researchers.' },
];

export default function AboutPage() {
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [founder, setFounder] = useState<TeamMember | null>(null);

  useEffect(() => {
    supabase.from('team_members').select('*').order('display_order').order('name').then(({ data }) => {
      const members = (data as TeamMember[]) || [];
      setTeam(members);
      setFounder(members.find((m) => m.is_founder) || members[0] || null);
      setLoading(false);
    });
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <div className="relative bg-slate-950 pt-24 pb-20 px-4 overflow-hidden">
        <div className="absolute inset-0 hero-grid opacity-50" />
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-semibold px-4 py-2 rounded-full mb-6">
            <Award className="h-3.5 w-3.5" /> Trusted Science Platform
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-5 font-display">About <span className="text-gradient">ScientificHubX</span></h1>
          <p className="text-slate-300 text-lg leading-relaxed max-w-2xl mx-auto">We are a team of scientists, educators, and researchers passionate about making world-class science content and global academic opportunities accessible to everyone.</p>
        </div>
      </div>

      <div className="bg-slate-50 dark:bg-slate-900 py-12 px-4 border-y border-slate-100 dark:border-slate-800">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[{ v: '500+', l: 'Articles Published' }, { v: '300+', l: 'Scholarships Listed' }, { v: '50K+', l: 'Monthly Readers' }, { v: '80+', l: 'Countries Covered' }].map((s) => (
            <div key={s.l}><div className="text-3xl font-bold text-blue-600 dark:text-blue-400 font-display">{s.v}</div><div className="text-sm text-slate-500 dark:text-slate-400 mt-1">{s.l}</div></div>
          ))}
        </div>
      </div>

      <section id="mission" className="section-padding px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12"><h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white font-display">What Drives Us</h2></div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((v) => (
              <div key={v.title} className="bg-slate-50 dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950/50 flex items-center justify-center mb-4"><v.icon className="h-6 w-6 text-blue-600 dark:text-blue-400" /></div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-2 font-display">{v.title}</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {founder && (
        <section className="section-padding px-4 bg-slate-50 dark:bg-slate-900">
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="relative">
              <div className="relative w-full max-w-sm mx-auto aspect-square rounded-3xl overflow-hidden bg-slate-200 dark:bg-slate-800">
                {founder.photo_url ? <Image src={founder.photo_url} alt={founder.name} fill className="object-cover" /> : <div className="w-full h-full flex items-center justify-center text-6xl font-bold text-slate-400">{founder.name.charAt(0)}</div>}
              </div>
              <div className="absolute -top-3 -right-3 bg-yellow-500 text-white p-3 rounded-2xl shadow-xl"><Crown className="h-5 w-5" /></div>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-4"><div className="w-8 h-0.5 bg-blue-600 rounded" /><span className="text-blue-600 text-sm font-semibold uppercase tracking-wide">Founder Profile</span></div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-2 font-display">{founder.name}</h2>
              <p className="text-blue-600 dark:text-blue-400 font-semibold text-sm mb-4">{founder.role}</p>
              {founder.bio && <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6">{founder.bio}</p>}
              <div className="flex gap-2">
                {founder.twitter && <a href={founder.twitter} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-colors"><Twitter className="h-4 w-4" /></a>}
                {founder.linkedin && <a href={founder.linkedin} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-colors"><Linkedin className="h-4 w-4" /></a>}
                {founder.email && <a href={`mailto:${founder.email}`} className="w-9 h-9 rounded-lg bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-colors"><Mail className="h-4 w-4" /></a>}
              </div>
            </div>
          </div>
        </section>
      )}

      {team.length > 0 && (
        <section id="team" className="section-padding px-4 bg-slate-50 dark:bg-slate-900">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <div className="flex items-center justify-center gap-2 mb-3"><div className="w-8 h-0.5 bg-blue-600 rounded" /><span className="text-blue-600 text-sm font-semibold uppercase tracking-wide">The Team</span><div className="w-8 h-0.5 bg-blue-600 rounded" /></div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white font-display">Meet Our Editorial Team</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {team.map((member) => (
                <div key={member.id} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 text-center card-hover">
                  <div className="relative w-20 h-20 rounded-2xl overflow-hidden mx-auto mb-4 bg-slate-200 dark:bg-slate-800">
                    {member.photo_url ? <Image src={member.photo_url} alt={member.name} fill className="object-cover" /> : <div className="w-full h-full flex items-center justify-center text-2xl font-bold text-slate-400">{member.name.charAt(0)}</div>}
                    {member.is_founder && <div className="absolute -top-1 -right-1 bg-yellow-500 text-white p-1 rounded-lg"><Crown className="h-3 w-3" /></div>}
                  </div>
                  <h3 className="font-bold text-slate-900 dark:text-white font-display">{member.name}</h3>
                  <p className="text-blue-600 dark:text-blue-400 text-xs font-semibold mt-1 mb-2">{member.role}</p>
                  {member.bio && <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed mb-4">{member.bio}</p>}
                  <div className="flex justify-center gap-2">
                    {member.twitter && <a href={member.twitter} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-colors"><Twitter className="h-3.5 w-3.5" /></a>}
                    {member.linkedin && <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-colors"><Linkedin className="h-3.5 w-3.5" /></a>}
                    {member.website && <a href={member.website} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-colors"><Globe className="h-3.5 w-3.5" /></a>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section-padding px-4 bg-slate-950 text-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-10 font-display">Why Choose ScientificHubX?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[{t:'Expert-Written Content',d:'All articles are written by PhD holders and domain experts.'},{t:'Curated Opportunities',d:'Every scholarship and internship is manually verified.'},{t:'Always Up-to-Date',d:'New content and opportunities added daily.'},{t:'Free & Open Access',d:'All content is freely accessible. No paywalls.'},{t:'Global Coverage',d:'Opportunities from 80+ countries worldwide.'},{t:'Science-First Approach',d:'Rigorous editorial standards for quality content.'}].map((item) => (
              <div key={item.t} className="bg-slate-900/50 border border-slate-800 rounded-2xl p-5 text-left"><h4 className="font-semibold text-white mb-2">{item.t}</h4><p className="text-slate-400 text-sm leading-relaxed">{item.d}</p></div>
            ))}
          </div>
          <div className="mt-10"><Link href="/contact" className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3.5 rounded-xl transition-all text-sm"><Mail className="h-4 w-4" /> Get in Touch</Link></div>
        </div>
      </section>
    </div>
  );
}
