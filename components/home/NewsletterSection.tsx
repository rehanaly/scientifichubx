'use client';

import { useState } from 'react';
import { Mail, CheckCircle, Loader2, Send } from 'lucide-react';
import { supabase } from '@/lib/supabase';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setLoading(true);
    setError('');

    const { error: dbError } = await supabase
      .from('newsletter_subscribers')
      .insert({ email: email.trim(), name: name.trim() || null });

    setLoading(false);
    if (dbError) {
      if (dbError.code === '23505') {
        setError('You are already subscribed!');
      } else {
        setError('Something went wrong. Please try again.');
      }
    } else {
      setSuccess(true);
    }
  };

  return (
    <section id="newsletter" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 animated-bg" />
      <div className="absolute inset-0 hero-grid opacity-50" />
      <div className="absolute top-0 left-1/3 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/3 w-80 h-80 bg-emerald-500/15 rounded-full blur-3xl" />

      <div className="relative z-10 container-custom">
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-blue-500/20 border border-blue-500/30 mb-6 mx-auto">
            <Mail className="h-7 w-7 text-blue-300" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-display">
            Never Miss an Opportunity
          </h2>
          <p className="text-slate-300 text-base mb-8 leading-relaxed">
            Join 50,000+ scientists and students who get weekly updates on scholarships, research breakthroughs, and academic opportunities.
          </p>

          {success ? (
            <div className="flex items-center justify-center gap-3 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 px-6 py-4 rounded-2xl">
              <CheckCircle className="h-6 w-6 shrink-0" />
              <div className="text-left">
                <p className="font-semibold">You're subscribed!</p>
                <p className="text-sm text-emerald-400">Check your inbox for a welcome email.</p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  placeholder="Your name (optional)"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="flex-1 bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-slate-400 rounded-xl px-4 py-3.5 text-sm outline-none focus:border-blue-400 focus:bg-white/15 transition-colors"
                />
                <input
                  type="email"
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-slate-400 rounded-xl px-4 py-3.5 text-sm outline-none focus:border-blue-400 focus:bg-white/15 transition-colors"
                />
              </div>
              {error && (
                <p className="text-red-400 text-sm text-center">{error}</p>
              )}
              <button
                type="submit"
                disabled={loading}
                className="w-full sm:w-auto mx-auto flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold px-8 py-3.5 rounded-xl transition-all duration-200 shadow-lg shadow-blue-500/30 hover:-translate-y-0.5 text-sm"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
                {loading ? 'Subscribing...' : 'Subscribe for Free'}
              </button>
            </form>
          )}

          <p className="text-slate-500 text-xs mt-4">
            No spam, ever. Unsubscribe at any time. We respect your privacy.
          </p>

          {/* Features */}
          <div className="grid grid-cols-3 gap-4 mt-10">
            {[
              { label: 'Weekly Digests', desc: 'Curated science news' },
              { label: 'Scholarship Alerts', desc: 'New opportunities first' },
              { label: 'Research Updates', desc: 'Breakthroughs & findings' },
            ].map((item) => (
              <div key={item.label} className="bg-white/5 border border-white/10 rounded-xl p-4">
                <p className="text-white font-semibold text-sm">{item.label}</p>
                <p className="text-slate-400 text-xs mt-1">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
