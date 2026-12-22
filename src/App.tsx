import { useState } from 'react';
import { useLenis } from './hooks/useLenis';
import { CustomCursor } from './components/common/CustomCursor';
import { ScrollProgress } from './components/common/ScrollProgress';
import { BackgroundEffects } from './components/common/BackgroundEffects';
import { ProjectModal } from './components/common/ProjectModal';
import { ResumeModal } from './components/common/ResumeModal';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Skills } from './components/sections/Skills';
import { Internships } from './components/sections/Internships';
import { Projects } from './components/sections/Projects';
import { Contact } from './components/sections/Contact';
import { Project } from './types';
import { ThemeProvider } from './context/ThemeContext';

export function App() {
  // Initialize Lenis smooth scroll and synchronize with GSAP ScrollTrigger
  useLenis();

  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <ThemeProvider>
      <div className="app-shell relative min-h-screen bg-[#07070c] text-slate-100 selection:bg-brand-violet/30 selection:text-brand-cyan overflow-x-hidden font-sans">
      {/* Global Scroll Progress Bar */}
      <ScrollProgress />

      {/* Global Custom Cursor (Auto-disabled on Touch/Mobile) */}
      <CustomCursor />

      {/* Futuristic Background Ambient Effects (Aurora, Particles, Grid, Spotlight) */}
      <BackgroundEffects />

      {/* Fixed Sticky Glassmorphism Header */}
      <Navbar onResumeClick={() => setIsResumeOpen(true)} />

      {/* Main Single Page Scrolling Content */}
      <main className="relative z-10">
        {/* 1. Hero / Home */}
        <Hero onResumeClick={() => setIsResumeOpen(true)} />

        {/* 2. About */}
        <About />

        {/* 3. Skills & Technologies */}
        <Skills />

        {/* 4. Internships & Experience (Strictly after Skills, before Projects) */}
        <Internships />

        {/* 5. Featured Projects */}
        <Projects onSelectProject={(project) => setSelectedProject(project)} />

        {/* 6. Contact */}
        <Contact />
      </main>

      {/* Interactive Footer */}
      <Footer />

      {/* Deep-dive Project Details Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* CV / Resume Details Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
      </div>
    </ThemeProvider>
  );
}

export default App;
