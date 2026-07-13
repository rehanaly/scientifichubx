'use client';

import { useEffect, useState } from 'react';
import { Plus, Trash2, Edit, X, Loader2, Save, Star, Briefcase } from 'lucide-react';
import { supabase, Internship, generateSlug } from '@/lib/supabase';
import MediaUpload from '@/components/admin/MediaUpload';

const emptyForm = {
  title: '', description: '', organization: '', country: '', city: '', duration: '',
  stipend: '', deadline: '', requirements: '', how_to_apply: '', official_link: '',
  featured_image: '', featured: false, status: 'active',
};

export default function AdminInternshipsPage() {
  const [items, setItems] = useState<Internship[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  useEffect(() => { load(); }, []);

  async function load() {
    setLoading(true);
    const { data } = await supabase.from('internships').select('*').order('created_at', { ascending: false });
    setItems((data as Internship[]) || []);
    setLoading(false);
  }

  function openAdd() { setForm(emptyForm); setEditingId(null); setShowModal(true); }
  function openEdit(i: Internship) {
    setForm({
      title: i.title, description: i.description || '', organization: i.organization || '', country: i.country || '',
      city: i.city || '', duration: i.duration || '', stipend: i.stipend || '', deadline: i.deadline || '',
      requirements: i.requirements || '', how_to_apply: i.how_to_apply || '', official_link: i.official_link || '',
      featured_image: i.featured_image || '', featured: i.featured, status: i.status,
    });
    setEditingId(i.id); setShowModal(true);
  }

  async function handleSave() {
    if (!form.title.trim()) return;
    setSaving(true);
    const payload = { ...form, slug: generateSlug(form.title), deadline: form.deadline || null };
    if (editingId) {
      await supabase.from('internships').update({ ...payload, updated_at: new Date().toISOString() }).eq('id', editingId);
    } else {
      await supabase.from('internships').insert(payload);
    }
    setSaving(false); setShowModal(false); load();
  }

  async function remove(id: string) {
    if (!confirm('Delete this internship?')) return;
    await supabase.from('internships').delete().eq('id', id);
    setItems(p => p.filter(i => i.id !== id));
  }

  const update = (f: string, v: any) => setForm(p => ({ ...p, [f]: v }));

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div><h1 className="text-2xl font-bold text-white font-display">Internships</h1><p className="text-slate-400 text-sm mt-1">Add, edit, and manage internship listings</p></div>
        <button onClick={openAdd} className="flex items-center gap-2 bg-cyan-600 hover:bg-cyan-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors"><Plus className="h-4 w-4" /> Add Internship</button>
      </div>

      {loading ? <div className="flex justify-center h-40 items-center"><Loader2 className="h-8 w-8 animate-spin text-cyan-500" /></div> : items.length === 0 ? (
        <div className="text-center py-16 bg-slate-900 border border-slate-800 rounded-2xl"><Briefcase className="h-10 w-10 text-slate-600 mx-auto mb-3" /><p className="text-slate-500 text-sm">No internships yet.</p></div>
      ) : (
        <div className="space-y-3">
          {items.map(i => (
            <div key={i.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center gap-4 hover:border-slate-700 transition-colors">
              <div className="w-14 h-14 rounded-xl overflow-hidden bg-slate-800 shrink-0">{i.featured_image && <img src={i.featured_image} alt="" className="w-full h-full object-cover" />}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1"><h3 className="font-semibold text-sm text-white truncate">{i.title}</h3>{i.featured && <Star className="h-3 w-3 text-cyan-400 fill-cyan-400 shrink-0" />}</div>
                <div className="flex items-center gap-3 text-xs text-slate-400">
                  {i.organization && <span>{i.organization}</span>}
                  {i.country && <span>{i.country}</span>}
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${i.status === 'active' ? 'bg-cyan-900/50 text-cyan-400' : 'bg-slate-700 text-slate-400'}`}>{i.status.toUpperCase()}</span>
                </div>
              </div>
              <div className="flex gap-2 shrink-0">
                <button onClick={() => openEdit(i)} className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"><Edit className="h-3.5 w-3.5" /></button>
                <button onClick={() => remove(i.id)} className="p-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-900/30 transition-colors"><Trash2 className="h-3.5 w-3.5" /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4" onClick={() => setShowModal(false)}>
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5"><h2 className="text-lg font-bold text-white font-display">{editingId ? 'Edit Internship' : 'Add Internship'}</h2><button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-white"><X className="h-5 w-5" /></button></div>
            <div className="space-y-4">
              <div><label className="block text-xs font-semibold text-slate-400 mb-1.5">Title *</label><input type="text" value={form.title} onChange={e => update('title', e.target.value)} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-cyan-500" /></div>
              <div><label className="block text-xs font-semibold text-slate-400 mb-1.5">Description</label><textarea rows={3} value={form.description} onChange={e => update('description', e.target.value)} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-cyan-500 resize-none" /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="block text-xs font-semibold text-slate-400 mb-1.5">Organization</label><input type="text" value={form.organization} onChange={e => update('organization', e.target.value)} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-cyan-500" /></div>
                <div><label className="block text-xs font-semibold text-slate-400 mb-1.5">Country</label><input type="text" value={form.country} onChange={e => update('country', e.target.value)} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-cyan-500" /></div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div><label className="block text-xs font-semibold text-slate-400 mb-1.5">Duration</label><input type="text" value={form.duration} onChange={e => update('duration', e.target.value)} placeholder="3 months" className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-cyan-500" /></div>
                <div><label className="block text-xs font-semibold text-slate-400 mb-1.5">Stipend</label><input type="text" value={form.stipend} onChange={e => update('stipend', e.target.value)} placeholder="Paid" className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-cyan-500" /></div>
                <div><label className="block text-xs font-semibold text-slate-400 mb-1.5">Deadline</label><input type="date" value={form.deadline} onChange={e => update('deadline', e.target.value)} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-cyan-500" /></div>
              </div>
              <div><label className="block text-xs font-semibold text-slate-400 mb-1.5">Requirements</label><textarea rows={2} value={form.requirements} onChange={e => update('requirements', e.target.value)} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-cyan-500 resize-none" /></div>
              <div><label className="block text-xs font-semibold text-slate-400 mb-1.5">How to Apply</label><textarea rows={2} value={form.how_to_apply} onChange={e => update('how_to_apply', e.target.value)} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-cyan-500 resize-none" /></div>
              <div><label className="block text-xs font-semibold text-slate-400 mb-1.5">Official Link</label><input type="url" value={form.official_link} onChange={e => update('official_link', e.target.value)} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-cyan-500" /></div>
              <MediaUpload label="Featured Image" value={form.featured_image} onChange={v => update('featured_image', v)} mediaType="image" />
              <div className="flex items-center gap-4">
                <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={form.featured} onChange={e => update('featured', e.target.checked)} className="w-4 h-4 accent-cyan-600" /><span className="text-sm text-slate-300 flex items-center gap-1"><Star className="h-3.5 w-3.5 text-cyan-400" /> Featured</span></label>
                <select value={form.status} onChange={e => update('status', e.target.value)} className="px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-cyan-500"><option value="active">Active</option><option value="closed">Closed</option></select>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowModal(false)} className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-semibold py-2.5 rounded-xl transition-colors">Cancel</button>
              <button onClick={handleSave} disabled={saving} className="flex-1 flex items-center justify-center gap-2 bg-cyan-600 hover:bg-cyan-700 text-white text-sm font-semibold py-2.5 rounded-xl transition-colors disabled:opacity-50">{saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}{editingId ? 'Update' : 'Add'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
