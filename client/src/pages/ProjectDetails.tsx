import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { MagneticButton } from '@/components/animations/MagneticButton';
import { Reveal } from '@/components/animations/Reveal';
import { ProjectVisual } from '@/components/common/ProjectVisual';
import { PROJECTS } from '@/data/projects';
import { usePageMeta } from '@/hooks/usePageMeta';
import { STUDIO_CONFIG } from '@/lib/env';
import type { ProjectCategory, ProjectItem } from '@/types';

export default function ProjectDetails() {
  const { slug } = useParams<{ slug: string }>();
  const staticProject = PROJECTS.find((item) => item.slug === slug);
  const [liveProject, setLiveProject] = useState<ProjectItem | null>(null);
  const [loading, setLoading] = useState(!staticProject && Boolean(slug));

  useEffect(() => {
    if (staticProject || !slug) {
      setLoading(false);
      return;
    }

    setLoading(true);
    fetch(`${STUDIO_CONFIG.apiBaseUrl}/content/projects/${encodeURIComponent(slug)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((body: { data?: Record<string, unknown> } | null) => {
        const item = body?.data;
        if (!item) return;
        setLiveProject({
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
        });
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [slug, staticProject]);

  const project = staticProject || liveProject;

  usePageMeta(
    project ? `${project.title} — The Visarg Galaxy` : 'Project Not Found — The Visarg Galaxy',
    project?.shortDescription || 'Explore project architecture and design details.'
  );

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center pt-28">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#06BBD9] border-t-transparent" />
      </div>
    );
  }

  if (!project) {
    return (
      <section className="mx-auto max-w-3xl px-5 py-40 text-center">
        <h1 className="font-display text-4xl font-semibold text-white">
          Creation Not Found
        </h1>
        <p className="mt-4 text-[#A1A1AA]">
          The requested project concept could not be found.
        </p>
        <div className="mt-8">
          <MagneticButton to="/work" variant="secondary">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Selected Work</span>
          </MagneticButton>
        </div>
      </section>
    );
  }

  return (
    <article className="pt-32 pb-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Reveal>
          <Link
            to="/work"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#A1A1AA] transition-colors hover:text-[#06BBD9]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Selected Work</span>
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-[#06BBD9]/35 bg-[#06BBD9]/10 px-3 py-1 font-mono text-xs uppercase tracking-[0.18em] text-[#06BBD9]">
              {project.category}
            </span>
            {project.isDemo && (
              <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-xs uppercase tracking-[0.18em] text-white/75">
                Studio Demo Concept
              </span>
            )}
          </div>

          <h1 className="mt-5 font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            {project.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-[#A1A1AA]">
            {project.shortDescription}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 overflow-hidden rounded-3xl border border-white/[0.08]">
            <ProjectVisual project={project} className="h-72 w-full sm:h-96" />
          </div>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            <Reveal>
              <h2 className="font-display text-2xl font-semibold text-white">Overview</h2>
              <p className="mt-3 leading-relaxed text-[#A1A1AA]">{project.overview}</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-display text-2xl font-semibold text-white">Challenge</h2>
              <p className="mt-3 leading-relaxed text-[#A1A1AA]">{project.challenge}</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-display text-2xl font-semibold text-white">Approach</h2>
              <p className="mt-3 leading-relaxed text-[#A1A1AA]">{project.approach}</p>
            </Reveal>
          </div>

          <aside className="space-y-8 rounded-2xl border border-white/[0.08] bg-[#080D1B]/50 p-6 lg:col-span-4 lg:self-start">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#06BBD9]">
                Architecture &amp; Focus
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-white/85">
                {project.architecture.map((item) => (
                  <li key={item} className="border-b border-white/[0.06] pb-2">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#06BBD9]">
                Deliverables
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.deliverables.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-[#A1A1AA]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <MagneticButton to="/contact#contact" variant="primary" className="w-full justify-center">
              <span>Discuss a Similar Build</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
          </aside>
        </div>
      </div>
    </article>
  );
}
