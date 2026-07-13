'use client';

import { useEffect, useState } from 'react';
import { Plus, Trash2, Edit, X, Loader2, Save, Star, Calendar, Video } from 'lucide-react';
import { supabase, Webinar, generateSlug } from '@/lib/supabase';
import MediaUpload from '@/components/admin/MediaUpload';

const emptyForm = {
  title: '', description: '', speaker: '', speaker_title: '', date: '', time: '',
  duration: '', platform: 'Zoom', registration_link: '', image_url: '', video_url: '', status: 'upcoming', is_featured: false,
};

export default function AdminWebinarsPage() {
  const [webinars, setWebinars] = useState<Webinar[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  useEffect(() => { load(); }, []);

  async function load() {
    setLoading(true);
    const { data } = await supabase.from('webinars').select('*').order('date', { ascending: false });
    setWebinars((data as Webinar[]) || []);
    setLoading(false);
  }

  function openAdd() { setForm(emptyForm); setEditingId(null); setShowModal(true); }
  function openEdit(w: Webinar) {
    setForm({
      title: w.title, description: w.description || '', speaker: w.speaker || '', speaker_title: w.speaker_title || '',
      date: w.date || '', time: w.time || '', duration: w.duration || '', platform: w.platform || 'Zoom',
      registration_link: w.registration_link || '', image_url: w.image_url || '', video_url: w.video_url || '', status: w.status, is_featured: w.is_featured,
    });
    setEditingId(w.id); setShowModal(true);
  }

  async function handleSave() {
    if (!form.title.trim()) return;
    setSaving(true);
    const payload = { ...form, slug: generateSlug(form.title), date: form.date || null };
    if (editingId) {
      await supabase.from('webinars').update(payload).eq('id', editingId);
    } else {
      await supabase.from('webinars').insert(payload);
    }
    setSaving(false); setShowModal(false); load();
  }

  async function remove(id: string) {
    if (!confirm('Delete this webinar?')) return;
    await supabase.from('webinars').delete().eq('id', id);
    setWebinars(p => p.filter(w => w.id !== id));
  }

  const update = (f: string, v: any) => setForm(p => ({ ...p, [f]: v }));
  const statusColors: Record<string, string> = { upcoming: 'bg-blue-900/50 text-blue-400', live: 'bg-red-900/50 text-red-400', completed: 'bg-slate-700 text-slate-400', cancelled: 'bg-red-900/50 text-red-400' };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div><h1 className="text-2xl font-bold text-white font-display">Webinars</h1><p className="text-slate-400 text-sm mt-1">Manage upcoming webinar announcements</p></div>
        <button onClick={openAdd} className="flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors"><Plus className="h-4 w-4" /> Add Webinar</button>
      </div>

      {loading ? <div className="flex justify-center h-40 items-center"><Loader2 className="h-8 w-8 animate-spin text-orange-500" /></div> : webinars.length === 0 ? (
        <div className="text-center py-16 bg-slate-900 border border-slate-800 rounded-2xl"><Video className="h-10 w-10 text-slate-600 mx-auto mb-3" /><p className="text-slate-500 text-sm">No webinars yet.</p></div>
      ) : (
        <div className="space-y-3">
          {webinars.map(w => (
            <div key={w.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center gap-4 hover:border-slate-700 transition-colors">
              <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-800 shrink-0">{w.image_url ? <img src={w.image_url} alt={w.title} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center"><Video className="h-6 w-6 text-slate-600" /></div>}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1"><h3 className="font-semibold text-sm text-white truncate">{w.title}</h3>{w.is_featured && <Star className="h-3 w-3 text-orange-400 fill-orange-400 shrink-0" />}</div>
                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
                  {w.speaker && <span>{w.speaker}</span>}
                  {w.date && <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{new Date(w.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>}
                  {w.time && <span>{w.time}</span>}
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${statusColors[w.status]}`}>{w.status.toUpperCase()}</span>
                </div>
              </div>
              <div className="flex gap-2 shrink-0">
                <button onClick={() => openEdit(w)} className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"><Edit className="h-3.5 w-3.5" /></button>
                <button onClick={() => remove(w.id)} className="p-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-900/30 transition-colors"><Trash2 className="h-3.5 w-3.5" /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4" onClick={() => setShowModal(false)}>
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5"><h2 className="text-lg font-bold text-white font-display">{editingId ? 'Edit Webinar' : 'Add Webinar'}</h2><button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-white"><X className="h-5 w-5" /></button></div>
            <div className="space-y-4">
              <div><label className="block text-xs font-semibold text-slate-400 mb-1.5">Title *</label><input type="text" value={form.title} onChange={e => update('title', e.target.value)} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-orange-500" /></div>
              <div><label className="block text-xs font-semibold text-slate-400 mb-1.5">Description</label><textarea rows={3} value={form.description} onChange={e => update('description', e.target.value)} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-orange-500 resize-none" /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="block text-xs font-semibold text-slate-400 mb-1.5">Speaker Name</label><input type="text" value={form.speaker} onChange={e => update('speaker', e.target.value)} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-orange-500" /></div>
                <div><label className="block text-xs font-semibold text-slate-400 mb-1.5">Speaker Title</label><input type="text" value={form.speaker_title} onChange={e => update('speaker_title', e.target.value)} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-orange-500" /></div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div><label className="block text-xs font-semibold text-slate-400 mb-1.5">Date</label><input type="date" value={form.date} onChange={e => update('date', e.target.value)} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-orange-500" /></div>
                <div><label className="block text-xs font-semibold text-slate-400 mb-1.5">Time</label><input type="text" value={form.time} onChange={e => update('time', e.target.value)} placeholder="15:00 UTC" className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-orange-500" /></div>
                <div><label className="block text-xs font-semibold text-slate-400 mb-1.5">Duration</label><input type="text" value={form.duration} onChange={e => update('duration', e.target.value)} placeholder="90 min" className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-orange-500" /></div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="block text-xs font-semibold text-slate-400 mb-1.5">Platform</label><input type="text" value={form.platform} onChange={e => update('platform', e.target.value)} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-orange-500" /></div>
                <div><label className="block text-xs font-semibold text-slate-400 mb-1.5">Status</label><select value={form.status} onChange={e => update('status', e.target.value)} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-orange-500"><option value="upcoming">Upcoming</option><option value="live">Live</option><option value="completed">Completed</option><option value="cancelled">Cancelled</option></select></div>
              </div>
              <div><label className="block text-xs font-semibold text-slate-400 mb-1.5">Registration Link</label><input type="url" value={form.registration_link} onChange={e => update('registration_link', e.target.value)} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-orange-500" /></div>
              <MediaUpload label="Image" value={form.image_url} onChange={v => update('image_url', v)} mediaType="image" />
              <MediaUpload label="Video" value={form.video_url} onChange={v => update('video_url', v)} mediaType="video" />
              <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={form.is_featured} onChange={e => update('is_featured', e.target.checked)} className="w-4 h-4 accent-orange-600" /><span className="text-sm text-slate-300 flex items-center gap-1"><Star className="h-3.5 w-3.5 text-orange-400" /> Featured (shown on homepage)</span></label>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowModal(false)} className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-semibold py-2.5 rounded-xl transition-colors">Cancel</button>
              <button onClick={handleSave} disabled={saving} className="flex-1 flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-700 text-white text-sm font-semibold py-2.5 rounded-xl transition-colors disabled:opacity-50">{saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}{editingId ? 'Update' : 'Add'} Webinar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
