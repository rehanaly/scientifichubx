'use client';

import { useState, useRef, useCallback } from 'react';
import { Upload, X, Image as ImageIcon, Video, Link, Loader2, AlertCircle } from 'lucide-react';
import { supabase } from '@/lib/supabase';

type MediaType = 'image' | 'video' | 'both';

interface MediaUploadProps {
  value: string;
  onChange: (url: string) => void;
  label?: string;
  mediaType?: MediaType;
  accept?: string;
  className?: string;
}

export default function MediaUpload({
  value,
  onChange,
  label,
  mediaType = 'image',
  className = '',
}: MediaUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [mode, setMode] = useState<'upload' | 'url'>('upload');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const acceptAttr = mediaType === 'image' ? 'image/*' : mediaType === 'video' ? 'video/*' : 'image/*,video/*';
  const isImage = value && value.match(/\.(jpg|jpeg|png|gif|webp|svg|avif)$/i);
  const isVideo = value && value.match(/\.(mp4|webm|ogg|mov|avi|mkv)$/i);

  const handleFileSelect = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError('');
    setUploading(true);

    try {
      const isImg = file.type.startsWith('image/');
      const isVid = file.type.startsWith('video/');
      const maxSize = isImg ? 10 * 1024 * 1024 : 100 * 1024 * 1024;

      if (isImg && mediaType === 'video') {
        setError('Please select a video file.');
        setUploading(false);
        return;
      }
      if (isVid && mediaType === 'image') {
        setError('Please select an image file.');
        setUploading(false);
        return;
      }
      if (!isImg && !isVid) {
        setError('Please select a valid image or video file.');
        setUploading(false);
        return;
      }
      if (file.size > maxSize) {
        setError(`File too large. Max ${isImg ? '10MB' : '100MB'}.`);
        setUploading(false);
        return;
      }

      const ext = file.name.split('.').pop()?.toLowerCase() || 'bin';
      const folder = isImg ? 'images' : 'videos';
      const fileName = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 9)}.${ext}`;

      const { error: uploadError } = await supabase.storage
        .from('media')
        .upload(fileName, file, {
          cacheControl: '3600',
          upsert: false,
          contentType: file.type,
        });

      if (uploadError) throw uploadError;

      const { data: urlData } = supabase.storage.from('media').getPublicUrl(fileName);
      onChange(urlData.publicUrl);
    } catch (err: any) {
      setError(err.message || 'Upload failed. Please try again.');
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  }, [mediaType, onChange]);

  const handleRemove = () => {
    onChange('');
    setError('');
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = useCallback(async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const file = e.dataTransfer.files?.[0];
    if (!file) return;

    setError('');
    setUploading(true);

    try {
      const isImg = file.type.startsWith('image/');
      const isVid = file.type.startsWith('video/');

      if (isImg && mediaType === 'video') {
        setError('Please select a video file.');
        setUploading(false);
        return;
      }
      if (isVid && mediaType === 'image') {
        setError('Please select an image file.');
        setUploading(false);
        return;
      }
      if (!isImg && !isVid) {
        setError('Please select a valid image or video file.');
        setUploading(false);
        return;
      }

      const ext = file.name.split('.').pop()?.toLowerCase() || 'bin';
      const folder = isImg ? 'images' : 'videos';
      const fileName = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 9)}.${ext}`;

      const { error: uploadError } = await supabase.storage
        .from('media')
        .upload(fileName, file, {
          cacheControl: '3600',
          upsert: false,
          contentType: file.type,
        });

      if (uploadError) throw uploadError;

      const { data: urlData } = supabase.storage.from('media').getPublicUrl(fileName);
      onChange(urlData.publicUrl);
    } catch (err: any) {
      setError(err.message || 'Upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  }, [mediaType, onChange]);

  return (
    <div className={className}>
      {label && (
        <label className="block text-xs font-semibold text-slate-400 mb-1.5">{label}</label>
      )}

      {/* Mode toggle */}
      <div className="flex gap-1 mb-2 p-0.5 bg-slate-800/50 rounded-lg w-fit">
        <button
          type="button"
          onClick={() => setMode('upload')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
            mode === 'upload' ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Upload className="h-3 w-3" /> Upload
        </button>
        <button
          type="button"
          onClick={() => setMode('url')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
            mode === 'url' ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Link className="h-3 w-3" /> URL
        </button>
      </div>

      {/* Preview */}
      {value && (
        <div className="relative group mb-2 rounded-xl overflow-hidden border border-slate-700 bg-slate-800">
          {isVideo ? (
            <video src={value} controls className="w-full max-h-48 object-contain" />
          ) : isImage ? (
            <img src={value} alt="Preview" className="w-full max-h-48 object-cover" />
          ) : (
            <div className="flex items-center gap-2 p-4 text-slate-400 text-sm">
              {mediaType === 'video' ? <Video className="h-4 w-4" /> : <ImageIcon className="h-4 w-4" />}
              <span className="truncate">{value.split('/').pop()}</span>
            </div>
          )}
          <button
            type="button"
            onClick={handleRemove}
            className="absolute top-2 right-2 p-1.5 bg-black/70 hover:bg-red-600 text-white rounded-lg transition-colors opacity-0 group-hover:opacity-100"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Upload mode */}
      {mode === 'upload' && !value && (
        <div
          onClick={() => fileInputRef.current?.click()}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          className="cursor-pointer border-2 border-dashed border-slate-600 hover:border-blue-500 rounded-xl p-6 text-center transition-colors"
        >
          <input
            ref={fileInputRef}
            type="file"
            accept={acceptAttr}
            onChange={handleFileSelect}
            className="hidden"
          />
          {uploading ? (
            <div className="flex flex-col items-center gap-2">
              <Loader2 className="h-7 w-7 animate-spin text-blue-500" />
              <p className="text-xs text-slate-400">Uploading...</p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center">
                {mediaType === 'video' ? (
                  <Video className="h-5 w-5 text-slate-400" />
                ) : mediaType === 'both' ? (
                  <div className="flex">
                    <ImageIcon className="h-4 w-4 text-slate-400" />
                    <Video className="h-4 w-4 text-slate-400 -ml-1" />
                  </div>
                ) : (
                  <ImageIcon className="h-5 w-5 text-slate-400" />
                )}
              </div>
              <p className="text-xs text-slate-300 font-medium">
                Click to upload or drag & drop
              </p>
              <p className="text-[10px] text-slate-500">
                {mediaType === 'image' ? 'PNG, JPG, GIF, WebP up to 10MB' : mediaType === 'video' ? 'MP4, WebM, MOV up to 100MB' : 'Images up to 10MB, Videos up to 100MB'}
              </p>
            </div>
          )}
        </div>
      )}

      {/* URL mode */}
      {mode === 'url' && (
        <input
          type="url"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="https://example.com/image.jpg"
          className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-blue-500"
        />
      )}

      {/* Error */}
      {error && (
        <div className="flex items-center gap-1.5 mt-1.5 text-xs text-red-400">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          {error}
        </div>
      )}
    </div>
  );
}
