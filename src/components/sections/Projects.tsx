import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Bot, HeartPulse, Droplets, ArrowRight } from 'lucide-react';
import { projectsData } from '../../data/projects';
import { Project, ProjectCategory } from '../../types';
import { SectionHeading } from '../common/SectionHeading';
import { TiltCard } from '../common/TiltCard';

type ProjectCategoryFilter =
  | 'All'
  | Extract<ProjectCategory, 'AI' | 'Data Analytics' | 'Full-Stack' | 'Machine Learning'>;

const filterCategories: ProjectCategoryFilter[] = [
  'All',
  'AI',
  'Data Analytics',
  'Full-Stack',
  'Machine Learning',
];

interface ProjectsProps {
  onSelectProject: (project: Project) => void;
}

const renderProjectVisual = (project: Project) => {
  if (project.image) {
    const isContain = project.imageFit === 'contain';
    return (
      <div
        className={`relative w-full h-40 overflow-hidden border-b border-white/10 ${
          isContain ? 'bg-white p-2 flex items-center justify-center' : 'project-banner-media bg-[#060919]'
        }`}
      >
        <img
          src={project.image}
          alt={project.title}
          className={`w-full h-full transition-transform duration-700 ease-out ${
            isContain ? 'object-contain group-hover:scale-[1.03]' : 'object-cover group-hover:scale-105'
          }`}
        />
        {!isContain && (
          <div className="project-banner-fade absolute inset-0 bg-gradient-to-t from-[#0d0e17]/85 via-transparent to-black/10 pointer-events-none" />
        )}
      </div>
    );
  }

  if (project.visualTheme === 'healthcare') {
    return (
      <div className="project-banner-health relative w-full h-40 overflow-hidden bg-slate-900 border-b border-white/10">
        <div className="project-banner-health-inner w-full h-full relative flex items-center justify-center bg-gradient-to-br from-[#1f1019] via-[#100e19] to-[#0a1622] grid-pattern">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(244,63,94,0.22),transparent_62%)] opacity-85 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="project-banner-emblem relative flex items-center justify-center w-14 h-14 rounded-2xl bg-surface-100/85 border border-rose-400/35 shadow-[0_0_28px_rgba(244,63,94,0.24)] group-hover:scale-110 group-hover:border-rose-400/65 transition-all duration-500">
            <HeartPulse size={28} className="text-rose-400" />
            <Droplets
              size={14}
              className="absolute -top-1.5 -right-1.5 text-brand-cyan animate-pulse"
            />
          </div>
        </div>
        <div className="project-banner-fade absolute inset-0 bg-gradient-to-t from-[#0d0e17]/80 via-[#0d0e17]/20 to-transparent pointer-events-none" />
      </div>
    );
  }

  return (
    <div className="project-banner-ai relative w-full h-40 overflow-hidden bg-slate-900 border-b border-white/10">
      <div className="project-banner-ai-inner w-full h-full relative flex items-center justify-center bg-gradient-to-br from-[#131528] via-[#0d0e17] to-[#0a1924] grid-pattern">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(99,102,241,0.24),transparent_65%)] opacity-85 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="project-banner-emblem relative flex items-center justify-center w-14 h-14 rounded-2xl bg-surface-100/85 border border-brand-cyan/35 shadow-[0_0_28px_rgba(6,182,212,0.24)] group-hover:scale-110 group-hover:border-brand-cyan/65 transition-all duration-500">
          <Bot size={28} className="text-brand-cyan" />
          <Sparkles
            size={13}
            className="absolute -top-1.5 -right-1.5 text-brand-fuchsia animate-pulse"
          />
        </div>
      </div>
      <div className="project-banner-fade absolute inset-0 bg-gradient-to-t from-[#0d0e17]/80 via-[#0d0e17]/20 to-transparent pointer-events-none" />
    </div>
  );
};

export const Projects: React.FC<ProjectsProps> = ({ onSelectProject }) => {
  const [selectedFilter, setSelectedFilter] = useState<ProjectCategoryFilter>('All');

  const filteredProjects = selectedFilter === 'All'
    ? projectsData
    : projectsData.filter((p) => p.category === selectedFilter);

  return (
    <section id="projects" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 z-10">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          badgeText="Featured Works"
          title="Featured Projects &"
          titleAccent="Technical Creations"
          subtitle="A selection of AI applications, data analytics dashboards, and full-stack web platforms."
        />

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10 sm:mb-12">
          {filterCategories.map((cat) => {
            const isSelected = selectedFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedFilter(cat)}
                className={`relative px-4 sm:px-5 py-2 rounded-2xl text-xs sm:text-sm font-semibold transition-all duration-300 ${
                  isSelected
                    ? 'text-white bg-gradient-to-r from-brand-violet to-brand-cyan shadow-[0_0_25px_rgba(99,102,241,0.4)] scale-105'
                    : 'text-slate-400 hover:text-slate-200 bg-surface-100/60 hover:bg-surface-100 border border-white/5 hover:border-white/15'
                }`}
              >
                <span>{cat}</span>
                {isSelected && (
                  <motion.div
                    layoutId="activeProjectFilterGlow"
                    className="absolute inset-0 rounded-2xl border border-white/40 pointer-events-none"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Compact Responsive Projects Grid */}
        <motion.div
          layout
          className={`grid gap-6 ${
            filteredProjects.length === 1
              ? 'grid-cols-1 max-w-sm mx-auto'
              : filteredProjects.length === 2
                ? 'grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto'
                : filteredProjects.length === 4
                  ? 'grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto'
                  : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.94, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                exit={{ opacity: 0, scale: 0.94, y: 16 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="h-full"
              >
                <TiltCard
                  maxTilt={7}
                  className="rounded-2xl bg-surface-100/70 border border-white/10 hover:border-brand-cyan/40 hover:shadow-[0_0_32px_rgba(6,182,212,0.18)] backdrop-blur-xl shadow-xl flex flex-col h-full overflow-hidden group cursor-pointer transition-all duration-300"
                  onClick={() => onSelectProject(project)}
                  cursorText="View"
                >
                  {/* Compact Consistent Card Visual */}
                  {renderProjectVisual(project)}

                  {/* Essential Card Content Only: Title, 2-3 line Summary, View More */}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col">
                    <h4 className="text-lg sm:text-xl font-bold text-white leading-snug group-hover:text-brand-cyan transition-colors">
                      {project.title}
                    </h4>

                    <p className="mt-2.5 text-sm text-slate-300 leading-relaxed line-clamp-3">
                      {project.shortDescription || project.description}
                    </p>

                    <div className="mt-auto pt-5">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectProject(project);
                        }}
                        className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-brand-violet/85 to-brand-cyan/85 hover:from-brand-violet hover:to-brand-cyan border border-white/15 hover:border-white/30 shadow-[0_0_18px_rgba(99,102,241,0.25)] hover:shadow-[0_0_26px_rgba(6,182,212,0.45)] transition-all duration-300 group/btn"
                      >
                        <span>View More</span>
                        <ArrowRight
                          size={15}
                          className="group-hover/btn:translate-x-1 transition-transform duration-200"
                        />
                      </button>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
