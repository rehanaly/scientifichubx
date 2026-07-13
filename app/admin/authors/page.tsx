'use client';

import { useEffect, useState } from 'react';
import { Plus, Trash2, Edit } from 'lucide-react';
import { supabase, Author } from '@/lib/supabase';
import MediaUpload from '@/components/admin/MediaUpload';

export default function AdminAuthorsPage() {
  const [authors, setAuthors] = useState<Author[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: '', email: '', bio: '', avatar_url: '', role: 'author' });
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    supabase.from('authors').select('*').order('name').then(({ data }) => { setAuthors((data as Author[]) || []); setLoading(false); });
  }, []);

  async function addAuthor() {
    if (!form.name.trim()) return;
    setAdding(true);
    const slug = form.name.toLowerCase().replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, '-');
    const { data, error } = await supabase.from('authors').insert({ ...form, slug, email: form.email || null }).select().single();
    if (!error && data) setAuthors((p) => [...p, data as Author]);
    setForm({ name: '', email: '', bio: '', avatar_url: '', role: 'author' });
    setAdding(false);
  }

  async function deleteAuthor(id: string) {
    if (!confirm('Delete author?')) return;
    await supabase.from('authors').delete().eq('id', id);
    setAuthors((p) => p.filter((a) => a.id !== id));
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white font-display">Authors</h1>
        <p className="text-slate-400 text-sm mt-1">Manage editorial team and authors</p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 mb-6">
        <h3 className="text-sm font-semibold text-white mb-4">Add New Author</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
          <input type="text" placeholder="Full name *" value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} className="px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 text-sm outline-none focus:border-blue-500" />
          <input type="email" placeholder="Email" value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} className="px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 text-sm outline-none focus:border-blue-500" />
          <MediaUpload label="Avatar" value={form.avatar_url} onChange={v => setForm(p => ({ ...p, avatar_url: v }))} mediaType="image" />
          <select value={form.role} onChange={(e) => setForm((p) => ({ ...p, role: e.target.value }))} className="px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-300 text-sm outline-none focus:border-blue-500">
            <option value="author">Author</option>
            <option value="editor">Editor</option>
            <option value="admin">Admin</option>
          </select>
        </div>
        <textarea rows={2} placeholder="Short bio" value={form.bio} onChange={(e) => setForm((p) => ({ ...p, bio: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 text-sm outline-none focus:border-blue-500 resize-none mb-3" />
        <button onClick={addAuthor} disabled={adding} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors disabled:opacity-50">
          <Plus className="h-4 w-4" />Add Author
        </button>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        <table className="w-full">
          <thead className="border-b border-slate-800">
            <tr>
              <th className="text-left px-5 py-3.5 text-xs font-semibold text-slate-400 uppercase">Name</th>
              <th className="text-left px-5 py-3.5 text-xs font-semibold text-slate-400 uppercase hidden md:table-cell">Email</th>
              <th className="text-left px-5 py-3.5 text-xs font-semibold text-slate-400 uppercase">Role</th>
              <th className="text-right px-5 py-3.5 text-xs font-semibold text-slate-400 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {loading
              ? Array.from({ length: 3 }).map((_, i) => <tr key={i}><td className="px-5 py-4"><div className="h-4 bg-slate-800 rounded animate-pulse w-1/3" /></td></tr>)
              : authors.map((a) => (
                  <tr key={a.id} className="hover:bg-slate-800/50">
                    <td className="px-5 py-3.5 text-sm text-white font-medium">{a.name}</td>
                    <td className="px-5 py-3.5 hidden md:table-cell text-slate-400 text-sm">{a.email || '—'}</td>
                    <td className="px-5 py-3.5">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${a.role === 'admin' ? 'bg-red-900/50 text-red-400' : a.role === 'editor' ? 'bg-blue-900/50 text-blue-400' : 'bg-slate-700 text-slate-300'}`}>{a.role}</span>
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex justify-end">
                        <button onClick={() => deleteAuthor(a.id)} className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-900/30 transition-colors"><Trash2 className="h-3.5 w-3.5" /></button>
                      </div>
                    </td>
                  </tr>
                ))
            }
          </tbody>
        </table>
      </div>
    </div>
  );
}
