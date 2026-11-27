import React from 'react';
import GlassCard from '../glass/GlassCard';
import { Sparkles, EyeOff, Zap } from 'lucide-react';

export default function Navbar({
  effectsEnabled,
  setEffectsEnabled,
  recruiterMode,
  setRecruiterMode,
  scrollProgress = 0,
}) {
  const toggleEffects = () => {
    const nextVal = !effectsEnabled;
    setEffectsEnabled(nextVal);
    localStorage.setItem('portfolio_effects_enabled', String(nextVal));
  };

  const toggleRecruiterMode = () => {
    const nextVal = !recruiterMode;
    setRecruiterMode(nextVal);
    if (nextVal) {
      setEffectsEnabled(false);
    } else {
      const saved = localStorage.getItem('portfolio_effects_enabled');
      setEffectsEnabled(saved !== 'false');
    }
  };

  const navLinks = [
    { name: 'OASIS', href: '#oasis' },
    { name: 'ApolloX', href: '#apollox' },
    { name: 'Campus', href: '#campus' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4 max-w-6xl mx-auto flex items-center justify-between pointer-events-none">
      {/* Brand Badge */}
      <a
        href="#"
        className="pointer-events-auto flex items-center gap-2.5 px-4 py-2 rounded-2xl glass-panel bg-slate-950/85 border-white/20 text-white shadow-xl hover:border-white/40 transition-all backdrop-blur-xl group"
      >
        <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
        <span className="font-mono font-bold text-xs tracking-tight text-white group-hover:text-cyan-300 transition-colors">
          MAHATHI MUTHUKKUMAR
        </span>
      </a>

      {/* Center Nav Links */}
      <nav className="pointer-events-auto hidden md:flex items-center gap-1 px-3 py-1.5 rounded-2xl glass-panel bg-slate-950/85 border-white/20 text-slate-200 shadow-xl backdrop-blur-xl text-xs font-mono font-medium">
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="px-3 py-1 rounded-xl text-slate-300 hover:text-white hover:bg-white/15 transition-colors"
          >
            {link.name}
          </a>
        ))}
      </nav>

      {/* Right Controls: Effects On/Off & Recruiter Mode */}
      <div className="pointer-events-auto flex items-center gap-2">
        {/* Recruiter Mode Button */}
        <button
          onClick={toggleRecruiterMode}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-2xl text-xs font-mono transition-all border shadow-lg backdrop-blur-xl ${
            recruiterMode
              ? 'bg-amber-400 text-black font-bold border-amber-300 shadow-amber-500/30'
              : 'glass-panel bg-slate-950/85 text-slate-200 border-white/20 hover:text-white hover:border-white/40'
          }`}
          title="Recruiter Mode: Disables heavy WebGL for lightning-fast review"
        >
          <Zap className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Recruiter View</span>
        </button>

        {/* Effects Toggle Button */}
        <button
          onClick={toggleEffects}
          disabled={recruiterMode}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-2xl text-xs font-mono transition-all border shadow-lg backdrop-blur-xl ${
            recruiterMode
              ? 'opacity-40 cursor-not-allowed glass-panel bg-slate-950/50 text-slate-500 border-white/10'
              : effectsEnabled
              ? 'glass-panel bg-cyan-950/70 text-cyan-300 border-cyan-400/40 shadow-cyan-500/10'
              : 'glass-panel bg-slate-950/85 text-slate-400 border-white/20 hover:text-white'
          }`}
          title="Toggle 3D WebGL particle effects and background shaders"
        >
          {effectsEnabled ? <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> : <EyeOff className="w-3.5 h-3.5" />}
          <span className="hidden sm:inline">{effectsEnabled ? '3D Active' : '3D Paused'}</span>
        </button>
      </div>

      {/* Scroll Progress Bar Top Line */}
      <div
        className="fixed top-0 left-0 h-[2px] bg-gradient-to-r from-orange-500 via-cyan-400 to-amber-400 transition-all duration-75 pointer-events-none"
        style={{ width: `${Math.min(Math.max(scrollProgress * 100, 0), 100)}%` }}
      />
    </header>
  );
}
