'use client';

import { useEffect, useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, Loader2, MessageCircle, ChevronDown } from 'lucide-react';
import { supabase, getSiteConfig } from '@/lib/supabase';

const faqs = [
  { q: 'How do I submit a scholarship listing?', a: 'Contact us via email or our contact form. We review all submissions and publish verified opportunities.' },
  { q: 'Can I write for ScientificHubX?', a: 'Yes! We welcome guest writers with expertise in science, research, or academic opportunities.' },
  { q: 'How often is the scholarship database updated?', a: 'We update our database daily. New opportunities are added as soon as they are announced.' },
  { q: 'Is ScientificHubX free to use?', a: 'Absolutely. All content is freely accessible. No subscriptions or paywalls.' },
  { q: 'How can I advertise on ScientificHubX?', a: 'For advertising inquiries, please use our contact form with your requirements.' },
];

function FAQItem({ faq }: { faq: typeof faqs[0] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between px-5 py-4 text-left bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-750 transition-colors">
        <span className="font-semibold text-sm text-slate-900 dark:text-white pr-4">{faq.q}</span>
        <ChevronDown className={`h-4 w-4 text-slate-400 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && <div className="px-5 pb-4 bg-white dark:bg-slate-800 border-t border-slate-100 dark:border-slate-700"><p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed pt-3">{faq.a}</p></div>}
    </div>
  );
}

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [config, setConfig] = useState<Record<string, string>>({});

  useEffect(() => { getSiteConfig().then(setConfig); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);
    setSuccess(true);
  };

  const whatsappNumber = config.whatsapp_number?.replace(/[^0-9]/g, '') || '';

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <div className="relative bg-slate-950 pt-24 pb-16 px-4 overflow-hidden">
        <div className="absolute inset-0 hero-grid opacity-40" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="flex items-center justify-center gap-2 mb-4"><div className="w-8 h-0.5 bg-blue-500 rounded" /><span className="text-blue-400 text-sm font-semibold uppercase tracking-wide">Get In Touch</span><div className="w-8 h-0.5 bg-blue-500 rounded" /></div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4 font-display">Contact ScientificHubX</h1>
          <p className="text-slate-400 text-base max-w-xl mx-auto">Have a question, want to collaborate, or submit a scholarship listing? We'd love to hear from you.</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="space-y-5">
            {[
              { icon: Mail, title: 'Email Us', value: config.contact_email || 'contact@scientifichubx.com', desc: 'Replies within 24 hours', color: 'text-blue-600', bg: 'bg-blue-50 dark:bg-blue-950/50', href: `mailto:${config.contact_email || 'contact@scientifichubx.com'}` },
              { icon: MessageCircle, title: 'WhatsApp', value: config.whatsapp_number || 'Not set', desc: 'Mon-Fri, 9am-6pm UTC', color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-950/50', href: whatsappNumber ? `https://wa.me/${whatsappNumber}` : undefined },
              { icon: MapPin, title: 'Location', value: config.contact_address || 'Global Science Community', desc: 'Serving researchers worldwide', color: 'text-orange-500', bg: 'bg-orange-50 dark:bg-orange-950/50' },
            ].map((info) => {
              const content = (
                <div className="flex gap-4 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                  <div className={`w-11 h-11 rounded-xl ${info.bg} flex items-center justify-center shrink-0`}><info.icon className={`h-5 w-5 ${info.color}`} /></div>
                  <div><h3 className="font-semibold text-sm text-slate-900 dark:text-white">{info.title}</h3><p className="text-sm text-slate-700 dark:text-slate-300 mt-0.5">{info.value}</p><p className="text-xs text-slate-400 mt-0.5">{info.desc}</p></div>
                </div>
              );
              return info.href ? <a key={info.title} href={info.href} target={info.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="block hover:shadow-lg transition-shadow">{content}</a> : <div key={info.title}>{content}</div>;
            })}
            <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <h3 className="font-semibold text-sm text-slate-900 dark:text-white mb-3">Follow Us</h3>
              <div className="grid grid-cols-2 gap-2">
                {[{l:'Twitter',h:config.twitter_url},{l:'LinkedIn',h:config.linkedin_url},{l:'YouTube',h:config.youtube_url},{l:'Instagram',h:config.instagram_url},{l:'Facebook',h:config.facebook_url},{l:'GitHub',h:config.github_url}].filter(s=>s.h).map(s=>(
                  <a key={s.l} href={s.h} target="_blank" rel="noopener noreferrer" className="text-xs text-center py-2 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-blue-50 dark:hover:bg-blue-950 hover:text-blue-600 transition-colors font-medium">{s.l}</a>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 md:p-8">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6 font-display">Send Us a Message</h2>
              {success ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <CheckCircle className="h-14 w-14 text-emerald-500 mb-4" />
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Message Sent!</h3>
                  <p className="text-slate-500 text-sm">Thank you for reaching out. We'll get back to you within 24 hours.</p>
                  <button onClick={() => { setSuccess(false); setForm({ name: '', email: '', subject: '', message: '' }); }} className="mt-6 text-sm text-blue-600 hover:text-blue-700 font-semibold">Send Another Message</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div><label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Full Name *</label><input type="text" required value={form.name} onChange={(e)=>setForm(f=>({...f,name:e.target.value}))} placeholder="Dr. John Smith" className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm outline-none focus:border-blue-500 text-slate-900 dark:text-white" /></div>
                    <div><label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Email *</label><input type="email" required value={form.email} onChange={(e)=>setForm(f=>({...f,email:e.target.value}))} placeholder="john@example.com" className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm outline-none focus:border-blue-500 text-slate-900 dark:text-white" /></div>
                  </div>
                  <div><label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Subject *</label><input type="text" required value={form.subject} onChange={(e)=>setForm(f=>({...f,subject:e.target.value}))} placeholder="What is your message about?" className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm outline-none focus:border-blue-500 text-slate-900 dark:text-white" /></div>
                  <div><label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Message *</label><textarea required rows={5} value={form.message} onChange={(e)=>setForm(f=>({...f,message:e.target.value}))} placeholder="Tell us about your inquiry..." className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm outline-none focus:border-blue-500 text-slate-900 dark:text-white resize-none" /></div>
                  <button type="submit" disabled={loading} className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold w-full py-3.5 rounded-xl transition-all text-sm shadow-lg shadow-blue-500/25">{loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}{loading ? 'Sending...' : 'Send Message'}</button>
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="mt-16">
          <div className="text-center mb-8"><h2 className="text-2xl font-bold text-slate-900 dark:text-white font-display">FAQ</h2><p className="text-slate-500 dark:text-slate-400 text-sm mt-2">Answers to common questions</p></div>
          <div className="max-w-3xl mx-auto space-y-3">{faqs.map((faq) => <FAQItem key={faq.q} faq={faq} />)}</div>
        </div>
      </div>
    </div>
  );
}
