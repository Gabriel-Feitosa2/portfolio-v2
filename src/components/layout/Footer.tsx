import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { playSciFiSound } from '../../utils/sound';
import { Github, Linkedin, Mail, ArrowUp, Orbit, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  const { t } = useLanguage();
  const footer = t('footer');
  const nav = t('nav');

  const scrollToTop = () => {
    playSciFiSound('click');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-cyber-cyan/15 bg-space-950/90 backdrop-blur-md pt-12 pb-8 overflow-hidden">
      {/* Background cyber grid */}
      <div className="absolute inset-0 cyber-grid-bg opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center pb-8 border-b border-slate-800/80">
          
          {/* Brand & Mission Directive */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Orbit className="w-5 h-5 text-cyber-cyan animate-spin" style={{ animationDuration: '12s' }} />
              <span className="font-display font-black text-lg text-white tracking-wider">
                GABRIEL FEITOSA
              </span>
            </div>
            <p className="text-slate-400 text-xs font-mono leading-relaxed">
              {footer.tagline}
            </p>
          </div>

          {/* Telemetry Status & Coordinates */}
          <div className="text-center font-mono">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-space-850 border border-cyber-emerald/30 text-cyber-emerald text-[11px] mb-2 shadow-[0_0_10px_rgba(16,185,129,0.1)]">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{footer.status}</span>
            </div>
            <p className="text-[10px] text-slate-500 tracking-widest uppercase">
              {footer.coordinates}
            </p>
          </div>

          {/* Social Links & Back to Top */}
          <div className="flex flex-col sm:flex-row md:justify-end items-center gap-4">
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/Gabriel-Feitosa2"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playSciFiSound('click')}
                aria-label="GitHub"
                className="w-9 h-9 rounded bg-space-850 border border-slate-700/80 hover:border-cyber-cyan text-slate-300 hover:text-cyber-cyan flex items-center justify-center transition-all hover:shadow-cyber-cyan"
              >
                <Github className="w-4 h-4" />
              </a>

              <a
                href="https://www.linkedin.com/in/gabriel-feitosa-b02b70186/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playSciFiSound('click')}
                aria-label="LinkedIn"
                className="w-9 h-9 rounded bg-space-850 border border-slate-700/80 hover:border-cyber-blue text-slate-300 hover:text-cyber-blue flex items-center justify-center transition-all hover:shadow-cyber-blue"
              >
                <Linkedin className="w-4 h-4" />
              </a>

              <a
                href="mailto:gabrielfeitosa4228@gmail.com"
                onClick={() => playSciFiSound('click')}
                aria-label="Email"
                className="w-9 h-9 rounded bg-space-850 border border-slate-700/80 hover:border-cyber-purple text-slate-300 hover:text-cyber-purple flex items-center justify-center transition-all hover:shadow-cyber-purple"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>

            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 px-3 py-2 rounded bg-space-850 border border-slate-800 hover:border-cyber-cyan text-slate-300 hover:text-cyber-cyan text-xs font-mono uppercase transition-all"
            >
              <span>{footer.backToTop}</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-slate-500">
          <p>© {new Date().getFullYear()} Gabriel Pereira Feitosa. {footer.rights}</p>
          <p className="mt-2 sm:mt-0 text-slate-600">Built with React, Vite & Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
};
