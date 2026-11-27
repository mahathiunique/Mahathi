import React from 'react';
import ExperienceCarousel from '../experience/ExperienceCarousel';
import SkillChips from '../skills/SkillChips';

export default function ExperienceSection({ scrollProgress }) {
  return (
    <section id="experience" className="relative min-h-screen py-24 px-4 max-w-6xl mx-auto z-10">
      <div className="section-scrim p-6 md:p-10 rounded-3xl">
        {/* Reference C: Horizontal Carousel */}
        <ExperienceCarousel />

        {/* Floating Skill Chips & Achievements */}
        <div className="mt-20">
          <div className="text-center max-w-xl mx-auto mb-6">
            <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">
              [ TECHNICAL ARSENAL // CALM GALAXY ]
            </span>
            <h3 className="text-3xl font-extrabold text-white mt-2">Skills & Recognitions</h3>
            <p className="text-sm text-slate-400 mt-1">
              Interactive glass chips that gather and disperse with scroll and cursor interaction.
            </p>
          </div>

          <SkillChips />
        </div>
      </div>
    </section>
  );
}
