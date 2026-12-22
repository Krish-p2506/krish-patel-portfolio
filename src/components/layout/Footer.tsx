import React from 'react';
import { ArrowUp, Code2, Terminal } from 'lucide-react';
import { profileData } from '../../data/profile';
import { socialsData } from '../../data/socials';
import { scrollToSection } from '../../hooks/useLenis';
import { DynamicIcon } from '../../utils/icons';
import { Magnetic } from '../common/Magnetic';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/[0.07] bg-[#050508] pt-16 pb-12 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-brand-cyan/40 to-transparent" />
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-32 bg-brand-violet/10 blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/5">
          {/* Brand & Mission */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-violet to-brand-cyan p-[1px] shadow-[0_0_15px_rgba(99,102,241,0.3)]">
                <div className="w-full h-full bg-[#090a12] rounded-[11px] flex items-center justify-center">
                  <Code2 size={18} className="text-brand-cyan" />
                </div>
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                {profileData.name}
                <span className="text-brand-cyan">.dev</span>
              </span>
            </div>

            <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
              {profileData.aboutParagraphs[0] || 'Information Technology undergraduate focused on building next-generation web applications, scalable machine learning solutions, and data-driven systems.'}
            </p>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-4 grid grid-cols-2 gap-4">
            <div>
              <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400 mb-3">
                Navigation
              </h4>
              <ul className="space-y-2 text-sm text-slate-400">
                {['hero', 'about', 'skills', 'internships', 'projects', 'contact'].map((target) => (
                  <li key={target}>
                    <button
                      onClick={() => scrollToSection(target)}
                      className="hover:text-brand-cyan transition-colors capitalize text-left"
                    >
                      {target === 'hero' ? 'Home' : target}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400 mb-3">
                Focus Areas
              </h4>
              <ul className="space-y-2 text-sm text-slate-400">
                {profileData.careerInterests.slice(0, 4).map((interest, idx) => (
                  <li key={idx} className="hover:text-slate-200 transition-colors">
                    {interest}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Socials & Back to Top */}
          <div className="md:col-span-3 flex flex-col justify-between items-start md:items-end">
            <div>
              <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400 mb-3 md:text-right">
                Connect
              </h4>
              <div className="flex items-center gap-2">
                {socialsData.map((social) => (
                  <Magnetic key={social.name} strength={20}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={social.tooltip}
                      className="w-10 h-10 rounded-xl bg-white/5 hover:bg-brand-violet/20 border border-white/10 hover:border-brand-violet/40 flex items-center justify-center text-slate-300 hover:text-white transition-all duration-300 hover:shadow-[0_0_15px_rgba(99,102,241,0.3)]"
                    >
                      <DynamicIcon name={social.icon} size={18} />
                    </a>
                  </Magnetic>
                ))}
              </div>
            </div>

            <Magnetic strength={30}>
              <button
                onClick={() => scrollToSection('hero')}
                className="mt-6 md:mt-0 flex items-center gap-2 px-4 py-2 rounded-full bg-surface-100 border border-white/10 hover:border-brand-cyan/40 text-xs font-semibold text-slate-300 hover:text-white transition-all shadow-sm hover:shadow-[0_0_20px_rgba(6,182,212,0.2)]"
              >
                <span>Back to top</span>
                <ArrowUp size={14} className="text-brand-cyan" />
              </button>
            </Magnetic>
          </div>
        </div>

        {/* Bottom copyright row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {currentYear} {profileData.name}. Designed & Engineered with precision.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-slate-400">
              <Terminal size={13} className="text-brand-cyan" />
              React • TypeScript • Tailwind • GSAP • Lenis
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
