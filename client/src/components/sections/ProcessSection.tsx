import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Reveal } from '@/components/animations/Reveal';
import { SpatialBlock3D } from '@/components/animations/SpatialBlock3D';
import { Tilt3DCard } from '@/components/animations/Tilt3DCard';
import { SectionHeader } from '@/components/common/SectionHeader';
import { ProjectStatusBar } from '@/components/sections/ProjectStatusBar';
import { PROCESS_STAGES } from '@/data/process';

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 75%', 'end 65%'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative border-t border-white/[0.06] bg-[#050505]/75 py-24 backdrop-blur-[2px] sm:py-32"
    >
      <SpatialBlock3D tiltIntensity={2} depthShift={10} className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeader
            eyebrow="How We Work"
            title="From First Thought to Final Reality."
            subtitle="A five-stage creative and engineering journey designed to move ideas from early clarity to resilient production systems."
          />
        </Reveal>

        <div className="relative mt-16 pl-8 sm:pl-12">
          {/* Static Track */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-3 top-2 w-[1px] bg-white/10 sm:left-4"
          />

          {/* Scroll-Animated Gradient Line */}
          {!shouldReduceMotion && (
            <motion.div
              aria-hidden="true"
              style={{ scaleY: lineScaleY, originY: 0 }}
              className="absolute bottom-0 left-3 top-2 w-[2px] bg-visarg-gradient sm:left-4"
            />
          )}

          <div className="space-y-12">
            {PROCESS_STAGES.map((stage, index) => (
              <Reveal key={stage.number} delay={index * 0.06}>
                <div className="relative">
                  {/* Timeline Node */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[27px] top-8 z-20 flex h-4 w-4 items-center justify-center rounded-full border border-[#06BBD9] bg-[#050505] sm:-left-[39px]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#06BBD9]" />
                  </span>

                  <Tilt3DCard
                    maxTilt={4}
                    className="group rounded-2xl border border-white/[0.08] bg-[#080D1B]/40 p-6 transition-colors duration-300 hover:border-[#06BBD9]/45 sm:p-8"
                  >
                    <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
                    <div className="lg:col-span-4">
                      <span className="font-mono text-xs tracking-[0.2em] text-[#06BBD9]">
                        STAGE {stage.number}
                      </span>
                      <h3 className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">
                        {stage.title}
                      </h3>
                    </div>

                    <div className="lg:col-span-4">
                      <p className="text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                        {stage.summary}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2 lg:col-span-4 lg:justify-end">
                      {stage.focus.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-white/80"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                  </Tilt3DCard>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <ProjectStatusBar embedded />
      </SpatialBlock3D>
    </section>
  );
}
