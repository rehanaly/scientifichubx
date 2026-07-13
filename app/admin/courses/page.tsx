'use client';

import { useEffect, useState } from 'react';
import { Plus, Trash2, Edit, X, Loader2, Save, Star, Calendar, FlaskConical, Filter } from 'lucide-react';
import { supabase, CourseWorkshop, generateSlug } from '@/lib/supabase';
import MediaUpload from '@/components/admin/MediaUpload';

const emptyForm = {
  title: '', description: '', instructor: '', type: 'course', category: '', level: 'beginner',
  duration: '', start_date: '', end_date: '', registration_link: '', price: 'Free',
  image_url: '', video_url: '', status: 'upcoming', featured: false,
};

export default function AdminCoursesPage() {
  const [courses, setCourses] = useState<CourseWorkshop[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [filterType, setFilterType] = useState<string>('all');

  useEffect(() => { load(); }, []);

  async function load() {
    setLoading(true);
    const { data } = await supabase.from('courses_workshops').select('*').order('created_at', { ascending: false });
    setCourses((data as CourseWorkshop[]) || []);
    setLoading(false);
  }

  function openAdd() { setForm(emptyForm); setEditingId(null); setShowModal(true); }
  function openEdit(c: CourseWorkshop) {
    setForm({
      title: c.title, description: c.description || '', instructor: c.instructor || '', type: c.type,
      category: c.category || '', level: c.level || 'beginner', duration: c.duration || '',
      start_date: c.start_date || '', end_date: c.end_date || '', registration_link: c.registration_link || '',
      price: c.price || 'Free', image_url: c.image_url || '', video_url: c.video_url || '', status: c.status, featured: c.featured,
    });
    setEditingId(c.id); setShowModal(true);
  }

  async function handleSave() {
    if (!form.title.trim()) return;
    setSaving(true);
    const payload = {
      ...form,
      slug: generateSlug(form.title),
      start_date: form.start_date || null,
      end_date: form.end_date || null,
    };
    if (editingId) {
      await supabase.from('courses_workshops').update(payload).eq('id', editingId);
    } else {
      await supabase.from('courses_workshops').insert(payload);
    }
    setSaving(false); setShowModal(false); load();
  }

  async function remove(id: string) {
    if (!confirm('Delete this course/workshop?')) return;
    await supabase.from('courses_workshops').delete().eq('id', id);
    setCourses(p => p.filter(c => c.id !== id));
  }

  const update = (f: string, v: any) => setForm(p => ({ ...p, [f]: v }));
  const statusColors: Record<string, string> = { upcoming: 'bg-blue-900/50 text-blue-400', ongoing: 'bg-green-900/50 text-green-400', completed: 'bg-slate-700 text-slate-400', cancelled: 'bg-red-900/50 text-red-400' };
  const filtered = filterType === 'all' ? courses : courses.filter(c => c.type === filterType);

  return (
    <div>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div><h1 className="text-2xl font-bold text-white font-display">Courses & Workshops</h1><p className="text-slate-400 text-sm mt-1">Manage educational courses and hands-on workshops</p></div>
        <button onClick={openAdd} className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors"><Plus className="h-4 w-4" /> Add Course</button>
      </div>

      {/* Type filter */}
      <div className="flex gap-1 mb-4 p-1 bg-slate-900 border border-slate-800 rounded-xl w-fit">
        {['all', 'course', 'workshop'].map(t => (
          <button key={t} onClick={() => setFilterType(t)} className={`px-4 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors ${filterType === t ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}>{t}</button>
        ))}
      </div>

      {loading ? <div className="flex justify-center h-40 items-center"><Loader2 className="h-8 w-8 animate-spin text-indigo-500" /></div> : filtered.length === 0 ? (
        <div className="text-center py-16 bg-slate-900 border border-slate-800 rounded-2xl"><FlaskConical className="h-10 w-10 text-slate-600 mx-auto mb-3" /><p className="text-slate-500 text-sm">No courses or workshops yet.</p></div>
      ) : (
        <div className="space-y-3">
          {filtered.map(c => (
            <div key={c.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center gap-4 hover:border-slate-700 transition-colors">
              <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-800 shrink-0">{c.image_url ? <img src={c.image_url} alt={c.title} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center"><FlaskConical className="h-6 w-6 text-slate-600" /></div>}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-900/50 text-indigo-400">{c.type.toUpperCase()}</span>
                  {c.featured && <Star className="h-3 w-3 text-indigo-400 fill-indigo-400 shrink-0" />}
                  <h3 className="font-semibold text-sm text-white truncate">{c.title}</h3>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
                  {c.instructor && <span>{c.instructor}</span>}
                  {c.category && <span>{c.category}</span>}
                  {c.level && <span className="capitalize">{c.level}</span>}
                  {c.start_date && <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{new Date(c.start_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>}
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${statusColors[c.status]}`}>{c.status.toUpperCase()}</span>
                </div>
              </div>
              <div className="flex gap-2 shrink-0">
                <button onClick={() => openEdit(c)} className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"><Edit className="h-3.5 w-3.5" /></button>
                <button onClick={() => remove(c.id)} className="p-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-900/30 transition-colors"><Trash2 className="h-3.5 w-3.5" /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4" onClick={() => setShowModal(false)}>
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5"><h2 className="text-lg font-bold text-white font-display">{editingId ? 'Edit' : 'Add'} Course/Workshop</h2><button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-white"><X className="h-5 w-5" /></button></div>
            <div className="space-y-4">
              <div><label className="block text-xs font-semibold text-slate-400 mb-1.5">Title *</label><input type="text" value={form.title} onChange={e => update('title', e.target.value)} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-indigo-500" /></div>
              <div><label className="block text-xs font-semibold text-slate-400 mb-1.5">Description</label><textarea rows={3} value={form.description} onChange={e => update('description', e.target.value)} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-indigo-500 resize-none" /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="block text-xs font-semibold text-slate-400 mb-1.5">Instructor</label><input type="text" value={form.instructor} onChange={e => update('instructor', e.target.value)} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-indigo-500" /></div>
                <div><label className="block text-xs font-semibold text-slate-400 mb-1.5">Type</label><select value={form.type} onChange={e => update('type', e.target.value)} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-indigo-500"><option value="course">Course</option><option value="workshop">Workshop</option></select></div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="block text-xs font-semibold text-slate-400 mb-1.5">Category</label><input type="text" value={form.category} onChange={e => update('category', e.target.value)} placeholder="Bioinformatics" className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-indigo-500" /></div>
                <div><label className="block text-xs font-semibold text-slate-400 mb-1.5">Level</label><select value={form.level} onChange={e => update('level', e.target.value)} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-indigo-500"><option value="beginner">Beginner</option><option value="intermediate">Intermediate</option><option value="advanced">Advanced</option></select></div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div><label className="block text-xs font-semibold text-slate-400 mb-1.5">Duration</label><input type="text" value={form.duration} onChange={e => update('duration', e.target.value)} placeholder="6 weeks" className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-indigo-500" /></div>
                <div><label className="block text-xs font-semibold text-slate-400 mb-1.5">Start Date</label><input type="date" value={form.start_date} onChange={e => update('start_date', e.target.value)} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-indigo-500" /></div>
                <div><label className="block text-xs font-semibold text-slate-400 mb-1.5">End Date</label><input type="date" value={form.end_date} onChange={e => update('end_date', e.target.value)} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-indigo-500" /></div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="block text-xs font-semibold text-slate-400 mb-1.5">Price</label><input type="text" value={form.price} onChange={e => update('price', e.target.value)} placeholder="Free" className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-indigo-500" /></div>
                <div><label className="block text-xs font-semibold text-slate-400 mb-1.5">Status</label><select value={form.status} onChange={e => update('status', e.target.value)} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-indigo-500"><option value="upcoming">Upcoming</option><option value="ongoing">Ongoing</option><option value="completed">Completed</option><option value="cancelled">Cancelled</option></select></div>
              </div>
              <div><label className="block text-xs font-semibold text-slate-400 mb-1.5">Registration Link</label><input type="url" value={form.registration_link} onChange={e => update('registration_link', e.target.value)} placeholder="https://..." className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-indigo-500" /></div>
              <MediaUpload label="Cover Image" value={form.image_url} onChange={v => update('image_url', v)} mediaType="image" />
              <MediaUpload label="Preview Video" value={form.video_url} onChange={v => update('video_url', v)} mediaType="video" />
              <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={form.featured} onChange={e => update('featured', e.target.checked)} className="w-4 h-4 accent-indigo-600" /><span className="text-sm text-slate-300 flex items-center gap-1"><Star className="h-3.5 w-3.5 text-indigo-400" /> Featured (shown on homepage)</span></label>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowModal(false)} className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-semibold py-2.5 rounded-xl transition-colors">Cancel</button>
              <button onClick={handleSave} disabled={saving} className="flex-1 flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold py-2.5 rounded-xl transition-colors disabled:opacity-50">{saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}{editingId ? 'Update' : 'Add'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
