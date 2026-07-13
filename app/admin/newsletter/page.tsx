'use client';

import { useEffect, useState } from 'react';
import { Trash2, Loader2, Mail } from 'lucide-react';
import { supabase, NewsletterSubscriber } from '@/lib/supabase';

export default function AdminNewsletterPage() {
  const [items, setItems] = useState<NewsletterSubscriber[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { load(); }, []);

  async function load() {
    setLoading(true);
    const { data } = await supabase.from('newsletter_subscribers').select('*').order('created_at', { ascending: false });
    setItems((data as NewsletterSubscriber[]) || []);
    setLoading(false);
  }

  async function remove(id: string) {
    if (!confirm('Remove this subscriber?')) return;
    await supabase.from('newsletter_subscribers').delete().eq('id', id);
    setItems(p => p.filter(i => i.id !== id));
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white font-display">Newsletter Subscribers</h1>
        <p className="text-slate-400 text-sm mt-1">{items.length} subscriber{items.length !== 1 ? 's' : ''} total</p>
      </div>

      {loading ? <div className="flex justify-center h-40 items-center"><Loader2 className="h-8 w-8 animate-spin text-blue-500" /></div> : items.length === 0 ? (
        <div className="text-center py-16 bg-slate-900 border border-slate-800 rounded-2xl"><Mail className="h-10 w-10 text-slate-600 mx-auto mb-3" /><p className="text-slate-500 text-sm">No subscribers yet.</p></div>
      ) : (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl divide-y divide-slate-800">
          {items.map(s => (
            <div key={s.id} className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center"><Mail className="h-4 w-4 text-slate-400" /></div>
                <div>
                  <p className="text-sm text-white font-medium">{s.email}</p>
                  <p className="text-xs text-slate-500">{new Date(s.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</p>
                </div>
              </div>
              <button onClick={() => remove(s.id)} className="p-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-900/30 transition-colors"><Trash2 className="h-3.5 w-3.5" /></button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
