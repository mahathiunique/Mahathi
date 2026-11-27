import React, { useState } from 'react';
import GlassCard from '../glass/GlassCard';
import { CONTACT_INFO } from '../../data/portfolioData';
import { Mail, Send, Copy, Check, Phone, ExternalLink, Sparkles, MessageSquare } from 'lucide-react';
import { GithubIcon, LinkedinIcon, LeetCodeIcon, CodeChefIcon, WhatsAppIcon } from '../icons/BrandIcons';

export default function ContactConsole() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });

  const copyEmail = () => {
    navigator.clipboard.writeText(CONTACT_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const copyPhone = () => {
    navigator.clipboard.writeText(CONTACT_INFO.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormState({ name: '', email: '', message: '' });
    }, 4000);
  };

  return (
    <div className="relative w-full max-w-4xl mx-auto py-16 px-4">
      {/* Background ambient radial glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-500/10 rounded-full blur-[100px]" />

      <GlassCard
        className="glass-panel-elevated p-6 sm:p-8 md:p-12 shadow-2xl relative z-10 border-white/20"
        accentColor="rgba(255, 183, 3, 0.25)"
        maxTilt={4}
      >
        {/* Header with Quick Action Pills */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-white/10 mb-8 gap-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-slate-300">
              DIRECT COMMUNICATIONS
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Copy Email Button */}
            <button
              onClick={copyEmail}
              className="flex items-center gap-1.5 text-xs font-mono font-semibold text-slate-200 hover:text-white bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-full border border-white/15 transition-all shadow-md"
              title="Copy Email Address"
            >
              {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-cyan-400" />}
              <span>{copiedEmail ? 'Copied' : 'Email'}</span>
            </button>

            {/* Copy Phone Button */}
            <button
              onClick={copyPhone}
              className="flex items-center gap-1.5 text-xs font-mono font-semibold text-slate-200 hover:text-white bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-full border border-white/15 transition-all shadow-md"
              title="Copy Phone Number"
            >
              {copiedPhone ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Phone className="w-3.5 h-3.5 text-amber-400" />}
              <span>{copiedPhone ? 'Copied' : 'Call'}</span>
            </button>

            {/* WhatsApp Link */}
            <a
              href={CONTACT_INFO.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-xs font-mono font-semibold text-emerald-300 hover:text-emerald-200 bg-emerald-500/15 hover:bg-emerald-500/25 px-3 py-1.5 rounded-full border border-emerald-400/30 transition-all shadow-md"
              title="WhatsApp Message"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 text-emerald-400" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Central Call To Action */}
        <div className="text-center mb-10">
          <span className="text-xs font-mono uppercase tracking-widest text-amber-400 font-bold">
            INITIATE CONVERSATION
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-white mt-2 tracking-tight">
            Let's build something <br className="hidden md:inline" />
            <span className="bg-gradient-to-r from-amber-300 via-orange-400 to-amber-200 bg-clip-text text-transparent">
              worth remembering.
            </span>
          </h2>
          <p className="text-sm text-slate-300 mt-3 max-w-lg mx-auto leading-relaxed">
            Available for full-time engineering roles, AI research collaborations, and mission-critical technical teams.
          </p>
        </div>

        {/* 4 Dedicated Direct Channels: Phone, Email, LeetCode, CodeChef */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
          {/* Card 1: Direct Phone & WhatsApp */}
          <div className="p-4 rounded-2xl bg-slate-900/90 border border-emerald-500/30 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-emerald-400 mb-1.5">
                <span className="flex items-center gap-1.5 font-bold">
                  <Phone className="w-3.5 h-3.5" /> DIRECT CALL &amp; WHATSAPP
                </span>
                <span className="text-[10px] text-slate-400">India (+91)</span>
              </div>
              <div className="text-xl font-mono font-bold text-white tracking-tight">
                {CONTACT_INFO.phone}
              </div>
              <p className="text-xs text-slate-300 mt-1">
                Direct mobile line for recruiters, technical screenings, and interview scheduling.
              </p>
            </div>

            <div className="flex items-center gap-2 mt-4 pt-3 border-t border-white/10">
              <a
                href={CONTACT_INFO.phoneHref}
                className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-400/40 text-xs font-mono font-bold transition-all"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Now</span>
              </a>
              <a
                href={CONTACT_INFO.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-white/5 hover:bg-white/10 text-emerald-300 border border-white/15 text-xs font-mono font-bold transition-all"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 text-emerald-400" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Card 2: Official CIT Email */}
          <div className="p-4 rounded-2xl bg-slate-900/90 border border-cyan-500/30 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-cyan-400 mb-1.5">
                <span className="flex items-center gap-1.5 font-bold">
                  <Mail className="w-3.5 h-3.5" /> INSTITUTIONAL EMAIL
                </span>
                <span className="text-[10px] text-slate-400">CIT Chennai</span>
              </div>
              <div className="text-base sm:text-lg font-mono font-bold text-white tracking-tight break-all">
                {CONTACT_INFO.email}
              </div>
              <p className="text-xs text-slate-300 mt-1">
                Primary inbox for technical briefs, job offers, research proposals, and NDA requests.
              </p>
            </div>

            <div className="flex items-center gap-2 mt-4 pt-3 border-t border-white/10">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-400/40 text-xs font-mono font-bold transition-all"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Send Mail</span>
              </a>
              <button
                onClick={copyEmail}
                className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 border border-white/15 text-xs font-mono font-bold transition-all"
              >
                {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-cyan-400" />}
                <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>

          {/* Card 3: LeetCode Profile */}
          <div className="p-4 rounded-2xl bg-slate-900/90 border border-amber-500/30 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-amber-400 mb-1.5">
                <span className="flex items-center gap-1.5 font-bold">
                  <LeetCodeIcon className="w-3.5 h-3.5 text-amber-400" /> LEETCODE PROFILE
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-bold">Knight Badge</span>
              </div>
              <div className="text-lg font-mono font-bold text-white tracking-tight">
                800+ Problems Solved
              </div>
              <p className="text-xs text-slate-300 mt-1">
                Top 5% worldwide ranking with deep algorithmic mastery in DP, Graphs, and Segment Trees.
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-white/10">
              <a
                href={CONTACT_INFO.leetcode}
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-400/40 text-xs font-mono font-bold transition-all"
              >
                <span>leetcode.com/u/mahathi6</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Card 4: CodeChef Profile */}
          <div className="p-4 rounded-2xl bg-slate-900/90 border border-[#D18B47]/40 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-[#E0A96D] mb-1.5">
                <span className="flex items-center gap-1.5 font-bold">
                  <CodeChefIcon className="w-3.5 h-3.5 text-[#E0A96D]" /> CODECHEF PROFILE
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#D18B47]/20 text-[#E0A96D] font-bold">Handle: @minhui6</span>
              </div>
              <div className="text-lg font-mono font-bold text-white tracking-tight">
                Active Contender
              </div>
              <p className="text-xs text-slate-300 mt-1">
                Competitive programming participant competing in timed algorithmic divisions with C++.
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-white/10">
              <a
                href={CONTACT_INFO.codechef}
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-[#D18B47]/20 hover:bg-[#D18B47]/30 text-[#E0A96D] border border-[#D18B47]/50 text-xs font-mono font-bold transition-all"
              >
                <span>codechef.com/users/minhui6</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Message Dispatch Form */}
        <div className="pt-6 border-t border-white/10">
          <div className="flex items-center gap-2 mb-4">
            <MessageSquare className="w-4 h-4 text-amber-400" />
            <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-slate-200">
              Send a Transmission
            </h3>
          </div>

          {formSubmitted ? (
            <div className="p-8 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-center animate-fade-in">
              <Sparkles className="w-8 h-8 text-amber-400 mx-auto mb-2" />
              <h4 className="text-lg font-bold text-white">Transmission Dispatched</h4>
              <p className="text-xs text-slate-300 mt-1">
                Thank you for reaching out! Mahathi has received your note and will follow up promptly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-slate-300 font-semibold mb-1">YOUR NAME</label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="e.g. Dr. Alan Turing"
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-white/15 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-amber-400/80 focus:bg-slate-900 transition-all font-sans"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-slate-300 font-semibold mb-1">EMAIL ADDRESS</label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="alan@turing.ac.uk"
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-white/15 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-amber-400/80 focus:bg-slate-900 transition-all font-sans"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-300 font-semibold mb-1">MESSAGE / PROPOSAL</label>
                <textarea
                  required
                  rows={4}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder="Share details about the engineering challenge, open position, or team mission..."
                  className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-white/15 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-amber-400/80 focus:bg-slate-900 transition-all font-sans resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl font-mono text-sm font-bold text-black bg-gradient-to-r from-amber-400 via-orange-400 to-amber-300 hover:brightness-110 active:scale-[0.99] transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20"
              >
                <Send className="w-4 h-4" />
                <span>SEND TRANSMISSION</span>
              </button>
            </form>
          )}
        </div>

        {/* Social Links Footer */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs font-mono text-slate-400 font-medium text-center sm:text-left">
            {CONTACT_INFO.location}
          </div>
          <div className="flex items-center gap-2.5">
            <a
              href={CONTACT_INFO.github}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/15 transition-colors"
              title="GitHub (@mahathiunique)"
            >
              <GithubIcon />
            </a>
            <a
              href={CONTACT_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/15 transition-colors"
              title="LinkedIn Profile"
            >
              <LinkedinIcon />
            </a>
            <a
              href={CONTACT_INFO.leetcode}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-amber-400 hover:text-amber-300 hover:bg-white/15 transition-colors"
              title="LeetCode (@mahathi6)"
            >
              <LeetCodeIcon />
            </a>
            <a
              href={CONTACT_INFO.codechef}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-[#E0A96D] hover:text-amber-300 hover:bg-white/15 transition-colors"
              title="CodeChef (@minhui6)"
            >
              <CodeChefIcon />
            </a>
            <a
              href={CONTACT_INFO.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-emerald-400 hover:text-emerald-300 hover:bg-white/15 transition-colors"
              title="WhatsApp Chat"
            >
              <WhatsAppIcon />
            </a>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-cyan-400 hover:text-cyan-300 hover:bg-white/15 transition-colors"
              title="Direct Email"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href={CONTACT_INFO.phoneHref}
              className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-emerald-400 hover:text-emerald-300 hover:bg-white/15 transition-colors"
              title="Direct Call"
            >
              <Phone className="w-4 h-4" />
            </a>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
