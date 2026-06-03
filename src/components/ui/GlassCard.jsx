import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

export default function GlassCard({ children, className, animate = true, delay = 0, hover = false, neon = false, ...props }) {
  const Comp = animate ? motion.div : 'div';
  const animProps = animate ? {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, delay, ease: [0.4, 0, 0.2, 1] },
  } : {};

  return (
    <Comp
      className={cn(
        'glass p-6 transition-all duration-300',
        hover && 'hover:shadow-lg hover:-translate-y-0.5 cursor-pointer',
        neon && 'neon-border',
        className
      )}
      {...animProps}
      {...props}
    >
      {children}
    </Comp>
  );
}
