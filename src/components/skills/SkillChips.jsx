import React from 'react';
import GlassCard from '../glass/GlassCard';
import { ACHIEVEMENTS } from '../../data/portfolioData';
import { Award, Brain, Cpu, Server, Code, CheckCircle2 } from 'lucide-react';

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

      {/* Honors & Major Recognitions (Styled like Reference 1) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto">
        {ACHIEVEMENTS.map((ach, idx) => (
          <GlassCard
            key={idx}
            className="p-6 glass-panel-elevated hover:border-amber-400/50 transition-all border-amber-500/20"
            accentColor="rgba(255, 183, 3, 0.25)"
            maxTilt={4}
          >
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-amber-500/20 flex items-center justify-center border border-amber-500/40 flex-shrink-0 text-amber-400">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold">
                  {ach.subtitle}
                </span>
                <h4 className="text-xl font-bold text-white mt-0.5">{ach.title}</h4>
                <p className="text-xs text-slate-300 leading-relaxed mt-2">{ach.desc}</p>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
