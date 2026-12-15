import { ArrowLeft, Clock } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { MagneticButton } from '@/components/animations/MagneticButton';
import { Reveal } from '@/components/animations/Reveal';
import { INSIGHT_ARTICLES } from '@/data/insights';
import { usePageMeta } from '@/hooks/usePageMeta';

export default function ArticleDetails() {
  const { slug } = useParams<{ slug: string }>();
  const article = INSIGHT_ARTICLES.find((item) => item.slug === slug);

  usePageMeta(
    article ? `${article.title} — The Visarg Galaxy` : 'Article Not Found — The Visarg Galaxy',
    article?.excerpt || 'Studio editorial perspective.'
  );

  if (!article) {
    return (
      <section className="mx-auto max-w-3xl px-5 py-40 text-center">
        <h1 className="font-display text-4xl font-semibold text-white">
          Article Not Found
        </h1>
        <p className="mt-4 text-[#A1A1AA]">
          The requested insight article could not be located.
        </p>
        <div className="mt-8">
          <MagneticButton to="/insights" variant="secondary">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Insights</span>
          </MagneticButton>
        </div>
      </section>
    );
  }

  return (
    <article className="pt-32 pb-24">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <Reveal>
          <Link
            to="/insights"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#A1A1AA] transition-colors hover:text-[#06BBD9]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Insights</span>
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-[#06BBD9]/35 bg-[#06BBD9]/10 px-3 py-1 font-mono text-xs uppercase tracking-[0.18em] text-[#06BBD9]">
              {article.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-[#A1A1AA]">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {article.readingTime}
            </span>
            {article.isDemo && (
              <span className="font-mono text-[11px] uppercase tracking-wider text-white/50">
                Sample Editorial Content
              </span>
            )}
          </div>

          <h1 className="mt-6 font-display text-3xl font-bold leading-tight text-white sm:text-5xl">
            {article.title}
          </h1>

          <p className="mt-4 text-sm text-[#A1A1AA]">{article.authorNote}</p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 space-y-6 border-t border-white/[0.08] pt-10 text-base leading-relaxed text-white/85 sm:text-lg">
            {article.content.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </Reveal>
      </div>
    </article>
  );
}
