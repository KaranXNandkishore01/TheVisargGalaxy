import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Cpu } from 'lucide-react';
import { useState } from 'react';
import { MagneticButton } from '@/components/animations/MagneticButton';
import { Reveal } from '@/components/animations/Reveal';
import { SpatialBlock3D } from '@/components/animations/SpatialBlock3D';
import { Tilt3DCard } from '@/components/animations/Tilt3DCard';
import { SectionHeader } from '@/components/common/SectionHeader';

const AI_TOPICS = [
  {
    id: 'genai',
    label: 'Generative AI',
    summary:
      'Custom generative interfaces and content pipelines engineered around brand voice and deterministic schema constraints.',
  },
  {
    id: 'llm',
    label: 'Large Language Models',
    summary:
      'Structured model integration with strict input/output validation, latency awareness, and fallback resilience.',
  },
  {
    id: 'rag',
    label: 'Retrieval-Augmented Generation',
    summary:
      'Grounded knowledge retrieval systems that connect LLMs to verified internal documentation and structured data.',
  },
  {
    id: 'agents',
    label: 'Agentic Workflows',
    summary:
      'Multi-step reasoning and tool-calling orchestration designed with clear boundaries and human-in-the-loop oversight.',
  },
  {
    id: 'automation',
    label: 'AI Automation & Enterprise Apps',
    summary:
      'Intelligent operational systems that streamline repetitive workflows inside custom MERN and enterprise platforms.',
  },
  {
    id: 'human',
    label: 'Human-Centered AI',
    summary:
      'Interfaces that prioritize transparency, explainability, and user control over opaque black-box magic.',
  },
];

export function AiInnovationSection() {
  const [activeTopic, setActiveTopic] = useState(AI_TOPICS[0]);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="ai-innovation"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#080D1B]/45 py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-[440px] w-[440px] rounded-full bg-[#06BBD9]/10 blur-[140px]"
      />

      <SpatialBlock3D tiltIntensity={2.5} depthShift={14} className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <Reveal>
              <SectionHeader
                eyebrow="AI & Innovation"
                title="Engineering the Next Possibility."
                subtitle="We approach artificial intelligence as an engineering and design discipline—building practical, human-centered systems that integrate cleanly into real operations."
              />
            </Reveal>

            <Reveal delay={0.12}>
              <div className="mt-10 flex flex-wrap gap-2.5">
                {AI_TOPICS.map((topic) => {
                  const selected = topic.id === activeTopic.id;
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => setActiveTopic(topic)}
                      className={`rounded-full px-4 py-2 text-xs font-medium transition-all ${
                        selected
                          ? 'bg-visarg-gradient text-white shadow-[0_0_20px_rgba(6,187,217,0.3)]'
                          : 'border border-white/10 bg-[#050505]/70 text-[#A1A1AA] hover:border-[#06BBD9]/45 hover:text-white'
                      }`}
                    >
                      {topic.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 rounded-2xl border border-white/[0.08] bg-[#050505]/80 p-6">
                <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.18em] text-[#06BBD9]">
                  <Cpu className="h-4 w-4" aria-hidden="true" />
                  <span>{activeTopic.label}</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                  {activeTopic.summary}
                </p>
              </div>

              <div className="mt-8">
                <MagneticButton to="/contact#contact" variant="secondary">
                  <span>Discuss an AI Initiative</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </MagneticButton>
              </div>
            </Reveal>
          </div>

          {/* Interactive Connected Intelligence Matrix */}
          <div className="lg:col-span-6">
            <Reveal delay={0.16}>
              <Tilt3DCard
                maxTilt={9}
                className="group relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[#050505] p-8 transition-colors hover:border-[#06BBD9]/45"
              >
                <svg viewBox="0 0 440 340" fill="none" className="h-auto w-full" aria-hidden="true">
                  <defs>
                    <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#06BBD9" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#087BFA" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  <circle cx="220" cy="170" r="140" fill="url(#nodeGlow)" />

                  {/* Connections */}
                  <g stroke="rgba(6, 187, 217, 0.28)" strokeWidth="1.2">
                    <line x1="70" y1="90" x2="220" y2="170" />
                    <line x1="70" y1="250" x2="220" y2="170" />
                    <line x1="220" y1="55" x2="220" y2="170" />
                    <line x1="370" y1="90" x2="220" y2="170" />
                    <line x1="370" y1="250" x2="220" y2="170" />
                    <line x1="220" y1="285" x2="220" y2="170" />
                    <line x1="70" y1="90" x2="220" y2="55" strokeOpacity="0.4" />
                    <line x1="370" y1="90" x2="220" y2="55" strokeOpacity="0.4" />
                    <line x1="70" y1="250" x2="220" y2="285" strokeOpacity="0.4" />
                    <line x1="370" y1="250" x2="220" y2="285" strokeOpacity="0.4" />
                  </g>

                  {/* Outer Nodes */}
                  {[
                    { cx: 70, cy: 90 },
                    { cx: 70, cy: 250 },
                    { cx: 220, cy: 55 },
                    { cx: 370, cy: 90 },
                    { cx: 370, cy: 250 },
                    { cx: 220, cy: 285 },
                  ].map((node, i) => {
                    const isCurrent = AI_TOPICS[i]?.id === activeTopic.id;
                    return (
                      <g key={i}>
                        <motion.circle
                          cx={node.cx}
                          cy={node.cy}
                          r={isCurrent ? 14 : 9}
                          fill={isCurrent ? '#06BBD9' : '#080D1B'}
                          stroke={isCurrent ? '#FFFFFF' : '#087BFA'}
                          strokeWidth="1.8"
                          animate={
                            shouldReduceMotion
                              ? undefined
                              : { scale: isCurrent ? [1, 1.15, 1] : 1 }
                          }
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                      </g>
                    );
                  })}

                  {/* Central Orchestrator Node */}
                  <circle cx="220" cy="170" r="28" fill="#080D1B" stroke="#06BBD9" strokeWidth="2" />
                  <circle cx="220" cy="170" r="8" fill="#087BFA" />
                </svg>

                <div className="mt-4 flex items-center justify-between border-t border-white/[0.08] pt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#A1A1AA]">
                  <span>Architecture</span>
                  <span className="text-[#06BBD9]">Human-Centered Orchestration</span>
                </div>
              </Tilt3DCard>
            </Reveal>
          </div>
        </div>
      </SpatialBlock3D>
    </section>
  );
}
