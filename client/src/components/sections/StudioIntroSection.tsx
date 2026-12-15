import { Reveal } from '@/components/animations/Reveal';
import { SpatialBlock3D } from '@/components/animations/SpatialBlock3D';
import { Tilt3DCard } from '@/components/animations/Tilt3DCard';
import { TeamSection } from '@/components/sections/TeamSection';

const STUDIO_DIMENSIONS = [
  'Brand strategy',
  'Creative thinking',
  'Digital craftsmanship',
  'Engineering excellence',
  'Intelligent innovation',
];

export function StudioIntroSection() {
  return (
    <section
      id="about"
      className="relative border-t border-white/[0.06] bg-[#050505]/75 py-24 backdrop-blur-[2px] sm:py-32"
    >
      <SpatialBlock3D className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Oversized Editorial Heading */}
          <div className="lg:col-span-6">
            <Reveal>
              <div className="inline-flex items-center gap-3">
                <span className="h-[1px] w-7 bg-visarg-gradient" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#06BBD9]">
                  The Visarg Philosophy
                </span>
              </div>
              <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.04] text-white sm:text-5xl lg:text-6xl">
                Beyond Design.
                <span className="block text-visarg-gradient">Beyond Technology.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.12}>
              <Tilt3DCard
                maxTilt={6}
                className="group mt-10 rounded-2xl border border-white/[0.1] bg-[#080D1B]/65 p-6 backdrop-blur-xl transition-colors hover:border-[#06BBD9]/45 sm:p-8"
              >
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#06BBD9]">
                  Etymology — विसर्गः (Visarga)
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] transition-colors group-hover:text-white/90">
                  Inspired by Sanskrit, <strong className="font-medium text-white">Visarg</strong>{' '}
                  signifies creation, release, and outward manifestation—turning internal
                  imagination into tangible, enduring form.
                </p>
              </Tilt3DCard>
            </Reveal>
          </div>

          {/* Narrative & Unified Dimensions */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <Reveal delay={0.08}>
              <p className="text-xl font-normal leading-relaxed text-white/95 sm:text-2xl">
                We believe the strongest digital experiences emerge when creative vision
                and engineering intelligence work together.
              </p>
              <p className="mt-6 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
                From the first spark of an idea to the final line of production code, we
                bring strategy, aesthetics, and technology into one unified creative
                process.
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-12 border-t border-white/[0.08] pt-8">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/55">
                  Unified Disciplines
                </p>
                <ul className="mt-5 divide-y divide-white/[0.06]">
                  {STUDIO_DIMENSIONS.map((dimension, index) => (
                    <li
                      key={dimension}
                      className="group flex items-center justify-between rounded-lg px-2 py-3.5 text-sm transition-all duration-300 hover:translate-x-2 hover:bg-white/[0.03] sm:text-base"
                    >
                      <span className="font-medium text-white transition-colors group-hover:text-[#06BBD9]">
                        {dimension}
                      </span>
                      <span className="font-mono text-xs text-[#06BBD9] transition-transform duration-300 group-hover:scale-110">
                        0{index + 1}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>

        <TeamSection />
      </SpatialBlock3D>
    </section>
  );
}
