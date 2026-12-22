import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Github,
  ExternalLink,
  Sparkles,
  CheckCircle2,
  Layers,
  AlertCircle,
  Lightbulb,
  Bot,
  HeartPulse,
  Droplets,
  Target,
  Wrench,
  Users,
  Briefcase,
  FileText,
  Info,
  ZoomIn,
  Code2,
  BookOpen,
} from 'lucide-react';
import { Project } from '../../types';
import { DynamicIcon, getTechBadgeMeta } from '../../utils/icons';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [isImageExpanded, setIsImageExpanded] = useState(false);

  useEffect(() => {
    // Reset lightbox whenever switching or closing projects
    setIsImageExpanded(false);
  }, [project]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isImageExpanded) {
          setIsImageExpanded(false);
        } else {
          onClose();
        }
      }
    };

    if (project) {
      document.body.style.overflow = 'hidden';
      document.body.classList.add('modal-open');
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = 'unset';
      document.body.classList.remove('modal-open');
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, isImageExpanded, onClose]);

  const renderModalBanner = (activeProject: Project) => {
    if (activeProject.image) {
      const isContain = activeProject.imageFit === 'contain';
      return (
        <div
          role="button"
          tabIndex={0}
          aria-label={`Expand ${activeProject.title} preview`}
          onClick={() => setIsImageExpanded(true)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setIsImageExpanded(true);
            }
          }}
          className={`relative w-full aspect-video max-h-[380px] overflow-hidden group cursor-pointer border-b border-white/10 ${
            isContain ? 'bg-white p-4 pb-12 sm:p-6 sm:pb-14' : 'project-banner-media bg-[#060919]'
          }`}
        >
          <img
            src={activeProject.image}
            alt={activeProject.title}
            className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-500"
          />
          {!isContain && (
            <div className="project-banner-fade absolute inset-0 bg-gradient-to-t from-[#0d0e17] via-transparent to-black/20 pointer-events-none" />
          )}
          <div className="modal-badge-pill absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-black/70 text-slate-200 border border-white/15 backdrop-blur-md group-hover:border-brand-cyan/50 group-hover:text-brand-cyan transition-colors">
            <ZoomIn size={13} />
            <span>Click to expand preview</span>
          </div>
        </div>
      );
    }

    if (activeProject.visualTheme === 'healthcare') {
      return (
        <div className="project-banner-health relative w-full h-44 sm:h-52 overflow-hidden bg-[#0d0a12] border-b border-white/10">
          <div className="project-banner-health-inner w-full h-full relative flex items-center justify-center bg-gradient-to-br from-[#23101a] via-[#100e19] to-[#091826] grid-pattern">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(244,63,94,0.28),transparent_62%)]" />
            <div className="project-banner-emblem relative flex items-center justify-center w-20 h-20 rounded-2xl bg-surface-100/85 border border-rose-400/40 shadow-[0_0_38px_rgba(244,63,94,0.28)]">
              <HeartPulse size={38} className="text-rose-400" />
              <Droplets size={18} className="absolute -top-2 -right-2 text-brand-cyan animate-pulse" />
            </div>
          </div>
          <div className="project-banner-fade absolute inset-0 bg-gradient-to-t from-[#0d0e17] via-[#0d0e17]/30 to-transparent pointer-events-none" />
        </div>
      );
    }

    return (
      <div className="project-banner-ai relative w-full h-44 sm:h-52 overflow-hidden bg-[#060919] border-b border-white/10">
        <div className="project-banner-ai-inner w-full h-full relative flex items-center justify-center bg-gradient-to-br from-[#131528] via-[#0d0e17] to-[#0a1924] grid-pattern">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(99,102,241,0.28),transparent_65%)]" />
          <div className="project-banner-emblem relative flex items-center justify-center w-20 h-20 rounded-2xl bg-surface-100/85 border border-brand-cyan/35 shadow-[0_0_35px_rgba(6,182,212,0.25)]">
            <Bot size={36} className="text-brand-cyan" />
            <Sparkles size={16} className="absolute -top-2 -right-2 text-brand-fuchsia animate-pulse" />
          </div>
        </div>
        <div className="project-banner-fade absolute inset-0 bg-gradient-to-t from-[#0d0e17] via-[#0d0e17]/30 to-transparent pointer-events-none" />
      </div>
    );
  };

  return (
    <AnimatePresence>
      {project && (
        <div
          key="project-modal-dialog"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          data-lenis-prevent
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 md:p-8 cursor-default"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="modal-backdrop fixed inset-0 bg-black/80 backdrop-blur-md cursor-default"
          />

          {/* Modal Shell (keeps Close X pinned while content scrolls) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ type: 'spring', damping: 26, stiffness: 300 }}
            className="modal-surface relative w-full max-w-4xl max-h-[92vh] rounded-3xl bg-[#0d0e17] border border-white/15 shadow-[0_25px_75px_rgba(0,0,0,0.85)] z-10 flex flex-col overflow-hidden cursor-default"
          >
            {/* Always-Visible Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project modal"
              title="Close (Esc)"
              className="modal-close-btn absolute top-3.5 right-3.5 sm:top-4 sm:right-4 z-30 p-2.5 rounded-full bg-black/75 hover:bg-white/15 border border-white/20 hover:border-brand-cyan/60 text-slate-200 hover:text-white shadow-lg backdrop-blur-md transition-all duration-200 cursor-pointer"
            >
              <X size={20} />
            </button>

            {/* Scrollable Body */}
            <div
              data-lenis-prevent
              className="flex-1 overflow-y-auto overscroll-contain custom-scrollbar"
            >
              {/* Modal Header Visual */}
              <div className="relative">
                {renderModalBanner(project)}

                {/* Category & Metrics Overlay */}
                <div className="absolute bottom-4 left-5 right-14 sm:left-8 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
                  <span className="modal-badge-pill px-3.5 py-1 rounded-full text-[11px] sm:text-xs font-semibold uppercase tracking-wider bg-black/75 text-brand-cyan border border-brand-cyan/35 backdrop-blur-md">
                    {project.categoryLabel || project.category}
                  </span>
                  {project.metrics && (
                    <span
                      className={`px-3.5 py-1 rounded-full text-xs font-semibold backdrop-blur-md inline-flex items-center gap-1.5 ${
                        project.imageFit === 'contain'
                          ? 'modal-badge-pill bg-black/75 text-indigo-200 border border-brand-violet/45'
                          : 'bg-brand-violet/25 text-indigo-200 border border-brand-violet/35'
                      }`}
                    >
                      <Sparkles size={13} className="text-brand-cyan" />
                      {project.metrics}
                    </span>
                  )}
                </div>
              </div>

              {/* Modal Content */}
              <div className="p-5 sm:p-8 space-y-7">
                {/* Title, Subtitle & Context */}
                <div>
                  <h3
                    id="project-modal-title"
                    className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight"
                  >
                    {project.title}
                  </h3>
                  <p className="mt-2 text-slate-300 text-base sm:text-lg">
                    {project.subtitle}
                  </p>
                  {project.context && (
                    <p className="mt-2.5 inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-brand-cyan/90">
                      <Briefcase size={15} className="shrink-0" />
                      <span>{project.context}</span>
                    </p>
                  )}
                </div>

                {/* Action Links */}
                {(project.liveUrl || project.githubUrl) && (
                  <div className="flex flex-wrap gap-3 pb-6 border-b border-white/10">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-brand-violet to-brand-cyan hover:shadow-[0_0_26px_rgba(6,182,212,0.45)] border border-white/20 transition-all duration-300 hover:scale-[1.02] cursor-pointer"
                      >
                        <ExternalLink size={16} />
                        <span>{project.liveLabel || 'Live Demo'}</span>
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-100 bg-white/5 hover:bg-white/10 border border-white/15 hover:border-brand-cyan/40 transition-all duration-300 hover:scale-[1.02] cursor-pointer"
                      >
                        <Github size={16} />
                        <span>{project.githubLabel || 'Source Code'}</span>
                      </a>
                    )}
                  </div>
                )}

                {/* Complete Project Description */}
                <div>
                  <h4 className="text-xs sm:text-sm uppercase tracking-wider font-semibold text-slate-400 mb-3 flex items-center gap-2">
                    <FileText size={16} className="text-brand-cyan" />
                    Project Overview
                  </h4>
                  <p className="text-slate-300 text-sm sm:text-[15px] leading-relaxed whitespace-pre-line">
                    {project.description}
                  </p>
                </div>

                {/* Problem & Solution */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-5 rounded-2xl bg-surface-100/60 border border-rose-500/20">
                    <div className="flex items-center gap-2 text-rose-400 font-semibold mb-2 text-xs sm:text-sm uppercase tracking-wider">
                      <AlertCircle size={17} />
                      The Problem
                    </div>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      {project.problemStatement}
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-surface-100/60 border border-emerald-500/20">
                    <div className="flex items-center gap-2 text-emerald-400 font-semibold mb-2 text-xs sm:text-sm uppercase tracking-wider">
                      <Lightbulb size={17} />
                      The Solution
                    </div>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      {project.solution}
                    </p>
                  </div>
                </div>

                {/* Objectives */}
                {project.objectives && project.objectives.length > 0 && (
                  <div>
                    <h4 className="text-xs sm:text-sm uppercase tracking-wider font-semibold text-slate-400 mb-3 flex items-center gap-2">
                      <Target size={16} className="text-brand-fuchsia" />
                      Project Objectives
                    </h4>
                    <ul className="space-y-2">
                      {project.objectives.map((objective, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 p-3 rounded-xl bg-surface-100/40 border border-white/5 text-sm text-slate-300"
                        >
                          <CheckCircle2 size={16} className="text-brand-fuchsia shrink-0 mt-0.5" />
                          <span>{objective}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Role-Based Access (when available) */}
                {project.roles && project.roles.length > 0 && (
                  <div>
                    <h4 className="text-xs sm:text-sm uppercase tracking-wider font-semibold text-slate-400 mb-3 flex items-center gap-2">
                      <Users size={16} className="text-rose-400" />
                      Role-Based Access
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.roles.map((role, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium bg-rose-500/10 text-rose-200 border border-rose-400/25"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                          {role}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Key Features */}
                <div>
                  <h4 className="text-xs sm:text-sm uppercase tracking-wider font-semibold text-slate-400 mb-3 flex items-center gap-2">
                    <Layers size={16} className="text-brand-cyan" />
                    Key Features
                  </h4>
                  {project.featureHighlights && project.featureHighlights.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {project.featureHighlights.map((feature, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-3 p-3.5 rounded-xl bg-surface-100/45 border border-white/5 hover:border-white/15 transition-colors"
                        >
                          <span className="mt-0.5 w-8 h-8 rounded-lg bg-brand-violet/15 border border-brand-violet/30 flex items-center justify-center shrink-0">
                            <DynamicIcon
                              name={feature.icon}
                              size={16}
                              className="text-brand-cyan"
                            />
                          </span>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-slate-100 leading-snug">
                              {feature.title}
                            </p>
                            <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                              {feature.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {project.features.map((feature, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2.5 p-3 rounded-xl bg-surface-100/40 border border-white/5 text-sm text-slate-300"
                        >
                          <CheckCircle2 size={16} className="text-brand-cyan shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Technologies Stack */}
                <div>
                  <h4 className="text-xs sm:text-sm uppercase tracking-wider font-semibold text-slate-400 mb-3 flex items-center gap-2">
                    <Code2 size={16} className="text-brand-violet" />
                    Technologies & Tools Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, idx) => {
                      const techMeta = getTechBadgeMeta(tech);
                      return (
                        <span
                          key={idx}
                          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-mono bg-white/5 border border-white/10 hover:border-brand-cyan/35 text-slate-200 transition-colors"
                        >
                          <DynamicIcon
                            name={techMeta.icon}
                            size={15}
                            color={techMeta.color}
                            className="shrink-0"
                          />
                          <span>{tech}</span>
                        </span>
                      );
                    })}
                  </div>
                </div>

                {/* Implementation Details */}
                {project.implementationDetails && project.implementationDetails.length > 0 && (
                  <div>
                    <h4 className="text-xs sm:text-sm uppercase tracking-wider font-semibold text-slate-400 mb-3 flex items-center gap-2">
                      <Wrench size={16} className="text-amber-400" />
                      Implementation Details
                    </h4>
                    <ul className="space-y-2">
                      {project.implementationDetails.map((detail, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 p-3 rounded-xl bg-surface-100/40 border border-white/5 text-xs sm:text-sm text-slate-300 leading-relaxed"
                        >
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* What I Learned */}
                {project.learnings && project.learnings.length > 0 && (
                  <div>
                    <h4 className="text-xs sm:text-sm uppercase tracking-wider font-semibold text-slate-400 mb-3 flex items-center gap-2">
                      <BookOpen size={16} className="text-emerald-400" />
                      What I Learned
                    </h4>
                    <ul className="space-y-2">
                      {project.learnings.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 p-3 rounded-xl bg-surface-100/40 border border-white/5 text-xs sm:text-sm text-slate-300 leading-relaxed"
                        >
                          <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Transparent Verification / Scope Note */}
                {project.note && (
                  <div className="p-4 rounded-2xl bg-brand-cyan/5 border border-brand-cyan/20 flex items-start gap-3">
                    <Info size={18} className="text-brand-cyan shrink-0 mt-0.5" />
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {project.note}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Expanded Screenshot Lightbox */}
          <AnimatePresence>
            {isImageExpanded && project.image && (
              <div
                key="project-lightbox"
                role="dialog"
                aria-modal="true"
                aria-label={`${project.title} full screenshot preview`}
                data-lenis-prevent
                className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6 md:p-10 cursor-default"
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setIsImageExpanded(false)}
                  className="modal-backdrop fixed inset-0 bg-black/90 backdrop-blur-md cursor-default"
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0.94, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 12 }}
                  transition={{ type: 'spring', damping: 26, stiffness: 300 }}
                  className="modal-surface relative z-10 w-full max-w-6xl rounded-3xl bg-[#0d0e17] border border-white/15 p-3 sm:p-4 shadow-[0_25px_70px_rgba(0,0,0,0.9)]"
                >
                  <div className="flex items-center justify-between gap-4 px-2 pb-3">
                    <div className="min-w-0">
                      <h4 className="text-sm sm:text-base font-bold text-white truncate">
                        {project.title}
                      </h4>
                      <p className="text-xs text-brand-cyan truncate">
                        {project.categoryLabel || project.category}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsImageExpanded(false)}
                      aria-label="Close image preview"
                      className="p-2 rounded-full bg-white/5 hover:bg-white/15 border border-white/15 text-slate-200 hover:text-white transition-colors shrink-0 cursor-pointer"
                    >
                      <X size={18} />
                    </button>
                  </div>
                  <div
                    className={`overflow-hidden rounded-2xl border border-white/10 ${
                      project.imageFit === 'contain' ? 'bg-white p-3 sm:p-5' : 'project-banner-media bg-[#060919]'
                    }`}
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full max-h-[80vh] object-contain mx-auto"
                    />
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </div>
      )}
    </AnimatePresence>
  );
};
