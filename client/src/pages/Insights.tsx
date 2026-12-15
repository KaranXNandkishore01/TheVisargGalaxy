import { ArrowUpRight, Clock } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Reveal } from '@/components/animations/Reveal';
import { INSIGHT_ARTICLES } from '@/data/insights';
import { usePageMeta } from '@/hooks/usePageMeta';
import type { InsightCategory } from '@/types';

const CATEGORIES: Array<'All' | InsightCategory> = [
  'All',
  'Design',
  'Technology',
  'AI',
  'Business',
  'Digital Innovation',
];

export default function Insights() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | InsightCategory>('All');

  usePageMeta(
    'Insights — The Visarg Galaxy',
    'Editorial perspectives on brand design, software architecture, and human-centered artificial intelligence.'
  );

  const filtered =
    selectedCategory === 'All'
      ? INSIGHT_ARTICLES
      : INSIGHT_ARTICLES.filter((article) => article.category === selectedCategory);

  return (
    <div className="pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#06BBD9]">
            Insights &amp; Editorial
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold leading-[1.04] text-white sm:text-6xl">
            Thoughts Beyond <span className="text-visarg-gradient">the Ordinary.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base text-[#A1A1AA] sm:text-lg">
            Sample studio perspectives exploring the intersection of visual craft,
            software engineering, and intelligent automation.
          </p>
        </Reveal>

        <div className="mt-10 flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition-all ${
                  active
                    ? 'bg-visarg-gradient text-white'
                    : 'border border-white/10 bg-white/[0.02] text-[#A1A1AA] hover:border-white/25 hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {filtered.length === 0 ? (
            <div className="col-span-full rounded-2xl border border-white/[0.08] bg-[#080D1B]/40 p-12 text-center text-[#A1A1AA]">
              No sample articles in this category yet.
            </div>
          ) : (
            filtered.map((article) => (
              <article
                key={article.id}
                className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#080D1B]/45 p-7 transition-colors hover:border-[#06BBD9]/45"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full border border-[#087BFA]/35 bg-[#087BFA]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#06BBD9]">
                      {article.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#A1A1AA]">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {article.readingTime}
                    </span>
                  </div>
                  <h2 className="mt-5 font-display text-2xl font-semibold text-white transition-colors group-hover:text-[#06BBD9]">
                    <Link to={`/insights/${article.slug}`}>{article.title}</Link>
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                    {article.excerpt}
                  </p>
                </div>
                <div className="mt-6 border-t border-white/[0.06] pt-4 flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-white/45">
                    {article.publishedAt}
                  </span>
                  <Link
                    to={`/insights/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.16em] text-[#06BBD9]"
                  >
                    <span>Read</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
