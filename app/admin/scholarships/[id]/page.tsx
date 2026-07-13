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

const fieldClass = "w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 text-sm outline-none focus:border-emerald-500 transition-colors";
const labelClass = "block text-xs font-semibold text-slate-400 mb-1.5";

export default function ScholarshipEditorPage() {
  const router = useRouter();
  const params = useParams();
  const isNew = params.id === 'new';
  const itemId = isNew ? null : params.id as string;

  const [form, setForm] = useState({
    title: '', slug: '', description: '', host_country: '', host_university: '',
    funding_type: 'fully_funded', degree_level: 'any', deadline: '',
    amount: '', benefits: '', requirements: '', how_to_apply: '',
    official_link: '', featured_image: '', featured: false, status: 'active',
  });
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (itemId) {
      supabase.from('scholarships').select('*').eq('id', itemId).maybeSingle().then(({ data }) => {
        if (data) {
          setForm({
            title: data.title || '', slug: data.slug || '', description: data.description || '',
            host_country: data.host_country || '', host_university: data.host_university || '',
            funding_type: data.funding_type || 'fully_funded', degree_level: data.degree_level || 'any',
            deadline: data.deadline || '', amount: data.amount || '',
            benefits: data.benefits || '', requirements: data.requirements || '',
            how_to_apply: data.how_to_apply || '', official_link: data.official_link || '',
            featured_image: data.featured_image || '', featured: data.featured || false, status: data.status || 'active',
          });
        }
        setLoading(false);
      });
    }
  }, [itemId]);

  const update = (f: string, v: any) => setForm((p) => ({ ...p, [f]: v }));

  const handleSave = async () => {
    if (!form.title.trim()) { setError('Title is required'); return; }
    setSaving(true);
    const payload = { ...form, slug: form.slug || generateSlug(form.title), deadline: form.deadline || null, updated_at: new Date().toISOString() };
    let result;
    if (itemId) {
      result = await supabase.from('scholarships').update(payload).eq('id', itemId);
    } else {
      result = await supabase.from('scholarships').insert(payload).select().single();
    }
    if (result.error) { setError(result.error.message); setSaving(false); return; }
    if (isNew) router.replace(`/admin/scholarships/${(result.data as any).id}`);
    else setSaving(false);
  };

  if (loading) return <div className="flex justify-center h-64 items-center"><Loader2 className="h-8 w-8 animate-spin text-emerald-500" /></div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <Link href="/admin/scholarships" className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors">
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <h1 className="text-xl font-bold text-white font-display">{isNew ? 'New Scholarship' : 'Edit Scholarship'}</h1>
        </div>
        <button onClick={handleSave} disabled={saving} className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors disabled:opacity-50">
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Save
        </button>
      </div>

      {error && <div className="mb-4 p-3 rounded-xl bg-red-900/30 border border-red-800 text-red-400 text-sm">{error}</div>}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-5">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
            <div><label className={labelClass}>Title *</label><input type="text" value={form.title} onChange={(e) => { update('title', e.target.value); if (!form.slug) update('slug', generateSlug(e.target.value)); }} placeholder="Scholarship title..." className={fieldClass} /></div>
            <div><label className={labelClass}>Slug</label><input type="text" value={form.slug} onChange={(e) => update('slug', e.target.value)} className={fieldClass} /></div>
            <div><label className={labelClass}>Description</label><textarea rows={4} value={form.description} onChange={(e) => update('description', e.target.value)} placeholder="Scholarship description..." className={`${fieldClass} resize-none`} /></div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className={labelClass}>Host Country</label><input type="text" value={form.host_country} onChange={(e) => update('host_country', e.target.value)} className={fieldClass} /></div>
              <div><label className={labelClass}>Host University</label><input type="text" value={form.host_university} onChange={(e) => update('host_university', e.target.value)} className={fieldClass} /></div>
            </div>
            <div><label className={labelClass}>Benefits</label><textarea rows={3} value={form.benefits} onChange={(e) => update('benefits', e.target.value)} placeholder="Comma-separated list of benefits..." className={`${fieldClass} resize-none`} /></div>
            <div><label className={labelClass}>Requirements</label><textarea rows={3} value={form.requirements} onChange={(e) => update('requirements', e.target.value)} className={`${fieldClass} resize-none`} /></div>
            <div><label className={labelClass}>How to Apply</label><textarea rows={3} value={form.how_to_apply} onChange={(e) => update('how_to_apply', e.target.value)} className={`${fieldClass} resize-none`} /></div>
          </div>
        </div>

        <div className="space-y-5">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
            <h3 className="text-sm font-semibold text-white">Scholarship Details</h3>
            <div>
              <label className={labelClass}>Status</label>
              <select value={form.status} onChange={(e) => update('status', e.target.value)} className={fieldClass}>
                <option value="active">Active</option>
                <option value="draft">Draft</option>
                <option value="expired">Expired</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>Funding Type</label>
              <select value={form.funding_type} onChange={(e) => update('funding_type', e.target.value)} className={fieldClass}>
                <option value="fully_funded">Fully Funded</option>
                <option value="partial">Partial</option>
                <option value="tuition_only">Tuition Only</option>
                <option value="stipend_only">Stipend Only</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>Degree Level</label>
              <select value={form.degree_level} onChange={(e) => update('degree_level', e.target.value)} className={fieldClass}>
                <option value="any">Any Level</option>
                <option value="undergraduate">Undergraduate</option>
                <option value="masters">Master's</option>
                <option value="phd">PhD</option>
                <option value="postdoc">Postdoc</option>
                <option value="exchange">Exchange</option>
              </select>
            </div>
            <div><label className={labelClass}>Application Deadline</label><input type="date" value={form.deadline} onChange={(e) => update('deadline', e.target.value)} className={fieldClass} /></div>
            <div><label className={labelClass}>Official Link</label><input type="url" value={form.official_link} onChange={(e) => update('official_link', e.target.value)} placeholder="https://..." className={fieldClass} /></div>
            <MediaUpload label="Featured Image" value={form.featured_image} onChange={(v) => update('featured_image', v)} mediaType="image" />
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={form.featured} onChange={(e) => update('featured', e.target.checked)} className="w-4 h-4 accent-emerald-600" />
              <span className="text-sm text-slate-300">Featured scholarship</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
