import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, CheckCircle2, Sparkles } from 'lucide-react';
import { internshipsData } from '../../data/internships';
import { SectionHeading } from '../common/SectionHeading';
import { TiltCard } from '../common/TiltCard';
import { DynamicIcon } from '../../utils/icons';

export const Internships: React.FC = () => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const checkTouch = () => {
        return (
          'ontouchstart' in window ||
          navigator.maxTouchPoints > 0 ||
          window.matchMedia('(pointer: coarse)').matches
        );
      };
      setIsTouchDevice(checkTouch());
    }
  }, []);

  return (
    <section
      id="internships"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 z-10"
      onMouseLeave={() => setHoveredId(null)}
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          badgeText="Work Experience"
          title="Internships &"
          titleAccent="Industry Experience"
          subtitle="Hands-on experience delivering scalable code, training predictive models, and engineering real-world software solutions."
        />

        {/* Timeline Container */}
        <div className="relative mt-16 max-w-5xl mx-auto">
          {/* Central Vertical Timeline Line */}
          <div className="absolute left-4 lg:left-1/2 top-4 bottom-4 w-[2px] bg-gradient-to-b from-brand-violet via-brand-cyan to-brand-fuchsia -translate-x-1/2 shadow-[0_0_12px_rgba(99,102,241,0.5)]" />

          {/* Internship Nodes & Cards */}
          <div
            className="space-y-12 lg:space-y-16"
            onMouseLeave={() => setHoveredId(null)}
          >
            {internshipsData.map((item, idx) => {
              const isEven = idx % 2 === 0;
              const isHovered = hoveredId === item.id;
              const isDimmed = hoveredId !== null && !isHovered;

              return (
                <div
                  key={item.id}
                  className={`relative flex items-center ${
                    isEven ? 'lg:justify-start' : 'lg:justify-end'
                  }`}
                >
                  {/* Timeline Glowing Node */}
                  <div
                    className={`timeline-node absolute left-4 lg:left-1/2 -translate-x-1/2 top-[36px] w-8 h-8 rounded-full bg-[#07070c] border-2 flex items-center justify-center z-20 transition-all duration-500 ${
                      isEven
                        ? 'border-brand-violet shadow-[0_0_15px_rgba(99,102,241,0.6)]'
                        : 'border-brand-cyan shadow-[0_0_15px_rgba(6,182,212,0.6)]'
                    } ${
                      isHovered
                        ? isEven
                          ? 'scale-125 border-brand-violet shadow-[0_0_25px_rgba(99,102,241,0.9)]'
                          : 'scale-125 border-brand-cyan shadow-[0_0_25px_rgba(6,182,212,0.9)]'
                        : isDimmed
                        ? 'opacity-40 scale-95'
                        : 'opacity-100 scale-100'
                    }`}
                  >
                    <div
                      className={`w-2.5 h-2.5 rounded-full ${
                        isEven ? 'bg-brand-cyan' : 'bg-brand-violet'
                      } ${isHovered ? 'animate-none scale-125' : 'animate-ping'}`}
                    />
                    <div
                      className={`absolute w-2 h-2 rounded-full ${
                        isEven ? 'bg-brand-violet' : 'bg-brand-cyan'
                      }`}
                    />
                  </div>

                  {/* Horizontal Connection Line */}
                  {/* Desktop Left card connector */}
                  {isEven && (
                    <div
                      className={`hidden lg:block absolute right-1/2 top-[51px] w-10 h-[2px] pointer-events-none transition-all duration-500 ${
                        isHovered
                          ? 'bg-gradient-to-r from-brand-violet/40 via-brand-violet to-brand-cyan shadow-[0_0_10px_#6366f1] opacity-100'
                          : isDimmed
                          ? 'bg-gradient-to-r from-white/5 to-brand-violet/20 opacity-30'
                          : 'bg-gradient-to-r from-white/10 to-brand-violet/40 opacity-70'
                      }`}
                    />
                  )}

                  {/* Desktop Right card connector */}
                  {!isEven && (
                    <div
                      className={`hidden lg:block absolute left-1/2 top-[51px] w-10 h-[2px] pointer-events-none transition-all duration-500 ${
                        isHovered
                          ? 'bg-gradient-to-r from-brand-cyan via-brand-cyan to-brand-violet/40 shadow-[0_0_10px_#06b6d4] opacity-100'
                          : isDimmed
                          ? 'bg-gradient-to-r from-brand-cyan/20 to-white/5 opacity-30'
                          : 'bg-gradient-to-r from-brand-cyan/40 to-white/10 opacity-70'
                      }`}
                    />
                  )}

                  {/* Mobile & Tablet connector */}
                  <div
                    className={`lg:hidden absolute left-4 top-[51px] w-8 h-[2px] pointer-events-none transition-all duration-500 ${
                      isHovered
                        ? isEven
                          ? 'bg-gradient-to-r from-brand-violet to-brand-cyan opacity-100 shadow-[0_0_8px_#6366f1]'
                          : 'bg-gradient-to-r from-brand-cyan to-brand-violet opacity-100 shadow-[0_0_8px_#06b6d4]'
                        : isDimmed
                        ? 'bg-gradient-to-r from-brand-cyan/20 to-transparent opacity-30'
                        : 'bg-gradient-to-r from-brand-cyan/40 to-white/10 opacity-70'
                    }`}
                  />

                  {/* Card Container (Alternating on desktop, single column on mobile/tablet) */}
                  <div
                    className={`w-full lg:w-1/2 pl-12 ${
                      isEven ? 'lg:pl-0 lg:pr-10' : 'lg:pl-10 lg:pr-0'
                    }`}
                  >
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-50px' }}
                      transition={{ duration: 0.6, delay: 0.1 }}
                    >
                      <div
                        onMouseEnter={() => setHoveredId(item.id)}
                        onMouseLeave={() => setHoveredId(null)}
                        className={`transition-all duration-500 ease-out will-change-[filter,opacity,transform] ${
                          isHovered
                            ? 'relative z-30 scale-[1.02]'
                            : isDimmed
                            ? isTouchDevice
                              ? 'opacity-60 scale-[0.99]'
                              : 'opacity-50 lg:blur-[1.5px] scale-[0.98]'
                            : 'opacity-100 blur-0 scale-100'
                        }`}
                      >
                        <TiltCard
                          className={`p-6 sm:p-7 rounded-3xl bg-surface-100/70 border backdrop-blur-xl shadow-2xl group text-left transition-all duration-500 ${
                            isHovered
                              ? isEven
                                ? 'border-brand-violet/80 shadow-[0_0_35px_rgba(99,102,241,0.35)]'
                                : 'border-brand-cyan/80 shadow-[0_0_35px_rgba(6,182,212,0.35)]'
                              : isEven
                              ? 'border-white/10 hover:border-brand-violet/40'
                              : 'border-white/10 hover:border-brand-cyan/40'
                          }`}
                        >
                          {/* Role & Company Header */}
                          <div className="flex items-start justify-between gap-4 mb-4">
                            <div className="flex items-center gap-3.5">
                              <div
                                className={`w-12 h-12 rounded-2xl flex items-center justify-center group-hover:scale-105 transition-transform overflow-hidden relative ${
                                  isEven
                                    ? 'bg-brand-violet/15 border border-brand-violet/30 text-brand-violet'
                                    : 'bg-brand-cyan/15 border border-brand-cyan/30 text-brand-cyan'
                                }`}
                              >
                                {item.companyLogo && (item.companyLogo.startsWith('/') || item.companyLogo.startsWith('http') || /\.(png|jpg|jpeg|svg|webp)$/i.test(item.companyLogo)) ? (
                                  <>
                                    <img
                                      src={item.companyLogo}
                                      alt={`${item.company} logo`}
                                      className="w-full h-full object-contain p-2 rounded-2xl relative z-10"
                                      onError={(e) => {
                                        e.currentTarget.style.display = 'none';
                                        const fallback = e.currentTarget.parentElement?.querySelector('.logo-fallback') as HTMLElement | null;
                                        if (fallback) fallback.style.display = 'flex';
                                      }}
                                    />
                                    <div className="logo-fallback hidden w-full h-full items-center justify-center">
                                      <DynamicIcon name="Briefcase" size={22} />
                                    </div>
                                  </>
                                ) : (
                                  <DynamicIcon name={item.companyLogo || 'Briefcase'} size={22} />
                                )}
                              </div>
                              <div>
                                <h4 className="text-lg sm:text-xl font-bold text-white group-hover:text-brand-cyan transition-colors">
                                  {item.role}
                                </h4>
                                <p className="text-sm font-semibold text-slate-300">
                                  {item.company}
                                </p>
                              </div>
                            </div>
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-mono shrink-0 ${
                                isEven
                                  ? 'bg-brand-violet/10 text-indigo-300 border border-brand-violet/20'
                                  : 'bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/20'
                              }`}
                            >
                              {item.type}
                            </span>
                          </div>

                          {/* Meta Information */}
                          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400 mb-4 pb-3 border-b border-white/5">
                            <span className="flex items-center gap-1.5">
                              <Calendar size={14} className="text-brand-cyan" />
                              {item.duration}
                            </span>
                            <span className="flex items-center gap-1.5">
                              <MapPin size={14} className="text-brand-violet" />
                              {item.location}
                            </span>
                          </div>

                          {/* Description */}
                          <p className="text-sm text-slate-300 mb-4 leading-relaxed">
                            {item.description}
                          </p>

                          {/* Responsibilities */}
                          <div className="space-y-2 mb-5">
                            {item.responsibilities.map((resp, rIdx) => (
                              <div key={rIdx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-400">
                                <CheckCircle2 size={15} className="text-brand-cyan shrink-0 mt-0.5" />
                                <span>{resp}</span>
                              </div>
                            ))}
                          </div>

                          {/* Key Achievement */}
                          {item.keyAchievement && (
                            <div className="p-3.5 rounded-xl bg-gradient-to-r from-brand-violet/15 to-brand-cyan/10 border border-brand-cyan/30 text-xs text-cyan-200 font-medium flex items-center gap-2 mb-4">
                              <Sparkles size={15} className="text-brand-cyan shrink-0" />
                              <span><strong>Key Impact:</strong> {item.keyAchievement}</span>
                            </div>
                          )}

                          {/* Tech Tags */}
                          <div className="flex flex-wrap gap-1.5 pt-2">
                            {item.technologies.map((tech, tIdx) => (
                              <span
                                key={tIdx}
                                className="px-2.5 py-1 rounded-lg text-xs font-mono bg-white/5 border border-white/10 text-slate-300"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </TiltCard>
                      </div>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
