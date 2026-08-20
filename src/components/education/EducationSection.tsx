import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { accoladesData } from '../../data/accolades';
import { SectionHeading } from '../ui/SectionHeading';
import { Badge } from '../ui/Badge';
import { 
  GraduationCap, 
  Trophy, 
  Globe2, 
  MessageSquare, 
  Award,
  Calendar,
  Sparkles
} from 'lucide-react';
import { motion } from 'framer-motion';

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  GraduationCap,
  Trophy,
  Globe2,
  MessageSquare,
  Award,
};

export const EducationSection: React.FC = () => {
  const { getLocalized, t } = useLanguage();
  const edu = t('education');

  const degrees = accoladesData.filter(a => a.type === 'education');
  const awards = accoladesData.filter(a => a.type === 'award');
  const languages = accoladesData.filter(a => a.type === 'language');

  return (
    <section id="education" className="relative py-24 px-4 sm:px-6 lg:px-8 border-t border-slate-800/60">
      <div className="max-w-6xl mx-auto">
        
        <SectionHeading
          badge={edu.sectionBadge}
          title={edu.title}
          subtitle={edu.subtitle}
          badgeVariant="amber"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Degree Card (UNIFOR) */}
          {degrees.map((item) => {
            const Icon = iconMap[item.iconName] || GraduationCap;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="glass-panel p-6 sm:p-7 rounded-sm cyber-corner relative group hover:border-cyber-cyan/50 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="w-10 h-10 rounded bg-space-850 border border-slate-700 group-hover:border-cyber-cyan group-hover:bg-cyber-cyan/10 flex items-center justify-center transition-colors">
                      <Icon className="w-5 h-5 text-cyber-cyan" />
                    </div>
                    {item.badge && (
                      <Badge variant="cyan" size="sm">
                        {getLocalized(item.badge)}
                      </Badge>
                    )}
                  </div>

                  <h3 className="text-lg font-bold font-display text-white group-hover:text-cyber-cyan transition-colors mb-1">
                    {getLocalized(item.title)}
                  </h3>

                  <p className="text-xs font-mono text-cyber-cyan/90 font-medium mb-3">
                    {item.institution}
                  </p>

                  <p className="text-xs text-slate-300 leading-relaxed font-sans font-normal mb-4">
                    {getLocalized(item.description)}
                  </p>
                </div>

                {item.period && (
                  <div className="pt-4 border-t border-slate-800/80 flex items-center gap-1.5 text-xs font-mono text-slate-400">
                    <Calendar className="w-3.5 h-3.5 text-slate-500" />
                    <span>{item.period}</span>
                  </div>
                )}
              </motion.div>
            );
          })}

          {/* Award Card (Hackathon Solar Coca-Cola) */}
          {awards.map((item) => {
            const Icon = iconMap[item.iconName] || Trophy;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="glass-panel p-6 sm:p-7 rounded-sm cyber-corner cyber-corner-purple relative group hover:border-cyber-amber/50 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="w-10 h-10 rounded bg-space-850 border border-slate-700 group-hover:border-cyber-amber group-hover:bg-cyber-amber/10 flex items-center justify-center transition-colors">
                      <Icon className="w-5 h-5 text-cyber-amber" />
                    </div>
                    {item.badge && (
                      <Badge variant="amber" size="sm" dot>
                        {getLocalized(item.badge)}
                      </Badge>
                    )}
                  </div>

                  <h3 className="text-lg font-bold font-display text-white group-hover:text-cyber-amber transition-colors mb-1">
                    {getLocalized(item.title)}
                  </h3>

                  <p className="text-xs font-mono text-cyber-amber font-medium mb-3">
                    {item.institution}
                  </p>

                  <p className="text-xs text-slate-300 leading-relaxed font-sans font-normal mb-4">
                    {getLocalized(item.description)}
                  </p>
                </div>

                {item.period && (
                  <div className="pt-4 border-t border-slate-800/80 flex items-center gap-1.5 text-xs font-mono text-slate-400">
                    <Calendar className="w-3.5 h-3.5 text-slate-500" />
                    <span>Ano // {item.period}</span>
                  </div>
                )}
              </motion.div>
            );
          })}

          {/* Languages Telemetry Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass-panel p-6 sm:p-7 rounded-sm cyber-corner relative group hover:border-cyber-purple/50 transition-all flex flex-col justify-between md:col-span-2 lg:col-span-1"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="w-10 h-10 rounded bg-space-850 border border-slate-700 group-hover:border-cyber-purple group-hover:bg-cyber-purple/10 flex items-center justify-center transition-colors">
                  <Globe2 className="w-5 h-5 text-cyber-purple" />
                </div>
                <Badge variant="purple" size="sm">
                  {edu.languages}
                </Badge>
              </div>

              <h3 className="text-lg font-bold font-display text-white group-hover:text-cyber-purple transition-colors mb-4">
                {edu.languages}
              </h3>

              <div className="space-y-4">
                {languages.map((langItem) => (
                  <div key={langItem.id} className="p-3 rounded bg-space-850/80 border border-slate-800">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-mono font-bold text-slate-200">
                        {getLocalized(langItem.title)}
                      </span>
                      {langItem.badge && (
                        <span className="text-[10px] font-mono text-cyber-purple uppercase">
                          {getLocalized(langItem.badge)}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                      {getLocalized(langItem.description)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800/80 text-[10px] font-mono text-slate-500 uppercase tracking-widest">
              TELEMETRIA LINGUÍSTICA ATIVA
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
