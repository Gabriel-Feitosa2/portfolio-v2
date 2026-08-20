import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { playSciFiSound, setMuted, getMuted } from '../../utils/sound';
import { 
  Menu, 
  X, 
  Globe, 
  Volume2, 
  VolumeX, 
  Radio, 
  Download,
  Terminal,
  Layers,
  Briefcase,
  Cpu,
  GraduationCap,
  Send
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { lang, toggleLang, t } = useLanguage();
  const nav = t('nav');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAudioMutedState, setIsAudioMutedState] = useState(getMuted());

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleAudio = () => {
    const nextState = !isAudioMutedState;
    setMuted(nextState);
    setIsAudioMutedState(nextState);
    if (!nextState) {
      playSciFiSound('toggle');
    }
  };

  const navLinks = [
    { href: '#about', label: nav.about, icon: Terminal },
    { href: '#experience', label: nav.experience, icon: Briefcase },
    { href: '#skills', label: nav.skills, icon: Cpu },
    { href: '#projects', label: nav.projects, icon: Layers },
    { href: '#education', label: nav.education, icon: GraduationCap },
    { href: '#contact', label: nav.contact, icon: Send },
  ];

  const handleNavClick = () => {
    playSciFiSound('click');
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-space-950/85 backdrop-blur-md border-b border-cyber-cyan/15 shadow-[0_4px_30px_rgba(0,0,0,0.8)] py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo / Orbital Identifier */}
          <a
            href="#"
            onClick={() => playSciFiSound('click')}
            className="flex items-center gap-3 group focus:outline-none"
          >
            <div className="relative w-10 h-10 rounded-sm bg-space-850 border border-cyber-cyan/40 flex items-center justify-center group-hover:border-cyber-cyan group-hover:shadow-[0_0_15px_rgba(0,245,212,0.4)] transition-all">
              <span className="font-display font-black text-cyber-cyan text-base tracking-wider">GF</span>
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-cyber-cyan rounded-full animate-ping opacity-75" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-cyber-cyan rounded-full shadow-[0_0_6px_#00f5d4]" />
            </div>
            
            <div className="hidden sm:flex flex-col">
              <span className="font-display font-bold text-sm tracking-wider text-slate-100 group-hover:text-cyber-cyan transition-colors">
                GABRIEL FEITOSA
              </span>
              <span className="font-mono text-[10px] text-cyber-cyan/70 tracking-widest flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyber-emerald animate-pulse" />
                {nav.status}
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => playSciFiSound('hover')}
                className="font-mono text-xs uppercase tracking-wider text-slate-300 hover:text-cyber-cyan px-3 py-1.5 rounded transition-all duration-200 hover:bg-cyber-cyan/5 hover:border-b-2 hover:border-cyber-cyan"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Controls & Actions: Audio, Language, Resume */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Audio Toggle */}
            <button
              onClick={toggleAudio}
              aria-label="Toggle Audio Effects"
              title={isAudioMutedState ? nav.soundOff : nav.soundOn}
              className={`p-2 rounded border text-xs font-mono transition-all duration-200 ${
                !isAudioMutedState
                  ? 'border-cyber-cyan/40 text-cyber-cyan bg-cyber-cyan/10 shadow-[0_0_10px_rgba(0,245,212,0.2)]'
                  : 'border-slate-800 text-slate-500 hover:text-slate-300'
              }`}
            >
              {!isAudioMutedState ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* Language Selector (PT / EN) */}
            <button
              onClick={() => {
                toggleLang();
                playSciFiSound('toggle');
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-space-850 border border-slate-700/80 hover:border-cyber-cyan/60 text-xs font-mono text-slate-200 hover:text-cyber-cyan transition-all group"
              title="Switch Language / Alternar Idioma"
            >
              <Globe className="w-3.5 h-3.5 text-cyber-cyan group-hover:rotate-45 transition-transform" />
              <span className={lang === 'pt' ? 'text-cyber-cyan font-bold' : 'text-slate-400'}>PT</span>
              <span className="text-slate-600">/</span>
              <span className={lang === 'en' ? 'text-cyber-cyan font-bold' : 'text-slate-400'}>EN</span>
            </button>

            {/* Resume Button */}
            <a
              href="mailto:gabrielfeitosa4228@gmail.com?subject=Solicita%C3%A7%C3%A3o%20de%20Curr%C3%ADculo%20-%20Gabriel%20Feitosa"
              onClick={() => playSciFiSound('click')}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-gradient-to-r from-cyber-cyan/15 to-cyber-purple/15 border border-cyber-cyan/50 text-cyber-cyan hover:border-cyber-cyan text-xs font-mono font-medium hover:shadow-cyber-cyan transition-all"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{nav.resume}</span>
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => {
                playSciFiSound('click');
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              className="p-2 lg:hidden text-slate-300 hover:text-cyber-cyan border border-slate-800 rounded bg-space-850"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Slide-down HUD Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-space-950/95 border-b border-cyber-cyan/20 backdrop-blur-xl px-6 py-6 transition-all">
          <div className="flex flex-col gap-3">
            <div className="pb-2 border-b border-slate-800 flex items-center justify-between text-xs font-mono text-cyber-cyan/70">
              <span className="flex items-center gap-1">
                <Radio className="w-3.5 h-3.5 animate-pulse text-cyber-cyan" />
                {nav.orbit}
              </span>
              <span>v2.5</span>
            </div>

            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick}
                  className="flex items-center gap-3 text-slate-200 hover:text-cyber-cyan hover:bg-space-850/80 px-3 py-2.5 rounded font-mono text-sm uppercase transition-all"
                >
                  <Icon className="w-4 h-4 text-cyber-cyan" />
                  <span>{link.label}</span>
                </a>
              );
            })}

            <a
              href="mailto:gabrielfeitosa4228@gmail.com?subject=Solicita%C3%A7%C3%A3o%20de%20Curr%C3%ADculo%20-%20Gabriel%20Feitosa"
              onClick={handleNavClick}
              className="mt-2 flex items-center justify-center gap-2 py-2.5 rounded bg-cyber-cyan text-space-950 font-mono text-xs font-bold uppercase shadow-cyber-cyan"
            >
              <Download className="w-4 h-4" />
              <span>{nav.resume}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
