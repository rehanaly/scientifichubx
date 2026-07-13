'use client';

import { useEffect, useState } from 'react';
import { X, Users, ArrowRight, MessageCircle, Linkedin, Youtube, Instagram, Facebook, Github } from 'lucide-react';
import { getSiteConfig } from '@/lib/supabase';

const POPUP_DISMISS_KEY = 'community_popup_dismissed';
const POPUP_DELAY_MS = 4000;

export default function CommunityPopup() {
  const [visible, setVisible] = useState(false);
  const [config, setConfig] = useState<Record<string, string>>({});

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const dismissed = sessionStorage.getItem(POPUP_DISMISS_KEY);
    if (dismissed) return;

    getSiteConfig().then((c) => {
      setConfig(c);
      if (c.community_popup_enabled === 'true' || c.community_popup_enabled === undefined) {
        setTimeout(() => setVisible(true), POPUP_DELAY_MS);
      }
    });
  }, []);

  const dismiss = () => {
    setVisible(false);
    sessionStorage.setItem(POPUP_DISMISS_KEY, '1');
  };

  if (!visible) return null;

  const links = [
    { url: config.community_whatsapp_url, icon: MessageCircle, label: 'WhatsApp', color: 'bg-green-500 hover:bg-green-600' },
    { url: config.community_linkedin_url, icon: Linkedin, label: 'LinkedIn', color: 'bg-blue-600 hover:bg-blue-700' },
    { url: config.community_youtube_url, icon: Youtube, label: 'YouTube', color: 'bg-red-600 hover:bg-red-700' },
    { url: config.community_instagram_url, icon: Instagram, label: 'Instagram', color: 'bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 hover:opacity-90' },
    { url: config.community_facebook_url, icon: Facebook, label: 'Facebook', color: 'bg-blue-700 hover:bg-blue-800' },
    { url: config.community_github_url, icon: Github, label: 'GitHub', color: 'bg-slate-800 hover:bg-slate-900' },
  ].filter((l) => l.url);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-[fadeIn_0.3s_ease]"
      onClick={dismiss}
      style={{ animation: 'fadeIn 0.3s ease' }}
    >
      <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm" />
      <div
        className="relative bg-white dark:bg-slate-900 rounded-3xl shadow-2xl max-w-md w-full overflow-hidden border border-slate-200 dark:border-slate-700"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={dismiss}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Header banner */}
        <div className="relative h-32 bg-gradient-to-br from-blue-600 via-cyan-500 to-teal-500 overflow-hidden">
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-16 h-16 rounded-2xl bg-white dark:bg-slate-900 shadow-lg flex items-center justify-center">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center">
              <Users className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="px-7 pb-7 pt-9 text-center">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white font-display mb-2">
            {config.community_popup_title || 'Join Our Scientific Community'}
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
            {config.community_popup_text || 'Connect with thousands of researchers, scientists, and students worldwide.'}
          </p>

          {/* Social links */}
          {links.length > 0 && (
            <div className="grid grid-cols-3 gap-3 mb-6">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={dismiss}
                  className="group flex flex-col items-center gap-2 p-3 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-transparent hover:shadow-lg transition-all"
                >
                  <div className={`w-10 h-10 rounded-xl ${link.color} flex items-center justify-center transition-all group-hover:scale-110`}>
                    <link.icon className="h-5 w-5 text-white" />
                  </div>
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-300">{link.label}</span>
                </a>
              ))}
            </div>
          )}

          {/* WhatsApp CTA */}
          {config.community_whatsapp_url && (
            <a
              href={config.community_whatsapp_url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={dismiss}
              className="flex items-center justify-center gap-2 w-full bg-green-500 hover:bg-green-600 text-white text-sm font-semibold py-3 rounded-xl transition-all shadow-lg shadow-green-500/25 hover:-translate-y-0.5"
            >
              <MessageCircle className="h-4 w-4" />
              Join WhatsApp Community
              <ArrowRight className="h-4 w-4" />
            </a>
          )}

          <button
            onClick={dismiss}
            className="mt-4 text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
          >
            Maybe later
          </button>
        </div>
      </div>
    </div>
  );
}
