import Link from 'next/link';
import {
  Microscope, Dna, Brain, FlaskConical, Code,
  PenSquare, Database, Atom, Beaker, Network
} from 'lucide-react';

const topics = [
  { label: 'Bioinformatics', href: '/blogs?category=bioinformatics', icon: Dna, color: 'blue', count: '48 articles' },
  { label: 'AI in Healthcare', href: '/blogs?category=ai-healthcare', icon: Brain, color: 'purple', count: '32 articles' },
  { label: 'Genomics', href: '/blogs?category=genomics', icon: Microscope, color: 'cyan', count: '41 articles' },
  { label: 'Drug Discovery', href: '/blogs?category=drug-discovery', icon: FlaskConical, color: 'red', count: '27 articles' },
  { label: 'Python for Biology', href: '/blogs?category=python-biology', icon: Code, color: 'green', count: '35 articles' },
  { label: 'Research Writing', href: '/blogs?category=research-writing', icon: PenSquare, color: 'orange', count: '19 articles' },
  { label: 'Data Science', href: '/blogs?category=data-science', icon: Database, color: 'blue', count: '56 articles' },
  { label: 'Molecular Biology', href: '/blogs?category=molecular-biology', icon: Atom, color: 'pink', count: '38 articles' },
  { label: 'Biotechnology', href: '/blogs?category=biotechnology', icon: Beaker, color: 'emerald', count: '44 articles' },
  { label: 'Proteomics', href: '/blogs?category=proteomics', icon: Network, color: 'cyan', count: '22 articles' },
];

const colorMap: Record<string, string> = {
  blue: 'bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 border-blue-100 dark:border-blue-900/50 hover:bg-blue-100 dark:hover:bg-blue-950',
  purple: 'bg-purple-50 dark:bg-purple-950/50 text-purple-600 dark:text-purple-400 border-purple-100 dark:border-purple-900/50 hover:bg-purple-100 dark:hover:bg-purple-950',
  cyan: 'bg-cyan-50 dark:bg-cyan-950/50 text-cyan-600 dark:text-cyan-400 border-cyan-100 dark:border-cyan-900/50 hover:bg-cyan-100 dark:hover:bg-cyan-950',
  red: 'bg-red-50 dark:bg-red-950/50 text-red-600 dark:text-red-400 border-red-100 dark:border-red-900/50 hover:bg-red-100 dark:hover:bg-red-950',
  green: 'bg-green-50 dark:bg-green-950/50 text-green-600 dark:text-green-400 border-green-100 dark:border-green-900/50 hover:bg-green-100 dark:hover:bg-green-950',
  orange: 'bg-orange-50 dark:bg-orange-950/50 text-orange-600 dark:text-orange-400 border-orange-100 dark:border-orange-900/50 hover:bg-orange-100 dark:hover:bg-orange-950',
  pink: 'bg-pink-50 dark:bg-pink-950/50 text-pink-600 dark:text-pink-400 border-pink-100 dark:border-pink-900/50 hover:bg-pink-100 dark:hover:bg-pink-950',
  emerald: 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 border-emerald-100 dark:border-emerald-900/50 hover:bg-emerald-100 dark:hover:bg-emerald-950',
};

export default function TopicsSection() {
  return (
    <section className="section-padding bg-slate-50 dark:bg-slate-900">
      <div className="container-custom">
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="w-8 h-0.5 bg-blue-600 rounded" />
            <span className="text-blue-600 text-sm font-semibold uppercase tracking-wide">Explore Topics</span>
            <div className="w-8 h-0.5 bg-blue-600 rounded" />
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white font-display">
            Science Categories
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm max-w-xl mx-auto">
            Deep-dive into specialized science domains with expert articles, tutorials, and research insights
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
          {topics.map((topic) => (
            <Link
              key={topic.label}
              href={topic.href}
              className={`group flex flex-col items-center text-center p-4 md:p-5 rounded-2xl border transition-all duration-200 card-hover ${colorMap[topic.color]}`}
            >
              <div className="mb-3">
                <topic.icon className="h-7 w-7 mx-auto" />
              </div>
              <h3 className="font-semibold text-xs md:text-sm leading-snug mb-1">{topic.label}</h3>
              <span className="text-[10px] opacity-60">{topic.count}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
