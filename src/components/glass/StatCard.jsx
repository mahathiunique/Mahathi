import React, { useState, useEffect, useRef } from 'react';
import GlassCard from './GlassCard';
import { ExternalLink } from 'lucide-react';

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

  const content = (
    <GlassCard
      className={`h-full flex flex-col justify-between border-white/20 bg-slate-950/85 p-5 md:p-6 backdrop-blur-2xl shadow-2xl glass-panel-elevated transition-all ${
        stat.href ? 'hover:border-amber-400/60 cursor-pointer group' : ''
      }`}
      accentColor={`${stat.accent}30`}
      maxTilt={6}
    >
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="text-[10px] font-mono font-bold tracking-widest text-slate-300 uppercase">
          HONOR // 0{index + 1}
        </span>
        <div className="flex items-center gap-1.5">
          {stat.href && (
            <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-amber-400 transition-colors" />
          )}
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: stat.accent, boxShadow: `0 0 10px ${stat.accent}` }}
          />
        </div>
      </div>

      <div className="my-2">
        <div
          className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight"
          style={{ color: '#FFFFFF' }}
        >
          {formatDisplay(count)}
          <span style={{ color: stat.accent }}>{stat.suffix}</span>
        </div>
        <div className="mt-1.5 text-sm md:text-base font-bold text-slate-100 group-hover:text-amber-200 transition-colors">
          {stat.label}
        </div>
      </div>

      <div className="mt-2 text-xs font-medium text-slate-300 flex items-center justify-between gap-1.5">
        <div className="flex items-center gap-1.5">
          <span className="inline-block w-1.5 h-1.5 rounded-full" style={{ backgroundColor: stat.accent }} />
          <span>{stat.subtext}</span>
        </div>
        {stat.linkText && (
          <span className="font-mono text-[10px] text-amber-400 font-semibold underline underline-offset-2">
            View Profile
          </span>
        )}
      </div>
    </GlassCard>
  );

  return (
    <div ref={cardRef} className="w-full">
      {stat.href ? (
        <a href={stat.href} target="_blank" rel="noreferrer" className="block h-full">
          {content}
        </a>
      ) : (
        content
      )}
    </div>
  );
}
