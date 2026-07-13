'use client';

import { useEffect, useState } from 'react';
import { Plus, Trash2, Edit, X, Loader2, Save, Eye, Star, FileText } from 'lucide-react';
import { supabase, Post, generateSlug } from '@/lib/supabase';
import MediaUpload from '@/components/admin/MediaUpload';

const emptyForm = { title: '', excerpt: '', content: '', featured_image: '', video_url: '', status: 'published', featured: false };

export default function AdminPostsPage() {
  const [items, setItems] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  useEffect(() => { load(); }, []);

  async function load() {
    setLoading(true);
    const { data } = await supabase.from('posts').select('*').order('created_at', { ascending: false });
    setItems((data as Post[]) || []);
    setLoading(false);
  }

  function openAdd() { setForm(emptyForm); setEditingId(null); setShowModal(true); }
  function openEdit(p: Post) {
    setForm({ title: p.title, excerpt: p.excerpt || '', content: p.content || '', featured_image: p.featured_image || '', video_url: p.video_url || '', status: p.status, featured: p.featured });
    setEditingId(p.id); setShowModal(true);
  }

  async function handleSave() {
    if (!form.title.trim()) return;
    setSaving(true);
    const payload = { ...form, slug: generateSlug(form.title), published_at: new Date().toISOString() };
    if (editingId) {
      await supabase.from('posts').update({ ...payload, updated_at: new Date().toISOString() }).eq('id', editingId);
    } else {
      await supabase.from('posts').insert(payload);
    }
    setSaving(false); setShowModal(false); load();
  }

  async function remove(id: string) {
    if (!confirm('Delete this post?')) return;
    await supabase.from('posts').delete().eq('id', id);
    setItems(p => p.filter(i => i.id !== id));
  }

  const update = (f: string, v: any) => setForm(p => ({ ...p, [f]: v }));

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div><h1 className="text-2xl font-bold text-white font-display">Blog Posts</h1><p className="text-slate-400 text-sm mt-1">Create, edit, and manage articles</p></div>
        <button onClick={openAdd} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors"><Plus className="h-4 w-4" /> New Post</button>
      </div>

      {loading ? <div className="flex justify-center h-40 items-center"><Loader2 className="h-8 w-8 animate-spin text-blue-500" /></div> : items.length === 0 ? (
        <div className="text-center py-16 bg-slate-900 border border-slate-800 rounded-2xl"><FileText className="h-10 w-10 text-slate-600 mx-auto mb-3" /><p className="text-slate-500 text-sm">No posts yet. Click "New Post" to create one.</p></div>
      ) : (
        <div className="space-y-3">
          {items.map(p => (
            <div key={p.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center gap-4 hover:border-slate-700 transition-colors">
              <div className="w-14 h-14 rounded-xl overflow-hidden bg-slate-800 shrink-0">{p.featured_image && <img src={p.featured_image} alt="" className="w-full h-full object-cover" />}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-sm text-white truncate">{p.title}</h3>
                  {p.featured && <Star className="h-3 w-3 text-blue-400 fill-blue-400 shrink-0" />}
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-400">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${p.status === 'published' ? 'bg-emerald-900/50 text-emerald-400' : 'bg-slate-700 text-slate-400'}`}>{p.status.toUpperCase()}</span>
                  <span className="flex items-center gap-1"><Eye className="h-3 w-3" />{p.views} views</span>
                </div>
              </div>
              <div className="flex gap-2 shrink-0">
                <button onClick={() => openEdit(p)} className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"><Edit className="h-3.5 w-3.5" /></button>
                <button onClick={() => remove(p.id)} className="p-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-900/30 transition-colors"><Trash2 className="h-3.5 w-3.5" /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4" onClick={() => setShowModal(false)}>
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5"><h2 className="text-lg font-bold text-white font-display">{editingId ? 'Edit Post' : 'New Post'}</h2><button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-white"><X className="h-5 w-5" /></button></div>
            <div className="space-y-4">
              <div><label className="block text-xs font-semibold text-slate-400 mb-1.5">Title *</label><input type="text" value={form.title} onChange={e => update('title', e.target.value)} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-blue-500" /></div>
              <div><label className="block text-xs font-semibold text-slate-400 mb-1.5">Excerpt</label><textarea rows={2} value={form.excerpt} onChange={e => update('excerpt', e.target.value)} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-blue-500 resize-none" /></div>
              <div><label className="block text-xs font-semibold text-slate-400 mb-1.5">Content</label><textarea rows={8} value={form.content} onChange={e => update('content', e.target.value)} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-blue-500 resize-none" /></div>
              <MediaUpload label="Featured Image" value={form.featured_image} onChange={v => update('featured_image', v)} mediaType="image" />
              <MediaUpload label="Video" value={form.video_url} onChange={v => update('video_url', v)} mediaType="video" />
              <div><label className="block text-xs font-semibold text-slate-400 mb-1.5">Status</label><select value={form.status} onChange={e => update('status', e.target.value)} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-blue-500"><option value="published">Published</option><option value="draft">Draft</option></select></div>
              <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={form.featured} onChange={e => update('featured', e.target.checked)} className="w-4 h-4 accent-blue-600" /><span className="text-sm text-slate-300 flex items-center gap-1"><Star className="h-3.5 w-3.5 text-blue-400" /> Featured post</span></label>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowModal(false)} className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-semibold py-2.5 rounded-xl transition-colors">Cancel</button>
              <button onClick={handleSave} disabled={saving} className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-2.5 rounded-xl transition-colors disabled:opacity-50">{saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}{editingId ? 'Update' : 'Publish'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

