import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { FolderGit2, Mail, Download, BrainCircuit, Atom, Database, GraduationCap } from 'lucide-react';
import { profileData } from '../../data/profile';
import { scrollToSection } from '../../hooks/useLenis';
import { Magnetic } from '../common/Magnetic';

interface HeroProps {
  onResumeClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onResumeClick }) => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const words = profileData.typewriterWords;

  // Mouse parallax motion values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 30, stiffness: 200 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  const heroRotateX = useTransform(smoothMouseY, [-300, 300], [8, -8]);
  const heroRotateY = useTransform(smoothMouseX, [-300, 300], [-8, 8]);
  const floatingX = useTransform(smoothMouseX, [-300, 300], [-15, 15]);
  const floatingY = useTransform(smoothMouseY, [-300, 300], [-15, 15]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      mouseX.set(e.clientX - innerWidth / 2);
      mouseY.set(e.clientY - innerHeight / 2);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWordIndex((prev) => (prev + 1) % words.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [words.length]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden z-10"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column: Hero Typography & Actions */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-surface-100/90 border border-brand-violet/30 text-indigo-300 text-xs sm:text-sm font-semibold tracking-wide shadow-[0_0_20px_rgba(99,102,241,0.2)] backdrop-blur-xl">
              <span className="w-2 h-2 rounded-full bg-brand-cyan animate-ping" />
              <span>{profileData.roleBadge}</span>
            </div>
          </motion.div>

          {/* Main Heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-2"
          >
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.1]">
              Hi, I'm{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan via-indigo-200 to-brand-fuchsia">
                {profileData.name}
              </span>
            </h1>

            {/* Typewriter / Reveal Line */}
            <div className="h-12 sm:h-14 flex items-center justify-center lg:justify-start">
              <p className="text-lg sm:text-2xl font-medium text-slate-300">
                Crafting{' '}
                <motion.span
                  key={currentWordIndex}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4 }}
                  className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan to-brand-violet underline decoration-brand-cyan/40 decoration-wavy underline-offset-4"
                >
                  {words[currentWordIndex]}
                </motion.span>
              </p>
            </div>
          </motion.div>

          {/* Academic Achievement Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28 }}
            className="flex items-center justify-center lg:justify-start"
          >
            <div className="group inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-xl bg-surface-100/70 hover:bg-surface-100/90 border border-brand-cyan/25 hover:border-brand-cyan/50 shadow-[0_0_15px_rgba(6,182,212,0.12)] hover:shadow-[0_0_22px_rgba(6,182,212,0.25)] backdrop-blur-md transition-all duration-300 hover:scale-[1.02] cursor-default">
              <div className="w-6 h-6 rounded-lg bg-brand-cyan/15 border border-brand-cyan/30 flex items-center justify-center text-brand-cyan group-hover:scale-110 transition-transform">
                <GraduationCap size={14} className="text-brand-cyan" />
              </div>
              <span className="text-xs sm:text-sm font-semibold tracking-wide text-slate-200">
                CGPA: <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan via-indigo-200 to-brand-fuchsia">9.67 / 10</span>
              </span>
            </div>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="max-w-xl text-base sm:text-lg text-slate-400 font-normal leading-relaxed"
          >
            {profileData.heroTagline}
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4"
          >
            {/* View Projects Button */}
            <Magnetic strength={25}>
              <button
                onClick={() => scrollToSection('projects')}
                className="group relative px-7 py-3.5 rounded-2xl text-sm font-bold text-white bg-gradient-to-r from-brand-violet to-brand-cyan hover:shadow-[0_0_35px_rgba(99,102,241,0.5)] transition-all duration-300 flex items-center gap-2.5 overflow-hidden"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                <FolderGit2 size={18} className="relative z-10 text-cyan-200" />
                <span className="relative z-10">View My Projects</span>
              </button>
            </Magnetic>

            {/* Contact Me Button */}
            <Magnetic strength={25}>
              <button
                onClick={() => scrollToSection('contact')}
                className="group px-7 py-3.5 rounded-2xl text-sm font-bold text-slate-200 bg-surface-100/80 hover:bg-surface-100 border border-white/10 hover:border-brand-cyan/40 transition-all duration-300 flex items-center gap-2.5 shadow-sm hover:shadow-[0_0_25px_rgba(6,182,212,0.25)]"
              >
                <Mail size={18} className="text-brand-cyan group-hover:scale-110 transition-transform" />
                <span>Contact Me</span>
              </button>
            </Magnetic>

            {/* Download Resume Button */}
            <Magnetic strength={25}>
              <button
                onClick={onResumeClick}
                className="px-5 py-3.5 rounded-2xl text-sm font-bold text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/20 transition-all duration-300 flex items-center gap-2"
              >
                <Download size={17} />
                <span>Resume</span>
              </button>
            </Magnetic>
          </motion.div>
        </div>

        {/* Right Column: 3D Interactive Profile Avatar & Orbiting Tech Badges */}
        <div className="lg:col-span-5 flex items-center justify-center">
          <motion.div
            style={{
              rotateX: heroRotateX,
              rotateY: heroRotateY,
              transformStyle: 'preserve-3d',
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="relative w-72 h-72 sm:w-88 sm:h-88 md:w-96 md:h-96 flex items-center justify-center"
          >
            {/* Outer Glowing Rings */}
            <div className="absolute inset-0 rounded-full border border-dashed border-brand-violet/30 animate-spin-slow" />
            <div className="absolute -inset-4 rounded-full border border-brand-cyan/20 animate-pulse-slow" />
            <div className="absolute inset-2 rounded-full bg-gradient-to-tr from-brand-violet/20 via-brand-cyan/20 to-brand-fuchsia/20 blur-2xl -z-10" />

            {/* Central Avatar Visual Card */}
            <div className="relative w-56 h-56 sm:w-72 sm:h-72 rounded-full p-2 bg-gradient-to-tr from-brand-violet via-brand-cyan to-brand-fuchsia shadow-[0_0_50px_rgba(99,102,241,0.4)]">
              <div className="hero-avatar-frame w-full h-full rounded-full overflow-hidden bg-[#0a0b12] border-4 border-[#0e101a] relative group">
                <img
                  src={profileData.heroAvatar}
                  alt={`${profileData.name} - ${profileData.roleBadge}`}
                  className="w-full h-full object-cover object-center grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
                <div className="portrait-fade absolute inset-0 bg-gradient-to-t from-[#07070c] via-transparent to-transparent opacity-60" />
              </div>
            </div>

            {/* Orbiting Floating Badge 1: AI / ML */}
            <motion.div
              style={{ x: floatingX, y: floatingY }}
              className="absolute -top-3 right-4 sm:right-8 p-3 rounded-2xl bg-[#0e0f18]/90 border border-brand-violet/40 backdrop-blur-xl shadow-[0_0_20px_rgba(99,102,241,0.3)] flex items-center gap-2.5 animate-float"
            >
              <div className="w-8 h-8 rounded-xl bg-brand-violet/20 flex items-center justify-center text-brand-violet">
                <BrainCircuit size={18} />
              </div>
              <div className="text-left">
                <p className="text-[10px] uppercase font-mono text-slate-400 leading-none">Specialization</p>
                <p className="text-xs font-bold text-white leading-tight">AI & Machine Learning</p>
              </div>
            </motion.div>

            {/* Orbiting Floating Badge 2: React / Web */}
            <motion.div
              style={{ x: floatingX, y: floatingY }}
              className="absolute -bottom-4 left-2 sm:left-4 p-3 rounded-2xl bg-[#0e0f18]/90 border border-brand-cyan/40 backdrop-blur-xl shadow-[0_0_20px_rgba(6,182,212,0.3)] flex items-center gap-2.5 animate-float-slow"
            >
              <div className="w-8 h-8 rounded-xl bg-brand-cyan/20 flex items-center justify-center text-brand-cyan">
                <Atom size={18} />
              </div>
              <div className="text-left">
                <p className="text-[10px] uppercase font-mono text-slate-400 leading-none">Engineering</p>
                <p className="text-xs font-bold text-white leading-tight">Modern Web Apps</p>
              </div>
            </motion.div>

            {/* Orbiting Floating Badge 3: Data */}
            <motion.div
              className="absolute top-1/2 -left-6 sm:-left-8 -translate-y-1/2 p-2.5 rounded-2xl bg-[#0e0f18]/90 border border-brand-fuchsia/40 backdrop-blur-xl shadow-[0_0_20px_rgba(217,70,239,0.3)] flex items-center gap-2 animate-float-reverse"
            >
              <Database size={17} className="text-brand-fuchsia" />
              <span className="text-xs font-bold text-slate-200">Data Science</span>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer text-slate-400 hover:text-white transition-colors"
        onClick={() => scrollToSection('about')}
      >
        <span className="text-[11px] uppercase tracking-widest font-mono">Scroll Down</span>
        <div className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-1">
          <motion.div
            animate={{ y: [0, 14, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            className="w-1.5 h-1.5 rounded-full bg-brand-cyan shadow-[0_0_8px_#06b6d4]"
          />
        </div>
      </motion.div>
    </section>
  );
};
