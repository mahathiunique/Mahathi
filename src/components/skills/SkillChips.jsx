import React from 'react';
import GlassCard from '../glass/GlassCard';
import { ACHIEVEMENTS } from '../../data/portfolioData';
import { Award, Brain, Cpu, Server, Code, ExternalLink } from 'lucide-react';
import { LeetCodeIcon, CodeChefIcon } from '../icons/BrandIcons';

export default function SkillChips() {
  const skillDomains = [
    {
      title: 'Machine Learning & Clinical AI',
      icon: Brain,
      accent: '#00D2FF',
      skills: ['PyTorch', 'Temporal Transformers', 'Explainable AI (SHAP)', 'Time-Series Modeling', 'Scikit-Learn', 'FastAPI'],
      desc: 'Expertise in building and validating clinical decision-support architectures across 1,00,000+ patient records.'
    },
    {
      title: 'Computer Vision & Edge Systems',
      icon: Cpu,
      accent: '#00F5D4',
      skills: ['YOLOv8', 'TensorRT Quantization', 'OpenCV', 'C++', 'NVIDIA Jetson Orin', 'Embedded Edge Linux'],
      desc: 'Deploying optimized deep neural networks directly onto high-speed manufacturing conveyor edge nodes.'
    },
    {
      title: 'Distributed Systems & Cloud',
      icon: Server,
      accent: '#FF6B35',
      skills: ['WebSockets (40k+ conc.)', 'Kafka Streaming', 'Redis Clustering', 'PostgreSQL', 'Docker', 'Kubernetes'],
      desc: 'Architecting resilient event-driven microservices maintaining sub-10ms response times under heavy concurrent load.'
    },
    {
      title: 'Modern Architecture & 3D WebGL',
      icon: Code,
      accent: '#7928CA',
      skills: ['TypeScript', 'React 18 / Next.js', 'Three.js / R3F', 'GLSL Custom Shaders', 'TailwindCSS', 'GSAP Animation'],
      desc: 'Designing award-winning, accessible, high-performance web experiences with GPU-accelerated spatial graphics.'
    }
  ];

  return (
    <div className="w-full py-6">
      {/* 4 Clean Domain Competency Cards (Reference 2 Inspired) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto mb-10">
        {skillDomains.map((domain, idx) => {
          const Icon = domain.icon;
          return (
            <GlassCard
              key={domain.title}
              className="p-6 glass-panel-elevated hover:border-white/40 transition-all"
              accentColor={`${domain.accent}25`}
              maxTilt={4}
            >
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center border border-white/20 shadow-md"
                  style={{ backgroundColor: `${domain.accent}20`, color: domain.accent }}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
                    CORE DOMAIN // 0{idx + 1}
                  </span>
                  <h4 className="text-lg font-bold text-white tracking-tight">{domain.title}</h4>
                </div>
              </div>

              <p className="text-xs text-slate-300 mb-4 leading-relaxed">
                {domain.desc}
              </p>

              {/* Skill Tags */}
              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/10">
                {domain.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-lg text-xs font-mono font-medium bg-white/5 border border-white/10 text-slate-200 hover:border-white/30 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </GlassCard>
          );
        })}
      </div>

      {/* Honors, Competitive Coding & Major Recognitions */}
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-amber-400">
            COMPETITIVE PROGRAMMING &amp; HONORS
          </span>
          <span className="text-xs font-mono text-slate-400">
            Verified Profiles &amp; Achievements
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {ACHIEVEMENTS.map((ach, idx) => {
            const hasLink = Boolean(ach.href);
            return (
              <GlassCard
                key={idx}
                className={`p-6 glass-panel-elevated flex flex-col justify-between transition-all ${
                  hasLink ? 'hover:border-amber-400/60' : 'border-amber-500/20'
                }`}
                accentColor={ach.accent ? `${ach.accent}30` : 'rgba(255, 183, 3, 0.25)'}
                maxTilt={4}
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center border flex-shrink-0 shadow-md"
                      style={{
                        backgroundColor: ach.accent ? `${ach.accent}20` : 'rgba(255, 183, 3, 0.2)',
                        borderColor: ach.accent ? `${ach.accent}50` : 'rgba(255, 183, 3, 0.4)',
                        color: ach.accent || '#FFB703'
                      }}
                    >
                      {ach.title.includes('LeetCode') ? (
                        <LeetCodeIcon className="w-5 h-5 fill-current" />
                      ) : ach.title.includes('CodeChef') ? (
                        <CodeChefIcon className="w-5 h-5 fill-current" />
                      ) : (
                        <Award className="w-6 h-6" />
                      )}
                    </div>

                    <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold">
                      0{idx + 1}
                    </span>
                  </div>

                  <div>
                    <span
                      className="text-[10px] font-mono uppercase tracking-widest font-bold"
                      style={{ color: ach.accent || '#FFB703' }}
                    >
                      {ach.subtitle}
                    </span>
                    <h4 className="text-lg font-bold text-white mt-0.5">{ach.title}</h4>
                    <p className="text-xs text-slate-300 leading-relaxed mt-2">{ach.desc}</p>
                  </div>
                </div>

                {hasLink && (
                  <div className="mt-5 pt-3 border-t border-white/10">
                    <a
                      href={ach.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-bold transition-all hover:underline"
                      style={{ color: ach.accent || '#FFB703' }}
                    >
                      <span>{ach.linkText || 'View Profile'}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}
              </GlassCard>
            );
          })}
        </div>
      </div>
    </div>
  );
}
