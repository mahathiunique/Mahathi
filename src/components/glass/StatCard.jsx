import React, { useState, useEffect, useRef } from 'react';
import GlassCard from './GlassCard';

export default function StatCard({ stat, index }) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          startCountUp();
        }
      },
      { threshold: 0.3 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  const startCountUp = () => {
    const target = stat.value;
    const duration = 1600; // ms
    const startTime = performance.now();

    const updateCounter = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      const currentVal = Math.floor(easedProgress * target);

      setCount(currentVal);

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        setCount(target);
      }
    };

    requestAnimationFrame(updateCounter);
  };

  const formatDisplay = (val) => {
    if (stat.formatCurrency) {
      return (stat.prefix || '') + val.toLocaleString('en-IN');
    }
    if (stat.formatNumber) {
      return val.toLocaleString('en-IN');
    }
    return (stat.prefix || '') + val.toString();
  };

  return (
    <div ref={cardRef} className="w-full">
      <GlassCard
        className="h-full flex flex-col justify-between border-white/15 bg-white/[0.04] p-5 md:p-6 backdrop-blur-xl"
        accentColor={`${stat.accent}25`}
        maxTilt={6}
      >
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-xs font-mono font-medium tracking-wider text-slate-400 uppercase">
            STAT // 0{index + 1}
          </span>
          <span
            className="h-2 w-2 rounded-full animate-ping"
            style={{ backgroundColor: stat.accent }}
          />
        </div>

        <div className="my-2">
          <div
            className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight"
            style={{ color: '#FFFFFF' }}
          >
            {formatDisplay(count)}
            <span style={{ color: stat.accent }}>{stat.suffix}</span>
          </div>
          <div className="mt-1 text-base md:text-lg font-semibold text-slate-200">
            {stat.label}
          </div>
        </div>

        <div className="mt-2 text-xs font-medium text-slate-400 flex items-center gap-1.5">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-slate-500" />
          {stat.subtext}
        </div>
      </GlassCard>
    </div>
  );
}
