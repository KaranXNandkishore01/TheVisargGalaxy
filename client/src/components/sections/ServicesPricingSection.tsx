import {
  ArrowUpRight,
  Check,
  Globe,
  Info,
  Layout,
  Package,
  Palette,
  PenTool,
  Share2,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MagneticButton } from '@/components/animations/MagneticButton';
import { Reveal } from '@/components/animations/Reveal';
import { SpatialBlock3D } from '@/components/animations/SpatialBlock3D';
import { Tilt3DCard } from '@/components/animations/Tilt3DCard';
import { QuoteModal, type QuoteSelection } from '@/components/common/QuoteModal';
import { SectionHeader } from '@/components/common/SectionHeader';
import {
  ADDITIONAL_SERVICES,
  CREATIVE_PRICING_SERVICES,
  MAINTENANCE_INCLUDED,
  PRICING_CONDITIONS,
  SOFTWARE_OFFERS,
  type CreativeServicePrice,
} from '@/data/pricing';

function CreativeIcon({ name }: { name: CreativeServicePrice['iconName'] }) {
  const cls = 'h-5 w-5 text-[#06BBD9]';
  switch (name) {
    case 'sparkles':
      return <Sparkles className={cls} aria-hidden="true" />;
    case 'palette':
      return <Palette className={cls} aria-hidden="true" />;
    case 'layout':
      return <Layout className={cls} aria-hidden="true" />;
    case 'package':
      return <Package className={cls} aria-hidden="true" />;
    case 'pen':
      return <PenTool className={cls} aria-hidden="true" />;
    case 'share':
      return <Share2 className={cls} aria-hidden="true" />;
    case 'globe':
      return <Globe className={cls} aria-hidden="true" />;
  }
}

export function ServicesPricingSection() {
  const navigate = useNavigate();
  const [quoteSelection, setQuoteSelection] = useState<QuoteSelection | null>(null);

  const openQuote = (
    serviceLabel: string,
    mappedCategory: QuoteSelection['mappedCategory']
  ) => {
    setQuoteSelection({ serviceLabel, mappedCategory });
  };

  const handleStartProject = (
    serviceCategory?: QuoteSelection['mappedCategory'],
    projectName?: string
  ) => {
    if (serviceCategory || projectName) {
      window.dispatchEvent(
        new CustomEvent('visarg-select-order-service', {
          detail: {
            serviceCategory,
            projectName,
          },
        })
      );
    }

    const orderEl = document.getElementById('order');
    if (orderEl) {
      orderEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      navigate('/#order');
    }
  };

  return (
    <section
      id="services-pricing"
      className="relative border-t border-white/[0.06] bg-[#050505]/80 py-24 backdrop-blur-[2px] sm:py-32"
    >
      <SpatialBlock3D
        tiltIntensity={2}
        depthShift={10}
        className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10"
      >
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeader
              eyebrow="Services & Pricing"
              title="Transparent Studio Catalogue."
              subtitle="Indicative starting investments for creative branding, UI/UX web design, and custom full-stack & AI software systems."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <MagneticButton
              variant="secondary"
              onClick={() =>
                openQuote(
                  'Custom Project / Complex Scope',
                  'Multi-Disciplinary Studio Partnership'
                )
              }
            >
              <span>Request Custom Quote</span>
              <ArrowUpRight className="h-4 w-4 text-[#06BBD9]" aria-hidden="true" />
            </MagneticButton>
          </Reveal>
        </div>

        {/* 1. Creative & Branding Services */}
        <div className="mt-16">
          <Reveal>
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
              <h3 className="font-display text-2xl font-semibold text-white sm:text-3xl">
                Creative &amp; Branding Services
              </h3>
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#06BBD9]">
                07 Disciplines
              </span>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CREATIVE_PRICING_SERVICES.map((service, index) => (
              <Reveal key={service.id} delay={index * 0.04}>
                <Tilt3DCard
                  maxTilt={6}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-white/[0.1] bg-[#080D1B]/60 p-6 backdrop-blur-xl transition-all duration-300 hover:border-[#06BBD9]/50 hover:shadow-[0_20px_50px_-18px_rgba(8,123,250,0.3)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
                        <CreativeIcon name={service.iconName} />
                      </div>
                      <div className="text-right">
                        <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#A1A1AA]">
                          Starting at
                        </span>
                        <span className="font-display text-xl font-bold text-white">
                          {service.startingPrice}
                        </span>
                      </div>
                    </div>

                    <h4 className="mt-5 font-display text-xl font-semibold text-white transition-colors group-hover:text-[#06BBD9]">
                      {service.name}
                    </h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-white/[0.08] pt-4">
                    <button
                      type="button"
                      onClick={() =>
                        handleStartProject(service.mappedCategory, service.name)
                      }
                      className="inline-flex w-full items-center justify-between rounded-full border border-white/15 bg-white/[0.03] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-all hover:border-[#06BBD9]/60 hover:bg-[#087BFA]/15"
                    >
                      <span>Start Your Project</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#06BBD9]" aria-hidden="true" />
                    </button>
                  </div>
                </Tilt3DCard>
              </Reveal>
            ))}
          </div>
        </div>

        {/* 2. Custom Software Development */}
        <div className="mt-24">
          <Reveal>
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
              <h3 className="font-display text-2xl font-semibold text-white sm:text-3xl">
                Custom Software Development
              </h3>
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#06BBD9]">
                03 Core Offers
              </span>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {SOFTWARE_OFFERS.map((offer, index) => (
              <Reveal key={offer.id} delay={index * 0.06}>
                <Tilt3DCard
                  maxTilt={6}
                  className={`group flex h-full flex-col justify-between rounded-3xl border p-7 backdrop-blur-xl transition-all duration-300 ${
                    offer.featured
                      ? 'border-[#06BBD9]/50 bg-[#080D1B]/80 shadow-[0_24px_60px_-20px_rgba(8,123,250,0.35)]'
                      : 'border-white/[0.1] bg-[#080D1B]/55 hover:border-[#06BBD9]/45'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full border border-[#06BBD9]/40 bg-[#06BBD9]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#06BBD9]">
                        {offer.offerNumber}
                      </span>
                      {offer.featured && (
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#087BFA]">
                          Flagship AI
                        </span>
                      )}
                    </div>

                    <h4 className="mt-5 font-display text-2xl font-bold text-white">
                      {offer.title}
                    </h4>

                    <div className="mt-4 border-y border-white/[0.08] py-4">
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A1A1AA]">
                        Starting Price
                      </span>
                      <p className="mt-1 font-display text-3xl font-bold text-visarg-gradient">
                        {offer.startingPrice}
                      </p>
                      <p className="mt-1.5 text-xs text-[#A1A1AA]">
                        Annual Maintenance:{' '}
                        <strong className="font-semibold text-white">
                          {offer.annualMaintenance}
                        </strong>
                      </p>
                    </div>

                    <ul className="mt-5 space-y-2.5 text-sm text-[#A1A1AA]">
                      {offer.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#06BBD9]"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-4">
                    <button
                      type="button"
                      onClick={() =>
                        handleStartProject(offer.mappedCategory, offer.title)
                      }
                      className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] transition-all ${
                        offer.featured
                          ? 'bg-visarg-gradient text-white shadow-[0_0_24px_rgba(8,123,250,0.3)] hover:shadow-[0_0_32px_rgba(6,187,217,0.45)]'
                          : 'border border-white/15 bg-white/[0.04] text-white hover:border-[#06BBD9]/60 hover:bg-[#087BFA]/15'
                      }`}
                    >
                      <span>Start Your Project</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </Tilt3DCard>
              </Reveal>
            ))}
          </div>
        </div>

        {/* 3. Long-Term Support & Maintenance */}
        <div className="mt-24">
          <Reveal>
            <div className="rounded-3xl border border-white/[0.1] bg-[#080D1B]/65 p-7 backdrop-blur-2xl sm:p-10">
              <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-5">
                  <div className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-[#06BBD9]">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    <span>Annual Maintenance</span>
                  </div>
                  <h3 className="mt-3 font-display text-3xl font-bold text-white">
                    Long-Term Support &amp; Maintenance
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                    Our annual maintenance plans help businesses keep their custom software
                    secure, reliable, and continuously updated after launch.
                  </p>
                  <p className="mt-4 rounded-xl border border-white/[0.08] bg-[#050505]/60 p-4 text-xs leading-relaxed text-[#A1A1AA]">
                    Hosting, domains, cloud infrastructure, third-party subscriptions, AI
                    API consumption, and major feature development are charged separately.
                  </p>
                  <div className="mt-6">
                    <MagneticButton
                      variant="secondary"
                      onClick={() =>
                        openQuote(
                          'Long-Term Support & Annual Maintenance Plan',
                          'Full-Stack Web & Software Engineering'
                        )
                      }
                    >
                      <span>Enquire About Annual Maintenance</span>
                      <ArrowUpRight className="h-4 w-4 text-[#06BBD9]" aria-hidden="true" />
                    </MagneticButton>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
                  {MAINTENANCE_INCLUDED.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-[#050505]/60 px-4 py-3.5 text-sm text-white/90"
                    >
                      <Check
                        className="h-4 w-4 shrink-0 text-[#06BBD9]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* 4. Additional Services */}
        <div className="mt-24">
          <Reveal>
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
              <h3 className="font-display text-2xl font-semibold text-white sm:text-3xl">
                Additional Services
              </h3>
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#06BBD9]">
                Optional Add-Ons
              </span>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ADDITIONAL_SERVICES.map((addon) => (
              <div
                key={addon.id}
                className="group flex items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#080D1B]/50 p-5 transition-colors hover:border-[#06BBD9]/45"
              >
                <div>
                  <h4 className="font-display text-base font-semibold text-white">
                    {addon.name}
                  </h4>
                  <p className="mt-1 font-mono text-xs text-[#06BBD9]">{addon.price}</p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleStartProject(addon.mappedCategory, addon.name)
                  }
                  className="shrink-0 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-wider text-white transition-colors hover:border-[#06BBD9]/60 hover:bg-[#087BFA]/15"
                >
                  Start Your Project
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* 5. Pricing Conditions */}
        <div className="mt-16">
          <Reveal>
            <div className="rounded-2xl border border-white/[0.08] bg-[#050505]/70 p-6 sm:p-8">
              <div className="flex items-start gap-3">
                <Info
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#06BBD9]"
                  aria-hidden="true"
                />
                <div className="space-y-3 text-xs leading-relaxed text-[#A1A1AA] sm:text-sm">
                  <p className="font-medium text-white/90">
                    {PRICING_CONDITIONS.primaryNotice}
                  </p>
                  <ul className="list-disc space-y-1 pl-5">
                    {PRICING_CONDITIONS.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* 6. Final Call to Action */}
        <div className="mt-20">
          <Reveal>
            <div className="bg-pricing-cta-surface rounded-3xl border border-[#06BBD9]/30 p-8 text-center backdrop-blur-2xl sm:p-14">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#06BBD9]">
                Start Building
              </p>
              <h3 className="mx-auto mt-3 max-w-3xl font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
                Have an Idea? Let&apos;s Build Something Intelligent.
              </h3>
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                From creative brand identities to AI-powered enterprise solutions, we help
                businesses turn ambitious ideas into practical digital experiences.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <MagneticButton onClick={() => handleStartProject()} variant="primary">
                  <span>Start Your Project</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </MagneticButton>
                <MagneticButton
                  variant="secondary"
                  onClick={() =>
                    openQuote(
                      'Custom Project / Complex Scope',
                      'Multi-Disciplinary Studio Partnership'
                    )
                  }
                >
                  <span>Request a Custom Quote</span>
                </MagneticButton>
              </div>
            </div>
          </Reveal>
        </div>
      </SpatialBlock3D>

      <QuoteModal selection={quoteSelection} onClose={() => setQuoteSelection(null)} />
    </section>
  );
}
