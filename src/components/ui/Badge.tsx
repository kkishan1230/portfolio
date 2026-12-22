import type { ReactNode } from 'react';

export type BadgeVariant = 'neutral' | 'emerald' | 'amber' | 'sky' | 'rose' | 'outline';

export interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const badgeClasses: Record<BadgeVariant, string> = {
  neutral: 'bg-slate-900 text-slate-300 border border-slate-800',
  emerald: 'bg-emerald-400/10 text-emerald-300 border border-emerald-400/30',
  amber: 'bg-amber-400/10 text-amber-300 border border-amber-400/30',
  sky: 'bg-sky-400/10 text-sky-300 border border-sky-400/30',
  rose: 'bg-rose-400/10 text-rose-300 border border-rose-400/30',
  outline: 'bg-transparent text-slate-400 border border-slate-700',
};

export function Badge({ children, variant = 'neutral', className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium tracking-tight ${badgeClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
