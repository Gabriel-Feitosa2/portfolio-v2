import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { SectionHeading } from '../ui/SectionHeading';
import { Badge } from '../ui/Badge';
import { 
  ShieldCheck, 
  Cpu, 
  Sparkles, 
  Zap, 
  Users, 
  Terminal, 
  MapPin, 
  Radio,
  CheckCircle,
  Code
} from 'lucide-react';
import { motion } from 'framer-motion';

export const AboutSection: React.FC = () => {
  const { t } = useLanguage();
  const about = t('about');

  const pillarIcons = [Cpu, Sparkles, Zap, Users];

  return (
    <section id="about" className="relative py-24 px-4 sm:px-6 lg:px-8 border-t border-slate-800/60">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          badge={about.sectionBadge}
          title={about.title}
          subtitle={about.subtitle}
          badgeVariant="cyan"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Narrative Mission Log */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            <div className="glass-panel p-6 sm:p-8 rounded-sm cyber-corner relative">
              <div className="flex items-center gap-2 text-xs font-mono text-cyber-cyan mb-4">
                <Terminal className="w-4 h-4" />
                <span>DIRECTIVE // BIO_STREAM</span>
              </div>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-4">
                {about.bio1}
              </p>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {about.bio2}
              </p>

              {/* Career Telemetry Card */}
              <div className="mt-8 pt-6 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <span className="text-[10px] font-mono uppercase text-slate-500 block mb-1">
                    {about.locationLabel}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-slate-200">
                    <MapPin className="w-3.5 h-3.5 text-cyber-cyan" />
                    <span>{about.locationValue}</span>
                  </div>
                </div>

                <div>
                  <span className="text-[10px] font-mono uppercase text-slate-500 block mb-1">
                    {about.focusLabel}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-cyber-purple">
                    <Code className="w-3.5 h-3.5 text-cyber-purple" />
                    <span>{about.focusValue}</span>
                  </div>
                </div>

                <div>
                  <span className="text-[10px] font-mono uppercase text-slate-500 block mb-1">
                    {about.statusLabel}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-cyber-emerald">
                    <Radio className="w-3.5 h-3.5 text-cyber-emerald animate-pulse" />
                    <span>{about.statusValue}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Operational Pillars Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5 flex flex-col gap-4"
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-mono tracking-widest text-slate-400 uppercase">
                {about.pillarsTitle}
              </span>
              <Badge variant="purple" size="sm">
                4 PILLARS
              </Badge>
            </div>

            {about.pillars.map((pillar: any, index: number) => {
              const Icon = pillarIcons[index % pillarIcons.length];
              return (
                <div
                  key={index}
                  className="glass-panel-interactive p-4 sm:p-5 rounded-sm flex items-start gap-4 group"
                >
                  <div className="w-9 h-9 rounded bg-space-850 border border-slate-700 group-hover:border-cyber-cyan group-hover:bg-cyber-cyan/10 flex items-center justify-center shrink-0 transition-colors">
                    <Icon className="w-4 h-4 text-cyber-cyan group-hover:scale-110 transition-transform" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold font-mono text-slate-100 group-hover:text-cyber-cyan transition-colors">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </motion.div>

        </div>
      </div>
    </section>
  );
};
