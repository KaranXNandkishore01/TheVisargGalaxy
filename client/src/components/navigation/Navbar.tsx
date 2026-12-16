import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, LayoutDashboard, Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { VisargLogo } from '@/components/common/VisargLogo';
import { MagneticButton } from '@/components/animations/MagneticButton';
import { useTheme } from '@/hooks/useTheme';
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
  { label: 'Galaxy.O', to: '/insights', sectionId: 'insights' },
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
  const { theme, toggleTheme } = useTheme();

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
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    if (mobileOpen) {
      window.addEventListener('keydown', onKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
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
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled || mobileOpen
            ? 'border-b border-white/[0.15] bg-[#080D1B]/85 py-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-2xl'
            : 'border-b border-white/[0.08] bg-[#050505]/55 py-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl'
        }`}
      >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10"
      >
        {/* Left: Official Visarg Galaxy Logo */}
        <Link
          to="/"
          aria-label="The VisarG Galaxy — Home"
          className="group flex items-center gap-3 rounded-xl px-1.5 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06BBD9]"
        >
          <VisargLogo variant="nav" />
          <span className="flex flex-col leading-none">
            <span className="whitespace-nowrap font-display text-sm font-extrabold tracking-tight text-white drop-shadow-[0_1px_10px_rgba(8,123,250,0.28)] transition-colors group-hover:text-[#06BBD9] sm:text-lg lg:text-xl">
              The VisarG Galaxy
            </span>
            <span className="mt-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.28em] text-[#06BBD9] sm:text-[10px]">
              INDORE
            </span>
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
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-[#06BBD9]/45 bg-[#080D1B]/85 px-3.5 text-xs font-semibold text-white shadow-[0_0_16px_rgba(8,123,250,0.22)] backdrop-blur-md transition-all duration-300 hover:border-[#06BBD9] hover:text-[#06BBD9]"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-4 w-4 text-[#06BBD9]" aria-hidden="true" />
                  <span className="hidden xl:inline">Light</span>
                </>
              ) : (
                <>
                  <Moon className="h-4 w-4 text-[#087BFA]" aria-hidden="true" />
                  <span className="hidden xl:inline">Dark</span>
                </>
              )}
            </button>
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

        {/* Mobile Controls: Theme Toggle + Morphing Menu Button */}
        <div className="flex items-center gap-2.5 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#06BBD9]/45 bg-[#080D1B]/85 text-white shadow-[0_0_16px_rgba(8,123,250,0.22)] backdrop-blur-xl transition-all hover:border-[#06BBD9]"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-[#06BBD9]" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 text-[#087BFA]" aria-hidden="true" />
            )}
          </button>

          <motion.button
            type="button"
            whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`relative z-50 inline-flex h-11 w-11 flex-col items-center justify-center gap-[5px] rounded-full border backdrop-blur-xl transition-all duration-300 ${
              mobileOpen
                ? 'border-[#06BBD9] bg-[#087BFA]/30 shadow-[0_0_24px_rgba(6,187,217,0.45)]'
                : 'border-[#06BBD9]/45 bg-[#080D1B]/85 shadow-[0_0_18px_rgba(8,123,250,0.25),inset_0_1px_0_rgba(255,255,255,0.15)] hover:border-[#06BBD9] hover:bg-[#087BFA]/20'
            }`}
          >
            <motion.span
              aria-hidden="true"
              animate={
                mobileOpen
                  ? { rotate: 45, y: 7, backgroundColor: theme === 'light' ? '#090D16' : '#FFFFFF' }
                  : { rotate: 0, y: 0, backgroundColor: theme === 'light' ? '#090D16' : '#FFFFFF' }
              }
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="block h-[2.5px] w-5 rounded-full"
            />
            <motion.span
              aria-hidden="true"
              animate={mobileOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.2 }}
              className="block h-[2.5px] w-4 rounded-full bg-[#06BBD9]"
            />
            <motion.span
              aria-hidden="true"
              animate={
                mobileOpen
                  ? { rotate: -45, y: -7, backgroundColor: theme === 'light' ? '#090D16' : '#FFFFFF' }
                  : { rotate: 0, y: 0, backgroundColor: theme === 'light' ? '#090D16' : '#FFFFFF' }
              }
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="block h-[2.5px] w-5 rounded-full"
            />
          </motion.button>
        </div>
      </nav>
    </header>

      {/* Animated Full-Screen Glassmorphic Mobile Menu (sibling of header so backdrop-filter never clips fixed position) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex h-[100dvh] flex-col justify-between overflow-y-auto bg-[#050505]/95 px-5 pt-24 pb-8 backdrop-blur-2xl md:hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-x-0 top-0 h-72 bg-[radial-gradient(ellipse_at_top,rgba(8,123,250,0.24),rgba(6,187,217,0.08)_50%,transparent_75%)]"
            />
            <ul className="relative z-10 flex flex-col gap-3">
              {NAV_ITEMS.map((item, idx) => {
                const active = isActive(item);
                return (
                  <motion.li
                    key={item.label}
                    initial={shouldReduceMotion ? false : { opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.25 }}
                  >
                    <Link
                      to={item.to}
                      onClick={(e) => handleNavClick(item, e)}
                      className={`flex items-center justify-between rounded-2xl border px-5 py-4 backdrop-blur-md transition-all ${
                        active
                          ? 'border-[#06BBD9]/65 bg-[#087BFA]/15 text-white shadow-[0_0_24px_rgba(6,187,217,0.2)]'
                          : 'border-white/[0.1] bg-white/[0.04] text-white/95 hover:border-[#06BBD9]/45 hover:bg-white/[0.08]'
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="font-mono text-xs text-[#06BBD9]">
                          0{idx + 1}
                        </span>
                        <span className="font-display text-xl font-semibold">
                          {item.label}
                        </span>
                      </div>
                      <ArrowUpRight
                        className={`h-5 w-5 ${active ? 'text-[#06BBD9]' : 'text-white/50'}`}
                        aria-hidden="true"
                      />
                    </Link>
                  </motion.li>
                );
              })}
            </ul>

            <div className="relative z-10 space-y-3 pt-6">
              <button
                type="button"
                onClick={toggleTheme}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-[#06BBD9]/45 bg-[#080D1B]/85 px-6 py-3.5 text-sm font-semibold uppercase tracking-widest text-white"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="h-4 w-4 text-[#06BBD9]" aria-hidden="true" />
                    <span>Switch to Light Theme</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-4 w-4 text-[#087BFA]" aria-hidden="true" />
                    <span>Switch to Dark Theme</span>
                  </>
                )}
              </button>
              {isManagementLoggedIn && (
                <Link
                  to="/management"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-[#06BBD9]/55 bg-[#080D1B]/90 px-6 py-3.5 text-sm font-semibold uppercase tracking-widest text-[#06BBD9]"
                >
                  <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
                  <span>Dashboard</span>
                </Link>
              )}
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-visarg-gradient px-6 py-4 text-sm font-semibold uppercase tracking-widest text-white shadow-[0_0_28px_rgba(8,123,250,0.35)]"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <p className="pt-1 text-center text-xs text-[#A1A1AA]">
                Where Visual Craftsmanship Meets Intelligent Engineering.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
