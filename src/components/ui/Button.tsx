import React from 'react';
import { playSciFiSound } from '../../utils/sound';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'purple';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  glow?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'right',
  glow = true,
  className = '',
  onClick,
  onMouseEnter,
  ...props
}) => {
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-xs tracking-wider',
    md: 'px-5 py-2.5 text-sm tracking-wider',
    lg: 'px-7 py-3.5 text-base tracking-widest font-semibold',
  }[size];

  const variantClasses = {
    primary: `bg-cyber-cyan text-space-950 font-bold hover:bg-cyan-300 active:bg-cyan-400 border border-cyber-cyan ${
      glow ? 'shadow-cyber-cyan hover:shadow-[0_0_25px_rgba(0,245,212,0.6)]' : ''
    }`,
    purple: `bg-cyber-purple text-white font-bold hover:bg-purple-400 active:bg-purple-500 border border-cyber-purple ${
      glow ? 'shadow-cyber-purple hover:shadow-[0_0_25px_rgba(168,85,247,0.6)]' : ''
    }`,
    secondary: 'bg-space-850 text-slate-200 border border-slate-700/80 hover:border-cyber-cyan/60 hover:text-cyber-cyan hover:bg-space-800',
    outline: 'bg-transparent text-cyber-cyan border border-cyber-cyan/60 hover:bg-cyber-cyan/10 hover:border-cyber-cyan hover:shadow-cyber-cyan',
    ghost: 'bg-transparent text-slate-300 hover:text-cyber-cyan hover:bg-space-800/60',
  }[variant];

  const handleMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
    playSciFiSound('hover');
    if (onMouseEnter) onMouseEnter(e);
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    playSciFiSound('click');
    if (onClick) onClick(e);
  };

  return (
    <button
      className={`relative group inline-flex items-center justify-center gap-2 rounded-sm uppercase transition-all duration-300 font-mono focus:outline-none focus:ring-2 focus:ring-cyber-cyan/50 disabled:opacity-50 disabled:cursor-not-allowed ${sizeClasses} ${variantClasses} ${className}`}
      onMouseEnter={handleMouseEnter}
      onClick={handleClick}
      {...props}
    >
      {/* Corner cyber cuts */}
      <span className="absolute top-0 left-0 w-1.5 h-1.5 border-t border-l border-white/40 pointer-events-none" />
      <span className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b border-r border-white/40 pointer-events-none" />

      {icon && iconPosition === 'left' && <span className="transition-transform group-hover:-translate-x-0.5">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === 'right' && <span className="transition-transform group-hover:translate-x-0.5">{icon}</span>}
    </button>
  );
};
