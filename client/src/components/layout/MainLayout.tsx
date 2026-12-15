import { useMotionValueEvent, useScroll } from 'framer-motion';
import { useEffect, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { CustomCursor } from '@/components/animations/CustomCursor';
import { ScrollProgress } from '@/components/animations/ScrollProgress';
import { WebGLSplineUniverse } from '@/components/animations/WebGLSplineUniverse';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/navigation/Navbar';

interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  const { pathname, hash } = useLocation();
  const { scrollYProgress } = useScroll();
  const [globalScroll, setGlobalScroll] = useState(0);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    setGlobalScroll(latest);
  });

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        }, 60);
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return (
    <div className="relative flex min-h-screen flex-col bg-[#050505] text-white">
      {/* Persistent Global WebGL + 3D Spline Cosmic Layer */}
      <div className="pointer-events-none fixed inset-0 z-0 opacity-75">
        <WebGLSplineUniverse scrollProgress={globalScroll} />
      </div>

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#087BFA] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>
      <ScrollProgress />
      <CustomCursor />
      <Navbar />
      <main id="main-content" className="relative z-10 flex-1">
        {children}
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
