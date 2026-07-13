'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MessageCircle, Linkedin, Youtube, Instagram, Facebook, Github, Mail, MapPin, Phone, ArrowRight, Microscope, GraduationCap } from 'lucide-react';
import { getSiteConfig } from '@/lib/supabase';

const footerLinks = {
  explore: [
    { label: 'Blog', href: '/blogs' },
    { label: 'Scholarships', href: '/scholarships' },
    { label: 'Internships', href: '/internships' },
    { label: 'Courses & Workshops', href: '/courses' },
    { label: 'About Us', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],
  topics: [
    { label: 'Bioinformatics', href: '/blogs' },
    { label: 'AI in Healthcare', href: '/blogs' },
    { label: 'Genomics', href: '/blogs' },
    { label: 'Drug Discovery', href: '/blogs' },
    { label: 'Research Methods', href: '/blogs' },
  ],
};

export default function Footer() {
  const [config, setConfig] = useState<Record<string, string>>({});

  useEffect(() => { getSiteConfig().then(setConfig); }, []);

  const socials = [
    { icon: MessageCircle, href: config.community_whatsapp_url || config.whatsapp_number ? (config.community_whatsapp_url || `https://wa.me/${(config.whatsapp_number || '').replace(/[^0-9]/g, '')}`) : '', label: 'WhatsApp' },
    { icon: Linkedin, href: config.linkedin_url, label: 'LinkedIn' },
    { icon: Youtube, href: config.youtube_url, label: 'YouTube' },
    { icon: Instagram, href: config.instagram_url, label: 'Instagram' },
    { icon: Facebook, href: config.facebook_url, label: 'Facebook' },
    { icon: Github, href: config.github_url, label: 'GitHub' },
  ].filter((s) => s.href);

  return (
    <footer className="bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-5">
              <div className="relative w-9 h-9">
                <Image src={config.site_logo || '/images/Scientifichubx_logo.png'} alt="Logo" fill className="object-contain rounded-lg" />
              </div>
              <span className="font-bold text-xl font-display">
                {config.site_name ? config.site_name.replace('HubX', '') : 'Scientific'}<span className="text-blue-400">Hub</span>X
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-sm">
              {config.footer_about || 'Empowering future scientists through research, global scholarships, and cutting-edge science content.'}
            </p>
            <div className="flex gap-3 mb-6">
              {socials.map(({ icon: Icon, href, label }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-blue-600 flex items-center justify-center text-slate-400 hover:text-white transition-all" aria-label={label}>
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
            <div className="space-y-2.5">
              {config.contact_email && (
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <Mail className="h-3.5 w-3.5 text-blue-400" />
                  <a href={`mailto:${config.contact_email}`} className="hover:text-white transition-colors">{config.contact_email}</a>
                </div>
              )}
              {config.contact_phone && (
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <Phone className="h-3.5 w-3.5 text-emerald-400" />
                  <span>{config.contact_phone}</span>
                </div>
              )}
              {config.contact_address && (
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <MapPin className="h-3.5 w-3.5 text-orange-400" />
                  <span>{config.contact_address}</span>
                </div>
              )}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-sm text-white mb-4 flex items-center gap-2">
              <Microscope className="h-4 w-4 text-blue-400" /> Explore
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.explore.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-slate-400 hover:text-white text-sm transition-colors flex items-center gap-1.5 group">
                    <ArrowRight className="h-3 w-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-blue-400" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm text-white mb-4">Topics</h4>
            <ul className="space-y-2.5">
              {footerLinks.topics.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-slate-400 hover:text-white text-sm transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm text-white mb-4">Company</h4>
            <ul className="space-y-2.5">
              <li><Link href="/about" className="text-slate-400 hover:text-white text-sm transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="text-slate-400 hover:text-white text-sm transition-colors">Contact</Link></li>
              <li><Link href="/admin" className="text-slate-400 hover:text-white text-sm transition-colors font-semibold">Admin Panel</Link></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-slate-500 text-xs">&copy; {new Date().getFullYear()} {config.site_name || 'ScientificHubX'}. All rights reserved.</p>
          <div className="flex items-center gap-4 text-xs text-slate-500">
            <Link href="/admin" className="hover:text-white transition-colors font-semibold">Admin Panel</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
