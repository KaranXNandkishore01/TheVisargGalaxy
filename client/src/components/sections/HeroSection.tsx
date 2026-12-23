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
import { MagneticButton } from '@/components/animations/MagneticButton';
import { Tilt3DCard } from '@/components/animations/Tilt3DCard';
import { STUDIO_CONFIG } from '@/lib/env';

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const visualOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.15]);

  // 3D Portal Doors that swing & slide open as you scroll down
  const leftGateX = useTransform(scrollYProgress, [0, 0.55], ['0%', '-105%']);
  const rightGateX = useTransform(scrollYProgress, [0, 0.55], ['0%', '105%']);
  const leftGateRotateY = useTransform(scrollYProgress, [0, 0.55], [0, 26]);
  const rightGateRotateY = useTransform(scrollYProgress, [0, 0.55], [0, -26]);
  const gateOpacity = useTransform(scrollYProgress, [0, 0.45], [0.55, 0]);

  // Interactive 3D mouse-driven perspective for the background Visarg symbol
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const smoothPointerX = useSpring(pointerX, { stiffness: 120, damping: 36 });
  const smoothPointerY = useSpring(pointerY, { stiffness: 120, damping: 36 });
  const symbolRotateX = useTransform(smoothPointerY, [0, 1], [12, -12]);
  const symbolRotateY = useTransform(smoothPointerX, [0, 1], [-14, 14]);
  const symbolShiftX = useTransform(smoothPointerX, [0, 1], [-18, 18]);
  const symbolShiftY = useTransform(smoothPointerY, [0, 1], [-18, 18]);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (shouldReduceMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width);
    pointerY.set((e.clientY - rect.top) / rect.height);
  };

  const headlineLines = ['WE TURN', 'IMAGINATION INTO', 'SCALABLE INTELLIGENCE.'];

  const pillars = [
    {
      code: '01 / Visual Craft',
      color: 'text-[#06BBD9]',
      text: 'Distinctive brand identities & editorial digital design.',
    },
    {
      code: '02 / Full-Stack Systems',
      color: 'text-[#087BFA]',
      text: 'Scalable MERN applications & enterprise architecture.',
    },
    {
      code: '03 / Applied AI',
      color: 'text-[#06BBD9]',
      text: 'Generative AI, RAG pipelines & agentic workflows.',
    },
  ];

  return (
    <section
      id="hero"
      ref={containerRef}
      onMouseMove={handleHeroMouseMove}
      className="relative flex min-h-[100dvh] items-center overflow-hidden bg-transparent pt-24 pb-16"
    >
      {/* Subtle Perspective Depth Grid */}
      <div
        aria-hidden="true"
        className="hero-depth-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_35%,transparent_100%)]"
      />

      {/* Atmospheric Background Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_0%,rgba(8,123,250,0.18),rgba(6,187,217,0.06)_45%,transparent_75%)]"
      />

      {/* 3D Scroll-Openable Portal Wings */}
      {!shouldReduceMotion && (
        <div
          aria-hidden="true"
          style={{ perspective: 1400 }}
          className="pointer-events-none fixed inset-0 z-20 hidden overflow-hidden lg:flex"
        >
          <motion.div
            style={{
              x: leftGateX,
              rotateY: leftGateRotateY,
              opacity: gateOpacity,
              transformOrigin: 'left center',
            }}
            className="hero-portal-wing-left h-full w-1/2 backdrop-blur-[2px]"
          />
          <motion.div
            style={{
              x: rightGateX,
              rotateY: rightGateRotateY,
              opacity: gateOpacity,
              transformOrigin: 'right center',
            }}
            className="hero-portal-wing-right h-full w-1/2 backdrop-blur-[2px]"
          />
        </div>
      )}

      {/* Mobile/Tablet Ambient Visarg Symbol Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-24 flex justify-center lg:hidden"
      >
        <img
          src={STUDIO_CONFIG.symbolPath}
          alt=""
          draggable={false}
          className="h-56 w-56 select-none object-contain opacity-15 sm:h-72 sm:w-72"
        />
      </div>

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
          <div className="absolute h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(8,123,250,0.24)_0%,rgba(6,187,217,0.1)_45%,transparent_72%)] blur-2xl" />
          <div
            className="absolute h-[460px] w-[460px] rounded-full border border-[#06BBD9]/20"
            style={{ transform: 'translateZ(-40px)' }}
          />
          <img
            src={STUDIO_CONFIG.symbolPath}
            alt=""
            draggable={false}
            style={{ transform: 'translateZ(35px)' }}
            className="relative h-[420px] w-[420px] select-none object-contain opacity-40 drop-shadow-[0_0_45px_rgba(8,123,250,0.28)] xl:h-[500px] xl:w-[500px]"
          />
        </motion.div>
      </motion.div>

      <div className="relative z-30 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-4xl">
          {/* Eyebrow */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }}
            whileHover={
              shouldReduceMotion
                ? undefined
                : {
                    scale: 1.012,
                    borderColor: 'rgba(6,187,217,0.5)',
                    transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] },
                  }
            }
            className="mb-8 inline-flex cursor-default items-center gap-2.5 rounded-full border border-white/15 bg-[#080D1B]/75 px-4 py-1.5 backdrop-blur-xl transition-shadow hover:shadow-[0_0_24px_rgba(6,187,217,0.2)]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#06BBD9]" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/85">
              Creative Design &amp; Intelligent Engineering Studio
            </span>
          </motion.div>

          {/* Layered Staggered Headline with Smooth Entrance & Instant Hover */}
          <h1 className="font-display text-[clamp(2.1rem,6.4vw,4.85rem)] font-bold leading-[1.06] tracking-tight text-white">
            {headlineLines.map((line, index) => (
              <span key={line} className="block overflow-hidden py-0.5">
                <motion.span
                  initial={shouldReduceMotion ? false : { y: '110%', opacity: 0 }}
                  animate={{
                    y: 0,
                    opacity: 1,
                    transition: {
                      duration: 0.75,
                      delay: 0.1 + index * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    },
                  }}
                  whileHover={
                    shouldReduceMotion
                      ? undefined
                      : {
                          x: 8,
                          transition: { duration: 0.22, delay: 0, ease: [0.22, 1, 0.36, 1] },
                        }
                  }
                  className={`inline-block cursor-default transition-colors duration-200 ${
                    index === 2
                      ? 'text-visarg-gradient hover:drop-shadow-[0_0_24px_rgba(6,187,217,0.35)]'
                      : 'text-white hover:text-[#06BBD9]'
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
            className="mt-7 max-w-2xl text-base leading-relaxed text-[#A1A1AA] transition-colors duration-300 hover:text-white/90 sm:text-lg lg:text-xl"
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
            <MagneticButton href="#about" variant="primary">
              <span>Explore Our Universe</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
            <MagneticButton to="/#order" variant="secondary">
              <span>Start a Project</span>
            </MagneticButton>
          </motion.div>

          {/* Hover-Reactive 3D Studio Pillars Strip */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.72 }}
            className="mt-16 grid grid-cols-1 gap-4 border-t border-white/[0.08] pt-8 sm:grid-cols-3 sm:gap-6"
          >
            {pillars.map((pillar) => (
              <Tilt3DCard
                key={pillar.code}
                maxTilt={6}
                className="group rounded-2xl border border-white/[0.08] bg-[#080D1B]/50 p-4 backdrop-blur-md transition-colors hover:border-[#06BBD9]/45"
              >
                <p className={`font-mono text-[11px] uppercase tracking-[0.2em] ${pillar.color}`}>
                  {pillar.code}
                </p>
                <p className="mt-1.5 text-sm text-[#A1A1AA] transition-colors group-hover:text-white">
                  {pillar.text}
                </p>
              </Tilt3DCard>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll down to open the universe"
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1, transition: { delay: 0.9, duration: 0.6 } }}
        whileHover={
          shouldReduceMotion
            ? undefined
            : { scale: 1.03, transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] } }
        }
        className="absolute bottom-7 left-1/2 z-30 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#A1A1AA] transition-colors hover:text-[#06BBD9] sm:flex"
      >
        <span className="font-mono text-[10px]">Scroll to Open</span>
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
