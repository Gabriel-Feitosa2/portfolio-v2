import React from 'react';
import { Badge } from './Badge';

interface SectionHeadingProps {
  badge: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  badgeVariant?: 'cyan' | 'purple' | 'blue' | 'emerald' | 'amber';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  badge,
  title,
  subtitle,
  align = 'center',
  badgeVariant = 'cyan',
}) => {
  const isCenter = align === 'center';

  return (
    <div className={`mb-12 md:mb-16 ${isCenter ? 'text-center mx-auto max-w-3xl' : 'text-left'}`}>
      <div className={`inline-flex items-center gap-2 mb-3 ${isCenter ? 'justify-center' : 'justify-start'}`}>
        <Badge variant={badgeVariant} dot>
          {badge}
        </Badge>
      </div>

      <h2 className="text-3xl md:text-4xl lg:text-5xl font-black font-display tracking-tight text-white mb-4">
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-slate-400">
          {title}
        </span>
      </h2>

      {subtitle && (
        <p className="text-slate-400 text-sm md:text-base leading-relaxed max-w-2xl font-sans font-normal mx-auto">
          {subtitle}
        </p>
      )}

      {/* Cyber radar scan accent line */}
      <div className={`mt-6 flex items-center gap-3 ${isCenter ? 'justify-center' : 'justify-start'}`}>
        <div className="h-px w-12 bg-gradient-to-r from-transparent to-cyber-cyan" />
        <div className="w-1.5 h-1.5 rotate-45 bg-cyber-cyan shadow-[0_0_8px_#00f5d4]" />
        <div className="h-px w-24 bg-gradient-to-r from-cyber-cyan via-cyber-purple/50 to-transparent" />
      </div>
    </div>
  );
};
