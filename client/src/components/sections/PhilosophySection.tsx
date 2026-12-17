import { motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';
import { Reveal } from '@/components/animations/Reveal';
import { SpatialBlock3D } from '@/components/animations/SpatialBlock3D';
import { Tilt3DCard } from '@/components/animations/Tilt3DCard';
import { SectionHeader } from '@/components/common/SectionHeader';

const DIMENSIONS = [
  {
    name: 'Creativity',
    note: 'Original visual storytelling and conceptual clarity that give every product a distinct voice.',
  },
  {
    name: 'Strategy',
    note: 'Purposeful framing that aligns brand positioning, user needs, and long-term business goals.',
  },
  {
    name: 'Design',
    note: 'Cohesive typography, spatial hierarchy, and tactile digital interfaces crafted with precision.',
  },
  {
    name: 'Engineering',
    note: 'Clean, modular full-stack software built for reliability, maintainability, and scale.',
  },
  {
    name: 'Intelligence',
    note: 'Applied generative AI and agentic workflows that elevate capability without adding friction.',
  },
];

export function PhilosophySection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-t border-white/[0.06] bg-[#080D1B]/30 py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#087BFA]/10 blur-[140px]"
      />

      <SpatialBlock3D tiltIntensity={2.5} depthShift={14} className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal>
              <SectionHeader
                eyebrow="Our Philosophy"
                title="One Vision. Multiple Dimensions."
              />
              <blockquote className="mt-8 border-l-2 border-[#06BBD9] pl-6 text-xl font-medium leading-relaxed text-white sm:text-2xl">
                &ldquo;Great design makes technology understandable. Great engineering
                makes design possible at scale.&rdquo;
              </blockquote>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="mt-10 space-y-2">
                {DIMENSIONS.map((dim, idx) => {
                  const isActive = selectedIndex === idx;
                  return (
                    <button
                      key={dim.name}
                      type="button"
                      onClick={() => setSelectedIndex(idx)}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={`w-full rounded-xl border px-5 py-4 text-left transition-all duration-300 ${
                        isActive
                          ? 'border-[#06BBD9]/50 bg-[#080D1B]/90'
                          : 'border-white/[0.06] bg-transparent hover:border-white/15'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-display text-lg font-medium text-white">
                          {dim.name}
                        </span>
                        <span className="font-mono text-xs text-[#06BBD9]">
                          0{idx + 1}
                        </span>
                      </div>
                      {isActive && (
                        <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                          {dim.note}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            </Reveal>
          </div>

          {/* Connected Orbital Constellation Visual */}
          <div className="lg:col-span-6">
            <Reveal delay={0.12}>
              <Tilt3DCard
                maxTilt={9}
                className="group relative mx-auto aspect-square max-w-[460px] rounded-3xl border border-white/[0.08] bg-[#050505]/80 p-6 transition-colors hover:border-[#06BBD9]/40"
              >
                <svg viewBox="0 0 400 400" fill="none" className="h-full w-full" aria-hidden="true">
                  <defs>
                    <linearGradient id="constellationGrad" x1="0" y1="0" x2="400" y2="400">
                      <stop offset="0%" stopColor="#087BFA" />
                      <stop offset="100%" stopColor="#06BBD9" />
                    </linearGradient>
                  </defs>

                  <circle cx="200" cy="200" r="140" stroke="var(--visarg-svg-line-soft)" strokeDasharray="4 6" />
                  <circle cx="200" cy="200" r="88" stroke="rgba(6,187,217,0.18)" />

                  {/* Pentagon connections */}
                  <polygon
                    points="200,60 333,157 282,313 118,313 67,157"
                    stroke="url(#constellationGrad)"
                    strokeWidth="1.2"
                    strokeOpacity="0.55"
                    fill="rgba(8,123,250,0.04)"
                  />

                  {/* Lines to core */}
                  {[
                    [200, 60],
                    [333, 157],
                    [282, 313],
                    [118, 313],
                    [67, 157],
                  ].map(([x, y], i) => (
                    <g key={i}>
                      <line
                        x1="200"
                        y1="200"
                        x2={x}
                        y2={y}
                        stroke={selectedIndex === i ? '#06BBD9' : 'var(--visarg-svg-line)'}
                        strokeWidth={selectedIndex === i ? '2' : '1'}
                      />
                      <motion.circle
                        cx={x}
                        cy={y}
                        r={selectedIndex === i ? 11 : 7}
                        fill={selectedIndex === i ? '#06BBD9' : '#087BFA'}
                        animate={
                          shouldReduceMotion
                            ? undefined
                            : { scale: selectedIndex === i ? 1.15 : 1 }
                        }
                      />
                    </g>
                  ))}

                  {/* Center Core */}
                  <circle cx="200" cy="200" r="24" fill="#080D1B" stroke="url(#constellationGrad)" strokeWidth="2" />
                  <circle cx="200" cy="200" r="6" fill="#06BBD9" />
                </svg>

                <div className="pointer-events-none absolute inset-x-0 bottom-6 text-center">
                  <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#06BBD9]">
                    Active Dimension: {DIMENSIONS[selectedIndex].name}
                  </span>
                </div>
              </Tilt3DCard>
            </Reveal>
          </div>
        </div>
      </SpatialBlock3D>
    </section>
  );
}
