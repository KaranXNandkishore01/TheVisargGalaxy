import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ProjectVisual } from '@/components/common/ProjectVisual';
import { SectionHeader } from '@/components/common/SectionHeader';
import { Reveal } from '@/components/animations/Reveal';
import { SpatialBlock3D } from '@/components/animations/SpatialBlock3D';
import { Tilt3DCard } from '@/components/animations/Tilt3DCard';
import { PROJECTS } from '@/data/projects';
import { STUDIO_CONFIG } from '@/lib/env';
import type { ProjectCategory, ProjectItem } from '@/types';

const CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'Brand Identity',
  'Digital Experiences',
  'Web Applications',
  'AI & Innovation',
];

export function PortfolioSection() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [liveProjects, setLiveProjects] = useState<ProjectItem[]>([]);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    fetch(`${STUDIO_CONFIG.apiBaseUrl}/content/projects`)
      .then((res) => (res.ok ? res.json() : null))
      .then((body: { data?: Array<Record<string, unknown>> } | null) => {
        if (!body?.data?.length) return;
        const mapped: ProjectItem[] = body.data.map((item) => ({
          id: String(item._id || item.slug),
          slug: String(item.slug),
          title: String(item.title),
          category: item.category as ProjectCategory,
          isDemo: false,
          year: 'Live',
          shortDescription: String(item.shortDescription),
          overview: String(item.overview),
          challenge: String(item.challenge || ''),
          approach: String(item.approach || ''),
          imageUrl: String(item.imageUrl || ''),
          architecture: (item.architecture as string[]) || [],
          deliverables: (item.deliverables as string[]) || [],
          visualTheme: { primary: '#087BFA', secondary: '#06BBD9', pattern: 'orbital' },
          aspect: (item.aspect as ProjectItem['aspect']) || 'wide',
        }));
        setLiveProjects(mapped);
      })
      .catch(() => {});
  }, []);

  const allProjects = liveProjects.length > 0 ? liveProjects : PROJECTS;

  const filteredProjects =
    selectedCategory === 'All'
      ? allProjects
      : allProjects.filter((project) => project.category === selectedCategory);

  return (
    <section
      id="work"
      className="relative border-t border-white/[0.06] bg-[#050505]/75 py-24 backdrop-blur-[2px] sm:py-32"
    >
      <SpatialBlock3D tiltIntensity={2.5} depthShift={12} className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeader
              eyebrow="Selected Work"
              title="Selected Creations."
              subtitle="Ideas transformed into experiences. Explore studio concepts across identity, digital interfaces, full-stack platforms, and applied AI."
            />
          </Reveal>

          {/* Interactive Category Filter */}
          <Reveal delay={0.1}>
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-2"
            >
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-all duration-300 ${
                      active
                        ? 'bg-visarg-gradient text-white shadow-[0_0_20px_rgba(8,123,250,0.3)]'
                        : 'border border-white/10 bg-white/[0.02] text-[#A1A1AA] hover:border-white/25 hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Asymmetrical Editorial Portfolio Grid */}
        <motion.div
          layout={!shouldReduceMotion}
          className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-12"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const colSpan =
                project.aspect === 'wide'
                  ? 'md:col-span-7'
                  : project.aspect === 'tall'
                    ? 'md:col-span-5'
                    : idx % 2 === 0
                      ? 'md:col-span-5'
                      : 'md:col-span-7';

              return (
                <motion.div
                  key={project.id}
                  layout={!shouldReduceMotion}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className={colSpan}
                >
                  <Tilt3DCard
                    maxTilt={7}
                    className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#080D1B]/45 transition-colors duration-300 hover:border-[#06BBD9]/50 hover:shadow-[0_24px_60px_-20px_rgba(8,123,250,0.3)]"
                  >
                    <article className="flex h-full flex-col">
                      <Link
                        to={`/work/${project.slug}`}
                        className="flex h-full flex-col focus-visible:outline-none"
                      >
                        <ProjectVisual
                          project={project}
                          className="h-64 w-full sm:h-72 lg:h-80"
                        />
                        <div
                          style={{ transform: 'translateZ(20px)' }}
                          className="flex flex-1 flex-col justify-between p-6 sm:p-8"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-4">
                              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#06BBD9]">
                                {project.category}
                              </span>
                              <ArrowUpRight
                                className="h-4 w-4 text-white/40 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#06BBD9]"
                                aria-hidden="true"
                              />
                            </div>
                            <h3 className="mt-3 font-display text-2xl font-semibold text-white transition-colors group-hover:text-[#06BBD9]">
                              {project.title}
                            </h3>
                            <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                              {project.shortDescription}
                            </p>
                          </div>
                          <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.06] pt-4">
                            {project.deliverables.slice(0, 3).map((item) => (
                              <span key={item} className="text-xs text-white/60">
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      </Link>
                    </article>
                  </Tilt3DCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <div className="mt-12 flex justify-end">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#06BBD9] transition-colors hover:text-white"
          >
            <span>View all creations</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </SpatialBlock3D>
    </section>
  );
}
