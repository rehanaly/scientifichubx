'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Save, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import MediaUpload from '@/components/admin/MediaUpload';

function generateSlug(t: string) {
  return t.toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-').trim();
}

const fc = "w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 text-sm outline-none focus:border-orange-500 transition-colors";
const lc = "block text-xs font-semibold text-slate-400 mb-1.5";

export default function InternshipEditorPage() {
  const router = useRouter();
  const params = useParams();
  const isNew = params.id === 'new';
  const itemId = isNew ? null : params.id as string;

  const [form, setForm] = useState({
    title: '', slug: '', description: '', organization: '', country: '', city: '',
    duration: '', stipend: '', deadline: '', requirements: '', how_to_apply: '',
    official_link: '', featured_image: '', featured: false, status: 'active',
  });
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (itemId) {
      supabase.from('internships').select('*').eq('id', itemId).maybeSingle().then(({ data }) => {
        if (data) setForm({ title: data.title || '', slug: data.slug || '', description: data.description || '', organization: data.organization || '', country: data.country || '', city: data.city || '', duration: data.duration || '', stipend: data.stipend || '', deadline: data.deadline || '', requirements: data.requirements || '', how_to_apply: data.how_to_apply || '', official_link: data.official_link || '', featured_image: data.featured_image || '', featured: data.featured || false, status: data.status || 'active' });
        setLoading(false);
      });
    }
  }, [itemId]);

  const update = (f: string, v: any) => setForm((p) => ({ ...p, [f]: v }));

  const handleSave = async () => {
    if (!form.title.trim()) { setError('Title required'); return; }
    setSaving(true);
    const payload = { ...form, slug: form.slug || generateSlug(form.title), deadline: form.deadline || null };
    let result;
    if (itemId) result = await supabase.from('internships').update(payload).eq('id', itemId);
    else result = await supabase.from('internships').insert(payload).select().single();
    if (result.error) { setError(result.error.message); setSaving(false); return; }
    if (isNew) router.replace(`/admin/internships/${(result.data as any).id}`);
    else setSaving(false);
  };

  if (loading) return <div className="flex justify-center h-64 items-center"><Loader2 className="h-8 w-8 animate-spin text-orange-500" /></div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6 gap-3 flex-wrap">
        <div className="flex items-center gap-3">
          <Link href="/admin/internships" className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"><ArrowLeft className="h-4 w-4" /></Link>
          <h1 className="text-xl font-bold text-white font-display">{isNew ? 'New Internship' : 'Edit Internship'}</h1>
        </div>
        <button onClick={handleSave} disabled={saving} className="flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors disabled:opacity-50">
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Save
        </button>
      </div>

      {error && <div className="mb-4 p-3 rounded-xl bg-red-900/30 border border-red-800 text-red-400 text-sm">{error}</div>}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-5">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
            <div><label className={lc}>Title *</label><input type="text" value={form.title} onChange={(e) => { update('title', e.target.value); if (!form.slug) update('slug', generateSlug(e.target.value)); }} className={fc} /></div>
            <div><label className={lc}>Slug</label><input type="text" value={form.slug} onChange={(e) => update('slug', e.target.value)} className={fc} /></div>
            <div><label className={lc}>Description</label><textarea rows={4} value={form.description} onChange={(e) => update('description', e.target.value)} className={`${fc} resize-none`} /></div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className={lc}>Country</label><input type="text" value={form.country} onChange={(e) => update('country', e.target.value)} className={fc} /></div>
              <div><label className={lc}>City</label><input type="text" value={form.city} onChange={(e) => update('city', e.target.value)} className={fc} /></div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className={lc}>Duration</label><input type="text" value={form.duration} onChange={(e) => update('duration', e.target.value)} placeholder="e.g. 10 weeks" className={fc} /></div>
              <div><label className={lc}>Stipend</label><input type="text" value={form.stipend} onChange={(e) => update('stipend', e.target.value)} placeholder="e.g. $5,000" className={fc} /></div>
            </div>
            <div><label className={lc}>Requirements</label><textarea rows={3} value={form.requirements} onChange={(e) => update('requirements', e.target.value)} className={`${fc} resize-none`} /></div>
            <div><label className={lc}>How to Apply</label><textarea rows={3} value={form.how_to_apply} onChange={(e) => update('how_to_apply', e.target.value)} className={`${fc} resize-none`} /></div>
          </div>
        </div>

        <div>
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
            <h3 className="text-sm font-semibold text-white">Details</h3>
            <div><label className={lc}>Status</label><select value={form.status} onChange={(e) => update('status', e.target.value)} className={fc}><option value="active">Active</option><option value="draft">Draft</option><option value="expired">Expired</option></select></div>
            <div><label className={lc}>Organization</label><input type="text" value={form.organization} onChange={(e) => update('organization', e.target.value)} className={fc} /></div>
            <div><label className={lc}>Deadline</label><input type="date" value={form.deadline} onChange={(e) => update('deadline', e.target.value)} className={fc} /></div>
            <div><label className={lc}>Official Link</label><input type="url" value={form.official_link} onChange={(e) => update('official_link', e.target.value)} className={fc} /></div>
            <MediaUpload label="Featured Image" value={form.featured_image} onChange={(v) => update('featured_image', v)} mediaType="image" />
            <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={form.featured} onChange={(e) => update('featured', e.target.checked)} className="w-4 h-4 accent-orange-600" /><span className="text-sm text-slate-300">Featured</span></label>
          </div>
        </div>
      </div>
    </div>
  );
}
