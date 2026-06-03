import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

const iconBgs = {
  blue: 'bg-gradient-to-br from-blue-400 to-blue-600',
  purple: 'bg-gradient-to-br from-purple-400 to-purple-600',
  emerald: 'bg-gradient-to-br from-emerald-400 to-emerald-600',
  amber: 'bg-gradient-to-br from-amber-400 to-amber-600',
  rose: 'bg-gradient-to-br from-rose-400 to-rose-600',
  cyan: 'bg-gradient-to-br from-cyan-400 to-cyan-600',
};

function AnimatedNumber({ value, duration = 1200 }) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    const num = typeof value === 'string' ? parseFloat(value) : value;
    if (isNaN(num)) { setDisplay(value); return; }
    let start = 0;
    const step = num / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= num) { setDisplay(num); clearInterval(timer); }
      else setDisplay(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [value, duration]);
  return <>{typeof value === 'string' && value.includes('.') ? Number(display).toFixed(2) : display}</>;
}

export default function StatCard({ icon: Icon, label, value, suffix = '', color = 'blue', trend, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.4, 0, 0.2, 1] }}
      className="glass p-5 flex items-center gap-4 group hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 cursor-default"
    >
      <div className={cn('w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg', iconBgs[color])}>
        <Icon size={22} />
      </div>
      <div className="flex flex-col min-w-0">
        <span className="text-2xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
          <AnimatedNumber value={value} />{suffix}
        </span>
        <span className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>{label}</span>
      </div>
      {trend && (
        <div className={cn('ml-auto text-xs font-semibold px-2 py-1 rounded-full', trend > 0 ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500')}>
          {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
        </div>
      )}
    </motion.div>
  );
}
