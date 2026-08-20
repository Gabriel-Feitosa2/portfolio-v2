import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'cyan' | 'purple' | 'blue' | 'emerald' | 'amber' | 'neutral';
  size?: 'sm' | 'md';
  dot?: boolean;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'cyan',
  size = 'md',
  dot = false,
  className = '',
}) => {
  const variantStyles = {
    cyan: 'bg-cyber-cyan/10 text-cyber-cyan border-cyber-cyan/30 shadow-[0_0_10px_rgba(0,245,212,0.15)]',
    purple: 'bg-cyber-purple/10 text-cyber-purple border-cyber-purple/30 shadow-[0_0_10px_rgba(168,85,247,0.15)]',
    blue: 'bg-cyber-blue/10 text-cyber-blue border-cyber-blue/30 shadow-[0_0_10px_rgba(56,189,248,0.15)]',
    emerald: 'bg-cyber-emerald/10 text-cyber-emerald border-cyber-emerald/30 shadow-[0_0_10px_rgba(16,185,129,0.15)]',
    amber: 'bg-cyber-amber/10 text-cyber-amber border-cyber-amber/30 shadow-[0_0_10px_rgba(251,191,36,0.15)]',
    neutral: 'bg-slate-800/60 text-slate-300 border-slate-700/60',
  }[variant];

  const dotColors = {
    cyan: 'bg-cyber-cyan shadow-[0_0_8px_#00f5d4]',
    purple: 'bg-cyber-purple shadow-[0_0_8px_#a855f7]',
    blue: 'bg-cyber-blue shadow-[0_0_8px_#38bdf8]',
    emerald: 'bg-cyber-emerald shadow-[0_0_8px_#10b981]',
    amber: 'bg-cyber-amber shadow-[0_0_8px_#fbbf24]',
    neutral: 'bg-slate-400',
  }[variant];

  const sizeStyles = {
    sm: 'px-2 py-0.5 text-[10px] tracking-wider',
    md: 'px-2.5 py-1 text-xs tracking-wider',
  }[size];

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-mono uppercase font-medium rounded border backdrop-blur-sm ${sizeStyles} ${variantStyles} ${className}`}
    >
      {dot && (
        <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${dotColors}`} />
      )}
      {children}
    </span>
  );
};
