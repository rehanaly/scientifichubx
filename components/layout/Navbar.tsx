'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { Menu, X, Microscope, GraduationCap, Briefcase, BookOpen, Home, Search, ChevronDown, FlaskConical } from 'lucide-react';
import { supabase, getSiteConfig } from '@/lib/supabase';

const navLinks = [
  { label: 'Home', href: '/', icon: Home },
  { label: 'Blog', href: '/blogs', icon: BookOpen },
  { label: 'Scholarships', href: '/scholarships', icon: GraduationCap },
  { label: 'Internships', href: '/internships', icon: Briefcase },
  { label: 'Courses', href: '/courses', icon: FlaskConical },
  { label: 'About', href: '/about', icon: Microscope },
  { label: 'Contact', href: '/contact', icon: Search },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [siteName, setSiteName] = useState('ScientificHubX');
  const [siteLogo, setSiteLogo] = useState('');

  useEffect(() => {
    getSiteConfig().then((c) => {
      if (c.site_name) setSiteName(c.site_name);
      if (c.site_logo) setSiteLogo(c.site_logo);
    });
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 dark:bg-slate-950/90 backdrop-blur-md shadow-sm border-b border-slate-200 dark:border-slate-800' : 'bg-white dark:bg-slate-950 border-b border-slate-100 dark:border-slate-900'}`}>
      <nav className="container-custom">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <div className="relative w-9 h-9">
              <Image src={siteLogo || '/images/Scientifichubx_logo.png'} alt="Logo" fill className="object-contain rounded-lg" />
            </div>
            <span className="font-bold text-lg font-display text-slate-900 dark:text-white">
              {siteName.replace('HubX', '')}<span className="text-blue-600">Hub</span>X
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="px-3.5 py-2 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-2">
            <Link href="/scholarships" className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-all shadow-lg shadow-blue-500/20 hover:-translate-y-0.5">
              <GraduationCap className="h-4 w-4" />
              Scholarships
            </Link>
            <Link href="/admin" className="flex items-center gap-1.5 text-sm font-medium px-3 py-2 rounded-lg text-slate-600 dark:text-slate-300 hover:text-blue-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              Admin
            </Link>
          </div>

          <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden py-4 border-t border-slate-200 dark:border-slate-800 space-y-1">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)} className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">
                <link.icon className="h-4 w-4" /> {link.label}
              </Link>
            ))}
            <div className="pt-2 pb-1 space-y-2">
              <Link href="/scholarships" onClick={() => setMobileOpen(false)} className="flex items-center justify-center gap-2 w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-3 rounded-xl">
                <GraduationCap className="h-4 w-4" /> Browse Scholarships
              </Link>
              <Link href="/admin" onClick={() => setMobileOpen(false)} className="flex items-center justify-center gap-2 w-full bg-slate-800 hover:bg-slate-700 text-white text-sm font-semibold px-4 py-3 rounded-xl">
                Admin Panel
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
