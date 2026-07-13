'use client';

import { useEffect, useState } from 'react';
import { Save, Loader2, CheckCircle, Settings as SettingsIcon, Share2, Phone, Home, Megaphone, Users } from 'lucide-react';
import { supabase, SiteConfig } from '@/lib/supabase';
import MediaUpload from '@/components/admin/MediaUpload';

type TabId = 'site' | 'social' | 'contact' | 'homepage' | 'community' | 'ads';

const tabs: { id: TabId; label: string; icon: typeof SettingsIcon }[] = [
  { id: 'site', label: 'Site Info', icon: SettingsIcon },
  { id: 'social', label: 'Social Media', icon: Share2 },
  { id: 'contact', label: 'Contact & WhatsApp', icon: Phone },
  { id: 'community', label: 'Community', icon: Users },
  { id: 'ads', label: 'Ads', icon: Megaphone },
  { id: 'homepage', label: 'Homepage', icon: Home },
];

const configFields: Record<TabId, { key: string; label: string; type?: string; placeholder?: string }[]> = {
  site: [
    { key: 'site_name', label: 'Site Name', placeholder: 'ScientificHubX' },
    { key: 'site_logo', label: 'Site Logo', type: 'media-image', placeholder: '' },
    { key: 'site_description', label: 'Site Description', type: 'textarea', placeholder: 'Empowering Future Scientists...' },
    { key: 'footer_about', label: 'Footer About Text', type: 'textarea', placeholder: 'About your site...' },
  ],
  social: [
    { key: 'linkedin_url', label: 'LinkedIn URL', placeholder: 'https://linkedin.com/...' },
    { key: 'youtube_url', label: 'YouTube URL', placeholder: 'https://youtube.com/...' },
    { key: 'instagram_url', label: 'Instagram URL', placeholder: 'https://instagram.com/...' },
    { key: 'facebook_url', label: 'Facebook URL', placeholder: 'https://facebook.com/...' },
    { key: 'github_url', label: 'GitHub URL', placeholder: 'https://github.com/...' },
  ],
  contact: [
    { key: 'contact_email', label: 'Contact Email', placeholder: 'contact@scientifichubx.com' },
    { key: 'contact_phone', label: 'Contact Phone', placeholder: '+1 (555) 000-0000' },
    { key: 'whatsapp_number', label: 'WhatsApp Number', placeholder: '+1 (555) 000-0000' },
    { key: 'contact_address', label: 'Address / Location', placeholder: 'Global Science Community' },
    { key: 'google_maps_embed', label: 'Google Maps Embed URL', type: 'textarea', placeholder: 'https://www.google.com/maps/embed?...' },
  ],
  community: [
    { key: 'community_popup_enabled', label: 'Show Community Popup', type: 'toggle', placeholder: '' },
    { key: 'community_popup_title', label: 'Popup Title', placeholder: 'Join Our Scientific Community' },
    { key: 'community_popup_text', label: 'Popup Text', type: 'textarea', placeholder: 'Connect with thousands of researchers...' },
    { key: 'community_whatsapp_url', label: 'WhatsApp Community Link', placeholder: 'https://chat.whatsapp.com/...' },
    { key: 'community_linkedin_url', label: 'LinkedIn Group/Page URL', placeholder: 'https://linkedin.com/...' },
    { key: 'community_youtube_url', label: 'YouTube Channel URL', placeholder: 'https://youtube.com/...' },
    { key: 'community_instagram_url', label: 'Instagram URL', placeholder: 'https://instagram.com/...' },
    { key: 'community_facebook_url', label: 'Facebook Group URL', placeholder: 'https://facebook.com/...' },
    { key: 'community_github_url', label: 'GitHub Organization URL', placeholder: 'https://github.com/...' },
  ],
  ads: [
    { key: 'ads_enabled', label: 'Enable Ads', type: 'toggle', placeholder: '' },
    { key: 'ads_banner_text', label: 'Banner Ad Text', type: 'textarea', placeholder: 'Your promotional text...' },
    { key: 'ads_banner_url', label: 'Banner Ad Click URL', placeholder: 'https://example.com/promo' },
    { key: 'ads_banner_image', label: 'Banner Ad Image', type: 'media-image', placeholder: '' },
    { key: 'ads_sidebar_text', label: 'Sidebar Ad Text', type: 'textarea', placeholder: 'Your promotional text...' },
    { key: 'ads_sidebar_url', label: 'Sidebar Ad Click URL', placeholder: 'https://example.com/promo' },
    { key: 'ads_sidebar_image', label: 'Sidebar Ad Image', type: 'media-image', placeholder: '' },
  ],
  homepage: [
    { key: 'hero_headline', label: 'Hero Headline', type: 'textarea', placeholder: 'Empowering Future Scientists...' },
    { key: 'hero_subtext', label: 'Hero Subtext', type: 'textarea', placeholder: 'Your premier destination...' },
    { key: 'courses_section_enabled', label: 'Show Courses Section', type: 'toggle', placeholder: '' },
    { key: 'courses_section_title', label: 'Courses Section Title', placeholder: 'Courses & Workshops' },
    { key: 'courses_section_subtitle', label: 'Courses Section Subtitle', type: 'textarea', placeholder: 'Advance your research career...' },
  ],
};

export default function AdminSettingsPage() {
  const [activeTab, setActiveTab] = useState<TabId>('site');
  const [config, setConfig] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    supabase.from('site_config').select('*').then(({ data }) => {
      const map: Record<string, string> = {};
      (data as SiteConfig[])?.forEach((c) => { map[c.key] = c.value || ''; });
      setConfig(map);
      setLoading(false);
    });
  }, []);

  const handleSave = async () => {
    setSaving(true);
    setSaved(false);
    for (const [key, value] of Object.entries(config)) {
      await supabase.from('site_config').update({ value, updated_at: new Date().toISOString() }).eq('key', key);
    }
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  if (loading) return <div className="flex justify-center h-64 items-center"><Loader2 className="h-8 w-8 animate-spin text-blue-500" /></div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div><h1 className="text-2xl font-bold text-white font-display">Site Settings</h1><p className="text-slate-400 text-sm mt-1">Manage site config, social media, community, ads, and contact info</p></div>
        <div className="flex items-center gap-3">
          {saved && <span className="flex items-center gap-1.5 text-emerald-400 text-sm font-medium"><CheckCircle className="h-4 w-4" /> Saved!</span>}
          <button onClick={handleSave} disabled={saving} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors disabled:opacity-50">{saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />} Save Changes</button>
        </div>
      </div>

      <div className="flex gap-1 mb-6 bg-slate-900 border border-slate-800 rounded-2xl p-1.5 overflow-x-auto">
        {tabs.map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors whitespace-nowrap ${activeTab === tab.id ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}>
            <tab.icon className="h-4 w-4" /> {tab.label}
          </button>
        ))}
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <div className="space-y-5 max-w-2xl">
          {configFields[activeTab].map(field => (
            <div key={field.key}>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5">{field.label}</label>
              {field.type === 'toggle' ? (
                <button
                  type="button"
                  onClick={() => setConfig(p => ({ ...p, [field.key]: p[field.key] === 'true' ? 'false' : 'true' }))}
                  className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors ${config[field.key] === 'true' ? 'bg-blue-600' : 'bg-slate-700'}`}
                >
                  <span className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${config[field.key] === 'true' ? 'translate-x-6' : 'translate-x-1'}`} />
                </button>
              ) : field.type === 'textarea' ? (
                <textarea rows={3} value={config[field.key] || ''} onChange={e => setConfig(p => ({ ...p, [field.key]: e.target.value }))} placeholder={field.placeholder} className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 text-sm outline-none focus:border-blue-500 resize-none" />
              ) : field.type === 'media-image' ? (
                <MediaUpload value={config[field.key] || ''} onChange={v => setConfig(p => ({ ...p, [field.key]: v }))} mediaType="image" />
              ) : (
                <input type="text" value={config[field.key] || ''} onChange={e => setConfig(p => ({ ...p, [field.key]: e.target.value }))} placeholder={field.placeholder} className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 text-sm outline-none focus:border-blue-500" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
