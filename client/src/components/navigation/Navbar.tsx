import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, LayoutDashboard, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { VisargLogo } from '@/components/common/VisargLogo';
import { MagneticButton } from '@/components/animations/MagneticButton';
import { AUTH_CHANGE_EVENT, getAdminToken } from '@/services/managementApi';

interface NavItem {
  label: string;
  to: string;
  sectionId?: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/', sectionId: 'hero' },
  { label: 'About', to: '/about', sectionId: 'about' },
  { label: 'Services', to: '/services', sectionId: 'services' },
  { label: 'Work', to: '/work', sectionId: 'work' },
  { label: 'Process', to: '/#process', sectionId: 'process' },
  { label: 'Insights', to: '/insights', sectionId: 'insights' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isManagementLoggedIn, setIsManagementLoggedIn] = useState(() =>
    Boolean(getAdminToken())
  );
  const location = useLocation();
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const syncAuth = () => setIsManagementLoggedIn(Boolean(getAdminToken()));
    syncAuth();
    window.addEventListener(AUTH_CHANGE_EVENT, syncAuth);
    window.addEventListener('storage', syncAuth);
    return () => {
      window.removeEventListener(AUTH_CHANGE_EVENT, syncAuth);
      window.removeEventListener('storage', syncAuth);
    };
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (item: NavItem, e: React.MouseEvent) => {
    if (item.label === 'Process') {
      e.preventDefault();
      if (location.pathname !== '/') {
        navigate('/#process');
      } else {
        document.getElementById('process')?.scrollIntoView({ behavior: 'smooth' });
      }
      setMobileOpen(false);
      return;
    }

    if (item.label === 'Home' && location.pathname === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setMobileOpen(false);
    }
  };

  const isActive = (item: NavItem) => {
    if (item.label === 'Process') return location.pathname === '/' && location.hash === '#process';
    if (item.to === '/') return location.pathname === '/' && location.hash !== '#process';
    return location.pathname.startsWith(item.to);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'border-b border-white/[0.15] bg-[#080D1B]/80 py-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-2xl'
          : 'border-b border-white/[0.08] bg-[#050505]/45 py-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10"
      >
        {/* Left: Official Visarg Galaxy Logo */}
        <Link
          to="/"
          aria-label="The Visarg Galaxy — Home"
          className="group flex items-center gap-3 rounded-xl px-1.5 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06BBD9]"
        >
          <VisargLogo variant="nav" />
          <span className="whitespace-nowrap font-display text-sm font-extrabold tracking-tight text-white drop-shadow-[0_1px_10px_rgba(8,123,250,0.28)] transition-colors group-hover:text-[#06BBD9] sm:text-lg lg:text-xl">
            The Visarg Galaxy
          </span>
        </Link>

        {/* Center/Right: Desktop Links */}
        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-6 rounded-full border border-white/[0.12] bg-white/[0.04] px-5 py-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-md">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item);
              return (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    onClick={(e) => handleNavClick(item, e)}
                    className={`group relative py-1 text-sm font-semibold tracking-wide transition-colors duration-200 ${
                      active ? 'text-[#06BBD9]' : 'text-white/85 hover:text-white'
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-0 left-0 h-[2px] bg-visarg-gradient transition-all duration-300 ${
                        active ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-3">
            {isManagementLoggedIn && (
              <MagneticButton
                to="/management"
                variant="secondary"
                className="px-4 py-2.5 text-xs uppercase tracking-[0.14em]"
              >
                <LayoutDashboard className="h-3.5 w-3.5 text-[#06BBD9]" aria-hidden="true" />
                <span>Dashboard</span>
              </MagneticButton>
            )}
            <MagneticButton to="/contact" variant="primary" className="px-5 py-2.5 text-xs uppercase tracking-[0.14em]">
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </MagneticButton>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white transition-colors hover:border-[#06BBD9]/50 md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Animated Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -16 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-[68px] bottom-0 z-40 flex flex-col justify-between border-t border-white/[0.08] bg-[#050505]/98 px-6 py-8 backdrop-blur-2xl md:hidden"
          >
            <ul className="flex flex-col gap-3">
              {NAV_ITEMS.map((item, idx) => (
                <motion.li
                  key={item.label}
                  initial={shouldReduceMotion ? false : { opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04, duration: 0.25 }}
                >
                  <Link
                    to={item.to}
                    onClick={(e) => handleNavClick(item, e)}
                    className={`flex items-center justify-between border-b border-white/[0.06] py-3.5 font-display text-2xl font-medium transition-colors ${isActive(item) ? 'text-[#06BBD9]' : 'text-white/90 hover:text-white'
                      }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-5 w-5 text-white/40" aria-hidden="true" />
                  </Link>
                </motion.li>
              ))}
            </ul>

            <div className="space-y-4 pt-6">
              {isManagementLoggedIn && (
                <Link
                  to="/management"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-[#06BBD9]/45 bg-[#080D1B]/80 px-6 py-3.5 text-sm font-semibold uppercase tracking-widest text-[#06BBD9]"
                >
                  <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
                  <span>Dashboard</span>
                </Link>
              )}
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-visarg-gradient px-6 py-4 text-sm font-semibold uppercase tracking-widest text-white"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <p className="text-center text-xs text-[#A1A1AA]">
                Where Visual Craftsmanship Meets Intelligent Engineering.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
