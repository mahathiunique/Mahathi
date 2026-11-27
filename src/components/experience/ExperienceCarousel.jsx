import React, { useState, useEffect, useRef } from 'react';
import GlassCard from '../glass/GlassCard';
import { EXPERIENCES } from '../../data/portfolioData';
import { ChevronLeft, ChevronRight, Briefcase, CheckCircle2 } from 'lucide-react';

export default function ExperienceCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const nextCard = () => {
    setActiveIndex((prev) => (prev < EXPERIENCES.length - 1 ? prev + 1 : prev));
  };

  const prevCard = () => {
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : prev));
  };

  return (
    <div className="relative w-full py-8" ref={containerRef}>
      {/* Professional Header and Step Indicator */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 px-2 gap-4">
        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-cyan-400">
            CAREER RESIDENCY &bull; PRODUCTION IMPACT
          </span>
          <h3 className="text-3xl md:text-4xl font-extrabold text-white mt-2">
            Engineering &amp; Research Track Record
          </h3>
          <p className="text-sm text-slate-300 mt-1 max-w-xl">
            Real-world impact across clinical ICU hospital deployments, industrial edge computer vision, and high-concurrency cloud engines.
          </p>
        </div>

        {/* Carousel Navigation Buttons */}
        <div className="flex items-center gap-3">
          <div className="text-xs font-mono text-slate-400 mr-2">
            RESIDENCY <span className="text-white font-bold">{activeIndex + 1}</span> OF {EXPERIENCES.length}
          </div>
          <button
            onClick={prevCard}
            disabled={activeIndex === 0}
            className={`p-3 rounded-full border border-white/20 backdrop-blur-md transition-all ${
              activeIndex === 0
                ? 'opacity-40 cursor-not-allowed bg-white/5 text-slate-500'
                : 'bg-slate-900/80 text-white hover:bg-white/20 hover:scale-105 active:scale-95 shadow-lg'
            }`}
            aria-label="Previous card"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={nextCard}
            disabled={activeIndex === EXPERIENCES.length - 1}
            className={`p-3 rounded-full border border-white/20 backdrop-blur-md transition-all ${
              activeIndex === EXPERIENCES.length - 1
                ? 'opacity-40 cursor-not-allowed bg-white/5 text-slate-500'
                : 'bg-slate-900/80 text-white hover:bg-white/20 hover:scale-105 active:scale-95 shadow-lg'
            }`}
            aria-label="Next card"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Horizontal Cards Stage */}
      <div className="relative overflow-hidden px-2 py-4">
        <div
          className="flex transition-transform duration-700 ease-out gap-6 md:gap-8"
          style={{
            transform: `translateX(-${activeIndex * (isMobile ? 88 : 45)}%)`,
          }}
        >
          {EXPERIENCES.map((exp, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <div
                key={exp.id}
                className="w-[88vw] md:w-[480px] lg:w-[520px] flex-shrink-0 transition-all duration-500"
                style={{
                  opacity: isCurrent ? 1 : 0.65,
                  transform: isCurrent ? 'scale(1)' : 'scale(0.97)',
                }}
              >
                <GlassCard
                  className="h-full min-h-[560px] flex flex-col justify-between border-white/20 bg-slate-950/85 p-8 backdrop-blur-2xl shadow-2xl hover:border-white/40"
                  accentColor={`${exp.accent}30`}
                  maxTilt={6}
                >
                  <div>
                    {/* Top Number & Tag Header */}
                    <div className="flex items-start justify-between pb-5 border-b border-white/10">
                      <div>
                        <div
                          className="text-5xl md:text-6xl font-black font-mono tracking-tighter"
                          style={{
                            color: exp.accent,
                            textShadow: `0 0 30px ${exp.accent}35`,
                          }}
                        >
                          {exp.id}
                        </div>
                        <span className="text-xs font-mono uppercase text-slate-300 tracking-wider">
                          {exp.period}
                        </span>
                      </div>
                      <div
                        className="px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider"
                        style={{ backgroundColor: `${exp.accent}20`, color: exp.accent }}
                      >
                        CORE RESIDENCY
                      </div>
                    </div>

                    {/* Role & Company */}
                    <div className="mt-5">
                      <h4 className="text-2xl font-bold text-white tracking-tight">{exp.company}</h4>
                      <div className="text-sm font-semibold text-slate-200 mt-1 flex items-center gap-2">
                        <Briefcase className="w-4 h-4" style={{ color: exp.accent }} />
                        <span>{exp.role}</span>
                      </div>
                    </div>

                    {/* Standout Fact Highlight */}
                    <div
                      className="mt-5 p-3.5 rounded-xl border border-white/15 bg-slate-900/80 backdrop-blur-md"
                      style={{ borderLeftColor: exp.accent, borderLeftWidth: '3px' }}
                    >
                      <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block mb-0.5">
                        CORE ENGINEERING BENCHMARK
                      </span>
                      <p className="text-sm font-bold text-white leading-snug">{exp.highlight}</p>
                    </div>

                    {/* Verified Facts & Bullets */}
                    <div className="mt-5 space-y-2.5">
                      {exp.bullets.map((bullet, bIdx) => (
                        <div key={bIdx} className="flex items-start gap-2.5 text-xs md:text-sm text-slate-300">
                          <CheckCircle2
                            className="w-4 h-4 mt-0.5 flex-shrink-0"
                            style={{ color: exp.accent }}
                          />
                          <span className="leading-relaxed">{bullet}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech Stack Chips on Bottom of Tall Card */}
                  <div className="mt-6 pt-4 border-t border-white/10">
                    <div className="flex flex-wrap gap-1.5">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-md text-xs font-mono font-medium bg-white/10 border border-white/10 text-slate-200 hover:border-white/30 transition-colors"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </GlassCard>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
