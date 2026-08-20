import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { experienceData } from '../../data/experience';
import { SectionHeading } from '../ui/SectionHeading';
import { Badge } from '../ui/Badge';
import { playSciFiSound } from '../../utils/sound';
import { 
  Briefcase, 
  Calendar, 
  MapPin, 
  ChevronDown, 
  ChevronUp, 
  CheckCircle2, 
  Sparkles,
  Terminal
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const ExperienceSection: React.FC = () => {
  const { getLocalized, t } = useLanguage();
  const exp = t('experience');
  
  // Track open/collapsed state for cards (first item open by default)
  const [expandedIds, setExpandedIds] = useState<string[]>([experienceData[0].id]);

  const toggleExpand = (id: string) => {
    playSciFiSound('click');
    setExpandedIds(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  return (
    <section id="experience" className="relative py-24 px-4 sm:px-6 lg:px-8 border-t border-slate-800/60">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          badge={exp.sectionBadge}
          title={exp.title}
          subtitle={exp.subtitle}
          badgeVariant="purple"
        />

        {/* Chronological Timeline Container */}
        <div className="relative pl-6 sm:pl-8 md:pl-10">
          
          {/* Vertical Glowing Timeline Conduit */}
          <div className="absolute left-2 sm:left-3.5 top-4 bottom-4 w-0.5 bg-gradient-to-b from-cyber-cyan via-cyber-purple to-slate-800" />

          <div className="flex flex-col gap-8">
            {experienceData.map((item, index) => {
              const isExpanded = expandedIds.includes(item.id);
              const isCurrent = index === 0;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative group"
                >
                  {/* Timeline Orbital Node */}
                  <div className={`absolute -left-[30px] sm:-left-[38px] md:-left-[44px] top-6 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                    isCurrent
                      ? 'bg-space-950 border-cyber-cyan shadow-[0_0_12px_#00f5d4]'
                      : 'bg-space-950 border-slate-600 group-hover:border-cyber-purple group-hover:shadow-[0_0_10px_#a855f7]'
                  }`}>
                    <div className={`w-2 h-2 rounded-full ${isCurrent ? 'bg-cyber-cyan animate-ping' : 'bg-slate-400'}`} />
                  </div>

                  {/* Experience Card */}
                  <div className={`glass-panel rounded-sm cyber-corner transition-all duration-300 ${
                    isCurrent ? 'border-cyber-cyan/30' : 'border-slate-800 hover:border-slate-700'
                  }`}>
                    
                    {/* Header bar (clickable to expand/collapse) */}
                    <div
                      onClick={() => toggleExpand(item.id)}
                      className="p-5 sm:p-6 cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4 select-none hover:bg-space-850/50 transition-colors"
                    >
                      <div className="flex flex-col gap-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-lg sm:text-xl font-bold font-display text-white group-hover:text-cyber-cyan transition-colors">
                            {item.company}
                          </h3>
                          {item.badge && (
                            <Badge variant={isCurrent ? 'cyan' : 'purple'} size="sm" dot={isCurrent}>
                              {getLocalized(item.badge)}
                            </Badge>
                          )}
                        </div>

                        <p className="text-sm font-mono text-cyber-cyan/90 font-medium">
                          {getLocalized(item.role)}
                        </p>

                        <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400 mt-1">
                          <span className="flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5 text-slate-500" />
                            {getLocalized(item.period)}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-slate-500" />
                            {item.location}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 self-end md:self-center">
                        <button
                          className="p-1.5 rounded bg-space-850 border border-slate-700/80 text-slate-300 hover:text-cyber-cyan transition-colors"
                          aria-label="Expand details"
                        >
                          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    {/* Expandable Body */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden border-t border-slate-800/80 px-5 sm:px-6 pb-6 pt-4"
                        >
                          <p className="text-sm text-slate-300 leading-relaxed mb-4">
                            {getLocalized(item.description)}
                          </p>

                          {/* Achievements List */}
                          <div className="mb-5">
                            <span className="text-xs font-mono tracking-wider text-slate-400 uppercase block mb-3">
                              {exp.achievementsLabel}
                            </span>
                            <ul className="flex flex-col gap-2.5">
                              {item.achievements.map((ach, aIdx) => (
                                <li key={aIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                                  <Sparkles className="w-4 h-4 text-cyber-cyan shrink-0 mt-0.5" />
                                  <span>{getLocalized(ach)}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Tech Stack Pills */}
                          <div>
                            <span className="text-xs font-mono tracking-wider text-slate-400 uppercase block mb-2">
                              {exp.viewTech}
                            </span>
                            <div className="flex flex-wrap gap-2">
                              {item.technologies.map((tech, tIdx) => (
                                <span
                                  key={tIdx}
                                  className="px-2.5 py-1 rounded-xs bg-space-850/80 border border-slate-700/60 text-[11px] font-mono text-slate-300 hover:border-cyber-cyan/50 hover:text-cyber-cyan transition-colors"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};
