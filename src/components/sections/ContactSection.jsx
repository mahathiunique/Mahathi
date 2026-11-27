import React from 'react';
import ContactConsole from '../contact/ContactConsole';
import { CONTACT_INFO } from '../../data/portfolioData';

export default function ContactSection() {
  return (
    <section id="contact" className="relative min-h-screen flex flex-col justify-between pt-32 pb-16 px-4 max-w-6xl mx-auto z-10 scroll-mt-24">
      <div className="w-full">
        <ContactConsole />
      </div>

      {/* Modern minimal footer */}
      <footer className="w-full py-8 text-xs font-mono text-slate-400 border-t border-white/10 mt-16">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 max-w-5xl mx-auto px-4">
          <div>
            © {new Date().getFullYear()} {CONTACT_INFO.name} • {CONTACT_INFO.institution}
          </div>
          <div className="flex items-center gap-4 text-slate-300">
            <a href={CONTACT_INFO.github} target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors">
              GitHub
            </a>
            <span>•</span>
            <a href={CONTACT_INFO.linkedin} target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors">
              LinkedIn
            </a>
            <span>•</span>
            <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-cyan-400 transition-colors">
              {CONTACT_INFO.email}
            </a>
          </div>
        </div>
      </footer>
    </section>
  );
}
