'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, ArrowRight, GraduationCap, BookOpen, Globe, Sparkles } from 'lucide-react';
import { useRouter } from 'next/navigation';

const headlines = [
  'Bioinformatics & Genomics',
  'AI in Healthcare',
  'Drug Discovery',
  'Global Scholarships',
  'Research Opportunities',
];

export default function HeroSection() {
  const [currentHeadline, setCurrentHeadline] = useState(0);
  const [query, setQuery] = useState('');
  const router = useRouter();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHeadline((prev) => (prev + 1) % headlines.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) router.push(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden animated-bg noise-overlay">
      {/* Grid background */}
      <div className="absolute inset-0 hero-grid opacity-100" />

      {/* Floating orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-blue-600/20 blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-emerald-500/15 blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-blue-500/5 blur-3xl" />

      {/* DNA Helix SVG decoration */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 opacity-10 hidden xl:block">
        <svg width="120" height="400" viewBox="0 0 120 400">
          {Array.from({ length: 20 }).map((_, i) => (
            <g key={i}>
              <ellipse cx={60 + Math.sin(i * 0.7) * 45} cy={i * 20 + 10} rx="8" ry="4" fill="#2563EB" opacity="0.8" />
              <ellipse cx={60 - Math.sin(i * 0.7) * 45} cy={i * 20 + 10} rx="8" ry="4" fill="#10B981" opacity="0.8" />
              {i < 19 && (
                <line
                  x1={60 + Math.sin(i * 0.7) * 45}
                  y1={i * 20 + 10}
                  x2={60 - Math.sin(i * 0.7) * 45}
                  y2={i * 20 + 10}
                  stroke="#4B5563"
                  strokeWidth="1"
                  opacity="0.5"
                />
              )}
            </g>
          ))}
        </svg>
      </div>

      {/* Molecule decoration left */}
      <div className="absolute left-8 top-1/3 opacity-10 hidden xl:block">
        <svg width="200" height="200" viewBox="0 0 200 200">
          <circle cx="100" cy="100" r="15" fill="#2563EB" />
          <circle cx="50" cy="60" r="10" fill="#10B981" />
          <circle cx="150" cy="60" r="10" fill="#10B981" />
          <circle cx="40" cy="140" r="10" fill="#10B981" />
          <circle cx="160" cy="140" r="10" fill="#10B981" />
          <circle cx="100" cy="170" r="10" fill="#10B981" />
          <line x1="100" y1="100" x2="50" y2="60" stroke="#4B5563" strokeWidth="2" />
          <line x1="100" y1="100" x2="150" y2="60" stroke="#4B5563" strokeWidth="2" />
          <line x1="100" y1="100" x2="40" y2="140" stroke="#4B5563" strokeWidth="2" />
          <line x1="100" y1="100" x2="160" y2="140" stroke="#4B5563" strokeWidth="2" />
          <line x1="100" y1="100" x2="100" y2="170" stroke="#4B5563" strokeWidth="2" />
        </svg>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-semibold px-4 py-2 rounded-full mb-8 backdrop-blur-sm">
          <Sparkles className="h-3.5 w-3.5" />
          Trusted by 50,000+ Scientists & Researchers Worldwide
        </div>

        {/* Main headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6 font-display">
          Empowering Future Scientists
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
            Through Research &
          </span>
          <br />
          Global Opportunities
        </h1>

        {/* Rotating subtitle */}
        <div className="h-8 mb-6 overflow-hidden">
          <p
            key={currentHeadline}
            className="text-slate-300 text-lg md:text-xl font-medium animate-fade-up"
          >
            Explore the world of{' '}
            <span className="text-blue-400 font-semibold">{headlines[currentHeadline]}</span>
          </p>
        </div>

        <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
          Your premier destination for science blogs, fully funded scholarships, research internships, and academic opportunities across the globe.
        </p>

        {/* Search bar */}
        <form onSubmit={handleSearch} className="flex items-center gap-2 max-w-2xl mx-auto mb-10 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-2 shadow-2xl">
          <Search className="ml-2 h-5 w-5 text-slate-400 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles, scholarships, internships..."
            className="flex-1 bg-transparent text-white placeholder-slate-400 text-sm outline-none px-2 py-1"
          />
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors shrink-0"
          >
            Search
          </button>
        </form>

        {/* CTA Buttons */}
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/scholarships"
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-7 py-3.5 rounded-xl transition-all duration-200 shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:-translate-y-0.5 text-sm md:text-base"
          >
            <GraduationCap className="h-5 w-5" />
            Explore Scholarships
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/blogs"
            className="flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold px-7 py-3.5 rounded-xl transition-all duration-200 border border-white/20 hover:-translate-y-0.5 text-sm md:text-base"
          >
            <BookOpen className="h-5 w-5" />
            Read Blogs
          </Link>
          <Link
            href="/internships"
            className="flex items-center gap-2 bg-emerald-500/20 hover:bg-emerald-500/30 backdrop-blur-sm text-emerald-300 font-semibold px-7 py-3.5 rounded-xl transition-all duration-200 border border-emerald-500/30 hover:-translate-y-0.5 text-sm md:text-base"
          >
            <Globe className="h-5 w-5" />
            Latest Opportunities
          </Link>
        </div>

        {/* Scroll indicator */}
        <div className="mt-16 flex flex-col items-center gap-2 text-slate-500 text-xs">
          <span>Scroll to explore</span>
          <div className="w-px h-8 bg-gradient-to-b from-slate-500 to-transparent animate-pulse" />
        </div>
      </div>
    </section>
  );
}
