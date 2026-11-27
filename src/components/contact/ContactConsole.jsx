import React, { useState } from 'react';
import GlassCard from '../glass/GlassCard';
import { Mail, Send, Copy, Check, ArrowUpRight, Sparkles } from 'lucide-react';

const GithubIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
  </svg>
);

const LinkedinIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
  </svg>
);

export default function ContactConsole() {
  const [copied, setCopied] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });

  const emailAddress = 'mahathi.muthuk@gmail.com';

  const copyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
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
    <div className="relative w-full max-w-3xl mx-auto py-16 px-4">
      {/* Background ambient radial glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-500/10 rounded-full blur-[100px]" />

      <GlassCard
        className="glass-panel-elevated p-8 md:p-12 shadow-2xl relative z-10 border-white/20"
        accentColor="rgba(255, 183, 3, 0.25)"
        maxTilt={4}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-6 border-b border-white/10 mb-8">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-slate-300">
              COMMUNICATIONS // DIRECT DISPATCH
            </span>
          </div>
          <button
            onClick={copyEmail}
            className="flex items-center gap-1.5 text-xs font-mono font-semibold text-slate-200 hover:text-white bg-white/10 hover:bg-white/20 px-3.5 py-1.5 rounded-full border border-white/15 transition-all shadow-md"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied to Clipboard' : 'Copy Email'}</span>
          </button>
        </div>

        {/* Central Call To Action */}
        <div className="text-center mb-8">
          <span className="text-xs font-mono uppercase tracking-widest text-amber-400 font-bold">
            INITIATE CONVERSATION
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-white mt-2 tracking-tight">
            Let's build something <br className="hidden md:inline" />
            <span className="bg-gradient-to-r from-amber-300 via-orange-400 to-amber-200 bg-clip-text text-transparent">
              worth remembering.
            </span>
          </h2>
          <p className="text-sm text-slate-300 mt-3 max-w-md mx-auto leading-relaxed">
            Available for full-time roles and high-impact engineering teams in machine learning, AI research, and distributed software systems.
          </p>
        </div>

        {/* Form Submission */}
        {formSubmitted ? (
          <div className="p-8 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-center animate-fade-in">
            <Sparkles className="w-8 h-8 text-amber-400 mx-auto mb-2" />
            <h4 className="text-lg font-bold text-white">Transmission Dispatched</h4>
            <p className="text-xs text-slate-300 mt-1">
              Thank you for reaching out, Mahathi has received your note and will follow up shortly.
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

        {/* Social Links Footer */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <div className="text-xs font-mono text-slate-400 font-medium">
            LOCATION // CHENNAI, INDIA • OPEN TO GLOBAL REMOTE &amp; RELOCATION
          </div>
          <div className="flex items-center gap-3">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/15 transition-colors"
            >
              <GithubIcon />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/15 transition-colors"
            >
              <LinkedinIcon />
            </a>
            <a
              href={`mailto:${emailAddress}`}
              className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/15 transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
