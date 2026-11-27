import React, { useState, useEffect } from 'react';
import SceneCanvas from './components/canvas/SceneCanvas';
import Navbar from './components/layout/Navbar';
import HeroSection from './components/sections/HeroSection';
import ProjectSection from './components/sections/ProjectSection';
import ExperienceSection from './components/sections/ExperienceSection';
import ContactSection from './components/sections/ContactSection';
import { useScrollProgress } from './hooks/useScrollProgress';
import { PROJECTS } from './data/portfolioData';

export default function App() {
  const [effectsEnabled, setEffectsEnabled] = useState(true);
  const [recruiterMode, setRecruiterMode] = useState(false);

  // Initialize effects state from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('portfolio_effects_enabled');
    if (saved !== null) {
      setEffectsEnabled(saved !== 'false');
    }
  }, []);

  // Track normalized scroll progress [0.0, 1.0]
  const { progress } = useScrollProgress(!recruiterMode);

  return (
    <div className={`relative min-h-screen bg-[#040711] text-[#F8FAFC] selection:bg-cyan-500/30 selection:text-cyan-200 ${
      !effectsEnabled || recruiterMode ? 'effects-off' : ''
    }`}>
      {/* 1. Persistent Fixed Full-Screen WebGL Canvas Layer */}
      <SceneCanvas
        scrollProgress={progress}
        effectsEnabled={effectsEnabled && !recruiterMode}
      />

      {/* 2. Top Sticky Glass Navigation */}
      <Navbar
        effectsEnabled={effectsEnabled}
        setEffectsEnabled={setEffectsEnabled}
        recruiterMode={recruiterMode}
        setRecruiterMode={setRecruiterMode}
        scrollProgress={progress}
      />

      {/* 3. Foreground DOM Content Layers (Z-index 10) */}
      <main className="relative z-10 w-full">
        {/* Scene 1: Hero */}
        <HeroSection scrollProgress={progress} />

        {/* Scene 2, 3, 4: Projects (OASIS, ApolloX, Smart Campus Connect) */}
        {PROJECTS.map((project, idx) => (
          <ProjectSection
            key={project.id}
            project={project}
            index={idx}
            scrollProgress={progress}
          />
        ))}

        {/* Scene 5: Experience & Skills */}
        <ExperienceSection scrollProgress={progress} />

        {/* Scene 6: Contact */}
        <ContactSection />
      </main>
    </div>
  );
}
