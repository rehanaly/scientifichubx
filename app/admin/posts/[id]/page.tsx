'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Save, Eye, Loader2 } from 'lucide-react';
import { supabase, Post, Category, Author } from '@/lib/supabase';
import MediaUpload from '@/components/admin/MediaUpload';

function generateSlug(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-').trim();
}

export default function PostEditorPage() {
  const router = useRouter();
  const params = useParams();
  const isNew = params.id === 'new';
  const postId = isNew ? null : params.id as string;

  const [form, setForm] = useState({
    title: '', slug: '', excerpt: '', content: '', featured_image: '',
    video_url: '',
    status: 'draft', featured: false, trending: false, reading_time: 5,
    seo_title: '', meta_description: '', author_id: '', category_id: '',
  });
  const [categories, setCategories] = useState<Category[]>([]);
  const [authors, setAuthors] = useState<Author[]>([]);
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    async function init() {
      const [catRes, authRes] = await Promise.all([
        supabase.from('categories').select('*').eq('type', 'blog').order('name'),
        supabase.from('authors').select('*').order('name'),
      ]);
      setCategories((catRes.data as Category[]) || []);
      setAuthors((authRes.data as Author[]) || []);

      if (postId) {
        const { data } = await supabase.from('posts').select('*').eq('id', postId).maybeSingle();
        if (data) {
          const p = data as Post;
          setForm({
            title: p.title || '',
            slug: p.slug || '',
            excerpt: p.excerpt || '',
            content: p.content || '',
            featured_image: p.featured_image || '',
            video_url: p.video_url || '',
            status: p.status || 'draft',
            featured: p.featured || false,
            trending: p.trending || false,
            reading_time: p.reading_time || 5,
            seo_title: p.seo_title || '',
            meta_description: p.meta_description || '',
            author_id: p.author_id || '',
            category_id: p.category_id || '',
          });
        }
        setLoading(false);
      }
    }
    init();
  }, [postId]);

  const update = (field: string, val: any) => setForm((f) => ({ ...f, [field]: val }));

  const handleSave = async (publishNow = false) => {
    if (!form.title.trim()) { setError('Title is required'); return; }
    setSaving(true);
    setError('');

    const payload = {
      ...form,
      slug: form.slug || generateSlug(form.title),
      status: publishNow ? 'published' : form.status,
      published_at: publishNow ? new Date().toISOString() : undefined,
      updated_at: new Date().toISOString(),
      author_id: form.author_id || null,
      category_id: form.category_id || null,
    };

    let result;
    if (postId) {
      result = await supabase.from('posts').update(payload).eq('id', postId);
    } else {
      result = await supabase.from('posts').insert(payload).select().single();
    }

    if (result.error) {
      setError(result.error.message);
      setSaving(false);
      return;
    }

    if (isNew && result.data) {
      router.replace(`/admin/posts/${(result.data as any).id}`);
    } else {
      setSaving(false);
    }
  };

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
    </div>
  );

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <Link href="/admin/posts" className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors">
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div>
            <h1 className="text-xl font-bold text-white font-display">{isNew ? 'New Post' : 'Edit Post'}</h1>
            {!isNew && <p className="text-slate-400 text-xs mt-0.5">Post ID: {postId}</p>}
          </div>
        </div>
        <div className="flex gap-2">
          {!isNew && form.status === 'published' && (
            <Link
              href={`/blogs/${form.slug}`}
              target="_blank"
              className="flex items-center gap-1.5 text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-2 rounded-xl transition-colors"
            >
              <Eye className="h-3.5 w-3.5" />
              Preview
            </Link>
          )}
          <button
            onClick={() => handleSave(false)}
            disabled={saving}
            className="flex items-center gap-1.5 text-xs bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-xl transition-colors disabled:opacity-50"
          >
            {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
            Save Draft
          </button>
          <button
            onClick={() => handleSave(true)}
            disabled={saving}
            className="flex items-center gap-1.5 text-xs bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl transition-colors disabled:opacity-50"
          >
            <Save className="h-3.5 w-3.5" />
            Publish
          </button>
        </div>
      </div>

      {error && <div className="mb-4 p-3 rounded-xl bg-red-900/30 border border-red-800 text-red-400 text-sm">{error}</div>}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main */}
        <div className="lg:col-span-2 space-y-5">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5">Title *</label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => { update('title', e.target.value); if (!form.slug) update('slug', generateSlug(e.target.value)); }}
                placeholder="Post title..."
                className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 text-sm outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5">Slug</label>
              <input
                type="text"
                value={form.slug}
                onChange={(e) => update('slug', e.target.value)}
                placeholder="url-friendly-slug"
                className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-slate-300 placeholder-slate-500 text-sm outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5">Excerpt</label>
              <textarea
                rows={3}
                value={form.excerpt}
                onChange={(e) => update('excerpt', e.target.value)}
                placeholder="Brief summary of the post..."
                className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 text-sm outline-none focus:border-blue-500 resize-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5">Content (Markdown supported)</label>
              <textarea
                rows={20}
                value={form.content}
                onChange={(e) => update('content', e.target.value)}
                placeholder="# Heading&#10;&#10;Write your content here with Markdown syntax..."
                className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 text-sm outline-none focus:border-blue-500 resize-y font-mono"
              />
            </div>
          </div>

          {/* SEO */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
            <h3 className="text-sm font-semibold text-white">SEO Settings</h3>
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5">SEO Title</label>
              <input type="text" value={form.seo_title} onChange={(e) => update('seo_title', e.target.value)} placeholder="SEO optimized title..." className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 text-sm outline-none focus:border-blue-500" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5">Meta Description</label>
              <textarea rows={2} value={form.meta_description} onChange={(e) => update('meta_description', e.target.value)} placeholder="Meta description for search engines..." className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 text-sm outline-none focus:border-blue-500 resize-none" />
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
            <h3 className="text-sm font-semibold text-white">Post Settings</h3>
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5">Status</label>
              <select value={form.status} onChange={(e) => update('status', e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-blue-500">
                <option value="draft">Draft</option>
                <option value="published">Published</option>
                <option value="scheduled">Scheduled</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5">Category</label>
              <select value={form.category_id} onChange={(e) => update('category_id', e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-blue-500">
                <option value="">Select category</option>
                {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5">Author</label>
              <select value={form.author_id} onChange={(e) => update('author_id', e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-blue-500">
                <option value="">Select author</option>
                {authors.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
              </select>
            </div>
            <MediaUpload label="Featured Image" value={form.featured_image} onChange={(v) => update('featured_image', v)} mediaType="image" />
            <MediaUpload label="Video" value={form.video_url} onChange={(v) => update('video_url', v)} mediaType="video" />
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5">Reading Time (minutes)</label>
              <input type="number" min={1} value={form.reading_time} onChange={(e) => update('reading_time', parseInt(e.target.value))} className="w-full px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-blue-500" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.featured} onChange={(e) => update('featured', e.target.checked)} className="w-4 h-4 accent-blue-600" />
                <span className="text-sm text-slate-300">Featured post</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.trending} onChange={(e) => update('trending', e.target.checked)} className="w-4 h-4 accent-blue-600" />
                <span className="text-sm text-slate-300">Mark as trending</span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
