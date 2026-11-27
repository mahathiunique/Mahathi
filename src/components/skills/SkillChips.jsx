import React, { useState } from 'react';
import GlassCard from '../glass/GlassCard';
import { SKILLS, ACHIEVEMENTS } from '../../data/portfolioData';
import { Award, Zap, Code2 } from 'lucide-react';

export default function SkillChips() {
  const [activeCategory, setActiveCategory] = useState('ALL');

  const categories = ['ALL', 'ML & Systems', 'Frontend & Architecture', '3D & Graphics', 'Performance & Edge'];

  const filteredSkills = activeCategory === 'ALL'
    ? SKILLS
    : SKILLS.filter(s => s.category === activeCategory);

  return (
    <div className="w-full py-8">
      {/* Category Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-xs font-mono transition-all duration-300 border ${
              activeCategory === cat
                ? 'bg-white/20 border-white/50 text-white shadow-lg backdrop-blur-md'
                : 'bg-white/5 border-white/10 text-slate-400 hover:text-white hover:bg-white/10'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Floating Glass Chips Grid */}
      <div className="flex flex-wrap items-center justify-center gap-3.5 max-w-4xl mx-auto">
        {filteredSkills.map((skill, idx) => (
          <div
            key={skill.name}
            className="transition-transform duration-300 hover:scale-105 active:scale-95"
            style={{
              animationDelay: `${idx * 50}ms`,
            }}
          >
            <GlassCard
              className="py-2 px-4 border-white/15 bg-white/[0.04] backdrop-blur-lg rounded-2xl flex items-center gap-2 cursor-pointer hover:border-cyan-400/50"
              maxTilt={5}
              accentColor="rgba(0, 210, 255, 0.2)"
            >
              <Code2 className="w-3.5 h-3.5 text-cyan-400" />
              <span className="text-sm font-semibold text-slate-200">{skill.name}</span>
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider ml-1">
                {skill.category.split(' ')[0]}
              </span>
            </GlassCard>
          </div>
        ))}
      </div>

      {/* Achievement Glass Panels */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {ACHIEVEMENTS.map((ach, idx) => (
          <GlassCard
            key={idx}
            className="border-white/15 bg-white/[0.04] p-6 backdrop-blur-xl"
            accentColor="rgba(255, 183, 3, 0.2)"
            maxTilt={6}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-xl bg-amber-500/20 flex items-center justify-center border border-amber-500/30">
                <Award className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400">
                  {ach.subtitle}
                </span>
                <h4 className="text-lg font-bold text-white">{ach.title}</h4>
              </div>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed pl-12">{ach.desc}</p>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
