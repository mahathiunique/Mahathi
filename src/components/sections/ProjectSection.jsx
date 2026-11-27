import React from 'react';
import ExplodedDeviceView from '../case-studies/ExplodedDeviceView';
import GlassCard from '../glass/GlassCard';
import { Radio, Activity, Cpu, ArrowUpRight } from 'lucide-react';

export default function ProjectSection({ project, index, scrollProgress }) {
  const isEven = index % 2 === 0;

  return (
    <section id={project.id} className="relative min-h-screen py-24 px-4 max-w-6xl mx-auto z-10">
      {/* Section Scrim for guaranteed contrast */}
      <div className="section-scrim p-6 md:p-10 rounded-3xl">
        {/* Header Block */}
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 mb-3">
            <span
              className="text-xs font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full border border-white/10"
              style={{ backgroundColor: `${project.accent}15`, color: project.accent }}
            >
              SCENE 0{index + 2} // {project.badge}
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-white tracking-tight">
            {project.title}
          </h2>
          <h3 className="text-lg sm:text-xl font-medium text-slate-300 mt-2">
            {project.subtitle}
          </h3>
          <p className="text-sm sm:text-base text-slate-400 mt-4 leading-relaxed max-w-2xl">
            {project.description}
          </p>

          {/* Key Metric Highlights */}
          <div className="grid grid-cols-3 gap-3 md:gap-4 mt-6 max-w-lg">
            {project.stats.map((st, i) => (
              <div
                key={i}
                className="p-3 rounded-xl border border-white/10 bg-white/[0.03] backdrop-blur-md"
              >
                <span className="text-[10px] font-mono uppercase text-slate-400 block mb-0.5">
                  {st.label}
                </span>
                <span className="text-base sm:text-lg font-bold text-white font-mono">{st.val}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Reference B: Exploded Translucent Device View with Parallax */}
        <div className="mt-8">
          <ExplodedDeviceView project={project} scrollProgress={scrollProgress} />
        </div>
      </div>
    </section>
  );
}
