import React, { useEffect } from 'react';
import { Project } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { playSciFiSound } from '../../utils/sound';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { 
  X, 
  ExternalLink, 
  Github, 
  Sparkles, 
  Terminal, 
  Layers, 
  Cpu, 
  Calendar,
  CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const { getLocalized, t } = useLanguage();
  const prj = t('projects');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const handleClose = () => {
    playSciFiSound('click');
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 bg-space-950/80 backdrop-blur-md"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-3xl glass-panel bg-space-900/95 border-cyber-cyan/30 rounded-sm cyber-corner shadow-[0_0_50px_rgba(0,245,212,0.15)] z-10 overflow-hidden my-8"
        >
          {/* Header Bar */}
          <div className="p-6 sm:p-8 border-b border-slate-800 flex items-start justify-between gap-4 bg-space-850/50">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <Badge variant={project.accentColor || 'cyan'} dot>
                  {getLocalized(project.badge)}
                </Badge>
                <span className="text-xs font-mono text-slate-500">{project.date}</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold font-display text-white">
                {project.title}
              </h3>
            </div>

            <button
              onClick={handleClose}
              className="p-2 rounded bg-space-800 border border-slate-700 text-slate-400 hover:text-white hover:border-cyber-cyan transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body Content */}
          <div className="p-6 sm:p-8 space-y-6 max-h-[70vh] overflow-y-auto">
            
            {/* Overview / Full Description */}
            <div>
              <h4 className="text-xs font-mono tracking-widest text-cyber-cyan uppercase mb-2 flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5" />
                <span>MISSION_BRIEF // OVERVIEW</span>
              </h4>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {getLocalized(project.fullDescription)}
              </p>
            </div>

            {/* Key Features */}
            <div>
              <h4 className="text-xs font-mono tracking-widest text-cyber-purple uppercase mb-3 flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5" />
                <span>{prj.features}</span>
              </h4>
              <ul className="grid grid-cols-1 gap-2.5">
                {project.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-cyber-purple shrink-0 mt-0.5" />
                    <span>{getLocalized(feat)}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Metric Banner if present */}
            {project.metrics && (
              <div className="p-4 rounded bg-cyber-cyan/10 border border-cyber-cyan/30 flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-cyber-cyan shrink-0" />
                <div>
                  <span className="text-[10px] font-mono uppercase text-cyber-cyan tracking-wider block font-bold">
                    {prj.keyMetrics}
                  </span>
                  <span className="text-sm font-bold font-mono text-white">
                    {getLocalized(project.metrics)}
                  </span>
                </div>
              </div>
            )}

            {/* Tech Stack Badges */}
            <div>
              <h4 className="text-xs font-mono tracking-widest text-slate-400 uppercase mb-2.5">
                {prj.techUsed}
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-xs bg-space-800 border border-slate-700 text-xs font-mono text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* Footer Actions */}
          <div className="p-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4 bg-space-850/50">
            <div className="flex items-center gap-3">
              {project.demoUrl && (
                <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                  <Button size="sm" variant="primary" icon={<ExternalLink className="w-3.5 h-3.5" />}>
                    {prj.liveDemo}
                  </Button>
                </a>
              )}

              {project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                  <Button size="sm" variant="outline" icon={<Github className="w-3.5 h-3.5" />}>
                    {prj.viewCode}
                  </Button>
                </a>
              )}
            </div>

            <Button size="sm" variant="secondary" onClick={handleClose}>
              {prj.closeModal}
            </Button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
