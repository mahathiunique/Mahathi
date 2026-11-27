import React from 'react';
import ExperienceCarousel from '../experience/ExperienceCarousel';
import SkillChips from '../skills/SkillChips';

export default function ExperienceSection({ scrollProgress }) {
  return (
    <section id="experience" className="relative min-h-screen pt-32 pb-24 px-4 max-w-6xl mx-auto z-10 scroll-mt-24">
      <div className="section-scrim p-6 md:p-12 rounded-3xl shadow-2xl">
        {/* Career Residency Cards */}
        <ExperienceCarousel />

        {/* Technical Competencies & Major Honors */}
        <div className="mt-20 pt-12 border-t border-white/10">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-cyan-400">
              CORE COMPETENCIES &amp; HONORS
            </span>
            <h3 className="text-3xl md:text-4xl font-extrabold text-white mt-2">
              Engineering Disciplines
            </h3>
            <p className="text-sm text-slate-300 mt-2">
              Validated expertise spanning machine learning research, embedded edge systems, and distributed backends.
            </p>
          </div>

          <SkillChips />
        </div>
      </div>
    </section>
  );
}
