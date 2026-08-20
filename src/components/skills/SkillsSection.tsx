import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { skillsData, softSkillsData } from '../../data/skills';
import { SectionHeading } from '../ui/SectionHeading';
import { Badge } from '../ui/Badge';
import { playSciFiSound } from '../../utils/sound';
import { 
  Atom, 
  Code2, 
  FileCode, 
  Zap, 
  Palette, 
  Layout, 
  Globe, 
  Eye, 
  Smartphone, 
  Boxes, 
  Layers, 
  Database, 
  Server, 
  Bot, 
  BrainCircuit, 
  Network, 
  BarChart3, 
  GitBranch, 
  Terminal, 
  CheckCircle2, 
  PenTool,
  Compass,
  Users,
  Cpu,
  Radio,
  Flame,
  Sparkles
} from 'lucide-react';
import { motion } from 'framer-motion';

// Icon map helper
const iconMap: Record<string, React.FC<{ className?: string }>> = {
  Atom,
  Code2,
  FileCode,
  Zap,
  Palette,
  Layout,
  Globe,
  Eye,
  Smartphone,
  Boxes,
  Layers,
  Database,
  Server,
  Bot,
  BrainCircuit,
  Network,
  BarChart3,
  GitBranch,
  Terminal,
  CheckCircle2,
  PenTool,
  Compass,
  Users,
  Cpu,
  Radio,
  Flame,
  Sparkles
};

export const SkillsSection: React.FC = () => {
  const { getLocalized, t } = useLanguage();
  const skills = t('skills');
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: skills.categories.all },
    { id: 'frontend', label: skills.categories.frontend },
    { id: 'mobile', label: skills.categories.mobile },
    { id: 'backend-ai', label: skills.categories['backend-ai'] },
    { id: 'tools', label: skills.categories.tools },
  ];

  const filteredSkills = activeCategory === 'all'
    ? skillsData
    : skillsData.filter(s => s.category === activeCategory);

  const handleCategoryChange = (catId: string) => {
    playSciFiSound('click');
    setActiveCategory(catId);
  };

  return (
    <section id="skills" className="relative py-24 px-4 sm:px-6 lg:px-8 border-t border-slate-800/60">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          badge={skills.sectionBadge}
          title={skills.title}
          subtitle={skills.subtitle}
          badgeVariant="blue"
        />

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryChange(cat.id)}
              className={`px-4 py-2 rounded-sm text-xs font-mono uppercase tracking-wider transition-all duration-200 border ${
                activeCategory === cat.id
                  ? 'bg-cyber-cyan text-space-950 font-bold border-cyber-cyan shadow-cyber-cyan'
                  : 'bg-space-850 text-slate-300 border-slate-800 hover:border-cyber-cyan/50 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Technical Hard Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
          {filteredSkills.map((skill, index) => {
            const IconComponent = iconMap[skill.iconName] || Code2;

            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                className="glass-panel p-4 rounded-sm hover:border-cyber-cyan/40 transition-all group"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded bg-space-850 border border-slate-700/80 group-hover:border-cyber-cyan group-hover:bg-cyber-cyan/10 flex items-center justify-center transition-colors">
                      <IconComponent className="w-4 h-4 text-cyber-cyan" />
                    </div>
                    <span className="font-mono text-sm font-semibold text-slate-100 group-hover:text-cyber-cyan transition-colors">
                      {skill.name}
                    </span>
                  </div>

                  <span className="font-mono text-xs text-cyber-cyan/80 font-bold">
                    {skill.level}%
                  </span>
                </div>

                {/* Energy telemetry power bar */}
                <div className="w-full h-1.5 bg-space-900 rounded-full overflow-hidden border border-slate-800">
                  <div
                    className="h-full bg-gradient-to-r from-cyber-cyan via-cyber-blue to-cyber-purple rounded-full transition-all duration-1000 group-hover:shadow-[0_0_8px_#00f5d4]"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Soft Skills & Leadership Matrix */}
        <div className="mt-16 pt-12 border-t border-slate-800/80">
          <div className="text-center mb-10">
            <span className="text-xs font-mono uppercase tracking-widest text-cyber-purple block mb-2">
              TELEMETRIA INTERPESSOAL
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold font-display text-white">
              {skills.softSkillsTitle}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {softSkillsData.map((soft, sIdx) => {
              const IconComponent = iconMap[soft.icon] || Sparkles;

              return (
                <div
                  key={sIdx}
                  className="glass-panel-interactive p-5 rounded-sm cyber-corner cyber-corner-purple group"
                >
                  <div className="w-9 h-9 rounded bg-space-850 border border-slate-700/80 group-hover:border-cyber-purple group-hover:bg-cyber-purple/10 flex items-center justify-center mb-3.5 transition-colors">
                    <IconComponent className="w-4 h-4 text-cyber-purple group-hover:scale-110 transition-transform" />
                  </div>

                  <h4 className="text-sm font-bold font-mono text-slate-100 group-hover:text-cyber-purple transition-colors mb-2">
                    {getLocalized(soft.title)}
                  </h4>

                  <p className="text-xs text-slate-400 leading-relaxed font-sans font-normal">
                    {getLocalized(soft.desc)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
