import React from 'react';
import ContactConsole from '../contact/ContactConsole';

export default function ContactSection() {
  return (
    <section id="contact" className="relative min-h-screen flex flex-col justify-between py-24 px-4 max-w-6xl mx-auto z-10">
      <div className="w-full">
        <ContactConsole />
      </div>

      {/* Modern minimal footer */}
      <footer className="w-full py-8 text-center text-xs font-mono text-slate-500 border-t border-white/5 mt-16">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 max-w-4xl mx-auto px-4">
          <div>© {new Date().getFullYear()} Mahathi Muthukkumar. All rights reserved.</div>
          <div className="flex items-center gap-4 text-slate-400">
            <span>React Three Fiber</span>
            <span>•</span>
            <span>Custom GLSL</span>
            <span>•</span>
            <span>Lenis + GSAP</span>
          </div>
        </div>
      </footer>
    </section>
  );
}
