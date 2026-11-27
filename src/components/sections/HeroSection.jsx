import React from 'react';
import StatCard from '../glass/StatCard';
import GlassCard from '../glass/GlassCard';
import { PORTFOLIO_STATS, CONTACT_INFO } from '../../data/portfolioData';
import { ArrowDown, ChevronRight, Mail, Phone, ExternalLink, Terminal } from 'lucide-react';
import { GithubIcon, LinkedinIcon, LeetCodeIcon, CodeChefIcon, WhatsAppIcon } from '../icons/BrandIcons';

export default function HeroSection({ scrollProgress = 0 }) {
  return (
    <section className="relative min-h-screen flex flex-col justify-between pt-28 md:pt-36 pb-20 px-4 max-w-6xl mx-auto z-10">
      {/* 2-Column Hero: Floating Glass Profile Portrait + Editorial Text Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center w-full my-auto">
        
        {/* Left Column (5 Cols): Floating 3D Glass Profile Portrait */}
        <div className="lg:col-span-5 flex flex-col items-center order-2 lg:order-1">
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
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-85" />

                {/* Floating Top Badge: Availability */}
                <div className="absolute top-3 left-3 flex items-center gap-2 px-3 py-1 rounded-full bg-slate-950/85 border border-white/20 backdrop-blur-md shadow-lg">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[11px] font-mono font-semibold text-emerald-300">
                    Available for Engineering Roles
                  </span>
                </div>

                {/* Floating Bottom Card Overlaid on Photo with Direct Details */}
                <div className="absolute bottom-3 inset-x-3 p-3.5 rounded-xl bg-slate-950/90 border border-white/15 backdrop-blur-xl shadow-xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-base font-bold text-white tracking-tight">{CONTACT_INFO.name}</h3>
                      <p className="text-xs text-slate-300 font-medium">{CONTACT_INFO.title}</p>
                    </div>
                    <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-400/30 flex items-center justify-center text-cyan-300">
                      <Terminal className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Direct Contact Links on Portrait Card */}
                  <div className="mt-2.5 pt-2 border-t border-white/10 flex flex-col gap-1 text-[11px] font-mono">
                    <div className="flex items-center justify-between text-slate-300">
                      <a href={CONTACT_INFO.phoneHref} className="text-emerald-300 hover:text-emerald-200 flex items-center gap-1 font-semibold">
                        <Phone className="w-3 h-3" />
                        <span>{CONTACT_INFO.phone}</span>
                      </a>
                      <a href={`mailto:${CONTACT_INFO.email}`} className="text-cyan-300 hover:text-cyan-200 flex items-center gap-1">
                        <Mail className="w-3 h-3" />
                        <span>Email Direct</span>
                      </a>
                    </div>
                    <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1">
                      <span className="text-amber-400 font-semibold">LeetCode: 800+ Solved</span>
                      <span>CIT Chennai</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Profile Icon Bar right beneath portrait */}
              <div className="flex items-center justify-around mt-3 pt-2.5 border-t border-white/10">
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="flex items-center gap-1 text-[11px] font-mono text-emerald-400 hover:text-emerald-300 transition-colors"
                  title="Direct Phone Call"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call</span>
                </a>
                <span className="text-slate-600">•</span>
                <a
                  href={CONTACT_INFO.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 text-[11px] font-mono text-emerald-400 hover:text-emerald-300 transition-colors"
                  title="WhatsApp"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
                <span className="text-slate-600">•</span>
                <a
                  href={CONTACT_INFO.leetcode}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 text-[11px] font-mono text-amber-400 hover:text-amber-300 transition-colors"
                  title="LeetCode Profile (@mahathi6)"
                >
                  <LeetCodeIcon className="w-3.5 h-3.5" />
                  <span>LeetCode</span>
                </a>
                <span className="text-slate-600">•</span>
                <a
                  href={CONTACT_INFO.codechef}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 text-[11px] font-mono text-[#E0A96D] hover:text-amber-300 transition-colors"
                  title="CodeChef Profile (@minhui6)"
                >
                  <CodeChefIcon className="w-3.5 h-3.5" />
                  <span>CodeChef</span>
                </a>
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

          {/* Dedicated Prominent Contact & Competitive Programming Bar */}
          <div className="mt-6 w-full max-w-xl p-3.5 rounded-2xl glass-panel-elevated bg-slate-950/90 border-white/20 shadow-xl">
            <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center justify-between">
              <span className="text-cyan-300">DIRECT REACH &amp; PROFILES</span>
              <span className="text-emerald-400">⚡ Available for Hire</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
              {/* Phone */}
              <a
                href={CONTACT_INFO.phoneHref}
                className="flex items-center gap-2 p-2 rounded-xl bg-white/5 border border-white/10 text-emerald-300 hover:bg-emerald-500/10 hover:border-emerald-400/40 transition-all group"
                title="Call Phone"
              >
                <div className="w-6 h-6 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <Phone className="w-3.5 h-3.5" />
                </div>
                <div className="truncate">
                  <div className="text-[10px] text-slate-400">Phone (India)</div>
                  <div className="font-bold text-white group-hover:text-emerald-300">{CONTACT_INFO.phone}</div>
                </div>
              </a>

              {/* Email */}
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="flex items-center gap-2 p-2 rounded-xl bg-white/5 border border-white/10 text-cyan-300 hover:bg-cyan-500/10 hover:border-cyan-400/40 transition-all group"
                title="Send Email"
              >
                <div className="w-6 h-6 rounded-lg bg-cyan-500/20 flex items-center justify-center text-cyan-400">
                  <Mail className="w-3.5 h-3.5" />
                </div>
                <div className="truncate">
                  <div className="text-[10px] text-slate-400">Official CIT Email</div>
                  <div className="font-bold text-white group-hover:text-cyan-300 truncate">{CONTACT_INFO.email}</div>
                </div>
              </a>

              {/* LeetCode */}
              <a
                href={CONTACT_INFO.leetcode}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 p-2 rounded-xl bg-white/5 border border-white/10 text-amber-300 hover:bg-amber-500/10 hover:border-amber-400/40 transition-all group"
                title="LeetCode Profile"
              >
                <div className="w-6 h-6 rounded-lg bg-amber-500/20 flex items-center justify-center text-amber-400">
                  <LeetCodeIcon className="w-3.5 h-3.5" />
                </div>
                <div className="truncate">
                  <div className="text-[10px] text-slate-400">LeetCode (Knight • Top 5%)</div>
                  <div className="font-bold text-white group-hover:text-amber-300">leetcode.com/u/mahathi6 ↗</div>
                </div>
              </a>

              {/* CodeChef */}
              <a
                href={CONTACT_INFO.codechef}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 p-2 rounded-xl bg-white/5 border border-white/10 text-[#E0A96D] hover:bg-amber-500/10 hover:border-amber-400/40 transition-all group"
                title="CodeChef Profile"
              >
                <div className="w-6 h-6 rounded-lg bg-[#D18B47]/20 flex items-center justify-center text-[#E0A96D]">
                  <CodeChefIcon className="w-3.5 h-3.5" />
                </div>
                <div className="truncate">
                  <div className="text-[10px] text-slate-400">CodeChef Handle</div>
                  <div className="font-bold text-white group-hover:text-amber-200">codechef.com/users/minhui6 ↗</div>
                </div>
              </a>
            </div>
          </div>

          {/* Action Button Row */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mt-7">
            <a
              href="#oasis"
              className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-white text-slate-950 font-bold text-sm hover:bg-slate-200 transition-all shadow-xl hover:scale-105 active:scale-95"
            >
              <span>Explore Projects</span>
              <ChevronRight className="w-4 h-4" />
            </a>

            <a
              href="#experience"
              className="px-5 py-3 rounded-2xl border border-white/20 bg-slate-950/85 text-white font-semibold text-sm hover:bg-white/10 transition-all backdrop-blur-xl shadow-lg"
            >
              Career Residency
            </a>

            {/* Direct LeetCode CTA */}
            <a
              href={CONTACT_INFO.leetcode}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-3.5 py-3 rounded-2xl border border-amber-500/30 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20 hover:border-amber-400 transition-all backdrop-blur-md text-xs font-mono font-semibold"
              title="LeetCode (800+ Solved)"
            >
              <LeetCodeIcon className="w-4 h-4 text-amber-400" />
              <span>LeetCode</span>
            </a>

            {/* Direct CodeChef CTA */}
            <a
              href={CONTACT_INFO.codechef}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-3.5 py-3 rounded-2xl border border-[#D18B47]/30 bg-[#D18B47]/10 text-[#E0A96D] hover:bg-[#D18B47]/20 hover:border-[#E0A96D] transition-all backdrop-blur-md text-xs font-mono font-semibold"
              title="CodeChef (@minhui6)"
            >
              <CodeChefIcon className="w-4 h-4 text-[#E0A96D]" />
              <span>CodeChef</span>
            </a>

            {/* Direct GitHub */}
            <a
              href={CONTACT_INFO.github}
              target="_blank"
              rel="noreferrer"
              className="p-3 rounded-2xl border border-white/15 bg-white/5 text-slate-300 hover:text-white hover:bg-white/10 transition-all backdrop-blur-md shadow-md"
              title="GitHub Profile"
            >
              <GithubIcon />
            </a>

            {/* Direct LinkedIn */}
            <a
              href={CONTACT_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-3 rounded-2xl border border-white/15 bg-white/5 text-slate-300 hover:text-white hover:bg-white/10 transition-all backdrop-blur-md shadow-md"
              title="LinkedIn Profile"
            >
              <LinkedinIcon />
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
