import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Reveal } from '@/components/animations/Reveal';
import { SpatialBlock3D } from '@/components/animations/SpatialBlock3D';
import { SectionHeader } from '@/components/common/SectionHeader';
import { OrderSection } from '@/components/sections/OrderSection';
import { SERVICE_PILLARS } from '@/data/services';
import { STUDIO_CONFIG } from '@/lib/env';
import type { ServicePillar } from '@/types';

function ServiceVisual({ type }: { type: ServicePillar['visualType'] }) {
  switch (type) {
    case 'brand':
      return (
        <svg viewBox="0 0 220 140" fill="none" className="h-32 w-full" aria-hidden="true">
          <circle cx="78" cy="70" r="42" stroke="#087BFA" strokeWidth="1.2" strokeOpacity="0.6" />
          <rect
            x="98"
            y="34"
            width="72"
            height="72"
            rx="4"
            stroke="#06BBD9"
            strokeWidth="1.2"
            strokeOpacity="0.7"
          />
          <circle cx="152" cy="54" r="6" fill="#06BBD9" fillOpacity="0.8" />
          <circle cx="152" cy="86" r="6" fill="#087BFA" fillOpacity="0.8" />
        </svg>
      );
    case 'ux':
      return (
        <svg viewBox="0 0 220 140" fill="none" className="h-32 w-full" aria-hidden="true">
          <rect x="28" y="22" width="164" height="96" rx="10" stroke="var(--visarg-svg-line)" />
          <line x1="28" y1="46" x2="192" y2="46" stroke="var(--visarg-svg-line-soft)" />
          <rect x="44" y="60" width="60" height="42" rx="4" fill="rgba(6,187,217,0.14)" stroke="#06BBD9" />
          <line x1="118" y1="64" x2="174" y2="64" stroke="#087BFA" strokeWidth="2" />
          <line x1="118" y1="78" x2="162" y2="78" stroke="var(--visarg-svg-line)" strokeWidth="2" />
          <line x1="118" y1="92" x2="148" y2="92" stroke="var(--visarg-svg-line-soft)" strokeWidth="2" />
        </svg>
      );
    case 'engineering':
      return (
        <svg viewBox="0 0 220 140" fill="none" className="h-32 w-full" aria-hidden="true">
          <path d="M36 42H184M36 70H184M36 98H184" stroke="var(--visarg-svg-line-soft)" strokeDasharray="3 4" />
          <rect x="42" y="30" width="38" height="24" rx="4" fill="var(--visarg-bg-secondary)" stroke="#087BFA" />
          <rect x="92" y="58" width="44" height="24" rx="4" fill="var(--visarg-bg-secondary)" stroke="#06BBD9" />
          <rect x="144" y="86" width="38" height="24" rx="4" fill="var(--visarg-bg-secondary)" stroke="#087BFA" />
          <path d="M80 42H92V58M136 70H144V86" stroke="#06BBD9" strokeWidth="1.3" />
        </svg>
      );
    case 'ai':
      return (
        <svg viewBox="0 0 220 140" fill="none" className="h-32 w-full" aria-hidden="true">
          <line x1="56" y1="70" x2="110" y2="36" stroke="#087BFA" strokeOpacity="0.6" />
          <line x1="56" y1="70" x2="110" y2="104" stroke="#06BBD9" strokeOpacity="0.6" />
          <line x1="110" y1="36" x2="166" y2="70" stroke="#06BBD9" strokeOpacity="0.6" />
          <line x1="110" y1="104" x2="166" y2="70" stroke="#087BFA" strokeOpacity="0.6" />
          <line x1="110" y1="36" x2="110" y2="104" stroke="var(--visarg-svg-line)" />
          <circle cx="56" cy="70" r="8" fill="#087BFA" />
          <circle cx="110" cy="36" r="7" fill="#06BBD9" />
          <circle cx="110" cy="104" r="7" fill="#06BBD9" />
          <circle cx="166" cy="70" r="9" fill="#087BFA" stroke="#FFFFFF" strokeOpacity="0.4" />
        </svg>
      );
  }
}

export function ServicesSection() {
  const [activeId, setActiveId] = useState<string>(SERVICE_PILLARS[0].id);
  const [liveServices, setLiveServices] = useState<ServicePillar[]>([]);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    fetch(`${STUDIO_CONFIG.apiBaseUrl}/content/services`)
      .then((res) => (res.ok ? res.json() : null))
      .then((body: { data?: Array<Record<string, unknown>> } | null) => {
        if (!body?.data?.length) return;
        const mapped: ServicePillar[] = body.data.map((item) => ({
          number: String(item.number),
          id: String(item.slug || item._id),
          title: String(item.title),
          description: String(item.description),
          offerBadge: String(item.offerBadge || ''),
          pricingNote: String(item.pricingNote || ''),
          capabilities: (item.capabilities as string[]) || [],
          accentColor: '#06BBD9',
          visualType: (item.visualType as ServicePillar['visualType']) || 'engineering',
        }));
        setLiveServices(mapped);
      })
      .catch(() => {});
  }, []);

  const pillars = liveServices.length > 0 ? liveServices : SERVICE_PILLARS;

  return (
    <section
      id="services"
      className="relative border-t border-white/[0.06] bg-[#080D1B]/35 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeader
              eyebrow="Core Capabilities"
              title="What We Create."
              subtitle="Four interconnected disciplines spanning brand identity, experience design, full-stack engineering, and applied artificial intelligence."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#06BBD9] transition-colors hover:text-white"
            >
              <span>Explore full capabilities</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        {/* Numbered Editorial Service Rows */}
        <SpatialBlock3D tiltIntensity={2.5} depthShift={12} className="mt-16 divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {pillars.map((pillar) => {
            const isExpanded = activeId === pillar.id;
            return (
              <div
                key={pillar.id}
                id={pillar.id}
                onMouseEnter={() => setActiveId(pillar.id)}
                className="group relative py-8 transition-colors duration-300 sm:py-10"
              >
                <button
                  type="button"
                  onClick={() => setActiveId(pillar.id)}
                  aria-expanded={isExpanded}
                  className="grid w-full grid-cols-1 items-start gap-6 text-left lg:grid-cols-12 lg:gap-10"
                >
                  {/* Number & Visual */}
                  <div className="flex items-center justify-between lg:col-span-3 lg:flex-col lg:items-start lg:gap-4">
                    <span className="font-mono text-sm tracking-[0.2em] text-[#06BBD9]">
                      {pillar.number}
                    </span>
                    <div className="hidden w-full max-w-[200px] opacity-75 transition-opacity duration-300 group-hover:opacity-100 lg:block">
                      <ServiceVisual type={pillar.visualType} />
                    </div>
                  </div>

                  {/* Title & Description */}
                  <div className="lg:col-span-5">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-display text-2xl font-semibold text-white transition-colors group-hover:text-[#06BBD9] sm:text-3xl">
                        {pillar.title}
                      </h3>
                      {pillar.offerBadge && (
                        <span className="rounded-full border border-[#06BBD9]/40 bg-[#06BBD9]/15 px-3 py-0.5 font-mono text-[11px] uppercase tracking-wider text-[#06BBD9]">
                          {pillar.offerBadge}
                        </span>
                      )}
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                      {pillar.description}
                    </p>
                  </div>

                  {/* Capabilities */}
                  <div className="lg:col-span-4">
                    <motion.div
                      initial={false}
                      animate={
                        shouldReduceMotion
                          ? undefined
                          : { opacity: isExpanded ? 1 : 0.72 }
                      }
                      className="flex flex-wrap gap-2"
                    >
                      {pillar.capabilities.map((cap) => (
                        <span
                          key={cap}
                          className={`rounded-full border px-3 py-1 text-xs transition-[transform,border-color,color,box-shadow,background-color] duration-200 hover:-translate-y-0.5 hover:scale-[1.02] hover:border-[#06BBD9]/70 hover:text-white hover:shadow-[0_0_16px_rgba(6,187,217,0.28)] ${
                            isExpanded
                              ? 'border-[#087BFA]/40 bg-[#087BFA]/10 text-white'
                              : 'border-white/10 bg-white/[0.02] text-[#A1A1AA]'
                          }`}
                        >
                          {cap}
                        </span>
                      ))}
                    </motion.div>
                  </div>
                </button>
              </div>
            );
          })}
        </SpatialBlock3D>

        <OrderSection embedded />
      </div>
    </section>
  );
}
