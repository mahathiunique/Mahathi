import React, { useState, useEffect, Suspense, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import MorphingParticles from './MorphingParticles';
import CameraController from './CameraController';

/**
 * Validates WebGL support on client device
 */
function isWebGLAvailable() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch (e) {
    return false;
  }
}

export default function SceneCanvas({ scrollProgress = 0, effectsEnabled = true }) {
  const [mounted, setMounted] = useState(false);
  const [hasWebGL, setHasWebGL] = useState(true);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    // 1. Defer Canvas load until after initial HTML first paint
    const timer = setTimeout(() => {
      setMounted(true);
    }, 120);

    // 2. Hardware and environment detection
    setHasWebGL(isWebGLAvailable());
    setIsMobile(window.innerWidth < 768);

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleMotionChange = (e) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleMotionChange);

    // 3. Tab visibility listener: pause rendering when inactive to conserve battery and GPU
    const handleVisibilityChange = () => {
      setIsTabVisible(document.visibilityState === 'visible');
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      clearTimeout(timer);
      mediaQuery.removeEventListener('change', handleMotionChange);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Show hardware-accelerated static CSS radial gradient poster if:
  // - Effects explicitly toggled off
  // - Device does not support WebGL
  // - User prefers reduced motion
  // - Canvas has not yet mounted
  if (!mounted || !effectsEnabled || !hasWebGL || prefersReducedMotion) {
    return (
      <div
        className="fixed inset-0 z-0 pointer-events-none transition-opacity duration-1000 overflow-hidden"
        style={{
          background: `
            radial-gradient(circle at 50% 20%, rgba(255, 107, 53, 0.15), transparent 45%),
            radial-gradient(circle at 80% 60%, rgba(0, 210, 255, 0.12), transparent 50%),
            radial-gradient(circle at 20% 80%, rgba(0, 245, 212, 0.10), transparent 45%),
            #040711
          `,
        }}
      >
        {/* Soft grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:32px_32px] opacity-40" />
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-0 pointer-events-none transition-opacity duration-700">
      <Canvas
        camera={{ position: [0, 0, 18], fov: 45, near: 0.1, far: 100 }}
        dpr={typeof window !== 'undefined' ? Math.min(window.devicePixelRatio, 1.5) : 1}
        gl={{
          antialias: !isMobile,
          powerPreference: 'high-performance',
          alpha: true,
          stencil: false,
          depth: true,
        }}
        frameloop={isTabVisible ? 'always' : 'never'}
      >
        <Suspense fallback={null}>
          <CameraController scrollProgress={scrollProgress} />
          <MorphingParticles scrollProgress={scrollProgress} isMobile={isMobile} />
        </Suspense>
      </Canvas>
    </div>
  );
}
