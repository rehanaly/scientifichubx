'use client';

import { useEffect, useState } from 'react';
import { Plus, Trash2, Edit, X, Loader2, Star, Crown, Save, Users } from 'lucide-react';
import { supabase, TeamMember, generateSlug } from '@/lib/supabase';
import MediaUpload from '@/components/admin/MediaUpload';

const emptyForm = {
  name: '', role: '', bio: '', photo_url: '', twitter: '', linkedin: '', website: '', email: '',
  display_order: 0, is_featured: false, is_founder: false,
};

export default function AdminTeamPage() {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  useEffect(() => { load(); }, []);

  async function load() {
    setLoading(true);
    const { data } = await supabase.from('team_members').select('*').order('display_order').order('name');
    setMembers((data as TeamMember[]) || []);
    setLoading(false);
  }

  function openAdd() { setForm(emptyForm); setEditingId(null); setShowModal(true); }
  function openEdit(m: TeamMember) {
    setForm({
      name: m.name, role: m.role, bio: m.bio || '', photo_url: m.photo_url || '', twitter: m.twitter || '',
      linkedin: m.linkedin || '', website: m.website || '', email: m.email || '',
      display_order: m.display_order, is_featured: m.is_featured, is_founder: m.is_founder,
    });
    setEditingId(m.id); setShowModal(true);
  }

  async function handleSave() {
    if (!form.name.trim()) return;
    setSaving(true);
    const payload = { ...form, slug: generateSlug(form.name), display_order: Number(form.display_order) || 0 };
    if (editingId) {
      await supabase.from('team_members').update(payload).eq('id', editingId);
    } else {
      await supabase.from('team_members').insert(payload);
    }
    setSaving(false); setShowModal(false); load();
  }

  async function remove(id: string) {
    if (!confirm('Remove this team member?')) return;
    await supabase.from('team_members').delete().eq('id', id);
    setMembers(p => p.filter(m => m.id !== id));
  }

  const update = (f: string, v: any) => setForm(p => ({ ...p, [f]: v }));

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div><h1 className="text-2xl font-bold text-white font-display">Team Members</h1><p className="text-slate-400 text-sm mt-1">Manage founders and team profiles shown on the About page</p></div>
        <button onClick={openAdd} className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors"><Plus className="h-4 w-4" /> Add Member</button>
      </div>

      {loading ? <div className="flex justify-center h-40 items-center"><Loader2 className="h-8 w-8 animate-spin text-purple-500" /></div> : members.length === 0 ? (
        <div className="text-center py-16 bg-slate-900 border border-slate-800 rounded-2xl"><Users className="h-10 w-10 text-slate-600 mx-auto mb-3" /><p className="text-slate-500 text-sm">No team members yet.</p></div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {members.map(m => (
            <div key={m.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-14 h-14 rounded-2xl overflow-hidden bg-slate-800 shrink-0">
                  {m.photo_url ? <img src={m.photo_url} alt={m.name} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-slate-500 text-lg font-bold">{m.name.charAt(0)}</div>}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5"><h3 className="font-semibold text-sm text-white truncate">{m.name}</h3>{m.is_founder && <Crown className="h-3.5 w-3.5 text-yellow-500 shrink-0" />}{m.is_featured && <Star className="h-3 w-3 text-purple-400 fill-purple-400 shrink-0" />}</div>
                  <p className="text-xs text-purple-400 mt-0.5">{m.role}</p>
                </div>
              </div>
              {m.bio && <p className="text-xs text-slate-400 leading-relaxed line-clamp-2 mb-3">{m.bio}</p>}
              <div className="flex gap-2 pt-3 border-t border-slate-800">
                <button onClick={() => openEdit(m)} className="flex-1 flex items-center justify-center gap-1.5 text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 py-2 rounded-lg transition-colors"><Edit className="h-3 w-3" /> Edit</button>
                <button onClick={() => remove(m.id)} className="p-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-900/30 transition-colors"><Trash2 className="h-3.5 w-3.5" /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4" onClick={() => setShowModal(false)}>
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5"><h2 className="text-lg font-bold text-white font-display">{editingId ? 'Edit Member' : 'Add Team Member'}</h2><button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-white"><X className="h-5 w-5" /></button></div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div><label className="block text-xs font-semibold text-slate-400 mb-1.5">Name *</label><input type="text" value={form.name} onChange={e => update('name', e.target.value)} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-purple-500" /></div>
                <div><label className="block text-xs font-semibold text-slate-400 mb-1.5">Role</label><input type="text" value={form.role} onChange={e => update('role', e.target.value)} placeholder="Founder & CEO" className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-purple-500" /></div>
              </div>
              <div><label className="block text-xs font-semibold text-slate-400 mb-1.5">Bio</label><textarea rows={3} value={form.bio} onChange={e => update('bio', e.target.value)} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-purple-500 resize-none" /></div>
              <MediaUpload label="Photo" value={form.photo_url} onChange={v => update('photo_url', v)} mediaType="image" />
              <div className="grid grid-cols-2 gap-3">
                <div><label className="block text-xs font-semibold text-slate-400 mb-1.5">Twitter URL</label><input type="url" value={form.twitter} onChange={e => update('twitter', e.target.value)} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-purple-500" /></div>
                <div><label className="block text-xs font-semibold text-slate-400 mb-1.5">LinkedIn URL</label><input type="url" value={form.linkedin} onChange={e => update('linkedin', e.target.value)} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-purple-500" /></div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="block text-xs font-semibold text-slate-400 mb-1.5">Website</label><input type="url" value={form.website} onChange={e => update('website', e.target.value)} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-purple-500" /></div>
                <div><label className="block text-xs font-semibold text-slate-400 mb-1.5">Email</label><input type="email" value={form.email} onChange={e => update('email', e.target.value)} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-purple-500" /></div>
              </div>
              <div><label className="block text-xs font-semibold text-slate-400 mb-1.5">Display Order</label><input type="number" value={form.display_order} onChange={e => update('display_order', e.target.value)} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-purple-500" /></div>
              <div className="flex flex-col gap-2">
                <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={form.is_founder} onChange={e => update('is_founder', e.target.checked)} className="w-4 h-4 accent-purple-600" /><span className="text-sm text-slate-300 flex items-center gap-1"><Crown className="h-3.5 w-3.5 text-yellow-500" /> Mark as Founder</span></label>
                <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={form.is_featured} onChange={e => update('is_featured', e.target.checked)} className="w-4 h-4 accent-purple-600" /><span className="text-sm text-slate-300 flex items-center gap-1"><Star className="h-3.5 w-3.5 text-purple-400" /> Featured</span></label>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowModal(false)} className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-semibold py-2.5 rounded-xl transition-colors">Cancel</button>
              <button onClick={handleSave} disabled={saving} className="flex-1 flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold py-2.5 rounded-xl transition-colors disabled:opacity-50">{saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}{editingId ? 'Update' : 'Add'} Member</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
