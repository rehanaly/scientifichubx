'use client';

import { useEffect, useState } from 'react';
import { Plus, Trash2, Loader2, Tag } from 'lucide-react';
import { supabase, Category, generateSlug } from '@/lib/supabase';

export default function AdminCategoriesPage() {
  const [items, setItems] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState('');
  const [type, setType] = useState('blog');
  const [adding, setAdding] = useState(false);

  useEffect(() => { load(); }, []);

  async function load() {
    setLoading(true);
    const { data } = await supabase.from('categories').select('*').order('name');
    setItems((data as Category[]) || []);
    setLoading(false);
  }

  async function add() {
    if (!name.trim()) return;
    setAdding(true);
    await supabase.from('categories').insert({ name, slug: generateSlug(name), type, color: '#3b82f6' });
    setName('');
    setAdding(false);
    load();
  }

  async function remove(id: string) {
    if (!confirm('Delete this category?')) return;
    await supabase.from('categories').delete().eq('id', id);
    setItems(p => p.filter(i => i.id !== id));
  }

  return (
    <div>
      <div className="mb-6"><h1 className="text-2xl font-bold text-white font-display">Categories</h1><p className="text-slate-400 text-sm mt-1">Manage blog and scholarship categories</p></div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 mb-6">
        <div className="flex gap-3 flex-wrap">
          <input type="text" placeholder="Category name" value={name} onChange={e => setName(e.target.value)} className="flex-1 min-w-[200px] px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-blue-500" />
          <select value={type} onChange={e => setType(e.target.value)} className="px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-blue-500">
            <option value="blog">Blog</option>
            <option value="scholarship">Scholarship</option>
            <option value="internship">Internship</option>
          </select>
          <button onClick={add} disabled={adding} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors disabled:opacity-50">{adding ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />} Add</button>
        </div>
      </div>

      {loading ? <div className="flex justify-center h-40 items-center"><Loader2 className="h-8 w-8 animate-spin text-blue-500" /></div> : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {items.map(c => (
            <div key={c.id} className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: c.color + '30' }}><Tag className="h-4 w-4" style={{ color: c.color }} /></div>
                <div><p className="text-sm font-semibold text-white">{c.name}</p><p className="text-xs text-slate-400">{c.type}</p></div>
              </div>
              <button onClick={() => remove(c.id)} className="p-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-900/30 transition-colors"><Trash2 className="h-3.5 w-3.5" /></button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
