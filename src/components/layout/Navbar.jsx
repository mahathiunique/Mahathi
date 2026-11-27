import React from 'react';
import { CONTACT_INFO } from '../../data/portfolioData';
import { Sparkles, EyeOff, Zap, Phone, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon, LeetCodeIcon, CodeChefIcon } from '../icons/BrandIcons';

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
    { name: 'Projects', href: '#oasis' },
    { name: 'ApolloX', href: '#apollox' },
    { name: 'Campus', href: '#campus' },
    { name: 'Residency', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4 max-w-6xl mx-auto flex items-center justify-between pointer-events-none">
      {/* Brand Badge */}
      <a
        href="#"
        className="pointer-events-auto flex items-center gap-2.5 px-3.5 py-2 rounded-2xl glass-panel bg-slate-950/85 border-white/20 text-white shadow-xl hover:border-white/40 transition-all backdrop-blur-xl group"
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

      {/* Right Controls: Quick Phone & Social Icons + Effects */}
      <div className="pointer-events-auto flex items-center gap-1.5">
        {/* Quick Call / Phone */}
        <a
          href={CONTACT_INFO.phoneHref}
          className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-2xl glass-panel bg-slate-950/85 text-emerald-400 hover:text-emerald-300 border-white/20 hover:border-emerald-400/50 transition-all text-xs font-mono font-bold"
          title={`Call ${CONTACT_INFO.phone}`}
        >
          <Phone className="w-3 h-3" />
          <span className="text-[11px]">{CONTACT_INFO.phone}</span>
        </a>

        {/* Quick Email */}
        <a
          href={`mailto:${CONTACT_INFO.email}`}
          className="hidden md:flex p-2 rounded-2xl glass-panel bg-slate-950/85 text-cyan-400 hover:text-cyan-300 border-white/20 hover:border-cyan-400/40 transition-all"
          title={`Email: ${CONTACT_INFO.email}`}
        >
          <Mail className="w-3.5 h-3.5" />
        </a>

        {/* LeetCode Quick Link */}
        <a
          href={CONTACT_INFO.leetcode}
          target="_blank"
          rel="noreferrer"
          className="p-2 rounded-2xl glass-panel bg-slate-950/85 text-amber-400 hover:text-amber-300 border-white/20 hover:border-amber-400/40 transition-all"
          title="LeetCode Profile (@mahathi6)"
        >
          <LeetCodeIcon className="w-3.5 h-3.5 fill-current" />
        </a>

        {/* CodeChef Quick Link */}
        <a
          href={CONTACT_INFO.codechef}
          target="_blank"
          rel="noreferrer"
          className="p-2 rounded-2xl glass-panel bg-slate-950/85 text-[#E0A96D] hover:text-amber-300 border-white/20 hover:border-amber-400/40 transition-all"
          title="CodeChef Profile (@minhui6)"
        >
          <CodeChefIcon className="w-3.5 h-3.5 fill-current" />
        </a>

        {/* GitHub Quick Link */}
        <a
          href={CONTACT_INFO.github}
          target="_blank"
          rel="noreferrer"
          className="hidden lg:flex p-2 rounded-2xl glass-panel bg-slate-950/85 text-slate-300 hover:text-white border-white/20 hover:border-white/40 transition-all"
          title="GitHub Profile (@mahathiunique)"
        >
          <GithubIcon className="w-3.5 h-3.5 fill-current" />
        </a>

        {/* LinkedIn Quick Link */}
        <a
          href={CONTACT_INFO.linkedin}
          target="_blank"
          rel="noreferrer"
          className="hidden lg:flex p-2 rounded-2xl glass-panel bg-slate-950/85 text-blue-400 hover:text-blue-300 border-white/20 hover:border-blue-400/40 transition-all"
          title="LinkedIn Profile"
        >
          <LinkedinIcon className="w-3.5 h-3.5 fill-current" />
        </a>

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
          <span className="hidden lg:inline">Recruiter View</span>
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
          <span className="hidden lg:inline">{effectsEnabled ? '3D' : 'Off'}</span>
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
