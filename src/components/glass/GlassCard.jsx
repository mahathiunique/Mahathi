import React, { useRef, useState, useEffect } from 'react';

/**
 * Reusable GlassCard conforming to prompt specifications:
 * - backdrop-filter: blur(18-24px) saturate(140%)
 * - background: rgba(255, 255, 255, 0.06)
 * - 1px border: rgba(255, 255, 255, 0.14)
 * - Soft inner highlight on top edge
 * - Faint noise texture overlay
 * - Large radius (rounded-3xl)
 * - Subtle 3D tilt on hover and mouse specular light sweep
 * - Graceful fallback to opaque frosted background when effects are disabled or on low-end hardware
 */
export default function GlassCard({
  children,
  className = '',
  tiltEnabled = true,
  maxTilt = 7,
  accentColor = 'rgba(255, 255, 255, 0.15)',
  onClick,
  style = {},
  ...props
}) {
  const cardRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000, active: false });
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setMousePos({ x, y, active: true });

    if (tiltEnabled) {
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const tiltX = ((y - centerY) / centerY) * -maxTilt;
      const tiltY = ((x - centerX) / centerX) * maxTilt;
      setTilt({ x: tiltX, y: tiltY });
    }
  };

  const handleMouseLeave = () => {
    setMousePos((prev) => ({ ...prev, active: false }));
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        transform: tiltEnabled
          ? `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`
          : undefined,
        transition: mousePos.active ? 'transform 0.1s ease-out' : 'transform 0.5s ease-out',
        ...style,
      }}
      className={`glass-panel group relative rounded-3xl p-6 transition-shadow duration-300 ${className}`}
      {...props}
    >
      {/* Specular cursor-following radial light sweep */}
      <div
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
        style={{
          opacity: mousePos.active ? 1 : 0,
          background: `radial-gradient(450px circle at ${mousePos.x}px ${mousePos.y}px, ${accentColor}, transparent 55%)`,
        }}
      />

      {/* Micro-grain noise overlay */}
      <div className="glass-noise pointer-events-none absolute inset-0 z-0 opacity-40 mix-blend-overlay" />

      {/* Top edge subtle reflection / specular line */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent" />

      {/* Content wrapper with relative stacking */}
      <div className="relative z-10 w-full">{children}</div>
    </div>
  );
}
