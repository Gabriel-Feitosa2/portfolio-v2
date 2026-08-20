import React from 'react';
import { Project } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { playSciFiSound } from '../../utils/sound';
import { 
  ExternalLink, 
  Github, 
  Sparkles, 
  ArrowUpRight, 
  Layers, 
  Terminal,
  Activity
} from 'lucide-react';
import { motion } from 'framer-motion';

interface ProjectCardProps {
  project: Project;
  onOpenDetails: (project: Project) => void;
  index: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onOpenDetails, index }) => {
  const { getLocalized, t } = useLanguage();
  const prj = t('projects');

  const accentColor = project.accentColor || 'cyan';

  const borderStyles = {
    cyan: 'hover:border-cyber-cyan/60 group-hover:shadow-[0_0_25px_rgba(0,245,212,0.15)]',
    purple: 'hover:border-cyber-purple/60 group-hover:shadow-[0_0_25px_rgba(168,85,247,0.15)]',
    blue: 'hover:border-cyber-blue/60 group-hover:shadow-[0_0_25px_rgba(56,189,248,0.15)]',
    emerald: 'hover:border-cyber-emerald/60 group-hover:shadow-[0_0_25px_rgba(16,185,129,0.15)]',
    amber: 'hover:border-cyber-amber/60 group-hover:shadow-[0_0_25px_rgba(251,191,36,0.15)]',
  }[accentColor];

  const handleCardClick = () => {
    playSciFiSound('open');
    onOpenDetails(project);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className={`glass-panel-interactive rounded-sm cyber-corner flex flex-col justify-between p-6 sm:p-7 relative group cursor-pointer border-slate-800 ${borderStyles}`}
      onClick={handleCardClick}
    >
      <div>
        {/* Top telemetry bar */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <Badge variant={accentColor} dot size="sm">
            {getLocalized(project.badge)}
          </Badge>
          <span className="font-mono text-[11px] text-slate-400">{project.date}</span>
        </div>

        {/* Project Title */}
        <h3 className="text-xl font-bold font-display text-white group-hover:text-cyber-cyan transition-colors mb-3 flex items-center justify-between">
          <span>{project.title}</span>
          <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-cyber-cyan group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 ml-2" />
        </h3>

        {/* Short Description */}
        <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6 font-sans font-normal">
          {getLocalized(project.shortDescription)}
        </p>

        {/* Metric highlight if present */}
        {project.metrics && (
          <div className="mb-6 p-2.5 rounded bg-space-850 border border-slate-700/80 flex items-center gap-2 text-xs font-mono text-cyber-cyan">
            <Activity className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{getLocalized(project.metrics)}</span>
          </div>
        )}
      </div>

      <div>
        {/* Tech Stack Chips */}
        <div className="flex flex-wrap gap-1.5 mb-6 pt-4 border-t border-slate-800/80">
          {project.techStack.slice(0, 4).map((tech, idx) => (
            <span
              key={idx}
              className="px-2 py-0.5 rounded-xs bg-space-900 border border-slate-700/60 text-[10px] font-mono text-slate-300"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 4 && (
            <span className="px-1.5 py-0.5 text-[10px] font-mono text-slate-400">
              +{project.techStack.length - 4}
            </span>
          )}
        </div>

        {/* Action Button */}
        <div className="flex items-center justify-between gap-3">
          <Button
            size="sm"
            variant="outline"
            onClick={(e) => {
              e.stopPropagation();
              handleCardClick();
            }}
            className="w-full"
          >
            {prj.viewDetails}
          </Button>
        </div>
      </div>
    </motion.div>
  );
};
