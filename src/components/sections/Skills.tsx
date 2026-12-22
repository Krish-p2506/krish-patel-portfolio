import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { skillsData } from '../../data/skills';
import { SkillCategory } from '../../types';
import { SectionHeading } from '../common/SectionHeading';
import { TiltCard } from '../common/TiltCard';
import { DynamicIcon } from '../../utils/icons';

const categories: Array<{ label: string; value: SkillCategory | 'All'; icon: string }> = [
  { label: 'All Tech', value: 'All', icon: 'Sparkles' },
  { label: 'Programming', value: 'Programming', icon: 'Code2' },
  { label: 'Web Development', value: 'Web Development', icon: 'Globe' },
  { label: 'Data / AI / ML', value: 'Data / AI / ML', icon: 'BrainCircuit' },
  { label: 'Database & Tools', value: 'Database & Tools', icon: 'DatabaseZap' },
];

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory | 'All'>('All');

  const filteredSkills = selectedCategory === 'All'
    ? skillsData
    : skillsData.filter((skill) => skill.category === selectedCategory);

  return (
    <section id="skills" className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 z-10">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          badgeText="Skills & Technologies"
          title="Technologies I Use to Build, Analyze &"
          titleAccent="Solve Problems"
          subtitle="A comprehensive toolkit across programming languages, full-stack web engineering, artificial intelligence, and data analytics."
        />

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12 sm:mb-16">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.value;
            return (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className={`relative px-4 sm:px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all duration-300 flex items-center gap-2 ${
                  isSelected
                    ? 'text-white bg-gradient-to-r from-brand-violet to-brand-cyan shadow-[0_0_25px_rgba(99,102,241,0.4)] scale-105'
                    : 'text-slate-400 hover:text-slate-200 bg-surface-100/60 hover:bg-surface-100 border border-white/5 hover:border-white/15'
                }`}
              >
                <DynamicIcon name={cat.icon} size={15} className={isSelected ? 'text-white' : 'text-slate-400'} />
                <span>{cat.label}</span>
                {isSelected && (
                  <motion.div
                    layoutId="activeSkillCategoryGlow"
                    className="absolute inset-0 rounded-2xl border border-white/40 pointer-events-none"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5"
        >
          <AnimatePresence>
            {filteredSkills.map((skill, idx) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ duration: 0.35, delay: idx * 0.03 }}
              >
                <TiltCard
                  className="p-5 rounded-2xl bg-surface-100/60 hover:bg-surface-100/90 border border-white/10 hover:border-brand-violet/40 backdrop-blur-md h-full flex flex-col justify-between group cursor-default transition-all duration-300"
                  maxTilt={12}
                >
                  <div>
                    {/* Header: Icon & Category Tag */}
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div
                        className="w-12 h-12 rounded-2xl flex items-center justify-center p-2.5 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 shadow-inner"
                        style={{
                          backgroundColor: `${skill.color}18`,
                          border: `1px solid ${skill.color}40`,
                        }}
                      >
                        <DynamicIcon
                          name={skill.iconName}
                          size={24}
                          color={skill.color}
                          className="transition-transform duration-300 group-hover:scale-110"
                        />
                      </div>

                      <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-400">
                        {skill.category}
                      </span>
                    </div>

                    {/* Skill Name */}
                    <h4 className="text-base sm:text-lg font-bold text-white group-hover:text-brand-cyan transition-colors flex items-center gap-1.5">
                      {skill.name}
                      {skill.highlight && (
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan shadow-[0_0_6px_#00f2fe]" />
                      )}
                    </h4>

                    {/* Short Description */}
                    <p className="mt-2 text-xs sm:text-sm text-slate-400 leading-relaxed">
                      {skill.description}
                    </p>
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
