import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { 
  Terminal, 
  Rocket, 
  Sparkles, 
  Orbit, 
  Cpu, 
  BrainCircuit, 
  ChevronRight,
  Shield,
  Layers,
  Award
} from 'lucide-react';
import { motion } from 'framer-motion';

export const HeroSection: React.FC = () => {
  const { t } = useLanguage();
  const hero = t('hero');

  // Animated typewriter role effect
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const roles: string[] = hero.roles;
    const currentRole = roles[roleIndex % roles.length];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting) {
      if (displayedText.length < currentRole.length) {
        timeout = setTimeout(() => {
          setDisplayedText(currentRole.slice(0, displayedText.length + 1));
        }, 65);
      } else {
        timeout = setTimeout(() => {
          setIsDeleting(true);
        }, 2200);
      }
    } else {
      if (displayedText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayedText(currentRole.slice(0, displayedText.length - 1));
        }, 35);
      } else {
        setIsDeleting(false);
        setRoleIndex((prev) => prev + 1);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, roleIndex, hero.roles]);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Ambient background glow orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[550px] h-[550px] bg-cyber-cyan/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[350px] h-[350px] bg-cyber-purple/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full relative z-10">
        
        {/* Top telemetry status capsule */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-3 mb-8"
        >
          <Badge variant="cyan" dot>
            {hero.badge}
          </Badge>

          <div className="hidden sm:inline-flex items-center gap-2 px-3 py-1 rounded bg-space-850/80 border border-cyber-emerald/40 text-cyber-emerald text-xs font-mono backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-cyber-emerald animate-ping" />
            <span>{hero.statusAvailable}</span>
          </div>
        </motion.div>

        {/* Main Hero Header */}
        <div className="text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="font-mono text-xs sm:text-sm text-cyber-cyan tracking-widest uppercase mb-3 flex items-center justify-center gap-2">
              <Terminal className="w-4 h-4 text-cyber-cyan" />
              <span>{hero.greeting}</span>
            </p>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black font-display tracking-tight text-white mb-6">
              <span className="bg-clip-text text-transparent bg-gradient-to-b from-white via-slate-100 to-slate-400">
                {hero.name}
              </span>
            </h1>

            {/* Typewriter role subheader */}
            <div className="h-12 sm:h-14 flex items-center justify-center font-mono text-lg sm:text-2xl md:text-3xl text-slate-200">
              <span className="text-slate-400 mr-2">{hero.rolePrefix}</span>
              <span className="text-cyber-cyan font-bold border-b-2 border-cyber-cyan pb-0.5 min-h-[1.5em] inline-flex items-center">
                {displayedText}
                <span className="inline-block w-2.5 h-6 bg-cyber-cyan ml-1 animate-pulse" />
              </span>
            </div>

            {/* Biography excerpt */}
            <p className="mt-6 text-slate-300 text-sm sm:text-base md:text-lg leading-relaxed max-w-3xl mx-auto font-sans font-normal">
              {hero.description}
            </p>
          </motion.div>

          {/* Action CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4"
          >
            <a href="#projects">
              <Button size="lg" variant="primary" icon={<ChevronRight className="w-5 h-5" />}>
                {hero.ctaProjects}
              </Button>
            </a>

            <a href="#contact">
              <Button size="lg" variant="outline" icon={<Rocket className="w-4 h-4" />}>
                {hero.ctaContact}
              </Button>
            </a>
          </motion.div>
        </div>

        {/* Telemetry Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {/* Stat 1 */}
          <div className="glass-panel p-5 rounded-sm cyber-corner relative group hover:border-cyber-cyan/50 transition-all">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono text-slate-400">{hero.stats.experience.label}</span>
              <Orbit className="w-4 h-4 text-cyber-cyan group-hover:rotate-180 transition-transform duration-700" />
            </div>
            <div className="text-3xl sm:text-4xl font-display font-black text-white text-glow-cyan">
              {hero.stats.experience.value}
            </div>
            <div className="text-[11px] font-mono text-slate-400 mt-1">
              {hero.stats.experience.sub}
            </div>
          </div>

          {/* Stat 2 */}
          <div className="glass-panel p-5 rounded-sm cyber-corner cyber-corner-purple relative group hover:border-cyber-purple/50 transition-all">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono text-slate-400">{hero.stats.aiProjects.label}</span>
              <BrainCircuit className="w-4 h-4 text-cyber-purple" />
            </div>
            <div className="text-2xl sm:text-3xl font-display font-black text-cyber-purple text-glow-purple">
              {hero.stats.aiProjects.value}
            </div>
            <div className="text-[11px] font-mono text-slate-400 mt-1">
              {hero.stats.aiProjects.sub}
            </div>
          </div>

          {/* Stat 3 */}
          <div className="glass-panel p-5 rounded-sm cyber-corner relative group hover:border-cyber-blue/50 transition-all">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono text-slate-400">{hero.stats.migrations.label}</span>
              <Layers className="w-4 h-4 text-cyber-blue" />
            </div>
            <div className="text-3xl sm:text-4xl font-display font-black text-white text-glow-blue">
              {hero.stats.migrations.value}
            </div>
            <div className="text-[11px] font-mono text-slate-400 mt-1">
              {hero.stats.migrations.sub}
            </div>
          </div>

          {/* Stat 4 */}
          <div className="glass-panel p-5 rounded-sm cyber-corner relative group hover:border-cyber-amber/50 transition-all">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono text-slate-400">{hero.stats.awards.label}</span>
              <Award className="w-4 h-4 text-cyber-amber" />
            </div>
            <div className="text-3xl sm:text-4xl font-display font-black text-cyber-amber">
              {hero.stats.awards.value}
            </div>
            <div className="text-[11px] font-mono text-slate-400 mt-1">
              {hero.stats.awards.sub}
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
