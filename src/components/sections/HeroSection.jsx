import React from 'react';
import StatCard from '../glass/StatCard';
import { PORTFOLIO_STATS } from '../../data/portfolioData';
import { ArrowDown, Sparkles, Terminal, Code } from 'lucide-react';

export default function HeroSection({ scrollProgress = 0 }) {
  return (
    <section className="relative min-h-screen flex flex-col justify-between pt-28 pb-16 px-4 max-w-6xl mx-auto z-10">
      {/* Top Tag & Intro */}
      <div className="flex flex-col items-center text-center max-w-3xl mx-auto mt-8 md:mt-16">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/15 bg-white/5 backdrop-blur-xl mb-6 shadow-xl animate-float-slow">
          <Terminal className="w-3.5 h-3.5 text-cyan-400" />
          <span className="text-xs font-mono tracking-widest text-slate-300 uppercase">
            SOFTWARE & MACHINE LEARNING ENGINEER
          </span>
        </div>

        {/* Headline with Text Scrim for pristine AA contrast */}
        <div className="relative p-4 rounded-3xl text-scrim">
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-white leading-[1.08]">
            Architecting{' '}
            <span className="bg-gradient-to-r from-orange-400 via-cyan-300 to-emerald-400 bg-clip-text text-transparent">
              intelligent
            </span>{' '}
            systems.
          </h1>
          <p className="mt-6 text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
            Specializing in high-performance computer vision, clinical healthcare AI, and distributed realtime infrastructure.
          </p>
        </div>

        {/* Quick CTA Actions */}
        <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
          <a
            href="#oasis"
            className="px-6 py-3 rounded-2xl bg-white text-black font-semibold text-sm hover:bg-slate-200 transition-all shadow-xl hover:scale-105 active:scale-95"
          >
            Explore Projects
          </a>
          <a
            href="#experience"
            className="px-6 py-3 rounded-2xl border border-white/20 bg-white/5 text-white font-semibold text-sm hover:bg-white/10 transition-all backdrop-blur-md"
          >
            Experience & Stats
          </a>
        </div>
      </div>

      {/* Floating Glass Stat Cards Grid */}
      <div className="mt-16 w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {PORTFOLIO_STATS.map((stat, idx) => (
            <StatCard key={stat.id} stat={stat} index={idx} />
          ))}
        </div>
      </div>

      {/* Scroll indicator prompt */}
      <div className="flex flex-col items-center justify-center mt-12 text-slate-500 text-xs font-mono gap-2">
        <span className="tracking-widest uppercase">SCROLL TO MORPH SCENE</span>
        <ArrowDown className="w-4 h-4 animate-bounce text-slate-400" />
      </div>
    </section>
  );
}
