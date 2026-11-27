import React, { useState } from 'react';
import GlassCard from '../glass/GlassCard';
import { Activity, Cpu, Radio, Shield, Sparkles, CheckCircle2, ChevronRight, BarChart3 } from 'lucide-react';

const ICONS = [Radio, Cpu, Activity, Shield, Sparkles];

export default function ExplodedDeviceView({ project, scrollProgress = 0 }) {
  const [activeTab, setActiveTab] = useState(0);
  const panels = project.panels || [];

  return (
    <div className="relative w-full py-6">
      {/* Central Telemetry Console & Dashboard Strip (Reference 1 & 2 inspired) */}
      <div className="w-full rounded-2xl border border-white/20 bg-slate-950/90 p-5 md:p-6 backdrop-blur-2xl shadow-2xl mb-8">
        {/* Top Console Status Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-white/10 gap-2">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
            </div>
            <span className="text-xs font-mono font-bold text-slate-300">
              {project.title} :: Production Telemetry Console
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>LIVE PIPELINE • ACTIVE</span>
            </span>
          </div>
        </div>

        {/* Dashboard Core Row */}
        <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left Details (7 Cols) */}
          <div className="lg:col-span-7 space-y-3">
            <span className="text-xs font-mono uppercase tracking-wider font-semibold" style={{ color: project.accent }}>
              PRIMARY DEEP LEARNING ARCHITECTURE
            </span>
            <h4 className="text-2xl font-bold text-white tracking-tight">
              {project.title} Core Model Pipeline
            </h4>
            <p className="text-sm text-slate-200 leading-relaxed">
              {project.description}
            </p>

            {/* Quick Spec Pills */}
            <div className="flex flex-wrap gap-2 pt-2">
              {project.stats.map((st, i) => (
                <span
                  key={i}
                  className="px-3 py-1.5 rounded-xl text-xs font-mono bg-white/5 border border-white/10 text-slate-200"
                >
                  <strong className="text-white" style={{ color: project.accent }}>{st.val}</strong> — {st.label}
                </span>
              ))}
            </div>
          </div>

          {/* Right Micro-Telemetry Graph (5 Cols) */}
          <div className="lg:col-span-5 rounded-xl border border-white/10 bg-black/60 p-4 relative overflow-hidden flex flex-col justify-between h-44">
            <div className="flex items-center justify-between font-mono text-[11px]">
              <span className="text-slate-400">TELEMETRY STREAM</span>
              <span className="text-cyan-400">99.98% INFERENCE RELIABILITY</span>
            </div>

            {/* Visual SVG Sparkline Graph */}
            <div className="my-auto py-2">
              <svg className="w-full h-16 stroke-current" style={{ color: project.accent }} viewBox="0 0 300 60" fill="none">
                <path
                  d="M0 35 Q 25 15, 50 30 T 100 20 T 150 40 T 200 15 T 250 25 T 300 10"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d="M0 45 Q 35 30, 70 45 T 140 35 T 210 50 T 280 25 L 300 30"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                  className="text-slate-500"
                />
              </svg>
            </div>

            <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pt-2 border-t border-white/10">
              <span>LATENCY: &lt; 25ms</span>
              <span className="text-white font-semibold">TENSORFLOW / PYTORCH</span>
            </div>
          </div>
        </div>
      </div>

      {/* Subsystem Feature Cards (Clean, Readable Grid like Reference 2) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {panels.map((panel, idx) => {
          const Icon = ICONS[idx % ICONS.length];
          return (
            <GlassCard
              key={panel.id}
              className="p-5 md:p-6 glass-panel-elevated hover:border-white/40 transition-all cursor-pointer group"
              accentColor={`${project.accent}25`}
              maxTilt={4}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center border border-white/15 shadow-md"
                    style={{ backgroundColor: `${project.accent}20`, color: project.accent }}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
                      SUBSYSTEM // 0{idx + 1}
                    </span>
                    <h5 className="text-base font-bold text-white tracking-tight group-hover:text-cyan-200 transition-colors">
                      {panel.title}
                    </h5>
                  </div>
                </div>
                <span className="text-[10px] font-mono font-semibold tracking-wider text-slate-300 px-2.5 py-1 rounded-full bg-white/10 border border-white/15">
                  {panel.tag}
                </span>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed pl-12">
                {panel.desc}
              </p>

              {panel.metric && (
                <div className="mt-4 pt-3 pl-12 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-400 uppercase tracking-wider">PRODUCTION BENCHMARK:</span>
                  <span className="font-extrabold text-white text-sm" style={{ color: project.accent }}>
                    {panel.metric}
                  </span>
                </div>
              )}
            </GlassCard>
          );
        })}
      </div>
    </div>
  );
}
