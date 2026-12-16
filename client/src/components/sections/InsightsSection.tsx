import { ArrowUpRight, Clock } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Reveal } from '@/components/animations/Reveal';
import { SpatialBlock3D } from '@/components/animations/SpatialBlock3D';
import { Tilt3DCard } from '@/components/animations/Tilt3DCard';
import { SectionHeader } from '@/components/common/SectionHeader';
import { INSIGHT_ARTICLES } from '@/data/insights';
import { STUDIO_CONFIG } from '@/lib/env';
import type { InsightArticle, InsightCategory } from '@/types';

export function InsightsSection() {
  const [liveBlogs, setLiveBlogs] = useState<InsightArticle[]>([]);

  useEffect(() => {
    fetch(`${STUDIO_CONFIG.apiBaseUrl}/content/blogs`)
      .then((res) => (res.ok ? res.json() : null))
      .then((body: { data?: Array<Record<string, unknown>> } | null) => {
        if (!body?.data?.length) return;
        const mapped: InsightArticle[] = body.data.map((item) => ({
          id: String(item._id || item.slug),
          slug: String(item.slug),
          title: String(item.title),
          category: item.category as InsightCategory,
          publishedAt: 'Published',
          readingTime: String(item.readingTime || '5 min read'),
          excerpt: String(item.excerpt),
          isDemo: false,
          authorNote: String(item.authorNote || 'The Visarg Galaxy Studio'),
          content: (item.content as string[]) || [],
          visualAccent: '#06BBD9',
        }));
        setLiveBlogs(mapped);
      })
      .catch(() => {});
  }, []);

  const articles = liveBlogs.length > 0 ? liveBlogs : INSIGHT_ARTICLES;
  return (
    <section
      id="insights"
      className="relative border-t border-white/[0.06] bg-[#050505]/75 py-24 backdrop-blur-[2px] sm:py-32"
    >
      <SpatialBlock3D tiltIntensity={2.5} depthShift={12} className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeader
              eyebrow="Insights & Perspectives"
              title="Thoughts Beyond the Ordinary."
              subtitle="Sample editorial explorations on design systems, full-stack engineering, and applied AI."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              to="/insights"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#06BBD9] transition-colors hover:text-white"
            >
              <span>Read all insights</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {articles.map((article, index) => (
            <Reveal key={article.id} delay={index * 0.06}>
              <Tilt3DCard
                maxTilt={6}
                className="group flex h-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#080D1B]/45 p-7 transition-all duration-300 hover:border-[#06BBD9]/45 hover:shadow-[0_20px_50px_-20px_rgba(6,187,217,0.25)]"
              >
                <article className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="rounded-full border border-[#087BFA]/35 bg-[#087BFA]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#06BBD9]">
                        {article.category}
                      </span>
                      <div className="flex items-center gap-3 text-xs text-[#A1A1AA]">
                        {article.isDemo && (
                          <span className="font-mono text-[10px] uppercase tracking-wider text-white/50">
                            Demo Article
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          {article.readingTime}
                        </span>
                      </div>
                    </div>

                    <h3 className="mt-5 font-display text-xl font-semibold leading-snug text-white transition-colors group-hover:text-[#06BBD9] sm:text-2xl">
                      <Link to={`/insights/${article.slug}`}>{article.title}</Link>
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-white/[0.06] pt-4">
                    <Link
                      to={`/insights/${article.slug}`}
                      className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-white/80 transition-colors group-hover:text-[#06BBD9]"
                    >
                      <span>Read Perspective</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Tilt3DCard>
            </Reveal>
          ))}
        </div>
      </SpatialBlock3D>
    </section>
  );
}
