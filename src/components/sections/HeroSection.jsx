import React from 'react';
import StatCard from '../glass/StatCard';
import GlassCard from '../glass/GlassCard';
import { PORTFOLIO_STATS } from '../../data/portfolioData';
import { ArrowDown, ChevronRight, Mail, Sparkles, ShieldCheck, Terminal, Award } from 'lucide-react';

export default function HeroSection({ scrollProgress = 0 }) {
  return (
    <section className="relative min-h-screen flex flex-col justify-between pt-28 md:pt-36 pb-20 px-4 max-w-6xl mx-auto z-10">
      {/* 2-Column Hero: Floating Glass Profile Portrait + Editorial Text Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center w-full my-auto">
        
        {/* Left Column (5 Cols): Floating 3D Glass Profile Portrait */}
        <div className="lg:col-span-5 flex justify-center order-2 lg:order-1">
          <div className="relative group animate-float-slow w-full max-w-[340px] sm:max-w-[380px]">
            {/* Ambient Backlight Glow behind Portrait */}
            <div className="absolute -inset-2 bg-gradient-to-r from-orange-500/25 via-cyan-500/25 to-emerald-500/25 rounded-[32px] blur-2xl opacity-75 group-hover:opacity-100 transition duration-700 pointer-events-none" />

            {/* Main Glass Portrait Container */}
            <GlassCard
              className="relative rounded-[28px] p-3 sm:p-4 glass-panel-elevated border-white/20 shadow-2xl overflow-hidden hover:border-cyan-400/50"
              maxTilt={6}
              accentColor="rgba(0, 210, 255, 0.25)"
            >
              {/* Photo Frame with subtle inner shadow */}
              <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden bg-slate-950 border border-white/10">
                <img
                  src="/profile.jpg"
                  alt="Mahathi Muthukkumar"
                  className="w-full h-full object-cover object-top filter brightness-105 contrast-105 group-hover:scale-[1.02] transition-transform duration-700 ease-out"
                />

                {/* Subtle Gradient Vignette on bottom of image for seamless integration */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80" />

                {/* Floating Top Badge: Availability */}
                <div className="absolute top-3 left-3 flex items-center gap-2 px-3 py-1 rounded-full bg-slate-950/80 border border-white/20 backdrop-blur-md shadow-lg">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[11px] font-mono font-semibold text-emerald-300">
                    Available for Opportunities
                  </span>
                </div>

                {/* Floating Bottom Card Overlaid on Photo */}
                <div className="absolute bottom-3 inset-x-3 p-3.5 rounded-xl bg-slate-950/85 border border-white/15 backdrop-blur-xl shadow-xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-base font-bold text-white tracking-tight">Mahathi Muthukkumar</h3>
                      <p className="text-xs text-slate-300 font-medium">AI Research &amp; Systems Engineer</p>
                    </div>
                    <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-400/30 flex items-center justify-center text-cyan-300">
                      <Terminal className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="mt-2.5 pt-2 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-slate-400">
                    <span className="text-cyan-400 font-semibold">1,04,557 ICU Records</span>
                    <span>Apollo Hospitals</span>
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>

        {/* Right Column (7 Cols): Editorial Text, Headline & Value Proposition */}
        <div className="lg:col-span-7 flex flex-col items-start text-left order-1 lg:order-2">
          {/* Identity Tracked Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/20 bg-slate-950/85 backdrop-blur-xl mb-5 shadow-lg">
            <span className="text-xs font-mono font-bold tracking-widest text-cyan-300 uppercase">
              AI RESEARCHER • DISTRIBUTED SYSTEMS • COMPETITIVE CODER
            </span>
          </div>

          {/* Primary Editorial Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
            Engineering{' '}
            <span className="bg-gradient-to-r from-orange-400 via-cyan-300 to-emerald-400 bg-clip-text text-transparent">
              intelligent
            </span>{' '}
            systems with mathematical rigor.
          </h1>

          {/* High-Clarity Readable Professional Paragraph */}
          <p className="mt-5 text-base sm:text-lg text-slate-200 font-normal leading-relaxed max-w-xl">
            Specializing in deep learning for clinical healthcare AI, real-time edge computer vision, and high-concurrency cloud infrastructure. Experienced in transitioning neural models from research prototypes into mission-critical production environments.
          </p>

          {/* Highlights Checklist */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full max-w-xl text-xs sm:text-sm font-medium text-slate-300">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              <span>Apollo Hospitals Clinical AI Residency</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />
              <span>Knight Rank on LeetCode (Top 5%)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>TensorRT Edge Vision at Ramco Cements</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              <span>₹1,70,000 ODOO Hackathon 1st Place</span>
            </div>
          </div>

          {/* Action Button Row */}
          <div className="flex flex-wrap items-center gap-3.5 mt-8">
            <a
              href="#oasis"
              className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white text-slate-950 font-bold text-sm hover:bg-slate-200 transition-all shadow-xl hover:scale-105 active:scale-95"
            >
              <span>Explore Projects</span>
              <ChevronRight className="w-4 h-4" />
            </a>
            <a
              href="#experience"
              className="px-6 py-3.5 rounded-2xl border border-white/20 bg-slate-950/85 text-white font-semibold text-sm hover:bg-white/10 transition-all backdrop-blur-xl shadow-lg"
            >
              Career Residency
            </a>
            <a
              href="#contact"
              className="flex items-center gap-2 px-5 py-3.5 rounded-2xl border border-white/15 bg-white/5 text-slate-300 hover:text-white hover:bg-white/10 transition-all backdrop-blur-md text-sm font-medium"
            >
              <Mail className="w-4 h-4" />
              <span>Contact</span>
            </a>
          </div>
        </div>

      </div>

      {/* Floating Glass Stat Cards Grid (Inspired by Reference 1 & 4) */}
      <div className="mt-16 w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {PORTFOLIO_STATS.map((stat, idx) => (
            <StatCard key={stat.id} stat={stat} index={idx} />
          ))}
        </div>
      </div>

      {/* Scroll indicator prompt */}
      <div className="flex flex-col items-center justify-center mt-12 text-slate-400 text-xs font-mono gap-1.5">
        <span className="tracking-widest uppercase">SCROLL TO MORPH 3D SCENES</span>
        <ArrowDown className="w-4 h-4 animate-bounce text-cyan-400" />
      </div>
    </section>
  );
}
