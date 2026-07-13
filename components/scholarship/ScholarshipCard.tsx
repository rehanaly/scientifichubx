import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Calendar, GraduationCap, Award, ExternalLink, Bookmark } from 'lucide-react';
import { Scholarship } from '@/lib/supabase';

function formatDeadline(dateStr: string | null) {
  if (!dateStr) return 'Open';
  const date = new Date(dateStr);
  const now = new Date();
  const diff = date.getTime() - now.getTime();
  const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
  if (days < 0) return 'Expired';
  if (days === 0) return 'Today';
  if (days <= 7) return `${days}d left`;
  if (days <= 30) return `${Math.ceil(days / 7)}w left`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

const fundingLabels: Record<string, string> = {
  fully_funded: 'Fully Funded',
  partial: 'Partial',
  tuition_only: 'Tuition Only',
  stipend_only: 'Stipend Only',
};

const degreeLabels: Record<string, string> = {
  undergraduate: 'Undergraduate',
  masters: "Master's",
  phd: 'PhD',
  postdoc: 'Postdoc',
  exchange: 'Exchange',
  any: 'Any Level',
};

export function ScholarshipCard({ scholarship }: { scholarship: Scholarship }) {
  const deadline = formatDeadline(scholarship.deadline);
  const isUrgent = scholarship.deadline && (() => {
    const days = Math.ceil((new Date(scholarship.deadline!).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
    return days >= 0 && days <= 30;
  })();

  return (
    <article className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden card-hover shadow-sm">
      <div className="relative h-44 overflow-hidden">
        <Image
          src={scholarship.featured_image || 'https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg'}
          alt={scholarship.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          {scholarship.funding_type === 'fully_funded' && (
            <span className="bg-emerald-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
              FULLY FUNDED
            </span>
          )}
          {scholarship.featured && scholarship.funding_type !== 'fully_funded' && (
            <span className="bg-blue-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
              FEATURED
            </span>
          )}
        </div>

        {/* Deadline badge */}
        <div className={`absolute top-3 right-3 text-[10px] font-bold px-2.5 py-1 rounded-full ${
          isUrgent ? 'bg-red-500 text-white' : 'bg-black/40 backdrop-blur-sm text-white'
        }`}>
          {deadline}
        </div>

        {/* Country */}
        {scholarship.host_country && (
          <div className="absolute bottom-3 left-3 flex items-center gap-1 text-white text-xs">
            <MapPin className="h-3 w-3" />
            {scholarship.host_country}
          </div>
        )}
      </div>

      <div className="p-5">
        <div className="flex items-start gap-2 mb-3">
          <div className="flex-1">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2 leading-snug font-display">
              {scholarship.title}
            </h3>
            {scholarship.host_university && (
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{scholarship.host_university}</p>
            )}
          </div>
        </div>

        <p className="text-slate-500 dark:text-slate-400 text-xs line-clamp-2 mb-4 leading-relaxed">
          {scholarship.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          <span className="badge-blue text-[10px]">
            {degreeLabels[scholarship.degree_level || ''] || scholarship.degree_level}
          </span>
          <span className={`text-[10px] font-semibold px-2.5 py-1 rounded-full border ${
            scholarship.funding_type === 'fully_funded'
              ? 'badge-emerald'
              : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
          }`}>
            {fundingLabels[scholarship.funding_type || ''] || scholarship.funding_type}
          </span>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Link
            href={`/scholarships/${scholarship.slug}`}
            className="flex-1 text-center bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold py-2.5 rounded-xl transition-colors"
          >
            View Details
          </Link>
          {scholarship.official_link && (
            <a
              href={scholarship.official_link}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-300 transition-colors"
            >
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function ScholarshipCardSkeleton() {
  return (
    <div className="animate-pulse rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800">
      <div className="h-44 bg-slate-200 dark:bg-slate-700" />
      <div className="p-5 space-y-3">
        <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-4/5" />
        <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-full" />
        <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-2/3" />
        <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded-xl w-full mt-4" />
      </div>
    </div>
  );
}
