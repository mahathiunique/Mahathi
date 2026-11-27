import { useState, useEffect, useRef } from 'react';
import Lenis from 'lenis';

export function useScrollProgress(enabled = true) {
  const [progress, setProgress] = useState(0);
  const lenisRef = useRef(null);

  useEffect(() => {
    // Standard native scroll handler
    const handleScroll = () => {
      const scrollY = window.scrollY || window.pageYOffset;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const normalized = maxScroll > 0 ? scrollY / maxScroll : 0;
      setProgress(Math.min(Math.max(normalized, 0), 1));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // Initialize Lenis for smooth scroll inertia if enabled and not mobile
    if (enabled && typeof window !== 'undefined' && window.innerWidth >= 768) {
      try {
        const lenis = new Lenis({
          duration: 1.2,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          orientation: 'vertical',
          gestureOrientation: 'vertical',
          smoothWheel: true,
          wheelMultiplier: 0.9,
          touchMultiplier: 1.5,
        });

        lenisRef.current = lenis;

        function raf(time) {
          lenis.raf(time);
          requestAnimationFrame(raf);
        }
        const rafId = requestAnimationFrame(raf);

        lenis.on('scroll', (e) => {
          const raw = e && typeof e.progress === 'number' ? e.progress : (e.scroll / (e.limit || 1));
          const safe = Math.min(Math.max(isNaN(raw) ? 0 : raw, 0), 1);
          setProgress(safe);
        });

        return () => {
          cancelAnimationFrame(rafId);
          lenis.destroy();
          window.removeEventListener('scroll', handleScroll);
        };
      } catch (e) {
        console.warn('Lenis init fallback to native scroll:', e);
      }
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [enabled]);

  return { progress, lenis: lenisRef.current };
}
