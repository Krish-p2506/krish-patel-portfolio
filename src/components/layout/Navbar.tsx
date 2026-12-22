import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sparkles, ArrowRight, Code2 } from 'lucide-react';
import { profileData } from '../../data/profile';
import { useScrollSpy } from '../../hooks/useScrollSpy';
import { scrollToSection } from '../../hooks/useLenis';
import { Magnetic } from '../common/Magnetic';
import { ThemeToggle } from '../common/ThemeToggle';

interface NavbarProps {
  onResumeClick: () => void;
}

const navItems = [
  { label: 'Home', target: 'hero' },
  { label: 'About', target: 'about' },
  { label: 'Skills', target: 'skills' },
  { label: 'Internships', target: 'internships' },
  { label: 'Projects', target: 'projects' },
  { label: 'Contact', target: 'contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onResumeClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const sectionIds = navItems.map((item) => item.target);
  const activeSection = useScrollSpy(sectionIds, 150);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (target: string) => {
    scrollToSection(target);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'py-3.5 bg-[#07070c]/85 backdrop-blur-xl border-b border-white/[0.07] shadow-[0_10px_30px_rgba(0,0,0,0.5)]'
            : 'py-5 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <Magnetic strength={20}>
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('hero');
              }}
              className="flex items-center gap-2.5 group cursor-pointer"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-violet to-brand-cyan p-[1px] shadow-[0_0_20px_rgba(99,102,241,0.3)] transition-transform duration-300 group-hover:scale-105">
                <div className="w-full h-full bg-[#090a12] rounded-[11px] flex items-center justify-center">
                  <Code2 size={20} className="text-brand-cyan group-hover:text-brand-violet transition-colors" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold tracking-tight text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-brand-cyan transition-all">
                  {profileData.name}
                  <span className="text-brand-cyan">.dev</span>
                </span>
                <span className="text-[10px] uppercase font-mono tracking-widest text-slate-400 -mt-1">
                  Portfolio
                </span>
              </div>
            </a>
          </Magnetic>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1.5 p-1.5 rounded-full bg-surface-100/60 border border-white/[0.08] backdrop-blur-xl shadow-glass">
            {navItems.map((item) => {
              const isActive = activeSection === item.target;
              return (
                <button
                  key={item.target}
                  onClick={() => handleNavClick(item.target)}
                  className={`relative px-4 py-2 rounded-full text-xs uppercase tracking-wider font-semibold transition-all duration-300 ${
                    isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {/* Animated Active Pill Indicator */}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-brand-violet/80 to-brand-cyan/80 shadow-[0_0_15px_rgba(99,102,241,0.5)] z-0"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Action Controls (Resume + Theme Toggle) */}
          <div className="hidden md:flex items-center gap-2.5 relative z-10">
            <button
              type="button"
              onClick={onResumeClick}
              aria-label="Open Resume"
              className="resume-btn relative group px-4 py-2 rounded-xl text-xs uppercase font-bold tracking-wider text-slate-200 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-brand-cyan/40 transition-all duration-300 flex items-center gap-2 shadow-sm hover:shadow-[0_0_20px_rgba(6,182,212,0.25)] cursor-pointer"
            >
              <Sparkles size={14} className="text-brand-cyan group-hover:rotate-12 transition-transform pointer-events-none" />
              <span className="pointer-events-none">Resume</span>
            </button>
            <ThemeToggle />
          </div>

          {/* Mobile Theme Toggle & Hamburger */}
          <div className="flex md:hidden items-center gap-2 relative z-10">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              className="p-2.5 rounded-xl bg-surface-100/80 border border-white/10 text-slate-200 hover:text-white"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-4 top-20 z-40 md:hidden p-6 rounded-3xl bg-[#0e0f18]/95 border border-white/10 backdrop-blur-2xl shadow-2xl space-y-4"
          >
            <div className="space-y-1.5">
              {navItems.map((item) => {
                const isActive = activeSection === item.target;
                return (
                  <button
                    key={item.target}
                    onClick={() => handleNavClick(item.target)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-semibold transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-brand-violet/20 to-brand-cyan/20 border border-brand-cyan/30 text-brand-cyan font-bold'
                        : 'text-slate-300 hover:bg-white/5'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowRight size={16} className={isActive ? 'opacity-100 text-brand-cyan' : 'opacity-40'} />
                  </button>
                );
              })}
            </div>

            <div className="pt-3 border-t border-white/10 flex flex-col gap-2.5">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onResumeClick();
                }}
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-brand-violet to-brand-cyan text-white text-sm font-bold flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(99,102,241,0.3)]"
              >
                <Sparkles size={16} />
                View & Download Resume
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
