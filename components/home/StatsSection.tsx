'use client';

import { useEffect, useState } from 'react';
import { FileText, GraduationCap, Globe, Users } from 'lucide-react';

const stats = [
  { label: 'Science Articles', value: 500, suffix: '+', icon: FileText, color: 'text-blue-600', bg: 'bg-blue-50 dark:bg-blue-950/50' },
  { label: 'Scholarships Listed', value: 300, suffix: '+', icon: GraduationCap, color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-950/50' },
  { label: 'Countries Covered', value: 80, suffix: '+', icon: Globe, color: 'text-orange-500', bg: 'bg-orange-50 dark:bg-orange-950/50' },
  { label: 'Monthly Visitors', value: 50, suffix: 'K+', icon: Users, color: 'text-purple-600', bg: 'bg-purple-50 dark:bg-purple-950/50' },
];

function useCountUp(target: number, duration = 2000) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!started) return;
    const start = Date.now();
    const step = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [started, target, duration]);

  return { count, start: () => setStarted(true) };
}

function StatCard({ stat, delay }: { stat: typeof stats[0]; delay: number }) {
  const { count, start } = useCountUp(stat.value, 2000);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setVisible(true);
      start();
    }, delay);
    return () => clearTimeout(timeout);
  }, [delay]);

  return (
    <div
      className={`text-center transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
    >
      <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl ${stat.bg} mb-4 mx-auto`}>
        <stat.icon className={`h-7 w-7 ${stat.color}`} />
      </div>
      <div className="text-4xl font-bold text-slate-900 dark:text-white font-display">
        {count}{stat.suffix}
      </div>
      <div className="text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">{stat.label}</div>
    </div>
  );
}

export default function StatsSection() {
  return (
    <section className="section-padding bg-white dark:bg-slate-950 border-y border-slate-100 dark:border-slate-800">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white font-display">
            Trusted by the Global Science Community
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm md:text-base">
            Numbers that speak to our impact and reach
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} delay={i * 150} />
          ))}
        </div>
      </div>
    </section>
  );
}
