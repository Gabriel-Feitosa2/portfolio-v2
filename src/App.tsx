import React from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { SpaceCanvas } from './components/background/SpaceCanvas';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/hero/HeroSection';
import { AboutSection } from './components/about/AboutSection';
import { ExperienceSection } from './components/experience/ExperienceSection';
import { SkillsSection } from './components/skills/SkillsSection';
import { ProjectsSection } from './components/projects/ProjectsSection';
import { EducationSection } from './components/education/EducationSection';
import { ContactSection } from './components/contact/ContactSection';

export const AppContent: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-space-950 text-slate-100 font-sans selection:bg-cyber-cyan/30 selection:text-cyber-cyan">
      {/* Dynamic Cosmic Starfield Canvas */}
      <SpaceCanvas />

      {/* Futuristic Telemetry Navigation Header */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <SkillsSection />
        <ProjectsSection />
        <EducationSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
};

export default App;
