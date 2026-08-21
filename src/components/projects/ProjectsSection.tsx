import React, { useState } from "react";
import { useLanguage } from "../../context/LanguageContext";
import { projectsData } from "../../data/projects";
import { Project } from "../../types";
import { SectionHeading } from "../ui/SectionHeading";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";
import { Badge } from "../ui/Badge";
import { playSciFiSound } from "../../utils/sound";
import {
  PlusCircle,
  Terminal,
  Sparkles,
  Boxes,
  Code,
  FolderPlus,
} from "lucide-react";

export const ProjectsSection: React.FC = () => {
  const { t } = useLanguage();
  const prj = t("projects");

  const [activeFilter, setActiveFilter] = useState<
    "all" | "ai" | "fullstack" | "frontend" | "mobile"
  >("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filters = [
    { id: "all", label: prj.filterAll },
    { id: "ai", label: prj.filterAi },
    { id: "fullstack", label: prj.filterFullstack },
    { id: "frontend", label: prj.filterFrontend },
    { id: "mobile", label: prj.filterMobile },
  ];

  const filteredProjects =
    activeFilter === "all"
      ? projectsData
      : projectsData.filter((p) => p.category === activeFilter);

  const handleFilterClick = (filterId: any) => {
    playSciFiSound("click");
    setActiveFilter(filterId);
  };

  return (
    <section
      id="projects"
      className="relative py-24 px-4 sm:px-6 lg:px-8 border-t border-slate-800/60"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          badge={prj.sectionBadge}
          title={prj.title}
          subtitle={prj.subtitle}
          badgeVariant="cyan"
        />

        {/* Filter Navigation Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => handleFilterClick(f.id)}
              className={`px-4 py-2 rounded-sm text-xs font-mono uppercase tracking-wider transition-all duration-200 border ${
                activeFilter === f.id
                  ? "bg-cyber-cyan text-space-950 font-bold border-cyber-cyan shadow-cyber-cyan"
                  : "bg-space-850 text-slate-300 border-slate-800 hover:border-cyber-cyan/50 hover:text-white"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onOpenDetails={(p) => setSelectedProject(p)}
            />
          ))}

          {/* Placeholder Card for Future Missions */}
          {/* <div className="glass-panel p-6 sm:p-7 rounded-sm border-dashed border-2 border-slate-800 hover:border-cyber-purple/50 flex flex-col justify-between transition-all group">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Badge variant="purple" size="sm">
                  EXPANDABLE // ARCHIVE
                </Badge>
              </div>

              <div className="w-10 h-10 rounded bg-space-850 border border-slate-800 group-hover:border-cyber-purple flex items-center justify-center mb-4 transition-colors">
                <FolderPlus className="w-5 h-5 text-cyber-purple" />
              </div>

              <h3 className="text-lg font-bold font-display text-white group-hover:text-cyber-purple transition-colors mb-2">
                {prj.customPlaceholdersTitle}
              </h3>

              <p className="text-xs text-slate-400 leading-relaxed font-mono">
                {prj.customPlaceholdersDesc}
              </p>
            </div>

            <div className="pt-6 mt-4 border-t border-slate-800/80">
              <span className="text-[11px] font-mono text-cyber-purple/80 flex items-center gap-1.5">
                <Code className="w-3.5 h-3.5" />
                <span>src/data/projects.ts</span>
              </span>
            </div>
          </div> */}
        </div>
      </div>

      {/* Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
