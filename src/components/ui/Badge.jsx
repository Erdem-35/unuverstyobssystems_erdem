import React from 'react';
import { cn } from '../../lib/utils';

const variants = {
  success: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
  warning: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
  danger: 'bg-red-500/10 text-red-500 border-red-500/20',
  info: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
  purple: 'bg-purple-500/10 text-purple-500 border-purple-500/20',
  default: 'bg-gray-500/10 text-gray-400 border-gray-500/20',
};

export default function Badge({ children, variant = 'default', size = 'sm', dot = false, className }) {
  return (
    <span className={cn(
      'inline-flex items-center gap-1.5 font-semibold border rounded-full',
      size === 'sm' ? 'px-2.5 py-0.5 text-xs' : 'px-3 py-1 text-sm',
      variants[variant] || variants.default,
      className
    )}>
      {dot && <span className={cn('w-1.5 h-1.5 rounded-full', `bg-current`)} />}
      {children}
    </span>
  );
}
