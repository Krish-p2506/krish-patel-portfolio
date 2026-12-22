import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Target, CheckCircle2, BookOpen } from 'lucide-react';
import { profileData } from '../../data/profile';
import { SectionHeading } from '../common/SectionHeading';
import { Counter } from '../common/Counter';
import { TiltCard } from '../common/TiltCard';

export const About: React.FC = () => {
  return (
    <section id="about" className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 z-10">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          badgeText="About Me"
          title="Exploring"
          titleAccent="Data, AI & Intelligent Systems"
          subtitle="A deeper look into my background, academic journey, core engineering philosophies, and future ambitions."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Visual Portrait Card with Floating Stats */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5"
          >
            <TiltCard className="p-3 rounded-3xl bg-gradient-to-b from-white/10 to-white/5 border border-white/10 shadow-2xl backdrop-blur-xl group">
              <div className="relative rounded-2xl overflow-hidden bg-slate-900 aspect-[4/5]">
                <img
                  src={profileData.aboutAvatar}
                  alt={`${profileData.name} Portrait`}
                  className="w-full h-full object-cover object-top filter grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                />
                <div className="portrait-fade absolute inset-0 bg-gradient-to-t from-[#07070c] via-transparent to-transparent opacity-80" />

                {/* Bottom Overlay Card */}
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-surface-100/90 border border-white/10 backdrop-blur-md">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-brand-cyan/20 border border-brand-cyan/40 flex items-center justify-center text-brand-cyan">
                      <GraduationCap size={20} />
                    </div>
                    <div>
                      <p className="text-xs uppercase font-mono text-brand-cyan font-bold tracking-wider">Education</p>
                      <p className="text-sm font-bold text-white leading-snug">{profileData.education.degree}</p>
                    </div>
                  </div>
                </div>
              </div>
            </TiltCard>
          </motion.div>

          {/* Right Column: Story, Education Details & Interests */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Greeting */}
            <h3 className="text-2xl sm:text-3xl font-bold text-white">
              {profileData.aboutGreeting}
            </h3>

            {/* Paragraphs */}
            <div className="space-y-4 text-slate-300 text-base sm:text-lg leading-relaxed">
              {profileData.aboutParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {/* Education Glass Box */}
            <div className="p-5 rounded-2xl bg-surface-100/50 border border-white/10 hover:border-brand-violet/40 transition-colors space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-brand-cyan font-semibold text-sm">
                  <BookOpen size={17} />
                  <span>{profileData.education.institution}</span>
                </div>
                <span className="text-xs font-mono text-slate-400 bg-white/5 px-2.5 py-1 rounded-full border border-white/10">
                  {profileData.education.year}
                </span>
              </div>
              <p className="text-sm text-slate-300">
                Specializing in <span className="text-white font-medium">{profileData.education.specialization}</span>
                {profileData.education.gpa && (
                  <> with current GPA: <span className="text-brand-cyan font-bold">{profileData.education.gpa}</span>.</>
                )}
              </p>
            </div>

            {/* Career Interests Pills */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400 mb-3 flex items-center gap-2">
                <Target size={15} className="text-brand-cyan" />
                Key Focus & Interests
              </h4>
              <div className="flex flex-wrap gap-2">
                {profileData.careerInterests.map((interest, idx) => (
                  <span
                    key={idx}
                    className="px-3.5 py-1.5 rounded-xl text-xs font-medium bg-white/5 border border-white/10 text-slate-300 hover:border-brand-cyan/40 hover:text-white transition-colors flex items-center gap-1.5"
                  >
                    <CheckCircle2 size={13} className="text-brand-cyan" />
                    {interest}
                  </span>
                ))}
              </div>
            </div>

            {/* Goals Quote */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-brand-violet/10 via-brand-cyan/10 to-transparent border-l-2 border-brand-cyan text-sm text-slate-300 italic">
              "{profileData.goals}"
            </div>
          </motion.div>
        </div>

        {/* Statistics Grid with Animated Counters */}
        <div className="mt-16 sm:mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {profileData.stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <TiltCard className="p-6 rounded-2xl bg-surface-100/60 border border-white/10 hover:border-brand-violet/40 backdrop-blur-md h-full flex flex-col justify-between group">
                <div>
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-brand-cyan group-hover:to-brand-violet transition-all">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <h4 className="mt-2 text-sm sm:text-base font-bold text-slate-200">
                    {stat.label}
                  </h4>
                </div>
                <p className="mt-2 text-xs text-slate-400 font-normal leading-relaxed">
                  {stat.description}
                </p>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
