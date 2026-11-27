import React, { useState, useEffect, useRef } from 'react';
import GlassCard from '../glass/GlassCard';
import { Layers, Maximize2, Shield, Activity, Cpu, Radio, Sparkles } from 'lucide-react';

/**
 * Reference B: Glass Exploded View
 * Translucent UI panels floating at different depths around a central device frame,
 * drifting apart and together with scroll progress and mouse parallax.
 */
export default function ExplodedDeviceView({ project, scrollProgress = 0 }) {
  const containerRef = useRef(null);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [explodedMode, setExplodedMode] = useState(true);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setMouseOffset({ x, y });
  };

  const handleMouseLeave = () => {
    setMouseOffset({ x: 0, y: 0 });
  };

  // Base exploded panel layout configurations (staggered depths, translations, rotations)
  const panelConfigs = [
    {
      id: 'p1',
      title: project.panels[0]?.title || 'Radar Telemetry Matrix',
      tag: project.panels[0]?.tag || 'STREAM',
      desc: project.panels[0]?.desc || 'Real-time high-throughput signal stream',
      icon: Radio,
      depth: 1.4,
      exploded: { x: -220, y: -90, z: 90, rotateX: 12, rotateY: -16, rotateZ: -4 },
      settled: { x: 0, y: 0, z: 0, rotateX: 0, rotateY: 0, rotateZ: 0 },
      accent: project.accent,
    },
    {
      id: 'p2',
      title: project.panels[1]?.title || 'Neural Inference Mask',
      tag: project.panels[1]?.tag || 'MODEL',
      desc: project.panels[1]?.desc || 'Sub-meter segmentation prediction tensor',
      icon: Cpu,
      depth: 1.1,
      exploded: { x: 230, y: -110, z: 60, rotateX: 14, rotateY: 18, rotateZ: 5 },
      settled: { x: 0, y: 0, z: 0, rotateX: 0, rotateY: 0, rotateZ: 0 },
      accent: project.accent,
    },
    {
      id: 'p3',
      title: project.panels[2]?.title || 'Predictive Drift Vector',
      tag: project.panels[2]?.tag || 'VECTOR',
      desc: project.panels[2]?.desc || 'Hydrodynamic ocean surface flow calculation',
      icon: Activity,
      depth: 0.8,
      exploded: { x: -240, y: 120, z: 40, rotateX: -10, rotateY: -14, rotateZ: 3 },
      settled: { x: 0, y: 0, z: 0, rotateX: 0, rotateY: 0, rotateZ: 0 },
      accent: project.accent,
    },
    {
      id: 'p4',
      title: project.panels[3]?.title || 'Coast Guard Alert Dispatcher',
      tag: project.panels[3]?.tag || 'ALERTS',
      desc: project.panels[3]?.desc || 'Autonomous boundary threat indexing trigger',
      icon: Shield,
      depth: 1.3,
      exploded: { x: 220, y: 130, z: 75, rotateX: -12, rotateY: 16, rotateZ: -3 },
      settled: { x: 0, y: 0, z: 0, rotateX: 0, rotateY: 0, rotateZ: 0 },
      accent: project.accent,
    },
    {
      id: 'p5',
      title: project.panels[4]?.title || 'Radiometric Verification',
      tag: project.panels[4]?.tag || 'CONFIRM',
      desc: project.panels[4]?.desc || 'Thermal infrared anomaly validation (99.1%)',
      icon: Sparkles,
      depth: 1.6,
      exploded: { x: 0, y: -210, z: 110, rotateX: 20, rotateY: 0, rotateZ: 0 },
      settled: { x: 0, y: 0, z: 0, rotateX: 0, rotateY: 0, rotateZ: 0 },
      accent: project.accent,
    },
  ];

  return (
    <div className="relative w-full py-12">
      {/* Control Bar: Exploded 3D view vs Clean Settled Gallery */}
      <div className="flex items-center justify-between mb-8 px-4">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono uppercase tracking-widest text-slate-400">
            [ REFERENCE B // EXPLODED GLASS TELEMETRY ]
          </span>
        </div>
        <button
          onClick={() => setExplodedMode(!explodedMode)}
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium transition-all duration-300 border border-white/20 bg-white/10 hover:bg-white/20 text-white backdrop-blur-md"
        >
          <Layers className="w-3.5 h-3.5" />
          {explodedMode ? 'Settle to Clean Gallery' : 'Explode 3D Panels'}
        </button>
      </div>

      {/* Exploded 3D Stage Container */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative mx-auto w-full max-w-5xl h-[560px] md:h-[620px] flex items-center justify-center perspective-[1400px] select-none"
      >
        {/* Core Center Device Mockup Frame */}
        <div
          className="relative z-10 w-[85%] max-w-xl rounded-2xl border border-white/20 bg-slate-950/80 p-5 shadow-2xl backdrop-blur-2xl transition-transform duration-500"
          style={{
            transform: `perspective(1200px) rotateX(${mouseOffset.y * -4}deg) rotateY(${mouseOffset.x * 4}deg) translateZ(0px)`,
          }}
        >
          {/* Device Header Bar */}
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-rose-500/80" />
              <div className="w-3 h-3 rounded-full bg-amber-500/80" />
              <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
              <span className="ml-2 text-xs font-mono text-slate-400">{project.title} :: Main Console</span>
            </div>
            <span
              className="text-xs px-2.5 py-0.5 rounded-full font-mono uppercase"
              style={{ backgroundColor: `${project.accent}20`, color: project.accent }}
            >
              ACTIVE SYSTEM
            </span>
          </div>

          {/* Central Visualization Viewport */}
          <div className="mt-4 rounded-xl border border-white/10 bg-black/60 p-5 relative overflow-hidden h-64 flex flex-col justify-between">
            {/* Ambient Background Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f29371a_1px,transparent_1px),linear-gradient(to_bottom,#1f29371a_1px,transparent_1px)] bg-[size:16px_16px]" />

            <div className="relative z-10 flex justify-between items-start">
              <div>
                <span className="text-xs font-mono text-cyan-400">TELEMETRY LIVE STREAM</span>
                <h4 className="text-xl font-bold text-white mt-1">{project.title} Engine</h4>
                <p className="text-xs text-slate-400 mt-1 max-w-sm">{project.subtitle}</p>
              </div>
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center border border-white/20"
                style={{ backgroundColor: `${project.accent}20` }}
              >
                <Activity className="w-5 h-5" style={{ color: project.accent }} />
              </div>
            </div>

            {/* Live Waveform Indicator */}
            <div className="relative z-10 flex items-center justify-between gap-4 mt-4 pt-4 border-t border-white/10">
              {project.stats.map((stat, i) => (
                <div key={i} className="text-left">
                  <span className="text-[10px] font-mono text-slate-400 block">{stat.label}</span>
                  <span className="text-sm font-bold text-white font-mono">{stat.val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Floating Translucent Exploded Glass UI Panels */}
        {panelConfigs.map((panel, idx) => {
          const Icon = panel.icon;
          const pos = explodedMode ? panel.exploded : panel.settled;
          const mouseX = mouseOffset.x * 25 * panel.depth;
          const mouseY = mouseOffset.y * 25 * panel.depth;

          return (
            <div
              key={panel.id}
              className="absolute transition-all duration-700 ease-out"
              style={{
                zIndex: 20 + idx,
                transform: `translate3d(${pos.x + mouseX}px, ${pos.y + mouseY}px, ${pos.z}px) rotateX(${pos.rotateX + mouseOffset.y * -6}deg) rotateY(${pos.rotateY + mouseOffset.x * 6}deg) rotateZ(${pos.rotateZ}deg)`,
                opacity: explodedMode ? 0.95 : 0.85,
              }}
            >
              <GlassCard
                className="w-64 md:w-72 p-4 border-white/20 bg-slate-900/40 backdrop-blur-xl shadow-2xl hover:border-white/40 cursor-pointer"
                accentColor={`${project.accent}30`}
                maxTilt={8}
              >
                <div className="flex items-center justify-between mb-2">
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: `${project.accent}25`, color: project.accent }}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-mono font-semibold tracking-wider text-slate-300 px-2 py-0.5 rounded bg-white/10 border border-white/10">
                    {panel.tag}
                  </span>
                </div>
                <h5 className="text-sm font-semibold text-white">{panel.title}</h5>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">{panel.desc}</p>
                <div className="mt-3 flex items-center justify-between text-[10px] font-mono text-slate-500 pt-2 border-t border-white/10">
                  <span>LAYER // Z: +{pos.z}px</span>
                  <span style={{ color: project.accent }}>SYNCHRONIZED</span>
                </div>
              </GlassCard>
            </div>
          );
        })}
      </div>
    </div>
  );
}
