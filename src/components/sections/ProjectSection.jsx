import React from 'react';
import ExplodedDeviceView from '../case-studies/ExplodedDeviceView';

export default function ProjectSection({ project, index, scrollProgress }) {
  return (
    <section
      id={project.id}
      className="relative min-h-screen pt-32 pb-24 px-4 max-w-6xl mx-auto z-10 scroll-mt-24"
    >
      {/* Section Container with high-contrast readable dark backing */}
      <div className="section-scrim p-6 md:p-12 rounded-3xl shadow-2xl">
        {/* Header Block */}
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-2.5 mb-3">
            <span
              className="text-xs font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full border border-white/15"
              style={{ backgroundColor: `${project.accent}20`, color: project.accent }}
            >
              {project.badge}
            </span>
            <span className="text-xs font-mono text-slate-400">
              • {project.category}
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-white tracking-tight">
            {project.title}
          </h2>
          <h3 className="text-lg sm:text-xl font-semibold text-slate-200 mt-2">
            {project.subtitle}
          </h3>
          <p className="text-sm sm:text-base text-slate-300 mt-4 leading-relaxed max-w-2xl font-normal">
            {project.description}
          </p>

          {/* Key Metric Highlights Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4 mt-6 max-w-2xl">
            {project.stats.map((st, i) => (
              <div
                key={i}
                className="p-3.5 rounded-xl border border-white/15 bg-slate-900/80 backdrop-blur-xl shadow-md"
              >
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block mb-1">
                  {st.label}
                </span>
                <span className="text-base sm:text-xl font-extrabold text-white font-mono" style={{ color: project.accent }}>
                  {st.val}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Exploded / Modular Telemetry View */}
        <div className="mt-8">
          <ExplodedDeviceView project={project} scrollProgress={scrollProgress} />
        </div>
      </div>
    </section>
  );
}
