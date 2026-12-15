import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';
import { useRef } from 'react';
import { CosmicParticles } from '@/components/animations/CosmicParticles';
import { MagneticButton } from '@/components/animations/MagneticButton';
import { STUDIO_CONFIG } from '@/lib/env';

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const visualOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);

  // Interactive 3D mouse-driven perspective for the background Visarg symbol
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const smoothPointerX = useSpring(pointerX, { stiffness: 110, damping: 24 });
  const smoothPointerY = useSpring(pointerY, { stiffness: 110, damping: 24 });
  const symbolRotateX = useTransform(smoothPointerY, [0, 1], [10, -10]);
  const symbolRotateY = useTransform(smoothPointerX, [0, 1], [-12, 12]);
  const symbolShiftX = useTransform(smoothPointerX, [0, 1], [-14, 14]);
  const symbolShiftY = useTransform(smoothPointerY, [0, 1], [-14, 14]);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (shouldReduceMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width);
    pointerY.set((e.clientY - rect.top) / rect.height);
  };

  const headlineLines = ['WE TURN', 'IMAGINATION', 'INTO INTELLIGENCE.'];

  return (
    <section
      id="hero"
      ref={containerRef}
      onMouseMove={handleHeroMouseMove}
      className="relative flex min-h-screen items-center overflow-hidden bg-[#050505] pt-24 pb-16"
    >
      {/* Subtle Perspective Depth Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_35%,transparent_100%)]"
      />
      {/* Atmospheric Background Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_0%,rgba(8,123,250,0.18),rgba(6,187,217,0.06)_45%,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/4 h-[520px] w-[520px] rounded-full bg-[#087BFA]/10 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-0 h-[420px] w-[420px] rounded-full bg-[#06BBD9]/10 blur-[130px]"
      />

      {/* Subtle Animated Particles */}
      <CosmicParticles />

      {/* Official Standalone Visarg Symbol in Hero Background with 3D Depth */}
      <motion.div
        aria-hidden="true"
        style={
          shouldReduceMotion
            ? undefined
            : { y: parallaxY, opacity: visualOpacity, perspective: 1200 }
        }
        className="pointer-events-none absolute right-[-6%] top-1/2 hidden -translate-y-1/2 lg:block xl:right-[2%]"
      >
        <motion.div
          style={
            shouldReduceMotion
              ? undefined
              : {
                  rotateX: symbolRotateX,
                  rotateY: symbolRotateY,
                  x: symbolShiftX,
                  y: symbolShiftY,
                  transformStyle: 'preserve-3d',
                }
          }
          className="relative flex items-center justify-center will-change-transform"
        >
          <div
            className="absolute h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(8,123,250,0.24)_0%,rgba(6,187,217,0.1)_45%,transparent_72%)] blur-2xl"
          />
          <div
            className="absolute h-[460px] w-[460px] rounded-full border border-[#06BBD9]/15"
            style={{ transform: 'translateZ(-40px)' }}
          />
          <img
            src={STUDIO_CONFIG.symbolPath}
            alt=""
            draggable={false}
            style={{ transform: 'translateZ(35px)' }}
            className="relative h-[420px] w-[420px] select-none object-contain opacity-35 drop-shadow-[0_0_45px_rgba(8,123,250,0.25)] xl:h-[500px] xl:w-[500px]"
          />
        </motion.div>
      </motion.div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-4xl">
          {/* Eyebrow */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-[#080D1B]/80 px-4 py-1.5 backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#06BBD9]" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/80">
              Creative Design &amp; Intelligent Engineering Studio
            </span>
          </motion.div>

          {/* Layered Staggered Headline */}
          <h1 className="font-display text-4xl font-bold leading-[0.98] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-[5.25rem]">
            {headlineLines.map((line, index) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  initial={shouldReduceMotion ? false : { y: '105%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.75,
                    delay: 0.1 + index * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`block ${
                    index === 2 ? 'text-visarg-gradient' : 'text-white'
                  }`}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Supporting Statement */}
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg lg:text-xl"
          >
            Where visual craftsmanship meets intelligent engineering. We design
            identities, build digital experiences, and engineer intelligent solutions
            that move ideas forward.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.54, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <MagneticButton href="#services" variant="primary">
              <span>Explore Our Universe</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
            <MagneticButton to="/contact" variant="secondary">
              <span>Start a Project</span>
            </MagneticButton>
          </motion.div>

          {/* Studio Pillars Strip */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.72 }}
            className="mt-16 grid grid-cols-1 gap-4 border-t border-white/[0.08] pt-8 sm:grid-cols-3 sm:gap-8"
          >
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#06BBD9]">
                01 / Visual Craft
              </p>
              <p className="mt-1.5 text-sm text-[#A1A1AA]">
                Distinctive brand identities &amp; editorial digital design.
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#087BFA]">
                02 / Full-Stack Systems
              </p>
              <p className="mt-1.5 text-sm text-[#A1A1AA]">
                Scalable MERN applications &amp; enterprise architecture.
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#06BBD9]">
                03 / Applied AI
              </p>
              <p className="mt-1.5 text-sm text-[#A1A1AA]">
                Generative AI, RAG pipelines &amp; agentic workflows.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to Studio Introduction"
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#A1A1AA] transition-colors hover:text-white sm:flex"
      >
        <span className="font-mono text-[10px]">Scroll</span>
        <motion.span
          animate={shouldReduceMotion ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-4 w-4 text-[#06BBD9]" aria-hidden="true" />
        </motion.span>
      </motion.a>
    </section>
  );
}
